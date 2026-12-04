#if canImport(GoogleMobileAds) && canImport(UserMessagingPlatform)
import AppTrackingTransparency
import Capacitor
import GoogleMobileAds
import StoreKit
import UIKit
import UserMessagingPlatform
import WebKit

@objc(NativeBannerAds)
public final class NativeBannerAds: CAPPlugin, CAPBridgedPlugin, BannerViewDelegate, FullScreenContentDelegate {
    public let identifier = "NativeBannerAds"
    public let jsName = "KakomonBannerAds"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "config", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "prepareBanner", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "showBanner", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "hideBanner", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "preloadInterstitial", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "interstitialReady", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "showInterstitial", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "cancelInterstitial", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "privacyOptions", returnType: CAPPluginReturnPromise)
    ]

    private static let excludedSegments: Set<String> = [
        "quiz", "q", "billing", "auth", "login", "account", "member", "members", "membership",
        "settings", "limit", "quota", "error", "404", "500"
    ]
    private static var sdkStart: Task<Bool, Never>?
    private var generation = 0
    private var readyGeneration: Int?
    private var preparing = false
    private var consentUpdated = false
    private var privacyOptionsOpen = false
    private var productId: String?
    private var transactionUpdates: Task<Void, Never>?
    private var urlObservation: NSKeyValueObservation?
    private var loadingObservation: NSKeyValueObservation?
    private var backgroundObserver: NSObjectProtocol?
    private var banner: BannerView?
    private var bannerReceived = false
    private var bannerTracking: ATTrackingManager.AuthorizationStatus?
    private var bannerSuspendedAt: TimeInterval?
    private var approvedBannerPath: String?
    private let launchedAt = ProcessInfo.processInfo.systemUptime
    private let breakFrequency = PracticeBreakFrequency()
    private var interstitialGeneration = 0
    private var loadingInterstitial = false
    private var blockedUntil: TimeInterval = 0
    private struct CachedInterstitial {
        let ad: InterstitialAd
        let loadedAt: TimeInterval
        let tracking: ATTrackingManager.AuthorizationStatus
        let productId: String
    }
    private struct Presentation {
        let ad: InterstitialAd
        let call: CAPPluginCall
        var didPresent = false
    }
    private var cachedInterstitial: CachedInterstitial?
    private var presentation: Presentation?

    static var configured: Bool {
        Bundle.main.object(forInfoDictionaryKey: "KakomonAdsEnabled") as? Bool == true &&
            !ASCCaptureGate.isActive && !bannerId.isEmpty
    }

    private static var bannerId: String {
        Bundle.main.object(forInfoDictionaryKey: "KakomonAdMobBannerID") as? String ?? ""
    }

    private static var interstitialId: String? {
        guard let id = Bundle.main.object(forInfoDictionaryKey: "KakomonAdMobInterstitialID") as? String,
              !id.isEmpty else { return nil }
        #if DEBUG
        return "ca-app-pub-3940256099942544/4411468910"
        #else
        return id
        #endif
    }

    private var host: QualificationBridgeViewController? { bridge?.viewController as? QualificationBridgeViewController }

    private var trustedPage: Bool {
        guard let url = bridge?.webView?.url else { return false }
        return url.scheme == "https" && url.host == "www.kakomon-ai.jp" && url.port == nil
    }

    @MainActor private var eligibleBannerPath: String? {
        guard Self.configured, trustedPage, UIApplication.shared.applicationState == .active,
              let host = host, host.viewIfLoaded?.window != nil, host.presentedViewController == nil,
              let web = bridge?.webView, !web.isLoading, let path = web.url?.path,
              path.lowercased().split(separator: "/").allSatisfy({ !Self.excludedSegments.contains(String($0)) }) else { return nil }
        return path
    }

    @MainActor private var placementAllowed: Bool {
        guard let path = eligibleBannerPath else { return false }
        return path == approvedBannerPath
    }

    @MainActor private func siteAllowsBanner() async -> Bool {
        guard let path = eligibleBannerPath, let web = bridge?.webView else { return false }
        let script = """
        !!document.querySelector('[data-native-banner-page]') &&
        !document.querySelector('meta[name="robots"][content*="noindex"], [data-native-banner-exclude], dialog[open]')
        """
        guard (try? await web.evaluateJavaScript(script)) as? Bool == true, eligibleBannerPath == path else { return false }
        approvedBannerPath = path
        return true
    }

    public override func load() {
        breakFrequency.rememberInstall(at: Date())
        urlObservation = bridge?.webView?.observe(\.url, options: [.old, .new]) { [weak self] _, change in
            guard (change.oldValue ?? nil)?.path != (change.newValue ?? nil)?.path ||
                (change.oldValue ?? nil)?.host != (change.newValue ?? nil)?.host else { return }
            DispatchQueue.main.async {
                guard let self = self else { return }
                if self.trustedPage { self.suspendBanner() } else { self.removeBanner() }
                self.clearInterstitial()
            }
        }
        loadingObservation = bridge?.webView?.observe(\.isLoading, options: .new) { [weak self] _, change in
            if change.newValue == true { DispatchQueue.main.async { self?.removeBanner(); self?.clearInterstitial() } }
        }
        backgroundObserver = NotificationCenter.default.addObserver(forName: UIApplication.didEnterBackgroundNotification,
            object: nil, queue: .main) { [weak self] _ in
            DispatchQueue.main.async { self?.removeBanner(); self?.clearInterstitial() }
        }
    }

    deinit {
        transactionUpdates?.cancel()
        if let observer = backgroundObserver { NotificationCenter.default.removeObserver(observer) }
    }

    @MainActor private func removeBanner() {
        suspendBanner()
        banner?.delegate = nil
        banner = nil
        bannerReceived = false
        bannerTracking = nil
        bannerSuspendedAt = nil
    }

    @MainActor private func suspendBanner() {
        generation += 1
        readyGeneration = nil
        approvedBannerPath = nil
        if banner != nil && bannerSuspendedAt == nil { bannerSuspendedAt = ProcessInfo.processInfo.systemUptime }
        host?.removeAdPanel()
    }

    @MainActor private func deviceHasAccess(_ productId: String) async -> Bool {
        for await result in StoreKit.Transaction.currentEntitlements {
            switch result {
            case .verified(let transaction), .unverified(let transaction, _):
                if transaction.productID == productId { return true }
            }
        }
        return false
    }

    @MainActor private func watchPurchases(_ productId: String) {
        self.productId = productId
        guard transactionUpdates == nil else { return }
        transactionUpdates = Task { [weak self] in
            for await result in StoreKit.Transaction.updates {
                guard let self = self else { return }
                switch result {
                case .verified(let transaction), .unverified(let transaction, _):
                    if transaction.productID == self.productId {
                        self.removeBanner()
                        self.clearInterstitial(pause: true)
                    }
                }
            }
        }
    }

    @objc func config(_ call: CAPPluginCall) {
        Task { @MainActor in
            let enabled = Self.configured && trustedPage
            call.resolve([
                "enabled": enabled,
                "interstitialEnabled": enabled && Self.interstitialId != nil,
                "siteBannerPages": true,
                "privacyOptionsRequired": enabled && ConsentInformation.shared.privacyOptionsRequirementStatus == .required
            ])
        }
    }

    @objc func prepareBanner(_ call: CAPPluginCall) {
        Task { @MainActor in
            var result: [String: Any] = ["consent": false]
            defer { call.resolve(result) }
            guard eligibleBannerPath != nil, !preparing, !privacyOptionsOpen, let host = host,
                  let productId = call.getString("productId"), !productId.isEmpty else { return }
            preparing = true
            defer { preparing = false }
            let attempt = generation
            watchPurchases(productId)
            guard await siteAllowsBanner(), !(await deviceHasAccess(productId)), attempt == generation, placementAllowed else { return }
            do {
                if !consentUpdated {
                    try await ConsentInformation.shared.requestConsentInfoUpdate(with: RequestParameters())
                    guard attempt == generation, placementAllowed else { return }
                    try await ConsentForm.loadAndPresentIfRequired(from: host)
                    consentUpdated = true
                }
            } catch { return }
            guard attempt == generation, placementAllowed, ConsentInformation.shared.canRequestAds else { return }
            if ATTrackingManager.trackingAuthorizationStatus == .notDetermined {
                _ = await ATTrackingManager.requestTrackingAuthorization()
            }
            guard attempt == generation, await siteAllowsBanner(), attempt == generation else { return }
            switch ATTrackingManager.trackingAuthorizationStatus {
            case .authorized: result = ["consent": true, "tracking": "authorized"]
            case .denied: result = ["consent": true, "tracking": "denied"]
            default: return
            }
            readyGeneration = attempt
        }
    }

    @objc func showBanner(_ call: CAPPluginCall) {
        Task { @MainActor in
            defer { call.resolve() }
            let attempt = generation
            let initialTracking = ATTrackingManager.trackingAuthorizationStatus
            let personalized = initialTracking == .authorized
            guard readyGeneration == attempt, placementAllowed, !privacyOptionsOpen,
                  ConsentInformation.shared.canRequestAds, let productId = productId,
                  initialTracking == .authorized || initialTracking == .denied,
                  call.getString("mode") == (personalized ? "personalized" : "nonPersonalized"),
                  !(await deviceHasAccess(productId)), attempt == generation, await siteAllowsBanner(), attempt == generation,
                  ATTrackingManager.trackingAuthorizationStatus == initialTracking else { return }
            readyGeneration = nil
            if let cached = banner, bannerTracking == initialTracking,
               bannerSuspendedAt.map({ ProcessInfo.processInfo.systemUptime - $0 < 20 }) ?? true {
                bannerSuspendedAt = nil
                if bannerReceived { host?.showAdPanel(cached) }
                return
            }
            // Discard an expired or consent-mismatched response without changing the current placement.
            banner?.delegate = nil
            banner = nil
            bannerReceived = false
            let sdk = MobileAds.shared
            sdk.requestConfiguration.maxAdContentRating = GADMaxAdContentRating.general
            sdk.requestConfiguration.setPublisherFirstPartyIDEnabled(false)
            sdk.requestConfiguration.publisherPrivacyPersonalizationState = personalized ? .default : .disabled
            if Self.sdkStart == nil {
                sdk.disableMediationInitialization()
                Self.sdkStart = Task { @MainActor [weak self] in
                    guard let self = self, attempt == self.generation, self.placementAllowed,
                          ATTrackingManager.trackingAuthorizationStatus == initialTracking,
                          ConsentInformation.shared.canRequestAds else {
                        Self.sdkStart = nil
                        return false
                    }
                    _ = await sdk.start()
                    return true
                }
            }
            guard let sdkStart = Self.sdkStart, await sdkStart.value,
                  attempt == generation, placementAllowed, ConsentInformation.shared.canRequestAds,
                  ATTrackingManager.trackingAuthorizationStatus == initialTracking, let host = host,
                  host.view.bounds.width >= 320 else { return }
            let view = BannerView(adSize: AdSizeBanner)
            view.adUnitID = Self.bannerId
            view.rootViewController = host
            view.delegate = self
            banner = view
            bannerTracking = initialTracking
            bannerSuspendedAt = nil
            view.load(adRequest(personalized: personalized))
        }
    }

    @MainActor private func adRequest(personalized: Bool) -> Request {
        let request = Request()
        if !personalized {
            let extras = Extras()
            extras.additionalParameters = ["npa": "1"]
            request.register(extras)
        }
        return request
    }

    @MainActor private var interstitialHost: QualificationBridgeViewController? {
        guard Self.configured, Self.interstitialId != nil, trustedPage, consentUpdated,
              !StudyListening.blocksInterstitial,
              !preparing, !privacyOptionsOpen, ConsentInformation.shared.canRequestAds,
              UIApplication.shared.applicationState == .active, bridge?.webView?.isLoading == false,
              let path = bridge?.webView?.url?.path, ["/quiz", "/quiz/today", "/quiz/stream"].contains(path),
              let host = host, host.viewIfLoaded?.window?.windowScene?.activationState == .foregroundActive,
              host.presentedViewController == nil, presentation == nil,
              ProcessInfo.processInfo.systemUptime >= blockedUntil else { return nil }
        return host
    }

    @MainActor private func clearInterstitial(pause: Bool = false) {
        interstitialGeneration += 1
        cachedInterstitial = nil
        if pause { blockedUntil = ProcessInfo.processInfo.systemUptime + 300 }
    }

    @MainActor private func readyInterstitial(productId: String) -> CachedInterstitial? {
        let uptime = ProcessInfo.processInfo.systemUptime
        guard interstitialHost != nil, uptime - launchedAt >= 60, breakFrequency.canShow(at: Date()),
              let cached = cachedInterstitial, cached.productId == productId,
              cached.tracking == ATTrackingManager.trackingAuthorizationStatus,
              uptime - cached.loadedAt < 3600 else { return nil }
        return cached
    }

    @objc func preloadInterstitial(_ call: CAPPluginCall) {
        Task { @MainActor in
            var loaded = false
            defer { call.resolve(["loaded": loaded]) }
            let tracking = ATTrackingManager.trackingAuthorizationStatus
            guard interstitialHost != nil, !loadingInterstitial, breakFrequency.hasDailySlot(at: Date()),
                  let id = Self.interstitialId, let productId = call.getString("productId"), !productId.isEmpty,
                  tracking == .authorized || tracking == .denied,
                  let sdkStart = Self.sdkStart else { return }
            if let cached = cachedInterstitial, cached.productId == productId, cached.tracking == tracking,
               ProcessInfo.processInfo.systemUptime - cached.loadedAt < 3600 { loaded = true; return }
            loadingInterstitial = true
            defer { loadingInterstitial = false }
            let attempt = interstitialGeneration
            watchPurchases(productId)
            guard !(await deviceHasAccess(productId)), await sdkStart.value,
                  attempt == interstitialGeneration, interstitialHost != nil,
                  tracking == ATTrackingManager.trackingAuthorizationStatus else { return }
            let personalized = tracking == .authorized
            MobileAds.shared.requestConfiguration.publisherPrivacyPersonalizationState = personalized ? .default : .disabled
            guard let ad = try? await InterstitialAd.load(with: id, request: adRequest(personalized: personalized)),
                  attempt == interstitialGeneration, interstitialHost != nil,
                  tracking == ATTrackingManager.trackingAuthorizationStatus else { return }
            cachedInterstitial = CachedInterstitial(ad: ad, loadedAt: ProcessInfo.processInfo.systemUptime,
                                                    tracking: tracking, productId: productId)
            loaded = true
        }
    }

    @objc func interstitialReady(_ call: CAPPluginCall) {
        Task { @MainActor in
            let ready = call.getString("productId").flatMap { readyInterstitial(productId: $0) } != nil
            call.resolve(["ready": ready])
        }
    }

    @objc func showInterstitial(_ call: CAPPluginCall) {
        Task { @MainActor in
            let attempt = interstitialGeneration
            guard let productId = call.getString("productId"), readyInterstitial(productId: productId) != nil,
                  !(await deviceHasAccess(productId)), attempt == interstitialGeneration,
                  let cached = readyInterstitial(productId: productId), let host = interstitialHost else {
                call.resolve(["dismissed": false]); return
            }
            cachedInterstitial = nil
            do { try cached.ad.canPresent(from: host) }
            catch { call.resolve(["dismissed": false]); return }
            presentation = Presentation(ad: cached.ad, call: call)
            cached.ad.fullScreenContentDelegate = self
            cached.ad.present(from: host)
        }
    }

    @objc func cancelInterstitial(_ call: CAPPluginCall) {
        Task { @MainActor in
            clearInterstitial(pause: call.getBool("pause") == true)
            call.resolve()
        }
    }

    @MainActor public func adWillPresentFullScreenContent(_ ad: FullScreenPresentingAd) {
        guard let ad = ad as? InterstitialAd, ad === presentation?.ad, presentation?.didPresent == false else { return }
        presentation?.didPresent = true
        breakFrequency.recordDisplay(at: Date())
    }

    @MainActor public func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        finishInterstitial(ad, dismissed: true)
    }

    @MainActor public func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        finishInterstitial(ad, dismissed: false)
    }

    @MainActor private func finishInterstitial(_ ad: FullScreenPresentingAd, dismissed: Bool) {
        guard let active = presentation, let finished = ad as? InterstitialAd, finished === active.ad else { return }
        presentation = nil
        let displayed = dismissed && active.didPresent
        active.call.resolve(["dismissed": displayed, "showPlanHint": displayed && breakFrequency.takeHint(at: Date())])
    }

    @objc func hideBanner(_ call: CAPPluginCall) {
        Task { @MainActor in
            if call.getBool("retain") == true && trustedPage { suspendBanner() } else { removeBanner() }
            call.resolve()
        }
    }

    @objc func privacyOptions(_ call: CAPPluginCall) {
        Task { @MainActor in
            defer { call.resolve() }
            guard Self.configured, trustedPage, !preparing, !privacyOptionsOpen,
                  UIApplication.shared.applicationState == .active,
                  let host = host, host.presentedViewController == nil,
                  ConsentInformation.shared.privacyOptionsRequirementStatus == .required else { return }
            privacyOptionsOpen = true
            defer { privacyOptionsOpen = false }
            removeBanner()
            clearInterstitial()
            do { try await ConsentForm.presentPrivacyOptionsForm(from: host) }
            catch { consentUpdated = false }
        }
    }

    @MainActor public func bannerViewDidReceiveAd(_ bannerView: BannerView) {
        guard bannerView === banner else { return }
        bannerReceived = true
        let attempt = generation
        Task { @MainActor in
            guard bannerView === banner, bannerSuspendedAt == nil, placementAllowed,
                  ConsentInformation.shared.canRequestAds, bannerTracking == ATTrackingManager.trackingAuthorizationStatus,
                  await siteAllowsBanner(), attempt == generation, bannerView === banner else { return }
            host?.showAdPanel(bannerView)
        }
    }

    @MainActor public func bannerView(_ bannerView: BannerView, didFailToReceiveAdWithError error: Error) {
        if bannerView === banner { removeBanner() }
    }
}

