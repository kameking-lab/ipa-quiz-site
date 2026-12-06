import Darwin
import StoreKitTest
import XCTest

@MainActor
final class Ios104Journey: XCTestCase {
    private let app = XCUIApplication(bundleIdentifier: "jp.kakomon-ai.app")
    private let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")

    private var launchArguments: [String] {
        var arguments = ["-ios104-simulator", "-AppleLanguages", "(ja)", "-AppleLocale", "ja_JP"]
        if ProcessInfo.processInfo.environment["IOS104_MAX_TEXT"] == "1" { arguments.append("-ios104-max-text") }
        return arguments
    }

    func testUpdateNotice() {
        guard ProcessInfo.processInfo.environment["IOS105_UPDATE_QA"] == "1" else { return }
        continueAfterFailure = false
        let notice = app.buttons["app-update.open"]
        let dismiss = app.buttons["app-update.dismiss"]
        let home = app.buttons["FP2級"]
        app.launchArguments = launchArguments + ["-ios105-newer"]
        app.launch()
        XCTAssertTrue(home.waitForExistence(timeout: 30))
        XCTAssertTrue(notice.waitForExistence(timeout: 10))
        XCTAssertEqual(notice.label, "新しい版があります　更新する")
        XCTAssertTrue(dismiss.isHittable)
        let web = app.webViews.firstMatch
        XCTAssertGreaterThanOrEqual(web.frame.minY, notice.frame.maxY - 1)
        save("18-update-available")
        dismiss.tap()
        XCTAssertFalse(notice.exists)
        save("19-update-dismissed")

        app.terminate()
        app.launch()
        XCTAssertTrue(home.waitForExistence(timeout: 30))
        XCTAssertFalse(notice.waitForExistence(timeout: 3))
        save("20-update-relaunched")
        for scenario in ["same", "failure"] {
            app.terminate()
            app.launchArguments = launchArguments + ["-ios105-\(scenario)"]
            app.launch()
            XCTAssertTrue(home.waitForExistence(timeout: 30))
            XCTAssertFalse(notice.waitForExistence(timeout: 3))
            save(scenario == "same" ? "21-update-same" : "22-update-failure")
        }
    }

    func testWebViewLookupCORS() {
        guard ProcessInfo.processInfo.environment["IOS105_CORS_PROBE"] == "1" else { return }
        app.launchArguments = launchArguments + ["-ios105-cors-probe"]
        app.launch()
        let outcome = app.staticTexts.matching(NSPredicate(
            format: "label MATCHES %@", "Lookup CORS: (readable|invalid body|unavailable)")).firstMatch
        XCTAssertTrue(outcome.waitForExistence(timeout: 25))
        print("IOS105_LOOKUP_CORS \(outcome.label)")
        save("23-lookup-cors")
    }

    private func save(_ stage: String) {
        if ProcessInfo.processInfo.environment["IOS105_NOTICE_ONLY"] == "1" {
            let image = XCTAttachment(data: XCUIScreen.main.screenshot().pngRepresentation,
                                      uniformTypeIdentifier: "public.png")
            image.name = stage
            image.lifetime = .keepAlways
            add(image)
            return
        }
        // Keep the stage visible while the host simulator records it.
        print("IOS104_SCREENSHOT \(stage) \(Date().timeIntervalSince1970)")
        fflush(stdout)
        Thread.sleep(forTimeInterval: 4)
    }

    private func text(_ label: String) -> XCUIElement {
        app.descendants(matching: .any).matching(NSPredicate(format: "label == %@", label)).firstMatch
    }

    private func button(in application: XCUIApplication, matching pattern: String) -> XCUIElement {
        application.buttons.matching(NSPredicate(format: "label MATCHES[c] %@", pattern)).firstMatch
    }

