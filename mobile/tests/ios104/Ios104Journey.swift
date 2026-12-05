import Darwin
import StoreKitTest
import XCTest

@MainActor
final class Ios104Journey: XCTestCase {
    private let app = XCUIApplication(bundleIdentifier: "jp.kakomon-ai.app")
    private let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")

    private func save(_ stage: String) {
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
        for _ in 0..<4 where !element.isHittable {
            if scrollDown { app.swipeUp() } else { app.swipeDown() }
        }
        XCTAssertTrue(element.isHittable, "Unreachable: \(element)", file: file, line: line)
        element.tap()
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
        XCTAssertTrue(text("聞き流し").waitForExistence(timeout: 10))
    }

    private func tapQuizButton(_ label: String, shows next: XCUIElement) -> Bool {
        let control = app.buttons[label]
        for _ in 0..<2 where !next.exists {
            if control.isHittable { control.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap() }
            if next.waitForExistence(timeout: 5) { return true }
        }
        return next.exists
    }

    private func revealPlayerControl(_ control: XCUIElement) {
        let screen = app.frame
        let upper = app.coordinate(withNormalizedOffset: CGVector(dx: 0.11, dy: 0.41))
        let lower = app.coordinate(withNormalizedOffset: CGVector(dx: 0.11, dy: 0.64))
        for _ in 0..<4 {
            let center = control.frame.midY
            if center < screen.minY + screen.height * 0.25 {
                upper.press(forDuration: 0.05, thenDragTo: lower, withVelocity: .slow, thenHoldForDuration: 0.1)
            } else if center > screen.maxY - screen.height * 0.25 {
                lower.press(forDuration: 0.05, thenDragTo: upper, withVelocity: .slow, thenHoldForDuration: 0.1)
            } else { break }
        }
    }

    private func tapPlayerButton(_ label: String) throws {
        let control = app.buttons[label]
        _ = try XCTUnwrap(control.waitForExistence(timeout: 10) ? control : nil, "Missing playback button: \(label)")
        revealPlayerControl(control)
        _ = try XCTUnwrap(control.isHittable ? control : nil, "Could not reveal playback button: \(label)")
        control.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
    }

    private func movePosition(_ fraction: CGFloat) {
        let slider = app.sliders["再生位置"]
        XCTAssertTrue(slider.waitForExistence(timeout: 10))
        revealPlayerControl(slider)
        XCTAssertTrue(slider.isHittable)
        slider.coordinate(withNormalizedOffset: CGVector(dx: fraction, dy: 0.5)).tap()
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
        let value = try XCTUnwrap(slider.waitForExistence(timeout: 10) ? slider.value as? String : nil,
                                  "The playback slider did not expose its time")
        let time = try XCTUnwrap(value.split(separator: " ").first)
        let parts = time.split(separator: ":").compactMap { Int($0) }
        return try XCTUnwrap(parts.count == 2 ? parts[0] * 60 + parts[1] : nil, "Invalid playback time: \(value)")
    }

