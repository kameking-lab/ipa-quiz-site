import Foundation

@main
struct AppUpdateChecks {
    private static func response(_ version: String, bundleID: String = "jp.kakomon-ai.app") -> Data {
        Data("""
            {"resultCount":1,"results":[{"bundleId":"\(bundleID)","trackId":6830358918,"version":"\(version)"}]}
            """.utf8)
    }

    static func main() {
        let suite = "AppUpdateChecks." + UUID().uuidString
        let defaults = UserDefaults(suiteName: suite)!
        defer { defaults.removePersistentDomain(forName: suite) }
        let check = AppUpdateCheck(installed: "1.0.5", defaults: defaults)
        let now = Date()
        precondition(check.begin(at: now))
        precondition(!check.begin(at: now.addingTimeInterval(86_399)))
        precondition(AppUpdateCheck.releaseVersion(httpStatus: 200, data: response("1.0.10")) == "1.0.10")
        precondition(AppUpdateCheck.releaseVersion(httpStatus: 500, data: response("1.0.10")) == nil)
        precondition(AppUpdateCheck.releaseVersion(httpStatus: 200, data: Data("<html>".utf8)) == nil)
        precondition(AppUpdateCheck.releaseVersion(httpStatus: 200, data: response("1.0.x")) == nil)
        precondition(AppUpdateCheck.releaseVersion(httpStatus: 200, data: response("1..10")) == nil)
        precondition(AppUpdateCheck.releaseVersion(httpStatus: 200, data: response("1.0.10", bundleID: "other")) == nil)

        for version in ["1.0.4", "1.0.5", "1.0.bad"] {
            check.record(version)
            precondition(check.availableVersion(online: true) == nil)
        }
        check.record("1.0.10")
        precondition(check.availableVersion(online: true) == "1.0.10")
        precondition(check.availableVersion(online: false) == nil)
        check.dismiss("1.0.10")
        let relaunched = AppUpdateCheck(installed: "1.0.5", defaults: UserDefaults(suiteName: suite)!)
        precondition(relaunched.availableVersion(online: true) == nil)
        precondition(!relaunched.begin(at: now.addingTimeInterval(60)))
        precondition(relaunched.begin(at: now.addingTimeInterval(86_400)))
        precondition(relaunched.availableVersion(online: true) == nil)
        relaunched.record(nil)
        precondition(relaunched.availableVersion(online: true) == nil)
        relaunched.record("1.0.11")
        precondition(relaunched.availableVersion(online: true) == "1.0.11")
        relaunched.record("1.0.10")
        precondition(relaunched.availableVersion(online: true) == nil)
        print("App Update checks passed")
    }
}
