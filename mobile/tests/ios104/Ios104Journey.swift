import StoreKitTest
import XCTest

final class Ios104Journey: XCTestCase {
    private let app = XCUIApplication(bundleIdentifier: "jp.kakomon-ai.app")
    private let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")

    private func save(_ stage: String) {
        let shot = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
        shot.name = stage
        shot.lifetime = .keepAlways
        add(shot)
    }

    private func tap(_ label: String, timeout: TimeInterval = 15, file: StaticString = #filePath, line: UInt = #line) {
        let element = app.buttons[label].exists ? app.buttons[label] : app.links[label].exists ? app.links[label] : app.buttons[label]
        XCTAssertTrue(element.waitForExistence(timeout: timeout), label, file: file, line: line)
        element.tap()
    }

    private func button(in application: XCUIApplication, matching pattern: String) -> XCUIElement {
        application.buttons.matching(NSPredicate(format: "label MATCHES[c] %@", pattern)).firstMatch
    }

    @MainActor func testJourney() async throws {
        continueAfterFailure = false
        let file = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "Ios104", withExtension: "storekit"))
        let store = try SKTestSession(contentsOf: file)
        store.resetToDefaultState()
        store.clearTransactions()
        store.storefront = "JPN"
        store.disableDialogs = false
        app.launchArguments = ["-ios104-simulator", "-AppleLanguages", "(ja)", "-AppleLocale", "ja_JP"]
        if ProcessInfo.processInfo.environment["IOS104_MAX_TEXT"] == "1" { app.launchArguments.append("-ios104-max-text") }
        app.launch()
        XCTAssertTrue(app.staticTexts["資格を選ぶ"].waitForExistence(timeout: 30))
        save("01-first-launch")
        tap("FP2級")
        save("02-qualification")
        let youtubeCard = app.links.matching(NSPredicate(format: "label CONTAINS %@", "YouTubeで見る")).firstMatch
        XCTAssertTrue(youtubeCard.waitForExistence(timeout: 15))
        for _ in 0..<3 where !youtubeCard.isHittable { app.swipeUp() }
        XCTAssertTrue(youtubeCard.isHittable)
        youtubeCard.tap()
        let closeYoutube = button(in: app, matching: "^(完了|Done|閉じる|Close)$")
        XCTAssertTrue(closeYoutube.waitForExistence(timeout: 20), "YouTube did not open in the in-app browser")
        let youtubeDomain = app.descendants(matching: .any).matching(NSPredicate(
            format: "label CONTAINS[c] %@ OR value CONTAINS[c] %@", "youtube.com", "youtube.com"
        )).firstMatch
        XCTAssertTrue(youtubeDomain.waitForExistence(timeout: 20))
        save("02a-youtube-open")
        closeYoutube.tap()
        XCTAssertTrue(youtubeCard.waitForExistence(timeout: 15))
        XCTAssertTrue(app.staticTexts["過去問・解説"].exists)
        save("02b-youtube-return")
        let startQuiz = app.buttons["今すぐ解く"]
        for _ in 0..<3 where !startQuiz.isHittable { app.swipeDown() }
        tap("今すぐ解く")
        for question in 1...10 {
            XCTAssertTrue(app.staticTexts["問\(question)"].waitForExistence(timeout: 15))
            tap("解答する")
            XCTAssertTrue(app.staticTexts["正解"].waitForExistence(timeout: 10))
            save(String(format: "03-answer-%02d", question))
            tap(question == 10 ? "結果を見る" : "次の問題")
        }
        XCTAssertTrue(app.staticTexts["10問中10問正解"].waitForExistence(timeout: 15))
        save("04-result")
        tap("次の問題へ")
        let closeAd = button(in: app, matching: ".*(close|閉じる).*")
        XCTAssertTrue(closeAd.waitForExistence(timeout: 50), "Google interstitial test ad did not open")
        save("05-google-test-ad")
        closeAd.tap()
        XCTAssertTrue(app.links["広告を報告"].waitForExistence(timeout: 15))
        save("06-ad-dismissed")
        tap("次の問題へ")
        XCTAssertTrue(app.staticTexts["今日の無料10問はここまで"].waitForExistence(timeout: 15))
        save("07-free-limit")

        tap("月額プランを開く")
        let cancel = button(in: springboard, matching: ".*(キャンセル|Cancel|閉じる|Close).*")
        let localCancel = button(in: app, matching: ".*(キャンセル|Cancel|閉じる|Close).*")
        let cancelPurchase = cancel.waitForExistence(timeout: 12) ? cancel : localCancel
        XCTAssertTrue(cancelPurchase.waitForExistence(timeout: 12), "StoreKit Testing confirmation did not open")
        XCTAssertFalse(springboard.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "Apple Account")).firstMatch.exists,
                       "StoreKit Testing must use the local fixture")
        save("08-storekit-sheet")
        cancelPurchase.tap()
        tap("資格に戻る")
        let listeningEntry = button(in: app, matching: "^聞き流し.*")
        XCTAssertTrue(listeningEntry.waitForExistence(timeout: 15))
        listeningEntry.tap()
        tap("再生")
        XCTAssertTrue(app.staticTexts["問2"].waitForExistence(timeout: 20))
        save("09-playing")
        XCUIDevice.shared.press(.home)
        save("10-home-background")
        try await Task.sleep(nanoseconds: 4_000_000_000)
        app.activate()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label MATCHES %@", "問([3-9]|10)")).firstMatch.waitForExistence(timeout: 8))
        save("11-background-progress")
        app.terminate()
        app.launch()
        tap("FP2級")
        XCTAssertTrue(button(in: app, matching: "^聞き流し.*続きから.*").waitForExistence(timeout: 20))
        save("12-resume-after-relaunch")

        tap("今すぐ解く")
        for index in 1...10 {
            tap("解答する")
            tap(index == 10 ? "結果を見る" : "次の問題")
        }
        tap("本日の無料枠を確認")
        tap("明日また無料で10問")
        let allow = button(in: springboard, matching: "^(許可|Allow)$")
        if allow.waitForExistence(timeout: 5) { allow.tap() }
        else {
            let localAllow = button(in: app, matching: "^(許可|Allow)$")
            if localAllow.exists { localAllow.tap() }
        }
        XCTAssertTrue(app.staticTexts["明日のお知らせを予約しました"].waitForExistence(timeout: 15))
        tap("通知予約を確認")
        let reminderLabel = "今日の10問が使えます "
        let notification = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", reminderLabel)).firstMatch
        XCTAssertTrue(notification.waitForExistence(timeout: 10))
        let scheduledAt = try XCTUnwrap(ISO8601DateFormatter().date(from: String(notification.label.dropFirst(reminderLabel.count))))
        let tomorrow = try XCTUnwrap(Calendar.current.date(byAdding: .day, value: 1, to: Date()))
        XCTAssertTrue(Calendar.current.isDate(scheduledAt, inSameDayAs: tomorrow))
        save("13-notification-reserved")
        tap("資格に戻る")
        listeningEntry.tap()
        tap("再生")
        tap("閉じる")
        tap("接続を切る")
        listeningEntry.tap()
        XCTAssertTrue(app.staticTexts["オフラインです。接続が戻ったら再開できます。"].waitForExistence(timeout: 10))
        save("14-offline")
        tap("閉じる")
        tap("接続を戻す")
        store.disableDialogs = true
        _ = try await store.buyProduct(identifier: "ios104.fixture.monthly")
        tap("会員状態を確認")
        XCTAssertTrue(app.staticTexts["月額プラン利用中"].waitForExistence(timeout: 15))
        save("15-member")
    }
}