private struct PracticeBreakFrequency {
    private let defaults = UserDefaults.standard
    private let displayKey = "practice-interstitial.displays"
    private let hintKey = "practice-interstitial.plan-hint"
    private let installKey = "study-review.first-use"
    private let reviewKey = "study-review.last-request"
    private let calendar: Calendar = {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(secondsFromGMT: 9 * 3600)!
        return calendar
    }()

    private var displays: [Date] { defaults.array(forKey: displayKey) as? [Date] ?? [] }

    func rememberInstall(at now: Date) {
        if defaults.object(forKey: installKey) == nil { defaults.set(now, forKey: installKey) }
    }

    func hasDailySlot(at now: Date) -> Bool {
        guard let first = defaults.object(forKey: installKey) as? Date,
              calendar.startOfDay(for: first) < calendar.startOfDay(for: now) else { return false }
        if let review = defaults.object(forKey: reviewKey) as? Date, calendar.isDate(review, inSameDayAs: now) { return false }
        return !displays.contains { calendar.isDate($0, inSameDayAs: now) }
    }

    func canShow(at now: Date) -> Bool {
        hasDailySlot(at: now)
    }

    func recordDisplay(at now: Date) {
        let today = displays.filter { calendar.isDate($0, inSameDayAs: now) }
        defaults.set(today + [now], forKey: displayKey)
    }

    func takeHint(at now: Date) -> Bool {
        if let last = defaults.object(forKey: hintKey) as? Date,
           last > now || calendar.isDate(last, inSameDayAs: now) { return false }
        defaults.set(now, forKey: hintKey)
        return true
    }
}
#endif
