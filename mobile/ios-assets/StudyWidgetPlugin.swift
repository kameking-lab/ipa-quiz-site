import Capacitor
import Foundation
import WidgetKit

@objc(StudyWidgetPlugin)
public final class StudyWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "StudyWidgetPlugin"
    public let jsName = "StudyWidget"
    public let pluginMethods: [CAPPluginMethod] = [CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise)]

    @objc func update(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            let page = self.bridge?.webView?.url
            let online = page?.scheme == "https" && page?.host == "www.kakomon-ai.jp" && page?.port == nil
            let local = page?.scheme == "capacitor" && page?.host == "localhost"
            guard online || local else { call.reject("widget_unavailable"); return }
            let object = call.getObject("snapshot")
            guard let file = StudyWidgetData.file else {
                if object == nil { call.resolve() }
                else { call.reject("widget_unavailable") }
                return
            }
            do {
                if let object {
                    let bytes = try JSONSerialization.data(withJSONObject: object)
                    guard bytes.count <= 2048, let snapshot = try? JSONDecoder().decode(StudyWidgetData.self, from: bytes),
                          snapshot.isValid else { call.reject("invalid_widget_snapshot"); return }
                    let previous = (try? Data(contentsOf: file)).flatMap { try? JSONDecoder().decode(StudyWidgetData.self, from: $0) }
                    if previous != snapshot {
                        try JSONEncoder().encode(snapshot).write(to: file, options: .atomic)
                        WidgetCenter.shared.reloadTimelines(ofKind: StudyWidgetData.kind)
                    }
                } else if FileManager.default.fileExists(atPath: file.path) {
                    try FileManager.default.removeItem(at: file)
                    WidgetCenter.shared.reloadTimelines(ofKind: StudyWidgetData.kind)
                }
                call.resolve()
            } catch { call.reject("widget_write_failed") }
        }
    }
}
