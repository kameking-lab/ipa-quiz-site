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

        precondition(ListeningSleepTimer.fifteen.interval == 900)
        precondition(ListeningSleepTimer.thirty.interval == 1800)
        precondition(ListeningSleepTimer.sixty.interval == 3600)
        precondition(ListeningSleepTimer.off.interval == nil && ListeningSleepTimer.chapter.interval == nil)
        precondition(ListeningSleepTimer(rawValue: "90") == nil)
        precondition(ListeningSleepTimer.chapterEnd(elapsed: 0, chapters: chapters, duration: 90) == 27)
        precondition(ListeningSleepTimer.chapterEnd(elapsed: 6, chapters: chapters, duration: 90) == 27)
        precondition(ListeningSleepTimer.chapterEnd(elapsed: 27, chapters: chapters, duration: 90) == 62)
        precondition(ListeningSleepTimer.chapterEnd(elapsed: 65, chapters: chapters, duration: 90) == 90)

        let parse = ISO8601DateFormatter()
        let installed = parse.date(from: "2026-12-05T10:00:00+09:00")!
        let end = parse.date(from: "2026-12-05T23:59:59+09:00")!
        let nextDay = parse.date(from: "2026-12-06T00:00:01+09:00")!
        let later = nextDay.addingTimeInterval(3600)
        precondition(!practiceAdDailySlot(now: end, installed: installed, displayed: [], lastReview: nil))
        precondition(practiceAdDailySlot(now: nextDay, installed: installed, displayed: [], lastReview: end))
        precondition(!practiceAdDailySlot(now: later, installed: installed, displayed: [nextDay], lastReview: nil))
        precondition(!practiceAdDailySlot(now: later, installed: installed, displayed: [], lastReview: nextDay))
        let schedule = StudyWidgetData(examDate: "2026-12-14", startDate: "2026-12-07", day: "2026-12-07",
            weekdays: [1, 3, 5], remainingAtStart: 9, remaining: 5, done: 4)
        let monday = schedule.progress(on: parse.date(from: "2026-12-07T23:59:59+09:00")!)
        precondition(schedule.isValid && monday?.days == 7 && monday?.goal == 3 && monday?.done == 4)
        let midnight = schedule.progress(on: parse.date(from: "2026-12-08T00:00:00+09:00")!)
        precondition(midnight?.days == 6 && midnight?.goal == 0 && midnight?.done == 0)
        let wednesday = schedule.progress(on: parse.date(from: "2026-12-09T08:00:00+09:00")!)
        precondition(wednesday?.goal == 3 && wednesday?.done == 0)
        precondition(schedule.progress(on: parse.date(from: "2026-12-15T00:00:00+09:00")!) == nil)
        print("Remote playback, sleep timer, daily ads and study widget rules passed")
    }
}
