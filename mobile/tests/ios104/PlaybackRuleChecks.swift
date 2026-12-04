import Foundation

@main
enum PlaybackRuleChecks {
    static func main() {
        let chapters: [Double] = [5, 27, 62]
        func action(_ command: ListeningRemoteCommand, _ seconds: Double, _ playing: Bool = false) -> ListeningRemoteAction? {
            command.action(elapsed: seconds, chapters: chapters, wantsPlayback: playing)
        }
        precondition(action(.play, 10) == .play)
        precondition(action(.pause, 10, true) == .pause)
        precondition(action(.toggle, 10, true) == .pause && action(.toggle, 10) == .play)
        precondition(action(.skipBackward, 22) == .seek(7) && action(.skipBackward, 2) == .seek(0))
        precondition(action(.next, 26.9) == .seek(27) && action(.next, 27) == .seek(62))
        precondition(action(.next, 65) == nil)

        let parse = ISO8601DateFormatter()
        let installed = parse.date(from: "2026-12-05T10:00:00+09:00")!
        let end = parse.date(from: "2026-12-05T23:59:59+09:00")!
        let nextDay = parse.date(from: "2026-12-06T00:00:01+09:00")!
        let later = nextDay.addingTimeInterval(3600)
        precondition(!practiceAdDailySlot(now: end, installed: installed, displayed: [], lastReview: nil))
        precondition(practiceAdDailySlot(now: nextDay, installed: installed, displayed: [], lastReview: end))
        precondition(!practiceAdDailySlot(now: later, installed: installed, displayed: [nextDay], lastReview: nil))
        precondition(!practiceAdDailySlot(now: later, installed: installed, displayed: [], lastReview: nextDay))
        print("Remote-playback and daily-ad rules passed")
    }
}