    private func tap(_ element: XCUIElement, scrollDown: Bool = true, file: StaticString = #filePath, line: UInt = #line) {
        let viewport = app.frame.insetBy(dx: 0, dy: 50)
        for _ in 0..<8 {
            let frame = element.frame
            let midpoint = CGPoint(x: frame.midX, y: frame.midY)
            if !frame.isEmpty && viewport.contains(midpoint) && element.isHittable {
                element.tap()
                return
            }
            // WebKit can report an off-screen element as hittable inside a scrolled dialog.
            let beforeViewport = !frame.isEmpty && frame.midY < viewport.minY
            let pastViewport = !frame.isEmpty && frame.midY > viewport.maxY
            let towardBottom = !beforeViewport && (pastViewport || scrollDown)
            let upper = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.35))
            let lower = app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.65))
            let start = towardBottom ? lower : upper
            let end = towardBottom ? upper : lower
            // A short drag avoids oscillating past the target on the SE.
            start.press(forDuration: 0.05, thenDragTo: end, withVelocity: .slow, thenHoldForDuration: 0.12)
        }
        XCTFail("Unreachable: \(element)", file: file, line: line)
    }

    private func tap(_ label: String, scrollDown: Bool = true, file: StaticString = #filePath, line: UInt = #line) {
        let button = app.buttons[label]
        let element = button.exists || !app.links[label].exists ? button : app.links[label]
        XCTAssertTrue(element.exists || element.waitForExistence(timeout: 15), label, file: file, line: line)
        tap(element, scrollDown: scrollDown, file: file, line: line)
    }

    private func openListening() {
        let entry = button(in: app, matching: "^聞き流し.*")
        XCTAssertTrue(entry.waitForExistence(timeout: 15))
        tap(entry)
        XCTAssertTrue(app.buttons["閉じる"].waitForExistence(timeout: 15), "The listening panel did not open")
    }

    private func movePosition(_ fraction: CGFloat) {
        let slider = app.sliders["再生位置"]
        XCTAssertTrue(slider.waitForExistence(timeout: 10))
        // Keep the track clear of the clipped top edge after leaving the speed picker.
        for _ in 0..<3 where !slider.isHittable || slider.frame.midY < app.frame.height * 0.22 {
            app.swipeDown()
        }
        XCTAssertTrue(slider.isHittable)
        slider.coordinate(withNormalizedOffset: CGVector(dx: fraction, dy: 0.5)).tap()
    }

    private func reachChapter(_ label: String, using operation: () -> Void) throws {
        let chapter = text(label)
        for _ in 0..<2 {
            operation()
            if chapter.waitForExistence(timeout: 5) { return }
        }
        _ = try XCTUnwrap(chapter.exists ? chapter : nil, "The playback control did not reach \(label)")
    }

    private func lockState(_ token: Int32, isLocked: Bool) async throws {
        for _ in 0..<20 {
            var state: UInt64 = 0
            XCTAssertEqual(notify_get_state(token, &state), 0)
            if (state != 0) == isLocked { return }
            try await Task.sleep(nanoseconds: 250_000_000)
        }
        XCTFail("Simulator did not reach expected lock state: \(isLocked)")
    }

    private func elapsed() throws -> Int {
        let slider = app.sliders["再生位置"]
        XCTAssertTrue(slider.waitForExistence(timeout: 10))
        let value = try XCTUnwrap(slider.value as? String)
        let elapsed = try XCTUnwrap(value.split(separator: "/").first)
        let parts = elapsed.trimmingCharacters(in: .whitespaces).split(separator: ":").compactMap { Int($0) }
        let minutes = try XCTUnwrap(parts.first)
        let seconds = try XCTUnwrap(parts.dropFirst().first)
        return minutes * 60 + seconds
    }

    private func verifyNextDayAdvertisement(freeLimit: XCUIElement, reportAd: XCUIElement) async throws {
        tap("翌日に進める")
        let advanced = text("翌日に変更しました")
        _ = try XCTUnwrap(advanced.waitForExistence(timeout: 10) ? advanced : nil, "Could not advance the ad calendar")
        tap("結果に戻る", scrollDown: false)
        tap("次の問題へ")
        let closeAd = app.buttons.matching(NSPredicate(format: "identifier != %@ AND label MATCHES[c] %@",
            "app-update.dismiss", ".*(close|dismiss|閉じる|閉じて).*")).firstMatch
        let adOpen = closeAd.waitForExistence(timeout: 75)
        let adError = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Google interstitial test ad failed")).firstMatch
        _ = try XCTUnwrap(adOpen ? closeAd : nil, adError.exists ? adError.label : "Google interstitial test ad did not open")
        // Some Google test creatives expose the close control before it is enabled.
        let closeDeadline = Date().addingTimeInterval(36)
        while Date() < closeDeadline && (!closeAd.isEnabled || !closeAd.isHittable) {
            try await Task.sleep(nanoseconds: 500_000_000)
        }
        _ = try XCTUnwrap(closeAd.exists ? closeAd : nil, "Google interstitial close control disappeared")
        let layoutAd = text("レイアウト確認用の広告").exists
        save(layoutAd ? "05b-layout-test-ad" : "05-google-test-ad")
        for _ in 0..<3 where !reportAd.exists {
            if closeAd.isEnabled && closeAd.isHittable { closeAd.tap() }
            else if closeAd.exists {
                // Video creatives can leave the AX flag disabled after the X is drawn.
                let frame = closeAd.frame
                if !frame.isEmpty && app.frame.contains(frame) {
                    closeAd.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
                }
            }
            if reportAd.waitForExistence(timeout: 5) { break }
        }
        _ = try XCTUnwrap(reportAd.exists ? reportAd : nil, "Google interstitial remained open")
        save("06-ad-dismissed")
        tap("次の問題へ")
        XCTAssertTrue(freeLimit.waitForExistence(timeout: 15))
        tap("結果に戻る")
        tap("次の問題へ")
        XCTAssertTrue(freeLimit.waitForExistence(timeout: 15), "Only one interstitial per Japan calendar day")
        XCTAssertFalse(reportAd.exists)
    }

    func testJourney() async throws {
        continueAfterFailure = false
        let file = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "Ios104", withExtension: "storekit"))
        let store = try SKTestSession(contentsOf: file)
        store.resetToDefaultState()
        store.clearTransactions()
        store.storefront = "JPN"
        store.disableDialogs = false
        app.launchArguments = launchArguments
        let updateQA = ProcessInfo.processInfo.environment["IOS105_UPDATE_QA"] == "1"
        if updateQA { app.launchArguments.append("-ios105-layout") }
        app.launch()
        let firstQualification = app.buttons["FP2級"]
        _ = try XCTUnwrap(firstQualification.waitForExistence(timeout: 75) ? firstQualification : nil,
                          "The initial qualification picker did not open")
        if updateQA { XCTAssertTrue(app.buttons["app-update.open"].waitForExistence(timeout: 10)) }
        save("01-first-launch")
        tap("FP2級")
        let qualification = text("過去問・解説")
        if !qualification.waitForExistence(timeout: 5) && firstQualification.isHittable { tap("FP2級") }
        _ = try XCTUnwrap(qualification.waitForExistence(timeout: 15) ? qualification : nil,
                          "The qualification screen did not open")
        save("02-qualification")
        tap("今すぐ解く")
        for question in 1...10 {
            let heading = text("問\(question)")
            _ = try XCTUnwrap(heading.waitForExistence(timeout: 10) ? heading : nil, "Question \(question) did not open")
            tap("解答する")
            let correct = text("正解")
            _ = try XCTUnwrap(correct.waitForExistence(timeout: 10) ? correct : nil, "Question \(question) did not show the result")
            if [1, 5, 10].contains(question) { save(String(format: "03-answer-%02d", question)) }
            tap(question == 10 ? "結果を見る" : "次の問題")
        }
        XCTAssertTrue(text("10問中10問正解").waitForExistence(timeout: 15))
        save("04-result")

        let freeLimit = text("今日の無料10問はここまで")
        let reportAd = text("広告を報告")
        tap("次の問題へ")
        XCTAssertTrue(freeLimit.waitForExistence(timeout: 15), "Install day must have zero interstitials")
        XCTAssertFalse(reportAd.exists)
        save("05a-first-day-no-ad")
        continueAfterFailure = true
        do {
            try await verifyNextDayAdvertisement(freeLimit: freeLimit, reportAd: reportAd)
        } catch {
            // XCTest retains the ad failure. Resume the remaining checks from the persisted quota.
            if !freeLimit.exists {
                app.terminate()
                app.launch()
                tap("FP2級")
                tap("今すぐ解く")
            }
        }
        continueAfterFailure = false
        _ = try XCTUnwrap(freeLimit.waitForExistence(timeout: 15) ? freeLimit : nil, "The finished free quota was unavailable")
        save("07-free-limit")

        tap("月額プランを開く")
        let cancelPattern = "^(キャンセル|Cancel|閉じる|Close)$"
        let localCancel = button(in: app, matching: cancelPattern)
        let systemCancel = button(in: springboard, matching: cancelPattern)
        let cancel = localCancel.waitForExistence(timeout: 10) ? localCancel : systemCancel
        _ = try XCTUnwrap(cancel.waitForExistence(timeout: 15) ? cancel : nil, "StoreKit Testing confirmation did not open")
        XCTAssertFalse(springboard.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "Apple Account")).firstMatch.exists,
                       "StoreKit Testing must use the local fixture")
        save("08-storekit-sheet")
        cancel.tap()
        tap("資格に戻る")
        openListening()
        tap("再生")
        XCTAssertTrue(app.buttons["一時停止"].waitForExistence(timeout: 15), "Sample playback did not start")
        if updateQA {
            let notice = app.buttons["app-update.open"]
            XCTAssertTrue(notice.exists)
            XCTAssertGreaterThanOrEqual(app.webViews.firstMatch.frame.minY, notice.frame.maxY - 1)
        }
        save("09-playing")
        tap("一時停止")
        XCTAssertTrue(app.buttons["再生"].waitForExistence(timeout: 10))
        try reachChapter("問8") { movePosition(0.76) }
        save("09a-position-changed")
        try reachChapter("問2") { tap("15秒戻る") }
        try reachChapter("問3") { tap("次の問題") }
        let speed = app.otherElements.matching(NSPredicate(format: "label == %@ AND value ENDSWITH %@", "再生速度", "倍")).firstMatch
        _ = try XCTUnwrap(speed.waitForExistence(timeout: 10) ? speed : nil, "The playback speed selector did not open")
        tap(speed)
        let speedWheel = app.pickerWheels.firstMatch
        if speedWheel.waitForExistence(timeout: 3) {
            speedWheel.adjust(toPickerWheelValue: "1.5倍")
            let done = button(in: app, matching: "^(完了|Done)$")
            if done.exists { done.tap() }
        } else {
            let faster = app.descendants(matching: .any)["1.5倍"].firstMatch
            _ = try XCTUnwrap(faster.waitForExistence(timeout: 5) ? faster : nil, "The 1.5× playback option did not open")
            faster.tap()
        }
        let fasterSpeed = app.otherElements.matching(NSPredicate(format: "label == %@ AND value == %@", "再生速度", "1.5倍")).firstMatch
        _ = try XCTUnwrap(fasterSpeed.waitForExistence(timeout: 8) ? fasterSpeed : nil, "The playback speed did not change to 1.5×")
        save("09b-speed")
        try reachChapter("問10") { movePosition(0.94) }
        tap("再生")
        let sampleEnd = text("無料の10問を聞き終えました")
        _ = try XCTUnwrap(sampleEnd.waitForExistence(timeout: 12) ? sampleEnd : nil, "The free audio did not stop after ten questions")
        XCTAssertFalse(text("問11").exists)
        save("09c-sample-end")
        tap("閉じる", scrollDown: false)

        store.disableDialogs = true
        _ = try await store.buyProduct(identifier: "ios104.fixture.monthly")
        let membership = text("月額プラン利用中")
        for _ in 0..<3 where !membership.exists {
            tap("会員状態を確認")
            if membership.waitForExistence(timeout: 5) { break }
        }
        _ = try XCTUnwrap(membership.exists ? membership : nil, "The local StoreKit purchase did not unlock the monthly plan")
        tap("資格に戻る")
        openListening()
        tap("再生")
        let fullChapter = app.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "問1[1-6]")).firstMatch
        _ = try XCTUnwrap(fullChapter.waitForExistence(timeout: 15) ? fullChapter : nil, "Member audio did not continue past the free limit")
        tap("一時停止")
        try reachChapter("問16") { movePosition(0.94) }
        save("09d-member-full")
        tap("再生")
        XCTAssertTrue(text("再生が終わりました").waitForExistence(timeout: 12))
        save("09e-member-end")
        tap("再生")
        tap("一時停止")
        movePosition(0.1)
        tap("再生")
        let startedMeasurement = ProcessInfo.processInfo.systemUptime
        let beforeLock = try elapsed()

        XCUIDevice.shared.press(.home)
        XCTAssertTrue(app.wait(for: .runningBackground, timeout: 5))
        save("10-home-background")
        var token: Int32 = 0
        XCTAssertEqual(notify_register_check("com.apple.springboard.lockstate", &token), 0)
        defer { notify_cancel(token) }
        let lock = NSSelectorFromString("pressLockButton")
        let device = XCUIDevice.shared
        XCTAssertTrue(device.responds(to: lock), "Simulator lock control is unavailable")
        _ = device.perform(lock)
        try await lockState(token, isLocked: true)
        let confirmedLockedAt = ProcessInfo.processInfo.systemUptime
        try await Task.sleep(nanoseconds: 6_000_000_000)
        save("10a-locked")
        let wakingAt = ProcessInfo.processInfo.systemUptime
        device.press(.home)
        try await Task.sleep(nanoseconds: 1_000_000_000)
        device.press(.home)
        try await lockState(token, isLocked: false)
        app.activate()
        let progressed = app.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "問([3-9]|1[0-6])")).firstMatch
        XCTAssertTrue(progressed.waitForExistence(timeout: 8))
        let afterLock = try elapsed()
        let measurementDuration = ProcessInfo.processInfo.systemUptime - startedMeasurement
        let lockedDuration = wakingAt - confirmedLockedAt
        let possibleUnlockedProgress = (measurementDuration - lockedDuration) * 1.5
        XCTAssertGreaterThan(Double(afterLock - beforeLock), possibleUnlockedProgress + 1,
                             "Playback did not progress beyond the time available while unlocked")
        if app.buttons["一時停止"].exists { tap("一時停止") }
        save("11-background-progress")
        app.terminate()
        app.launch()
        tap("FP2級")
        XCTAssertTrue(button(in: app, matching: "^聞き流し.*続きから.*").waitForExistence(timeout: 20))
        openListening()
        tap("再生")
        XCTAssertTrue(app.buttons["一時停止"].waitForExistence(timeout: 10))
        let restored = try elapsed()
        XCTAssertGreaterThanOrEqual(restored, afterLock)
        save("12-resume-after-relaunch")
        if app.buttons["一時停止"].exists { tap("一時停止") }
        tap("閉じる", scrollDown: false)
        store.clearTransactions()

        tap("今すぐ解く")
        XCTAssertTrue(freeLimit.waitForExistence(timeout: 15))
        tap("明日また無料で10問")
        let allow = button(in: springboard, matching: "^(許可|Allow)$")
        if allow.waitForExistence(timeout: 5) { allow.tap() }
        else {
            let localAllow = button(in: app, matching: "^(許可|Allow)$")
            if localAllow.exists { localAllow.tap() }
        }
        XCTAssertTrue(text("明日のお知らせを予約しました").waitForExistence(timeout: 15))
        tap("通知予約を確認")
        let reminderLabel = "今日の10問が使えます "
        let notification = app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH %@", reminderLabel)).firstMatch
        XCTAssertTrue(notification.waitForExistence(timeout: 10))
        let scheduledAt = try XCTUnwrap(ISO8601DateFormatter().date(from: String(notification.label.dropFirst(reminderLabel.count))))
        let tomorrow = try XCTUnwrap(Calendar.current.date(byAdding: .day, value: 1, to: Date()))
        XCTAssertTrue(Calendar.current.isDate(scheduledAt, inSameDayAs: tomorrow))
        save("13-notification-reserved")

        tap("資格に戻る", scrollDown: false)
        let youtubeCard = app.links.matching(NSPredicate(format: "label CONTAINS %@", "YouTubeで見る")).firstMatch
        XCTAssertTrue(youtubeCard.waitForExistence(timeout: 15))
        tap(youtubeCard)
        let closeYoutube = button(in: app, matching: "^(完了|Done|閉じる|Close)$")
        XCTAssertTrue(closeYoutube.waitForExistence(timeout: 20), "YouTube did not open in the in-app browser")
        let youtubeDomain = app.descendants(matching: .any).matching(NSPredicate(
            format: "label CONTAINS[c] %@ OR value CONTAINS[c] %@", "youtube.com", "youtube.com"
        )).firstMatch
        XCTAssertTrue(youtubeDomain.waitForExistence(timeout: 20))
        save("14-youtube-open")
        for _ in 0..<3 where closeYoutube.exists {
            // Safari presents a remote view. Tap its visible close control by screen position.
            let frame = closeYoutube.frame
            let origin = app.frame.origin
            app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(
                dx: frame.midX - origin.x, dy: frame.midY - origin.y)).tap()
            let closed = XCTNSPredicateExpectation(predicate: NSPredicate(format: "exists == false"), object: closeYoutube)
            if XCTWaiter.wait(for: [closed], timeout: 4) == .completed { break }
        }
        _ = try XCTUnwrap(closeYoutube.exists ? nil : true, "The in-app browser remained open")
        for _ in 0..<3 { app.swipeDown() }
        save("15-youtube-return")
        openListening()
        let position = app.sliders["再生位置"]
        let restartSample = app.buttons["最初から聞く"]
        if !position.exists {
            // A completed member recording can return to the end of the free sample.
            if !restartSample.exists {
                tap("再生")
                let canSeekOrRestart = XCTNSPredicateExpectation(predicate: NSPredicate { _, _ in
                    position.exists || restartSample.exists
                }, object: nil)
                _ = try XCTUnwrap(XCTWaiter.wait(for: [canSeekOrRestart], timeout: 12) == .completed ? true : nil,
                                  "Playback did not provide seek or restart after returning")
            }
            if restartSample.exists { tap(restartSample) }
        }
        movePosition(0.05)
        if app.buttons["再生"].exists { tap("再生") }
        XCTAssertTrue(app.buttons["一時停止"].waitForExistence(timeout: 10))
        tap("閉じる", scrollDown: false)
        tap("接続を切る")
        for _ in 0..<3 { app.swipeDown() }
        openListening()
        XCTAssertTrue(text("オフラインです。接続が戻ったら再開できます。").waitForExistence(timeout: 10))
        save("16-offline")
        tap("閉じる", scrollDown: false)
        tap("接続を戻す")
        for _ in 0..<3 { app.swipeDown() }
        openListening()
        tap("再生")
        XCTAssertTrue(app.buttons["一時停止"].waitForExistence(timeout: 10))
        save("17-online-resumed")
    }
}
