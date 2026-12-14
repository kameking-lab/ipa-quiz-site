import Capacitor
import Foundation
import Security

@objc(DeviceProtection)
public class DeviceProtection: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "DeviceProtection"
    public let jsName = "DeviceProtection"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getLogin", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "setLogin", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "clearLogin", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "protectFile", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "writeProtected", returnType: CAPPluginReturnPromise)
    ]

    private let secrets = DispatchQueue(label: "jp.kakomon-ai.login")
    private let files = DispatchQueue(label: "jp.kakomon-ai.files", qos: .utility)
    private let manager = FileManager.default
    private enum Failure: Error { case invalid }
    private let login: [String: Any] = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrService as String: "jp.kakomon-ai.app.login",
        kSecAttrAccount as String: "pending-v1",
        kSecAttrSynchronizable as String: false
    ]

    @objc func getLogin(_ call: CAPPluginCall) {
        secrets.async {
            var query = self.login
            query[kSecReturnData as String] = true
            query[kSecMatchLimit as String] = kSecMatchLimitOne
            var result: CFTypeRef?
            let status = SecItemCopyMatching(query as CFDictionary, &result)
            if status == errSecItemNotFound { call.resolve([:]); return }
            guard status == errSecSuccess, let data = result as? Data else {
                call.reject("ログイン情報を読み込めません。")
                return
            }
            // Invalid bytes are a damaged item, distinct from Keychain being locked.
            call.resolve(["value": String(data: data, encoding: .utf8) ?? ""])
        }
    }

    @objc func setLogin(_ call: CAPPluginCall) {
        guard let value = call.getString("value") else { call.reject("ログイン情報がありません。"); return }
        secrets.async {
            let attributes: [String: Any] = [
                kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly,
                kSecValueData as String: Data(value.utf8)
            ]
            var status = SecItemUpdate(self.login as CFDictionary, attributes as CFDictionary)
            if status == errSecItemNotFound {
                let item = self.login.merging(attributes) { _, new in new }
                status = SecItemAdd(item as CFDictionary, nil)
            }
            guard status == errSecSuccess else { call.reject("ログイン情報を保存できません。"); return }
            call.resolve()
        }
    }

    @objc func clearLogin(_ call: CAPPluginCall) {
        secrets.async {
            let status = SecItemDelete(self.login as CFDictionary)
            guard status == errSecSuccess || status == errSecItemNotFound else {
                call.reject("ログイン情報を削除できません。")
                return
            }
            call.resolve()
        }
    }

    private func root(_ name: String) -> URL {
        let directory: FileManager.SearchPathDirectory = name == "images" ? .cachesDirectory : .documentDirectory
        return manager.urls(for: directory, in: .userDomainMask)[0].appendingPathComponent(name, isDirectory: true)
    }

    // Cover unindexed and interrupted downloads as well. Each read retries
    // protection independently, so an unavailable file cannot expose its bytes
    // or prevent an unrelated pack from opening.
    public override func load() {
        files.async {
            for name in ["exams", "offline-assets", "images"] {
                let folder = self.root(name)
                guard self.manager.fileExists(atPath: folder.path) else { continue }
                do {
                    try self.protect(folder, directory: true)
                    let items = self.manager.enumerator(at: folder, includingPropertiesForKeys: [.isDirectoryKey])
                    while let item = items?.nextObject() as? URL {
                        do {
                            let directory = try item.resourceValues(forKeys: [.isDirectoryKey]).isDirectory == true
                            try self.protect(item, directory: directory)
                        } catch { continue }
                    }
                } catch { continue }
            }
        }
    }

    private func isComplete(_ attributes: [FileAttributeKey: Any]) -> Bool {
        let value = attributes[.protectionKey]
        return (value as? FileProtectionType) == .complete ||
            (value as? String) == FileProtectionType.complete.rawValue
    }

    private func protect(_ url: URL, directory: Bool) throws {
        let attributes = try manager.attributesOfItem(atPath: url.path)
        let expected: FileAttributeType = directory ? .typeDirectory : .typeRegular
        guard attributes[.type] as? FileAttributeType == expected else { throw Failure.invalid }
        if !isComplete(attributes) {
            try manager.setAttributes([.protectionKey: FileProtectionType.complete], ofItemAtPath: url.path)
        }
        var file = url
        if try file.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup != true {
            var values = URLResourceValues()
            values.isExcludedFromBackup = true
            try file.setResourceValues(values)
        }
        file.removeAllCachedResourceValues()
        let verified = try manager.attributesOfItem(atPath: file.path)
        guard isComplete(verified),
              try file.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup == true
        else { throw Failure.invalid }
    }

    // Only accept the relative paths generated by the download and image stores.
    private func destination(_ path: String, create: Bool) throws -> URL {
        let parts = path.components(separatedBy: "/")
        guard let name = parts.first, let filename = parts.last,
              (name == "offline-assets" && parts.count == 3) ||
              (["exams", "images"].contains(name) && parts.count == 2),
              parts.allSatisfy({ $0.range(of: #"^[A-Za-z0-9_][-A-Za-z0-9_.]*$"#, options: .regularExpression) != nil })
        else { throw Failure.invalid }
        var folder = root(name)
        for i in 0..<(parts.count - 1) {
            if i > 0 { folder.appendPathComponent(parts[i], isDirectory: true) }
            if create && !manager.fileExists(atPath: folder.path) {
                try manager.createDirectory(at: folder, withIntermediateDirectories: false,
                                            attributes: [.protectionKey: FileProtectionType.complete])
            }
            try protect(folder, directory: true)
        }
        return folder.appendingPathComponent(filename)
    }

    @objc func protectFile(_ call: CAPPluginCall) {
        let path = call.getString("path") ?? ""
        files.async {
            do {
                let file = try self.destination(path, create: false)
                try self.protect(file, directory: false)
                call.resolve()
            } catch { call.reject("保存ファイルの保護を確認できません。") }
        }
    }

    @objc func writeProtected(_ call: CAPPluginCall) {
        let path = call.getString("path") ?? ""
        guard let data = call.getString("data") else { call.reject("保存内容がありません。"); return }
        files.async {
            do {
                let file = try self.destination(path, create: true)
                let bytes = path.hasPrefix("exams/") ? Data(data.utf8) : Data(base64Encoded: data)
                guard let content = bytes else { throw Failure.invalid }
                // Only cache paths are deterministic. A crash before the index
                // commit may leave a complete or partial file at this path.
                if path.hasPrefix("images/"), self.manager.fileExists(atPath: file.path) {
                    try self.protect(file, directory: false)
                    if try Data(contentsOf: file) == content {
                        call.resolve()
                        return
                    }
                    try self.manager.removeItem(at: file)
                }
                try content.write(to: file, options: [.completeFileProtection, .withoutOverwriting])
                do { try self.protect(file, directory: false) }
                catch {
                    try? self.manager.removeItem(at: file)
                    throw error
                }
                call.resolve()
            } catch { call.reject("ファイルを保護して保存できません。") }
        }
    }
}
