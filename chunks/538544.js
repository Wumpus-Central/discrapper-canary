let i = (0, n(945810).mj)({
    name: "2026-12-contextual-mention-badge-colors",
    kind: "user",
    defaultConfig: { enabled: !1, colorUnreadBar: !1 },
    variations: {
        0: { enabled: !1, colorUnreadBar: !1 },
        1: { enabled: !0, colorUnreadBar: !0 },
        2: { enabled: !0, colorUnreadBar: !0 },
    },
});
n.d(
    t,
    {},
    {
        U: function (e) {
            return i.getConfig({ location: e }, { autoTrackExposure: !1 });
        },
        V: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            return i.useConfig({ location: e }, { autoTrackExposure: t });
        },
    },
);
