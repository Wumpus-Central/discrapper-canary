let i = (0, n(600975).C)({
    kind: "guild",
    id: "2026-04_server_theme",
    label: "Server Theme",
    defaultConfig: { enabled: !1, rollbackEnabled: !1 },
    treatments: [
        { id: 0, label: "Control", config: { enabled: !1, rollbackEnabled: !1 } },
        { id: 1, label: "Enable Server Theme", config: { enabled: !0, rollbackEnabled: !1 } },
        { id: 2, label: "Rollback UI for Server Theme", config: { enabled: !0, rollbackEnabled: !0 } },
    ],
});
n.d(
    t,
    {},
    {
        Ov: function (e, t) {
            return i.getCurrentConfig({ guildId: e, location: t }, { autoTrackExposure: !1 }).rollbackEnabled;
        },
        g$: i,
        lY: function (e, t) {
            return i.useExperiment({ guildId: e, location: t }, { autoTrackExposure: !1 }).rollbackEnabled;
        },
    },
);
