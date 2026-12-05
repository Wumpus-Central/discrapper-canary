let i = (0, n(945810).mj)({
    name: "2026-10-favorite-gif-categories",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
n.d(
    t,
    {},
    {
        j: function (e, t) {
            return i.useConfig({ location: e }, t).enabled;
        },
        q: function (e) {
            return i.getConfig({ location: e }).enabled;
        },
    },
);
