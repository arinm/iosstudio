import Foundation

/// Routes `lockscreenstudio://` links to a screen. The App Store's In-App
/// Event card opens the app through one, and Apple requires an event to have
/// a deep link. Held by the app and read by the gallery, the same way
/// template imports are, so a link that arrives during onboarding still opens
/// its screen once the gallery appears.
@MainActor
final class DeepLinkCoordinator: ObservableObject {
    enum Destination: Equatable {
        case history
    }

    nonisolated static let scheme = "lockscreenstudio"

    @Published private(set) var pending: Destination?

    /// Takes the URL if it uses our scheme, and returns whether it did.
    /// Template files also arrive through `onOpenURL`, as `file:` URLs, and
    /// are left to the import path.
    @discardableResult
    func handle(_ url: URL) -> Bool {
        guard Self.isOurs(url) else { return false }
        // An unknown path still opens the app, which is all it can promise.
        pending = Self.destination(for: url)
        return true
    }

    func consume() -> Destination? {
        defer { pending = nil }
        return pending
    }

    nonisolated static func isOurs(_ url: URL) -> Bool {
        url.scheme?.lowercased() == scheme
    }

    /// `lockscreenstudio://history` opens History.
    nonisolated static func destination(for url: URL) -> Destination? {
        guard isOurs(url) else { return nil }
        switch url.host?.lowercased() {
        case "history": return .history
        default: return nil
        }
    }
}
