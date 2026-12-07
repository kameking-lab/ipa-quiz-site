import Foundation
import SwiftUI
import WidgetKit

private struct StudyEntry: TimelineEntry {
    let date: Date
    let snapshot: StudyWidgetData?
}

private struct StudyTimeline: TimelineProvider {
    func placeholder(in context: Context) -> StudyEntry {
        StudyEntry(date: Date(), snapshot: nil)
    }

    func getSnapshot(in context: Context, completion: @escaping (StudyEntry) -> Void) {
        completion(StudyEntry(date: Date(), snapshot: read()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<StudyEntry>) -> Void) {
        let now = Date()
        let snapshot = read()
        let calendar = StudyWidgetData.calendar
        let midnight = calendar.startOfDay(for: now)
        let dates = [now] + (1...7).compactMap { calendar.date(byAdding: .day, value: $0, to: midnight) }
        completion(Timeline(entries: dates.map { StudyEntry(date: $0, snapshot: snapshot) }, policy: .atEnd))
    }

    private func read() -> StudyWidgetData? {
        guard let file = StudyWidgetData.file, let data = try? Data(contentsOf: file),
              let snapshot = try? JSONDecoder().decode(StudyWidgetData.self, from: data), snapshot.isValid else { return nil }
        return snapshot
    }
}

private struct StudyWidgetView: View {
    @Environment(\.widgetFamily) private var family
    let entry: StudyEntry

    private let background = Color(red: 0.97, green: 0.94, blue: 0.89)
    private let ink = Color(red: 0.21, green: 0.13, blue: 0.09)

    var body: some View {
        if #available(iOSApplicationExtension 17.0, *) {
            content.containerBackground(for: .widget) { background }
        } else {
            content.padding(14).background(background)
        }
    }

    private var content: some View {
        let progress = entry.snapshot?.progress(on: entry.date)
        return VStack(alignment: .leading, spacing: 6) {
            Label("過去問AI", systemImage: "book.closed").font(.caption.bold())
            Spacer(minLength: 0)
            if let progress = progress {
                Text(progress.days == 0 ? "今日は試験日" : "試験まであと\(progress.days)日")
                    .font(family == .systemMedium ? .title3.bold() : .headline)
                Text("今日の目標 \(progress.goal)問")
                Text("済み \(progress.done)問")
            } else {
                Text("資格をえらぶ").font(.headline)
                Image(systemName: "arrow.right").accessibilityHidden(true)
            }
            Spacer(minLength: 0)
        }
        .font(.footnote)
        .foregroundStyle(ink)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .minimumScaleFactor(0.65)
        .widgetURL(URL(string: progress == nil ? "kakomonai://study-widget/choose" : "kakomonai://study-widget/plan"))
    }
}

@main
struct KakomonStudyWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: StudyWidgetData.kind, provider: StudyTimeline()) { entry in
            StudyWidgetView(entry: entry)
        }
        .configurationDisplayName("試験までの学習計画")
        .description("試験までの日数と、今日の目標・進み具合を表示します。")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}
