import Foundation

struct AppUpdateCheck {
    static let lookupURL = URL(string: "https://itunes.apple.com/lookup?bundleId=jp.kakomon-ai.app&country=jp")!
    private static let bundleID = "jp.kakomon-ai.app"
    private static let attemptKey = "app-update.last-attempt"
    private static let latestKey = "app-update.latest"
    private static let dismissedKey = "app-update.dismissed"

    private struct Lookup: Decodable {
        struct Release: Decodable {
            let bundleId: String
            let trackId: Int
            let version: String
        }
        let resultCount: Int
        let results: [Release]
    }

    let installed: String
    let defaults: UserDefaults

    private static func versionParts(_ string: String) -> [Int]? {
        let parts = string.split(separator: ".", omittingEmptySubsequences: false)
        guard (1...3).contains(parts.count), parts.allSatisfy({
            !$0.isEmpty && $0.utf8.allSatisfy { (48...57).contains($0) }
        }) else { return nil }
        let numbers = parts.compactMap { Int($0) }
        guard numbers.count == parts.count else { return nil }
        return numbers + Array(repeating: 0, count: 3 - numbers.count)
    }

    static func releaseVersion(httpStatus: Int, data: Data) -> String? {
        guard httpStatus == 200, data.count <= 256_000,
              let lookup = try? JSONDecoder().decode(Lookup.self, from: data),
              lookup.resultCount == 1, lookup.results.count == 1,
              let release = lookup.results.first, release.bundleId == bundleID, release.trackId == 6830358918,
              let parts = versionParts(release.version) else { return nil }
        return parts.map(String.init).joined(separator: ".")
    }

    func begin(at now: Date) -> Bool {
        if let lastAttempt = defaults.object(forKey: Self.attemptKey) as? Date,
           now.timeIntervalSince(lastAttempt) < 24 * 60 * 60 { return false }
        defaults.set(now, forKey: Self.attemptKey)
        defaults.removeObject(forKey: Self.latestKey)
        return true
    }

    func record(_ version: String?) {
        defaults.set(version, forKey: Self.latestKey)
    }

    func availableVersion(online: Bool) -> String? {
        guard online, let latest = defaults.string(forKey: Self.latestKey),
              let current = Self.versionParts(installed), let available = Self.versionParts(latest),
              current.lexicographicallyPrecedes(available), !dismissedVersions.contains(latest) else { return nil }
        return latest
    }

    func dismiss(_ version: String) {
        defaults.set(Array(dismissedVersions.union([version])), forKey: Self.dismissedKey)
    }

    private var dismissedVersions: Set<String> {
        Set(defaults.stringArray(forKey: Self.dismissedKey) ?? [])
    }
}
