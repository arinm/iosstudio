import SwiftUI

struct SettingsView: View {
    @EnvironmentObject private var subscriptionManager: SubscriptionManager
    @Environment(\.dismiss) private var dismiss
    @AppStorage("appTheme") private var appTheme: String = "auto"
    @AppStorage("selectedAccent") private var selectedAccent: String = "indigo"

    @AppStorage("autoRefreshEnabled") private var autoRefreshEnabled = false
    @AppStorage("autoRefreshInterval") private var autoRefreshInterval: Double = 24
    @AppStorage("automationMode") private var automationMode: String = "off" // off | builtin | shortcuts
    /// Lives in the App Group suite so the Shortcuts-triggered intents read the
    /// same value — see `AutomationPreferences`.
    @AppStorage(AutomationPreferences.savesToPhotosKey, store: AutomationPreferences.defaults)
    private var automationSavesToPhotos = false

    @State private var calendarAuthorized = false
    @State private var showPaywall = false
    @State private var showShortcutsGuide = false

    var body: some View {
        NavigationStack {
            List {
                appearanceSection
                automationSection
                dataSection
                subscriptionSection
                aboutSection
                #if DEBUG
                debugSection
                #endif
            }
            .navigationTitle("Settings")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .confirmationAction) {
                    Button("Done") { dismiss() }
                }
            }
        .sheet(isPresented: $showPaywall) {
            PaywallView(source: "settings")
            }
            .sheet(isPresented: $showShortcutsGuide) {
                ShortcutsGuideView()
            }
            .task { await checkCalendarAccess() }
        }
    }

    // MARK: - Appearance

    private var appearanceSection: some View {
        Section("Appearance") {
            Picker("Theme", selection: $appTheme) {
                Text("System").tag("auto")
                Text("Light").tag("light")
                Text("Dark").tag("dark")
            }

            Picker("Accent Color", selection: $selectedAccent) {
                ForEach(AccentColorOption.allCases) { option in
                    HStack {
                        Circle()
                            .fill(option.color)
                            .frame(width: 16, height: 16)
                        Text(option.rawValue.capitalized)
                        if option.isPro && !subscriptionManager.isPro {
                            Text("PRO")
                                .font(.system(size: 9, weight: .bold))
                                .foregroundStyle(.indigo)
                        }
                    }
                    .tag(option.rawValue)
                }
            }
            .onChange(of: selectedAccent) { _, newValue in
                if let option = AccentColorOption(rawValue: newValue),
                   option.isPro && !subscriptionManager.isPro {
                    selectedAccent = "indigo"
                    showPaywall = true
                }
            }
        }
    }

    // MARK: - Automation (unified BGTask + Shortcuts surface)

    private var automationSection: some View {
        Section {
            Picker("Mode", selection: $automationMode) {
                Text("Off").tag("off")
                Text("Built-in").tag("builtin")
                Text("Shortcuts (recommended)").tag("shortcuts")
            }
            .onChange(of: automationMode) { _, newValue in
                applyAutomationMode(newValue)
            }

            if automationMode == "builtin" {
                Picker("Frequency", selection: $autoRefreshInterval) {
                    Text("Every 6 hours").tag(6.0)
                    Text("Every 12 hours").tag(12.0)
                    Text("Daily").tag(24.0)
                    Text("Every 2 days").tag(48.0)
                }
                .onChange(of: autoRefreshInterval) { _, _ in
                    BackgroundTaskManager.shared.cancelScheduledRefresh()
                    BackgroundTaskManager.shared.scheduleRefreshIfEnabled()
                }
            }

            if automationMode == "shortcuts" {
                Button {
                    showShortcutsGuide = true
                } label: {
                    Label("Open Automation Gallery", systemImage: "bolt.fill")
                }
                Toggle("Also save to Photos", isOn: $automationSavesToPhotos)
            }
        } header: {
            Text("Automation")
        } footer: {
            Text(automationFooter)
        }
    }

    private var automationFooter: String {
        switch automationMode {
        case "builtin":
            return "iOS picks an opportune moment within your chosen window - exact timing isn't guaranteed. A fresh wallpaper is saved to Photos and a notification lets you know it is ready. For precise scheduling (e.g. 7:00 AM sharp), use Shortcuts instead."
        case "shortcuts":
            return automationSavesToPhotos
                ? "Pick a ready-made automation - morning refresh, alarm trigger, focus-mode theme switch - and run it exactly when you specify. Pair it with the Shortcuts \"Set Wallpaper Photo\" action and your Lock Screen updates itself, hands-free.\n\nEvery run also keeps a copy in Photos. Handy as a history, but a daily automation adds up fast."
                : "Pick a ready-made automation - morning refresh, alarm trigger, focus-mode theme switch - and run it exactly when you specify. Pair it with the Shortcuts \"Set Wallpaper Photo\" action and your Lock Screen updates itself, hands-free.\n\nTurn on \"Also save to Photos\" only if you want a copy of every wallpaper in your library - the Set Wallpaper Photo step doesn\'t need one."
        default:
            return "Off: your wallpaper won't update on its own. Pick Built-in for fire-and-forget, or Shortcuts for precise scheduling."
        }
    }

    private func applyAutomationMode(_ mode: String) {
        switch mode {
        case "builtin":
            autoRefreshEnabled = true
            Task {
                _ = await BackgroundTaskManager.shared.requestNotificationPermission()
            }
            BackgroundTaskManager.shared.scheduleRefreshIfEnabled()
        case "shortcuts":
            // BGTask path off, but we still want notifications: they're how the
            // user learns a run happened at all, and they carry the "needs
            // Photos access" recovery prompt when the archive is switched on.
            autoRefreshEnabled = false
            BackgroundTaskManager.shared.cancelScheduledRefresh()
            Task {
                _ = await BackgroundTaskManager.shared.requestNotificationPermission()
            }
        default:
            autoRefreshEnabled = false
            BackgroundTaskManager.shared.cancelScheduledRefresh()
        }
    }

    // MARK: - Data

    private var dataSection: some View {
        Section("Data") {
            HStack {
                Label("Calendar Access", systemImage: "calendar")
                Spacer()
                if calendarAuthorized {
                    Image(systemName: "checkmark.circle.fill")
                        .foregroundStyle(.green)
                } else {
                    Button("Enable") {
                        Task {
                            let service = CalendarService()
                            calendarAuthorized = await service.requestAccess()
                        }
                    }
                    .font(.subheadline)
                }
            }

            NavigationLink {
                ExportHistoryView()
            } label: {
                Label("Export History", systemImage: "clock.arrow.circlepath")
            }
        }
    }

    // MARK: - Subscription

    private var subscriptionSection: some View {
        Section("Subscription") {
            HStack {
                Text("Plan")
                Spacer()
                Text(subscriptionManager.isPro ? "Pro" : "Free")
                    .foregroundStyle(.secondary)
            }

            if !subscriptionManager.isPro {
                Button {
                    showPaywall = true
                } label: {
                    Label("Upgrade to Pro", systemImage: "crown.fill")
                        .foregroundStyle(.indigo)
                }
            }

            Button {
                Task {
                    AnalyticsService.shared.track(
                        .restoreStarted,
                        properties: ["source": "settings"]
                    )
                    let outcome = await subscriptionManager.restorePurchases()
                    let event: AnalyticsEvent.Name
                    switch outcome {
                    case .restored: event = .restoreCompleted
                    case .noPurchases: event = .restoreNoPurchases
                    case .failed: event = .restoreFailed
                    }
                    AnalyticsService.shared.track(event, properties: ["source": "settings"])
                }
            } label: {
                Text("Restore Purchases")
            }

            if subscriptionManager.isPro {
                Button {
                    // Open subscription management
                    if let url = URL(string: "https://apps.apple.com/account/subscriptions") {
                        UIApplication.shared.open(url)
                    }
                } label: {
                    Text("Manage Subscription")
                }
            }
        }
    }

    // MARK: - Debug (only in DEBUG builds)

    #if DEBUG
    @AppStorage("debug_force_pro") private var debugForcePro = false

    private var debugSection: some View {
        Section("Debug") {
            Toggle("Force Pro", isOn: $debugForcePro)
        }
    }
    #endif

    // MARK: - About

    private var aboutSection: some View {
        Section("About") {
            HStack {
                Text("Version")
                Spacer()
                Text(Bundle.main.appVersion)
                    .foregroundStyle(.secondary)
            }

            // Opens the App Store's write-a-review sheet. The system prompt is
            // throttled by iOS, so this is the one way a happy user can always
            // leave a rating.
            Link(destination: URL(string: "https://apps.apple.com/app/id6761021115?action=write-review")!) {
                Label("Rate Lock Screen Studio", systemImage: "star")
            }
            .accessibilityIdentifier("settings.rateApp")

            Link("Privacy Policy", destination: URL(string: "https://www.lockscreenstudio.com/privacy")!)
            Link("Terms of Service", destination: URL(string: "https://www.lockscreenstudio.com/terms")!)
        }
    }

    // MARK: - Helpers

    private func checkCalendarAccess() async {
        let service = CalendarService()
        calendarAuthorized = await service.authorizationStatus == .authorized
    }
}

// MARK: - Bundle Extension

extension Bundle {
    var appVersion: String {
        let version = infoDictionary?["CFBundleShortVersionString"] as? String ?? "1.0"
        let build = infoDictionary?["CFBundleVersion"] as? String ?? "1"
        return "\(version) (\(build))"
    }
}

#Preview {
    SettingsView()
        .environmentObject(SubscriptionManager())
}
