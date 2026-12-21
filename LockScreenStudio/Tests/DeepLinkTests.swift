import XCTest
@testable import LockScreenStudio

/// The In-App Event opens the app through `lockscreenstudio://history`, and
/// template files arrive through the same `onOpenURL`.
@MainActor
final class DeepLinkTests: XCTestCase {

    func testHistoryLinkOpensHistory() {
        let coordinator = DeepLinkCoordinator()
        XCTAssertTrue(coordinator.handle(URL(string: "lockscreenstudio://history")!))
        XCTAssertEqual(coordinator.consume(), .history)
        XCTAssertNil(coordinator.consume(), "a link opens its screen once")
    }

    func testSchemeAndHostIgnoreCase() {
        XCTAssertEqual(DeepLinkCoordinator.destination(for: URL(string: "LockScreenStudio://History")!), .history)
    }

    /// An unknown path is still ours: the app opens, on the gallery.
    func testUnknownPathOpensTheAppOnly() {
        let coordinator = DeepLinkCoordinator()
        XCTAssertTrue(coordinator.handle(URL(string: "lockscreenstudio://somewhere")!))
        XCTAssertNil(coordinator.consume())
    }

    /// A shared template is a file URL with our extension; it must reach the
    /// import path, not be swallowed here.
    func testTemplateFilesAreLeftToTheImporter() {
        let coordinator = DeepLinkCoordinator()
        let file = URL(fileURLWithPath: "/tmp/Morning.lockscreenstudio")
        XCTAssertFalse(coordinator.handle(file))
        XCTAssertNil(coordinator.pending)
    }
}
