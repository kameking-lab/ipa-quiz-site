#if IOS104_SIM && DEBUG && targetEnvironment(simulator)
import Capacitor
import GoogleMobileAds
import StoreKit
import UIKit
import UserNotifications
import WebKit

@objc(Ios104Simulation)
final class Ios104Simulation: CAPPlugin, CAPBridgedPlugin, FullScreenContentDelegate {
    let identifier = "Ios104Simulation"
    let jsName = "Ios104Simulation"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "showAd", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "advanceAdDay", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "purchase", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "member", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "pending", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "network", returnType: CAPPluginReturnPromise)
    ]
    static var isActive: Bool { ProcessInfo.processInfo.arguments.contains("-ios104-simulator") }
    @MainActor static func updateFixture(installed: String) -> AppUpdateNotice? {
        let arguments = ProcessInfo.processInfo.arguments
        guard let scenario = ["newer", "same", "failure", "layout"].first(where: { arguments.contains("-ios105-\($0)") }),
              let defaults = UserDefaults(suiteName: "ios105.fixture.\(scenario)") else { return nil }
        return AppUpdateNotice(installed: installed, defaults: defaults) {
            if scenario == "failure" { throw URLError(.notConnectedToInternet) }
            let version = scenario == "same" ? installed : "1.0.10"
            let payload = """
                {"resultCount":1,"results":[{"bundleId":"jp.kakomon-ai.app","trackId":6830358918,"version":"\(version)"}]}
                """
            return (200, Data(payload.utf8))
        }
    }
    static func isFixture(_ url: URL?) -> Bool {
        isActive && url?.scheme == "capacitor" && url?.host == "localhost" && url?.path == "/ios104/index.html"
    }
    private let productId = "ios104.fixture.monthly"
    private let testAdUnit = "ca-app-pub-3940256099942544/4411468910"
    private var previewAd: InterstitialAd?
    private var adCall: CAPPluginCall?
    private let installed = ISO8601DateFormatter().date(from: "2026-12-05T23:59:59+09:00")!
    private var clockOffset: TimeInterval = 0
    private var displayed: [Date] = []
    private var now: Date { installed.addingTimeInterval(clockOffset) }

    @objc func advanceAdDay(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard Self.isFixture(self.bridge?.webView?.url) else { call.reject("fixture unavailable"); return }
            self.clockOffset = 2
            call.resolve()
        }
    }

    @objc func showAd(_ call: CAPPluginCall) {
        Task { @MainActor in
            guard Self.isFixture(bridge?.webView?.url), let host = bridge?.viewController, adCall == nil else {
                call.reject("fixture unavailable"); return
            }
            guard practiceAdDailySlot(now: now, installed: installed, displayed: displayed, lastReview: nil) else {
                call.resolve(["dismissed": false]); return
            }
            adCall = call
            let sdk = MobileAds.shared
            sdk.requestConfiguration.maxAdContentRating = GADMaxAdContentRating.general
            sdk.requestConfiguration.setPublisherFirstPartyIDEnabled(false)
            sdk.requestConfiguration.publisherPrivacyPersonalizationState = .disabled
            sdk.disableMediationInitialization()
            _ = await sdk.start()
            let extras = Extras()
            extras.additionalParameters = ["npa": "1"]
            let request = Request()
            request.register(extras)
            let ad: InterstitialAd
            do {
                ad = try await loadTestAd(request)
            } catch {
                if ProcessInfo.processInfo.arguments.contains("-ios105-layout") {
                    showLayoutAd(from: host)
                } else {
                    endAd(false, error: error)
                }
                return
            }
            do {
                previewAd = ad
                ad.fullScreenContentDelegate = self
                try ad.canPresent(from: host)
                ad.present(from: host)
            } catch { endAd(false, error: error) }
        }
    }

    @MainActor private func showLayoutAd(from host: UIViewController) {
        let ad = UIViewController()
        ad.modalPresentationStyle = .fullScreen
        ad.view.backgroundColor = .systemBackground
        let title = UILabel()
        title.text = "レイアウト確認用の広告"
        title.font = .preferredFont(forTextStyle: .headline)
        let close = UIButton(type: .system, primaryAction: UIAction(title: "広告を閉じる") { [weak self, weak ad] _ in
            ad?.dismiss(animated: true) { self?.endAd(true) }
        })
        let content = UIStackView(arrangedSubviews: [title, close])
        content.axis = .vertical
        content.alignment = .center
        content.spacing = 24
        content.translatesAutoresizingMaskIntoConstraints = false
        ad.view.addSubview(content)
        NSLayoutConstraint.activate([
            content.centerXAnchor.constraint(equalTo: ad.view.centerXAnchor),
            content.centerYAnchor.constraint(equalTo: ad.view.centerYAnchor),
            close.heightAnchor.constraint(greaterThanOrEqualToConstant: 44),
        ])
        displayed.append(now)
        host.present(ad, animated: true)
    }

    @MainActor private func loadTestAd(_ request: Request) async throws -> InterstitialAd {
        let retryDelays: [UInt64] = [1_000_000_000, 3_000_000_000]
        for delay in retryDelays {
            do { return try await InterstitialAd.load(with: testAdUnit, request: request) }
            catch {
                NSLog("iOS 1.0.4 test ad load failed: %@", error.localizedDescription)
                try await Task.sleep(nanoseconds: delay)
            }
        }
        return try await InterstitialAd.load(with: testAdUnit, request: request)
    }

    @MainActor private func endAd(_ displayed: Bool, error: Error? = nil) {
        if displayed { adCall?.resolve(["dismissed": true, "showPlanHint": true]) }
        else if let error { adCall?.reject("Google interstitial test ad failed: \(error.localizedDescription)") }
        else { adCall?.reject("Google interstitial test ad failed") }
        previewAd = nil
        adCall = nil
    }

    @MainActor func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) { endAd(true) }
    @MainActor func adWillPresentFullScreenContent(_ ad: FullScreenPresentingAd) { displayed.append(now) }
    @MainActor func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) { endAd(false, error: error) }

    @objc func purchase(_ call: CAPPluginCall) {
        Task { @MainActor in
            guard Self.isFixture(bridge?.webView?.url) else { call.reject("fixture unavailable"); return }
            do {
                guard let product = try await Product.products(for: [productId]).first else {
                    call.reject("StoreKit fixture unavailable"); return
                }
                if case let .success(.verified(transaction)) = try await product.purchase() {
                    await transaction.finish()
                }
                call.resolve(["member": await hasMembership()])
            } catch { call.reject("StoreKit fixture failed") }
        }
    }

    @objc func member(_ call: CAPPluginCall) {
        Task { @MainActor in
            guard Self.isFixture(bridge?.webView?.url) else { call.reject("fixture unavailable"); return }
            call.resolve(["member": await hasMembership()])
        }
    }

    private func hasMembership() async -> Bool {
        for await item in StoreKit.Transaction.currentEntitlements {
            if case let .verified(transaction) = item, transaction.productID == productId { return true }
        }
        return false
    }

    @objc func pending(_ call: CAPPluginCall) {
        guard Self.isFixture(bridge?.webView?.url) else { call.reject("fixture unavailable"); return }
        UNUserNotificationCenter.current().getPendingNotificationRequests { requests in
            guard let request = requests.first(where: { $0.identifier == "11999" }) else { call.resolve(); return }
            let date = (request.trigger as? UNTimeIntervalNotificationTrigger)?.nextTriggerDate()
                ?? (request.trigger as? UNCalendarNotificationTrigger)?.nextTriggerDate()
            guard let date else {
                call.resolve(); return
            }
            call.resolve(["body": request.content.body, "date": ISO8601DateFormatter().string(from: date)])
        }
    }

    @objc func network(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            guard Self.isFixture(self.bridge?.webView?.url),
                  let listening = self.bridge?.plugin(withName: "StudyListening") as? StudyListening else {
                call.reject("fixture unavailable"); return
            }
            listening.simulateNetworkChange(call.getBool("online") == true)
            call.resolve()
        }
    }
}
#endif
