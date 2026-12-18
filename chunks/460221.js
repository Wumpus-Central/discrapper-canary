function r(e) {
    return [...e];
}
n(205816);
let o = {
    general: {
        get title() {
            return "General";
        },
    },
    appearance: {
        get title() {
            return "Appearance";
        },
    },
    automations: {
        get title() {
            return "Automations";
        },
    },
    channels: {
        get title() {
            return "Cap channels";
        },
    },
    configuration: {
        get title() {
            return "Configuration";
        },
    },
    sync: {
        get title() {
            return "Sync";
        },
    },
    help: {
        get title() {
            return "Help";
        },
    },
};
function a(e, t, n) {
    return { id: e, component: t, terms: r(n) };
}
function i(e, t, n, r) {
    return { id: `${e}-category`, title: t, contents: n, description: r };
}
n.d(
    t,
    {},
    {
        $X: function (e) {
            return "history" === e || ("string" == typeof e && Object.hasOwn(o, e));
        },
        JJ: r,
        OU: function (e) {
            switch (e) {
                case "general":
                    return [
                        i("general-conversations", "Conversations", [
                            a("general-send-mode", "CapSendModeSetting", [
                                "Start new conversations",
                                "In channel",
                                "In a thread",
                                "In a private thread",
                                "privacy",
                                "send mode",
                                "prompt",
                                "conversation defaults",
                            ]),
                            a("general-auto-jump", "CapAutoJumpSetting", [
                                "Open Cap threads in the Cap area",
                                "auto jump",
                                "routing",
                                "conversation defaults",
                            ]),
                        ]),
                        i("general-navigation", "Navigation", [
                            a("general-pinned", "CapPinnedSetting", [
                                "Pin Cap to the server list",
                                "launcher",
                                "sidebar",
                                "navigation",
                            ]),
                        ]),
                        i(
                            "general-history",
                            "History",
                            [
                                a("general-history", "CapSettingsHistory", [
                                    "History",
                                    "retention",
                                    "events",
                                    "time window",
                                    "Keep history",
                                ]),
                            ],
                            "Applies to every Cap conversation on this account.",
                        ),
                    ];
                case "appearance":
                    return [
                        i("appearance-project-style", "Project style", [
                            a("appearance-project-style", "ProjectStyle", [
                                "Project style",
                                "Grouped blocks",
                                "Spines",
                                "Appearance",
                            ]),
                        ]),
                        i("appearance-density", "List density", [
                            a("appearance-density", "ListDensity", [
                                "List density",
                                "Compact",
                                "Comfortable",
                                "Appearance",
                            ]),
                        ]),
                    ];
                case "configuration":
                    return [
                        i("configuration-config", "Config", [
                            a("configuration-content", "primary", [
                                "Configuration",
                                "Config",
                                "JSON",
                                "update",
                                "version",
                            ]),
                        ]),
                        i("configuration-changelog", "Changelog", [
                            a("configuration-changelog", "CapSettingsChangelog", [
                                "Changelog",
                                "config changes",
                                "version history",
                                "updates",
                            ]),
                        ]),
                    ];
                case "automations":
                    return [
                        i("automations", "Automations", [
                            a("automations-content", "primary", [
                                "Let the client send requests to Cap",
                                "Name stacks automatically",
                                "requests",
                                "stack names",
                                "automations",
                            ]),
                        ]),
                    ];
                case "sync":
                    return [
                        i("sync-status", "Sync", [
                            a("sync-preferences", "CapSettingsSyncPreferences", [
                                "Sync",
                                "Sync now",
                                "status",
                                "on",
                                "off",
                            ]),
                        ]),
                        i("sync-device", "This device", [
                            a("sync-device", "CapSettingsSyncDevice", [
                                "This device",
                                "local data",
                                "Breakdown",
                                "Refresh",
                            ]),
                        ]),
                        i("sync-message", "Sync message", [
                            a("sync-message", "CapSettingsSyncMessage", [
                                "Sync message",
                                "remote data",
                                "pinned message",
                            ]),
                        ]),
                        i("sync-files", "Backup", [
                            a("sync-files", "CapSettingsSyncFiles", ["Backup", "Export", "Import", "files"]),
                        ]),
                        i("sync-advanced", "Advanced", [
                            a("sync-advanced", "CapSettingsSyncAdvanced", [
                                "Advanced",
                                "Diagnostics",
                                "Reset sync data",
                                "Sync interval",
                                "Sync when the window loses focus",
                                "revision",
                                "hash",
                            ]),
                        ]),
                    ];
                case "channels":
                    return [
                        {
                            id: "channels-category",
                            contents: [{ id: "channels-content", component: "primary", terms: "channels" }],
                        },
                    ];
                default:
                    return [{ id: `${e}-category`, contents: [a(`${e}-content`, "primary", [e])] }];
            }
        },
        Tl: o,
        Vm: function (e) {
            return `cap-settings-${e}`;
        },
    },
);
