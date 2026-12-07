import Network
import UIKit

@MainActor
final class AppUpdateNotice: UIView {
    private let check: AppUpdateCheck
    private let lookup: () async throws -> (Int, Data)
    private let monitor = NWPathMonitor()
    private var online = false
    private var visibleVersion: String?
    var onVisibilityChange: ((Bool) -> Void)?

    init(installed: String, defaults: UserDefaults = .standard,
         lookup: @escaping () async throws -> (Int, Data) = AppUpdateNotice.fetch) {
        check = AppUpdateCheck(installed: installed, defaults: defaults)
        self.lookup = lookup
        super.init(frame: .zero)
        backgroundColor = .secondarySystemBackground
        isHidden = true

        let update = UIButton(type: .system)
        update.setTitle("新しい版があります　更新する", for: .normal)
        update.titleLabel?.font = UIFontMetrics(forTextStyle: .subheadline)
            .scaledFont(for: .systemFont(ofSize: 15, weight: .semibold), maximumPointSize: 18)
        update.titleLabel?.adjustsFontSizeToFitWidth = true
        update.titleLabel?.minimumScaleFactor = 0.8
        update.accessibilityIdentifier = "app-update.open"
        update.addTarget(self, action: #selector(openStore), for: .touchUpInside)
        let close = UIButton(type: .system)
        let closeIcon = UIImage.SymbolConfiguration(pointSize: 13, weight: .semibold)
        close.setImage(UIImage(systemName: "xmark", withConfiguration: closeIcon), for: .normal)
        close.tintColor = .secondaryLabel
        close.accessibilityLabel = "更新のお知らせを閉じる"
        close.accessibilityIdentifier = "app-update.dismiss"
        close.addTarget(self, action: #selector(dismiss), for: .touchUpInside)
        let row = UIStackView(arrangedSubviews: [update, close])
        row.translatesAutoresizingMaskIntoConstraints = false
        row.spacing = 4
        addSubview(row)
        NSLayoutConstraint.activate([
            row.leadingAnchor.constraint(equalTo: safeAreaLayoutGuide.leadingAnchor, constant: 8),
            row.trailingAnchor.constraint(equalTo: safeAreaLayoutGuide.trailingAnchor, constant: -4),
            row.topAnchor.constraint(equalTo: topAnchor),
            row.bottomAnchor.constraint(equalTo: bottomAnchor),
            close.widthAnchor.constraint(equalToConstant: 44),
        ])

        NotificationCenter.default.addObserver(self, selector: #selector(refresh),
            name: UIApplication.didBecomeActiveNotification, object: nil)
        monitor.pathUpdateHandler = { [weak self] path in
            let connected = path.status == .satisfied
            Task { @MainActor in
                self?.online = connected
                self?.refresh()
            }
        }
        monitor.start(queue: DispatchQueue(label: "jp.kakomon-ai.app.update-network"))
    }

    required init?(coder: NSCoder) { nil }

    deinit { monitor.cancel() }

    @objc func refresh() {
        guard UIApplication.shared.applicationState == .active else { return }
        guard online, check.begin(at: Date()) else {
            render()
            return
        }
        render()
        Task { [weak self] in
            guard let self else { return }
            let response = try? await lookup()
            check.record(response.flatMap { AppUpdateCheck.releaseVersion(httpStatus: $0.0, data: $0.1) })
            render()
        }
    }

    private func render() {
        visibleVersion = check.availableVersion(online: online)
        let visible = visibleVersion != nil
        guard visible == isHidden else { return }
        isHidden = !visible
        onVisibilityChange?(visible)
    }

    @objc private func dismiss() {
        if let visibleVersion { check.dismiss(visibleVersion) }
        render()
    }

    @objc private func openStore() {
        UIApplication.shared.open(URL(string: "itms-apps://apps.apple.com/jp/app/id6830358918")!)
    }

    // The online WebView's connect-src does not include Apple's lookup origin.
    // Keep the request independent of page navigation, cookies and account state.
    nonisolated private static func fetch() async throws -> (Int, Data) {
        let config = URLSessionConfiguration.ephemeral
        config.httpShouldSetCookies = false
        config.urlCredentialStorage = nil
        config.urlCache = nil
        config.timeoutIntervalForRequest = 5
        config.timeoutIntervalForResource = 8
        let session = URLSession(configuration: config)
        defer { session.finishTasksAndInvalidate() }
        let (data, response) = try await session.data(from: AppUpdateCheck.lookupURL)
        return ((response as? HTTPURLResponse)?.statusCode ?? 0, data)
    }
}
