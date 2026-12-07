import AVFoundation
import Capacitor
import MediaPlayer
import Network
import UIKit
import UserNotifications
import WebKit

@objc(StudyListening)
public final class StudyListening: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StudyListening"
    public let jsName = "StudyListening"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "state", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "position", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "open", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "control", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "clearSaved", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "haptic", returnType: CAPPluginReturnPromise)
    ]

    private let player = AVPlayer()
    private let session = AVAudioSession.sharedInstance()
    private let network = NWPathMonitor()
    private let preferences = UserDefaults.standard
    private var timeObserver: Any?
    private var itemStatus: NSKeyValueObservation?
    private var playerStatus: NSKeyValueObservation?
    private var remoteTargets: [(MPRemoteCommand, Any)] = []
    private var episodeId: String?
    private var title = ""
    private var edition = ""
    private var full = false
    private var duration: Double = 0
    private var chapters: [Double] = []
    private var speed = 1.0
    private var wantsPlayback = false
    private var interrupted = false
    private var ended = false
    private var failed = false
    private var online = true
    private var ownsSession = false
    private var lastSave = -1
    private var sleepMode = ListeningSleepTimer.off
    private var sleepCountdown: Timer?
    private var sleepBoundary: Any?
    private var sleepEnd: Double?
    private var seekGeneration = 0
    private var healthTimer: Timer?
    private var healthCheck: URLSessionDataTask?
    private static let site = "www.kakomon-ai.jp"
    private static var playing = false

    @MainActor static var blocksInterstitial: Bool { playing }

    public override func load() {
        let center = NotificationCenter.default
        center.addObserver(self, selector: #selector(interruption(_:)), name: AVAudioSession.interruptionNotification, object: session)
        center.addObserver(self, selector: #selector(routeChange(_:)), name: AVAudioSession.routeChangeNotification, object: session)
        center.addObserver(self, selector: #selector(flush), name: UIApplication.didEnterBackgroundNotification, object: nil)
        center.addObserver(self, selector: #selector(cancelOpenedDayReminder), name: UIApplication.didBecomeActiveNotification, object: nil)
        center.addObserver(self, selector: #selector(itemEnded(_:)), name: .AVPlayerItemDidPlayToEndTime, object: nil)
        center.addObserver(self, selector: #selector(itemFailed(_:)), name: .AVPlayerItemFailedToPlayToEndTime, object: nil)
        playerStatus = player.observe(\.timeControlStatus) { [weak self] _, _ in
            DispatchQueue.main.async { self?.publish() }
        }
        timeObserver = player.addPeriodicTimeObserver(forInterval: CMTime(seconds: 1, preferredTimescale: 600), queue: .main) { [weak self] _ in
            self?.tick()
        }
        network.pathUpdateHandler = { [weak self] path in
            DispatchQueue.main.async {
                guard let self = self else { return }
                self.networkChanged(path.status == .satisfied)
            }
        }
        network.start(queue: DispatchQueue(label: "jp.kakomon-ai.listening-network"))
        cancelOpenedDayReminder()
    }

    deinit {
        network.cancel()
        healthTimer?.invalidate()
        healthCheck?.cancel()
        sleepCountdown?.invalidate()
        if let observer = sleepBoundary { player.removeTimeObserver(observer) }
        if let observer = timeObserver { player.removeTimeObserver(observer) }
        for (command, target) in remoteTargets { command.removeTarget(target) }
        NotificationCenter.default.removeObserver(self)
    }

    private var onSite: Bool {
        guard let url = bridge?.webView?.url else { return false }
        #if IOS104_SIM && DEBUG && targetEnvironment(simulator)
        if Ios104Simulation.isFixture(url) { return true }
        #endif
        return url.scheme == "https" && url.host == Self.site && url.port == nil
    }

    private var elapsed: Double {
        let seconds = player.currentTime().seconds
        return seconds.isFinite ? min(duration, max(0, seconds)) : 0
    }

    private func progressKey(_ id: String) -> String { "study-listening.position.\(id)" }

    private func payload() -> [String: Any] {
        var data: [String: Any] = [
            "seconds": elapsed, "playing": player.timeControlStatus == .playing,
            "waiting": wantsPlayback && player.timeControlStatus != .playing && !interrupted,
            "ended": ended, "failed": failed, "online": online, "full": full, "speed": speed, "seekable": true, "sleepTimer": sleepMode.rawValue,
        ]
        if let episodeId = episodeId { data["id"] = episodeId }
        return data
    }

    @objc func state(_ call: CAPPluginCall) {
        DispatchQueue.main.async { self.onSite ? call.resolve(self.payload()) : call.reject("unavailable") }
    }

    @objc func position(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let id = call.getString("id") ?? ""
            guard self.onSite, self.valid(id) else { call.reject("unavailable"); return }
            call.resolve(["seconds": self.preferences.double(forKey: self.progressKey(id))])
        }
    }

    @objc func haptic(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if self.onSite && UIApplication.shared.applicationState == .active {
                UIImpactFeedbackGenerator(style: .soft).impactOccurred()
            }
            call.resolve()
        }
    }

    private func valid(_ id: String) -> Bool {
        id.range(of: #"^[a-z0-9][a-z0-9-]{0,99}$"#, options: .regularExpression) != nil
    }

    @objc func open(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let id = call.getString("id") ?? ""
            let full = call.getBool("full") ?? false
            let kind = full ? "full" : "sample"
            guard self.onSite, self.online, self.valid(id),
                  let raw = call.getString("url"), let url = URL(string: raw), url.scheme == "https",
                  url.user == nil, url.password == nil, url.port == nil, url.fragment == nil,
                  let host = url.host, host.range(of: "^[a-z0-9-]+\\.\(full ? "private" : "public")\\.blob\\.vercel-storage\\.com$", options: .regularExpression) != nil,
                  url.path == "/ios-audio/\(id).\(kind).m4a",
                  let duration = call.getDouble("duration"), duration.isFinite, duration > 0, duration <= 28800,
                  let chapters = call.getArray("chapters", Double.self), !chapters.isEmpty, chapters.count <= 300,
                  chapters.allSatisfy({ $0.isFinite && $0 >= 0 && $0 < duration }),
                  zip(chapters, chapters.dropFirst()).allSatisfy({ $0.0 < $0.1 }) else {
                call.reject("unavailable"); return
            }
            self.clearSleepTimer()
            self.flush()
            self.pause()
            self.episodeId = id
            self.title = String((call.getString("title") ?? "").prefix(100))
            self.edition = String((call.getString("edition") ?? "").prefix(60))
            self.full = full
            self.duration = duration
            self.chapters = chapters
            self.ended = false
            self.failed = false
            self.lastSave = -1
            let start = call.getBool("restart") == true ? 0 : self.preferences.double(forKey: self.progressKey(id))
            var assetURL = url
            #if IOS104_SIM && DEBUG && targetEnvironment(simulator)
            if Ios104Simulation.isFixture(self.bridge?.webView?.url) {
                guard let fixture = Bundle.main.url(forResource: "ios104-\(kind)", withExtension: "wav") else {
                    call.reject("fixture_missing"); return
                }
                assetURL = fixture
            }
            #endif
            let item = AVPlayerItem(url: assetURL)
            self.player.replaceCurrentItem(with: item)
            self.itemStatus = item.observe(\.status) { [weak self, weak item] _, _ in
                DispatchQueue.main.async {
                    guard let self = self, let item = item, self.player.currentItem === item else { return }
                    if item.status == .failed { self.failPlayback() }
                }
            }
            self.installRemoteCommands()
            self.seek(start < duration - 0.5 ? start : 0)
            self.play()
            call.resolve(self.payload())
        }
    }

    @objc func control(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.onSite, self.episodeId == call.getString("id"), self.episodeId != nil else {
                call.reject("unavailable"); return
            }
            let command = call.getString("command")
            switch command {
            case "play": self.play()
            case "pause": self.pause()
            case "back": self.execute(.skipBackward)
            case "next": self.execute(.next)
            case "seek":
                guard let seconds = call.getDouble("seconds"), seconds.isFinite,
                      seconds >= 0, seconds <= self.duration, !self.ended, !self.failed else {
                    call.reject("invalid_position"); return
                }
                self.seek(seconds) { call.resolve($0) }
                return
            case "sleep":
                guard let raw = call.getString("timer"), let timer = ListeningSleepTimer(rawValue: raw),
                      !self.ended, !self.failed, self.player.currentItem != nil else {
                    call.reject("invalid_sleep_timer"); return
                }
                self.setSleepTimer(timer)
            case "speed":
                guard let value = call.getDouble("speed"), [0.8, 1, 1.2, 1.5].contains(value) else { call.reject("invalid_speed"); return }
                self.speed = value
                if self.wantsPlayback && !self.interrupted { self.player.rate = Float(self.speed) }
            default: call.reject("invalid_command"); return
            }
            self.publish()
            call.resolve(self.payload())
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard self.onSite else { call.reject("unavailable"); return }
            self.stopPlayback()
            call.resolve()
        }
    }

    @objc func clearSaved(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let page = self.bridge?.webView?.url
            guard self.onSite || (page?.scheme == "capacitor" && page?.host == "localhost") else {
                call.reject("unavailable"); return
            }
            self.stopPlayback()
            for key in self.preferences.dictionaryRepresentation().keys where key.hasPrefix("study-listening.position.") {
                self.preferences.removeObject(forKey: key)
            }
            call.resolve()
        }
    }

    private func seek(_ seconds: Double, completion: (([String: Any]) -> Void)? = nil) {
        guard !ended, !failed else { return }
        let time = CMTime(seconds: min(max(0, duration - 0.1), max(0, seconds)), preferredTimescale: 600)
        seekGeneration += 1
        let generation = seekGeneration
        removeSleepBoundary()
        player.seek(to: time, toleranceBefore: .zero, toleranceAfter: .zero) { [weak self] finished in
            DispatchQueue.main.async {
                guard let self = self else { return }
                if self.seekGeneration == generation {
                    if self.sleepMode == .chapter { self.armSleepBoundary() }
                    if finished { self.flush(); self.publish() }
                }
                completion?(self.payload())
            }
        }
    }

    private func setSleepTimer(_ mode: ListeningSleepTimer) {
        clearSleepTimer()
        sleepMode = mode
        if let interval = mode.interval {
            let timer = Timer(timeInterval: interval, repeats: false) { [weak self] timer in
                guard let self = self, self.sleepCountdown === timer else { return }
                self.finishSleepTimer()
            }
            sleepCountdown = timer
            RunLoop.main.add(timer, forMode: .common)
        } else if mode == .chapter {
            armSleepBoundary()
        }
    }

    private func armSleepBoundary() {
        removeSleepBoundary()
        let end = ListeningSleepTimer.chapterEnd(elapsed: elapsed, chapters: chapters, duration: duration)
        sleepEnd = end
        // Natural completion handles the last question (including the free sample).
        guard end < duration else { return }
        let time = CMTime(seconds: end, preferredTimescale: 600)
        sleepBoundary = player.addBoundaryTimeObserver(forTimes: [NSValue(time: time)], queue: .main) { [weak self] in
            guard let self = self, self.sleepEnd == end, self.elapsed >= end - 0.01 else { return }
            self.finishSleepTimer()
        }
    }

    private func removeSleepBoundary() {
        if let observer = sleepBoundary { player.removeTimeObserver(observer) }
        sleepBoundary = nil
        sleepEnd = nil
    }

    private func clearSleepTimer() {
        sleepCountdown?.invalidate()
        sleepCountdown = nil
        removeSleepBoundary()
        sleepMode = .off
    }

    private func finishSleepTimer() {
        clearSleepTimer()
        pause()
    }

    private func execute(_ command: ListeningRemoteCommand) {
        switch command.action(elapsed: elapsed, chapters: chapters, wantsPlayback: wantsPlayback) {
        case .play: play()
        case .pause: pause()
        case .seek(let seconds): seek(seconds)
        case nil: break
        }
    }

    private func play() {
        guard online, !ended, !failed, !interrupted, player.currentItem != nil else { return }
        do {
            try session.setCategory(.playback, mode: .spokenAudio)
            try session.setActive(true)
            ownsSession = true
            wantsPlayback = true
            Self.playing = true
            player.playImmediately(atRate: Float(speed))
            if healthTimer == nil {
                checkHealth()
                healthTimer = Timer.scheduledTimer(withTimeInterval: 30, repeats: true) { [weak self] _ in self?.checkHealth() }
            }
        } catch { failPlayback() }
        publish()
    }

    private func pause() {
        wantsPlayback = false
        Self.playing = false
        player.pause()
        healthTimer?.invalidate()
        healthTimer = nil
        healthCheck?.cancel()
        healthCheck = nil
        if ownsSession {
            try? session.setActive(false, options: .notifyOthersOnDeactivation)
            ownsSession = false
        }
        flush()
        publish()
    }

    private func stopPlayback() {
        seekGeneration += 1
        clearSleepTimer()
        pause()
        player.replaceCurrentItem(with: nil)
        itemStatus = nil
        episodeId = nil
        ended = false
        failed = false
        MPNowPlayingInfoCenter.default().nowPlayingInfo = nil
        publish()
    }

    private func failPlayback() {
        clearSleepTimer()
        failed = true
        pause()
    }

    private func networkChanged(_ connected: Bool) {
        online = connected
        if !online && wantsPlayback { failPlayback() }
        else { publish() }
    }

    private func checkHealth() {
        #if IOS104_SIM && DEBUG && targetEnvironment(simulator)
        if Ios104Simulation.isActive { return }
        #endif
        guard healthCheck == nil, let url = URL(string: "https://www.kakomon-ai.jp/api/mobile/study-features") else { return }
        let id = episodeId
        var request = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 5)
        request.httpShouldHandleCookies = false
        healthCheck = URLSession.shared.dataTask(with: request) { [weak self] data, response, error in
            DispatchQueue.main.async {
                guard let self = self, self.episodeId == id, self.wantsPlayback,
                      (error as? URLError)?.code != .cancelled else { return }
                self.healthCheck = nil
                guard (response as? HTTPURLResponse)?.statusCode == 200, let data = data,
                      let flags = (try? JSONSerialization.jsonObject(with: data)) as? [String: Bool] else { return }
                if flags["listening"] != true { self.stopPlayback() }
            }
        }
        healthCheck?.resume()
    }

    #if IOS104_SIM && DEBUG && targetEnvironment(simulator)
    func simulateNetworkChange(_ connected: Bool) {
        if Ios104Simulation.isFixture(bridge?.webView?.url) { networkChanged(connected) }
    }
    #endif

    @objc private func interruption(_ notification: Notification) {
        let info = notification.userInfo
        DispatchQueue.main.async {
            guard self.episodeId != nil, let raw = info?[AVAudioSessionInterruptionTypeKey] as? UInt,
                  let kind = AVAudioSession.InterruptionType(rawValue: raw) else { return }
            if kind == .began {
                self.interrupted = true
                self.player.pause()
                self.flush()
                self.publish()
            } else {
                self.interrupted = false
                let options = AVAudioSession.InterruptionOptions(rawValue: info?[AVAudioSessionInterruptionOptionKey] as? UInt ?? 0)
                if self.wantsPlayback && options.contains(.shouldResume) { self.play() }
                else { self.pause() }
            }
        }
    }

    @objc private func routeChange(_ notification: Notification) {
        guard notification.userInfo?[AVAudioSessionRouteChangeReasonKey] as? UInt ==
                AVAudioSession.RouteChangeReason.oldDeviceUnavailable.rawValue else { return }
        DispatchQueue.main.async { if self.wantsPlayback { self.pause() } }
    }

    @objc private func itemEnded(_ notification: Notification) {
        DispatchQueue.main.async {
            guard let item = notification.object as? AVPlayerItem, item === self.player.currentItem else { return }
            self.ended = true
            self.clearSleepTimer()
            self.pause()
        }
    }

    @objc private func itemFailed(_ notification: Notification) {
        DispatchQueue.main.async {
            guard let item = notification.object as? AVPlayerItem, item === self.player.currentItem else { return }
            self.failPlayback()
        }
    }

    @objc private func flush() {
        if let id = episodeId { preferences.set(ended ? duration : elapsed, forKey: progressKey(id)) }
    }

    @objc private func cancelOpenedDayReminder() {
        let center = UNUserNotificationCenter.current()
        center.getPendingNotificationRequests { requests in
            guard let reminder = requests.first(where: { $0.identifier == "11999" }),
                  let date = (reminder.trigger as? UNTimeIntervalNotificationTrigger)?.nextTriggerDate(),
                  Calendar.current.isDateInToday(date) else { return }
            center.removePendingNotificationRequests(withIdentifiers: [reminder.identifier])
        }
    }

    private func tick() {
        guard episodeId != nil else { return }
        if let end = sleepEnd, end < duration, elapsed >= end {
            finishSleepTimer()
            return
        }
        let bucket = Int(elapsed) / 3
        if player.timeControlStatus == .playing, lastSave != bucket { lastSave = bucket; flush() }
        publish()
    }

    private func publish() {
        let commands = MPRemoteCommandCenter.shared()
        let playable = episodeId != nil && !ended && !failed
        commands.playCommand.isEnabled = playable
        commands.pauseCommand.isEnabled = playable
        commands.togglePlayPauseCommand.isEnabled = playable
        commands.skipBackwardCommand.isEnabled = playable
        commands.nextTrackCommand.isEnabled = playable &&
            ListeningRemoteCommand.next.action(elapsed: elapsed, chapters: chapters, wantsPlayback: wantsPlayback) != nil
        if episodeId != nil {
            MPNowPlayingInfoCenter.default().nowPlayingInfo = [
                MPMediaItemPropertyTitle: title, MPMediaItemPropertyAlbumTitle: edition,
                MPMediaItemPropertyPlaybackDuration: duration, MPNowPlayingInfoPropertyElapsedPlaybackTime: elapsed,
                MPNowPlayingInfoPropertyPlaybackRate: player.timeControlStatus == .playing ? speed : 0,
            ]
        }
        if onSite { notifyListeners("change", data: payload()) }
    }

    private func installRemoteCommands() {
        guard remoteTargets.isEmpty else { return }
        let commands = MPRemoteCommandCenter.shared()
        commands.skipBackwardCommand.preferredIntervals = [15]
        add(commands.playCommand, .play)
        add(commands.pauseCommand, .pause)
        add(commands.togglePlayPauseCommand, .toggle)
        add(commands.skipBackwardCommand, .skipBackward)
        add(commands.nextTrackCommand, .next)
    }

    private func add(_ command: MPRemoteCommand, _ behavior: ListeningRemoteCommand) {
        let target = command.addTarget { [weak self] _ in
            guard let self = self else { return .commandFailed }
            DispatchQueue.main.async { self.execute(behavior); self.publish() }
            return .success
        }
        remoteTargets.append((command, target))
    }
}
