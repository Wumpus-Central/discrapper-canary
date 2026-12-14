let n = (0, t(945810).mj)({
    name: "2026-09-connected-thread-sidebar",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
t.d(
    r,
    {},
    {
        UN: function (e) {
            return n.getConfig({ location: e }).enabled;
        },
        f4: function (e) {
            return n.useConfig({ location: e }).enabled;
        },
    },
);
