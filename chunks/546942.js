let t = (0, i(945810).mj)({
    kind: "user",
    name: "2026-12-custom-typing-indicator-desktop",
    defaultConfig: { canSet: !1, canView: !1 },
    variations: { 0: { canSet: !1, canView: !1 }, 1: { canSet: !0, canView: !0 }, 2: { canSet: !1, canView: !0 } },
});
i.d(
    e,
    {},
    {
        DQ: function (n) {
            return t.useConfig({ location: n }).canView;
        },
        GZ: function (n) {
            return t.useConfig({ location: n }).canSet;
        },
    },
);