    private func verifyNextDayAdvertisement(freeLimit: XCUIElement, reportAd: XCUIElement) async throws {
        tap("翌日に進める")
        let advanced = text("翌日に変更しました")
        _ = try XCTUnwrap(advanced.waitForExistence(timeout: 10) ? advanced : nil, "Could not advance the ad calendar")
        tap("結果に戻る", scrollDown: false)
        tap("次の問題へ")
        let closeAd = button(in: app, matching: ".*(close|dismiss|閉じる|閉じて).*")
        let adOpen = closeAd.waitForExistence(timeout: 75)
        let adError = app.staticTexts.matching(NSPredicate(format: "label CONTAINS %@", "Google interstitial test ad failed")).firstMatch
        _ = try XCTUnwrap(adOpen ? closeAd : nil, adError.exists ? adError.label : "Google interstitial test ad did not open")
        // Some Google test creatives expose the close control before it is enabled.
        let closeDeadline = Date().addingTimeInterval(36)
        while Date() < closeDeadline && (!closeAd.isEnabled || !closeAd.isHittable) {
            try await Task.sleep(nanoseconds: 500_000_000)
        }
        _ = try XCTUnwrap(closeAd.exists ? closeAd : nil, "Google interstitial close control disappeared")
        save("05-google-test-ad")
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
        app.launchArguments = ["-ios104-simulator", "-AppleLanguages", "(ja)", "-AppleLocale", "ja_JP"]
        if ProcessInfo.processInfo.environment["IOS104_MAX_TEXT"] == "1" { app.launchArguments.append("-ios104-max-text") }
        app.launch()
        let firstQualification = app.buttons["FP2級"]
        _ = try XCTUnwrap(firstQualification.waitForExistence(timeout: 75) ? firstQualification : nil,
                          "The initial qualification picker did not open")
        save("01-first-launch")
        tap("FP2級")
        let qualification = text("過去問・解説")
        _ = try XCTUnwrap(qualification.waitForExistence(timeout: 15) ? qualification : nil,
                          "The qualification screen did not open")
        save("02-qualification")
        tap("今すぐ解く")
        let resultHeading = text("10問中10問正解")
        for question in 1...10 {
            let heading = text("問\(question)")
            _ = try XCTUnwrap(heading.waitForExistence(timeout: 10) ? heading : nil, "Question \(question) did not open")
            let correct = text("正解")
            _ = try XCTUnwrap(tapQuizButton("解答する", shows: correct) ? correct : nil, "Question \(question) did not show the result")
            if [1, 5, 10].contains(question) { save(String(format: "03-answer-%02d", question)) }
            let next = question == 10 ? resultHeading : text("問\(question + 1)")
            let nextAction = question == 10 ? "結果を見る" : "次の問題"
            _ = try XCTUnwrap(tapQuizButton(nextAction, shows: next) ? next : nil, "Could not continue after question \(question)")
        }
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
        let sheetDeadline = Date().addingTimeInterval(45)
        while Date() < sheetDeadline && !localCancel.exists && !systemCancel.exists {
            try await Task.sleep(nanoseconds: 500_000_000)
        }
        let cancel = localCancel.exists ? localCancel : systemCancel
        _ = try XCTUnwrap(cancel.exists ? cancel : nil, "StoreKit Testing confirmation did not open")
        XCTAssertFalse(springboard.staticTexts.containing(NSPredicate(format: "label CONTAINS[c] %@", "Apple Account")).firstMatch.exists,
                       "StoreKit Testing must use the local fixture")
        save("08-storekit-sheet")
        cancel.tap()
        let dismissalDeadline = Date().addingTimeInterval(15)
        while Date() < dismissalDeadline && (localCancel.exists || systemCancel.exists) {
            try await Task.sleep(nanoseconds: 500_000_000)
        }
        XCTAssertFalse(localCancel.exists || systemCancel.exists, "The StoreKit confirmation remained open")
        tap("資格に戻る")
        if !qualification.waitForExistence(timeout: 5) && app.buttons["資格に戻る"].exists {
            tap("資格に戻る")
        }
        XCTAssertTrue(qualification.waitForExistence(timeout: 10), "The qualification screen did not return after StoreKit")
        openListening()
        try tapPlayerButton("再生")
        XCTAssertTrue(text("問2").waitForExistence(timeout: 15))
        save("09-playing")
        try tapPlayerButton("一時停止")
        XCTAssertTrue(app.buttons["再生"].waitForExistence(timeout: 10))
        movePosition(0.76)
        let moved = text("問8")
        _ = try XCTUnwrap(moved.waitForExistence(timeout: 10) ? moved : nil, "The playback slider did not reach question 8")
        save("09a-position-changed")
        try tapPlayerButton("15秒戻る")
        XCTAssertTrue(text("問2").waitForExistence(timeout: 10))
        try tapPlayerButton("次の問題")
        XCTAssertTrue(text("問3").waitForExistence(timeout: 10))
        let speed = app.otherElements.matching(NSPredicate(format: "label == %@ AND value ENDSWITH %@", "再生速度", "倍")).firstMatch
        _ = try XCTUnwrap(speed.waitForExistence(timeout: 10) ? speed : nil, "The playback speed selector did not open")
        // At maximum text size the selector can be only partly visible at the bottom of the dialog.
        app.swipeUp()
        save("09a-speed-control")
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
        movePosition(0.94)
        let lastSampleQuestion = text("問10")
        _ = try XCTUnwrap(lastSampleQuestion.waitForExistence(timeout: 8) ? lastSampleQuestion : nil,
                          "The playback slider did not reach the tenth free question")
        try tapPlayerButton("再生")
        let sampleEnd = text("無料の10問を聞き終えました")
        _ = try XCTUnwrap(sampleEnd.waitForExistence(timeout: 12) ? sampleEnd : nil, "The free audio did not stop after ten questions")
        XCTAssertFalse(text("問11").exists)
        save("09c-sample-end")

        store.disableDialogs = true
        let upgrade = app.links.matching(NSPredicate(format: "label BEGINSWITH %@", "続きを聞く")).firstMatch
        _ = try XCTUnwrap(upgrade.waitForExistence(timeout: 10) ? upgrade : nil, "The listening upgrade was unavailable")
        revealPlayerControl(upgrade)
        tap(upgrade)
        let membership = text("月額プラン利用中")
        _ = try XCTUnwrap(membership.waitForExistence(timeout: 30) ? membership : nil, "The local StoreKit purchase did not unlock the monthly plan")
        XCTAssertTrue(store.allTransactions().contains { $0.productIdentifier == "ios104.fixture.monthly" })
        tap("資格に戻る")
        openListening()
        try tapPlayerButton("再生")
        let fullSlider = app.sliders.matching(NSPredicate(format: "label == %@ AND value ENDSWITH %@", "再生位置", " / 1:00")).firstMatch
        _ = try XCTUnwrap(fullSlider.waitForExistence(timeout: 15) ? fullSlider : nil, "Member audio did not open the full recording")
        try tapPlayerButton("一時停止")
        movePosition(0.94)
        XCTAssertTrue(text("問16").waitForExistence(timeout: 10))
        save("09d-member-full")
        try tapPlayerButton("再生")
        XCTAssertTrue(text("再生が終わりました").waitForExistence(timeout: 12))
        save("09e-member-end")
        try tapPlayerButton("再生")
        try tapPlayerButton("一時停止")
        movePosition(0.1)
        try tapPlayerButton("再生")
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
        try tapPlayerButton("一時停止")
        save("11-background-progress")
        app.terminate()
        app.launch()
        tap("FP2級")
        XCTAssertTrue(button(in: app, matching: "^聞き流し.*続きから.*").waitForExistence(timeout: 20))
        openListening()
        try tapPlayerButton("再生")
        XCTAssertTrue(app.buttons["一時停止"].waitForExistence(timeout: 10))
        let restored = try elapsed()
        XCTAssertGreaterThanOrEqual(restored, afterLock)
        save("12-resume-after-relaunch")
        if restored < 45 {
            try tapPlayerButton("一時停止")
        } else {
            XCTAssertTrue(text("再生が終わりました").waitForExistence(timeout: 20), "The restored audio did not finish")
        }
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
            closeYoutube.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).tap()
            if closeYoutube.waitForNonExistence(timeout: 5) { break }
        }
        _ = try XCTUnwrap(!closeYoutube.exists && youtubeCard.waitForExistence(timeout: 15) ? youtubeCard : nil,
                          "Closing YouTube did not restore the qualification page")
        let returnedPage = text("過去問・解説")
        _ = try XCTUnwrap(returnedPage.waitForExistence(timeout: 10) ? returnedPage : nil,
                          "The qualification page was unavailable after closing YouTube")
        save("15-youtube-return")
        for _ in 0..<3 { app.swipeDown() }
        openListening()
        try tapPlayerButton("再生")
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
        try tapPlayerButton("再生")
        XCTAssertTrue(app.buttons["一時停止"].waitForExistence(timeout: 10))
        save("17-online-resumed")
    }
}
