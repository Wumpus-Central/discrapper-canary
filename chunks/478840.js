var i = n(310784),
    o = n.n(i),
    l = n(325335),
    r = n(998304),
    a = n(673375);
let s = "#ffffff",
    c = "#36393e";
n.d(
    t,
    {},
    {
        V: function (e, t, n) {
            if (null == e || e.length < 1) return null;
            let i = (function (e) {
                    let { colors: t, saturationFactor: n = 1, shouldProcessMobileColors: i = !1 } = e,
                        u = (function (e) {
                            let { colors: t, saturationFactor: n = 1 } = e;
                            if (null == t || t.length < 1) return null;
                            let i = (0, r.h6)(t),
                                a = l.A.parseString(i);
                            if (null == a) return null;
                            let u = (0, r.IB)(a.red, a.blue, a.green),
                                d =
                                    (0, r.lZ)({
                                        foreground: o()((0, r.fE)(a, 0.6, !0).toHexString()),
                                        background: o()(s),
                                        ratio: 3,
                                        saturationFactor: n,
                                    }) ?? a,
                                m =
                                    (0, r.lZ)({
                                        foreground: o()((0, r.fE)(a, 0.6, !1).toHexString()),
                                        background: o()(c),
                                        ratio: 5,
                                        saturationFactor: n,
                                    }) ?? a,
                                g = (0, r.lZ)({
                                    foreground: o()(i),
                                    background: o()(s),
                                    ratio: 7,
                                    saturationFactor: n,
                                }),
                                f = (0, r.lZ)({
                                    foreground: o()(i),
                                    background: o()(c),
                                    ratio: 7,
                                    saturationFactor: n,
                                });
                            return {
                                LIGHT: {
                                    accentColor: g?.hex(),
                                    backgroundColor: (0, r.WN)({ colorRGB: d, saturationFactor: n }),
                                    highlightColor: a?.toHexString(),
                                    opacity: u?.saturation < 0.1 ? 0.35 : 0.1,
                                },
                                DARK: {
                                    accentColor: f?.hex(),
                                    backgroundColor: (0, r.WN)({ colorRGB: m, saturationFactor: n }),
                                    highlightColor: a?.toHexString(),
                                    opacity: u?.saturation < 0.1 ? 0.5 : 0.2,
                                },
                            };
                        })({ colors: t, saturationFactor: n });
                    return a.A.applyPlatformToThemedEmojiColorPalette({ palette: u, shouldProcessMobileColors: i });
                })({ colors: e, saturationFactor: t }),
                u = n ? i?.DARK : i?.LIGHT;
            return {
                backgroundColor: u?.backgroundColor,
                accentColor: u?.accentColor,
                highlightColor: u?.highlightColor,
                opacity: u?.opacity ?? 0.15,
            };
        },
    },
);
