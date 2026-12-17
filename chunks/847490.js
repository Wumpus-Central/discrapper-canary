let i = (0, n(945810).mj)({
    kind: "user",
    name: "2026-12-game-invites-channels-list-view",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
n.d(
    t,
    {},
    {
        $: function () {
            return i.getConfig({ location: "GameInvitesListView" }, { autoTrackExposure: !1 }).enabled;
        },
        A: function () {
            let { enabled: e } = i.useConfig({ location: "GameInvitesListView" });
            return e;
        },
    },
);
