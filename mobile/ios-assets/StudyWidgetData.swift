import Foundation

struct StudyWidgetData: Codable, Equatable {
    static let group = "group.jp.kakomon-ai.app"
    static let kind = "KakomonStudyWidget"

    let examDate: String
    let startDate: String
    let day: String
    let weekdays: [Int]
    let remainingAtStart: Int
    let remaining: Int
    let done: Int

    static var file: URL? {
        FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: group)?
            .appendingPathComponent("study-widget.json")
    }

    static var calendar: Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(secondsFromGMT: 9 * 60 * 60)!
        return calendar
    }

    private static func date(_ day: String) -> Date? {
        let format = DateFormatter()
        format.calendar = calendar
        format.timeZone = calendar.timeZone
        format.locale = Locale(identifier: "en_US_POSIX")
        format.dateFormat = "yyyy-MM-dd"
        guard let date = format.date(from: day), format.string(from: date) == day else { return nil }
        return date
    }

    var isValid: Bool {
        [examDate, startDate, day].allSatisfy { Self.date($0) != nil } &&
            !weekdays.isEmpty && Set(weekdays).count == weekdays.count &&
            weekdays.allSatisfy { (0...6).contains($0) } &&
            [remainingAtStart, remaining, done].allSatisfy { (0...250_000).contains($0) }
    }

    func progress(on date: Date) -> (days: Int, goal: Int, done: Int)? {
        let calendar = Self.calendar
        let today = calendar.startOfDay(for: date)
        guard let exam = Self.date(examDate), let saved = Self.date(day), let start = Self.date(startDate),
              today >= saved, today <= exam else { return nil }
        let days = calendar.dateComponents([.day], from: today, to: exam).day ?? 0
        let trainingDays = max(0, calendar.dateComponents([.day], from: max(today, start), to: exam).day ?? 0)
        let weekday = calendar.component(.weekday, from: today) - 1
        let extra = (0..<(trainingDays % 7)).filter { weekdays.contains((weekday + $0) % 7) }.count
        let slots = trainingDays / 7 * weekdays.count + extra
        let pending = today == saved ? remainingAtStart : remaining
        let goal = today >= start && weekdays.contains(weekday) && slots > 0 ? (pending + slots - 1) / slots : 0
        return (days, goal, today == saved ? done : 0)
    }
}
