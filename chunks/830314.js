let l = (0, n(945810).mj)({
    name: "2026-11-reaction-menu-redesign",
    kind: "user",
    defaultConfig: { enabled: !1, unifiedSearch: !0 },
    variations: { 1: { enabled: !0, unifiedSearch: !0 }, 2: { enabled: !0, unifiedSearch: !1 } },
});
n.d(
    t,
    {},
    {
        G: function (e) {
            return l.useConfig({ location: e }).enabled;
        },
        T: function (e) {
            return l.useConfig({ location: e }).unifiedSearch;
        },
    },
);
