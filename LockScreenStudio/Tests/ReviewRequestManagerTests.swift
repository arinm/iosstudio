import XCTest
@testable import LockScreenStudio

final class ReviewRequestManagerTests: XCTestCase {
    private var defaults: UserDefaults!
    private let suiteName = "ReviewRequestManagerTests"

    override func setUp() {
        super.setUp()
        defaults = UserDefaults(suiteName: suiteName)
        defaults.removePersistentDomain(forName: suiteName)
    }

    override func tearDown() {
        defaults.removePersistentDomain(forName: suiteName)
        defaults = nil
        super.tearDown()
    }

    /// The first saved wallpaper is the positive moment: asking only after the
    /// third meant almost nobody was ever asked.
    func testPromptsOnTheFirstSuccessfulExport() {
        XCTAssertTrue(ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.0"))
    }

    func testPromptsOncePerVersion() {
        XCTAssertTrue(ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.0"))
        // Further successes on the same version do not prompt again.
        XCTAssertFalse(ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.0"))
        XCTAssertFalse(ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.0"))
    }

    func testPromptsAgainOnNewVersion() {
        for _ in 0..<3 {
            _ = ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.0")
        }
        // A new version allows one more prompt.
        XCTAssertTrue(ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.1"))
        XCTAssertFalse(ReviewRequestManager.registerPositiveMomentAndShouldPrompt(defaults: defaults, currentVersion: "1.1"))
    }
}
