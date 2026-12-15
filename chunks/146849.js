var i = n(945810),
    a = n(813645),
    r = n(735729);
let s = (0, i.mj)({
        name: "2025-04-native-markdown",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    l = (0, i.mj)({
        name: "2026-10-native-markdown-setting",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    o = "enable_native_markdown";
n.d(
    t,
    {},
    {
        I2: function (e) {
            let { location: t } = e,
                n = l.useConfig({ location: t }).enabled,
                i = (0, r.A)(o),
                a = s.useConfig({ location: t }).enabled;
            return { enabled: n ? i : a };
        },
        XQ: o,
        wG: l,
        wr: function (e, t) {
            let { location: n } = e;
            return l.getConfig({ location: n }, t).enabled ? a.A.get(o) : s.getConfig({ location: n }, t).enabled;
        },
    },
);
