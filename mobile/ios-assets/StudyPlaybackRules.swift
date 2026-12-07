import Foundation

enum ListeningRemoteAction: Equatable {
    case play, pause, seek(Double)
}

enum ListeningRemoteCommand {
    case play, pause, toggle, skipBackward, next

    func action(elapsed: Double, chapters: [Double], wantsPlayback: Bool) -> ListeningRemoteAction? {
        switch self {
        case .play: return .play
        case .pause: return .pause
        case .toggle: return wantsPlayback ? .pause : .play
        case .skipBackward: return .seek(max(0, elapsed - 15))
        case .next:
            return chapters.first(where: { $0 > elapsed }).map(ListeningRemoteAction.seek)
        }
    }
}

func practiceAdDailySlot(now: Date, installed: Date?, displayed: [Date], lastReview: Date?) -> Bool {
    var calendar = Calendar(identifier: .gregorian)
    calendar.timeZone = TimeZone(secondsFromGMT: 9 * 3600)!
    guard let installed = installed, calendar.startOfDay(for: installed) < calendar.startOfDay(for: now) else { return false }
    if let review = lastReview, calendar.isDate(review, inSameDayAs: now) { return false }
    return !displayed.contains { calendar.isDate($0, inSameDayAs: now) }
}

enum ListeningSleepTimer: String {
    case off, chapter
    case fifteen = "15", thirty = "30", sixty = "60"

    var interval: TimeInterval? {
        guard let minutes = Double(rawValue) else { return nil }
        return minutes * 60
    }

    static func chapterEnd(elapsed: Double, chapters: [Double], duration: Double) -> Double {
        // The introduction is part of the first question in the player UI.
        chapters.dropFirst().first { $0 > elapsed } ?? duration
    }
}
