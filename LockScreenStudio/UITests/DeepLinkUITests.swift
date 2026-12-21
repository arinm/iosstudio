import XCTest

/// The App Store's In-App Event opens the app through
/// `lockscreenstudio://history`, and App Review taps it: it has to land on
/// History whether the app was running or not.
final class DeepLinkUITests: XCTestCase {

    private let link = URL(string: "lockscreenstudio://history")!

    override func setUp() {
        continueAfterFailure = false
    }

    func testLinkOpensHistoryInARunningApp() {
        let driver = AppDriver.launchPro()
        driver.app.open(link)
        XCTAssertTrue(driver.app.navigationBars["History"].waitForExistence(timeout: 10),
                      "the link did not open History")
    }

    func testLinkOpensHistoryOnColdLaunch() {
        let app = XCUIApplication()
        app.launchArguments += ["--uitest-pro", "--uitest-fresh-store", "-hasCompletedOnboarding", "YES"]
        app.terminate()
        app.open(link)
        XCTAssertTrue(app.navigationBars["History"].waitForExistence(timeout: 15),
                      "the link did not open History when it launched the app")
    }
}
