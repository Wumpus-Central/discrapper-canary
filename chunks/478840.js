var i = n(310784),
    l = n.n(i),
    a = n(325335),
    r = n(998304),
    o = n(673375);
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
                        d = (function (e) {
                            let { colors: t, saturationFactor: n = 1 } = e;
                            if (null == t || t.length < 1) return null;
                            let i = (0, r.h6)(t),
                                o = a.A.parseString(i);
                            if (null == o) return null;
                            let d = (0, r.IB)(o.red, o.blue, o.green),
                                u =
                                    (0, r.lZ)({
                                        foreground: l()((0, r.fE)(o, 0.6, !0).toHexString()),
                                        background: l()(s),
                                        ratio: 3,
                                        saturationFactor: n,
                                    }) ?? o,
                                m =
                                    (0, r.lZ)({
                                        foreground: l()((0, r.fE)(o, 0.6, !1).toHexString()),
                                        background: l()(c),
                                        ratio: 5,
                                        saturationFactor: n,
                                    }) ?? o,
                                p = (0, r.lZ)({
                                    foreground: l()(i),
                                    background: l()(s),
                                    ratio: 7,
                                    saturationFactor: n,
                                }),
                                g = (0, r.lZ)({
                                    foreground: l()(i),
                                    background: l()(c),
                                    ratio: 7,
                                    saturationFactor: n,
                                });
                            return {
                                LIGHT: {
                                    accentColor: p?.hex(),
                                    backgroundColor: (0, r.WN)({ colorRGB: u, saturationFactor: n }),
                                    highlightColor: o?.toHexString(),
                                    opacity: d?.saturation < 0.1 ? 0.35 : 0.1,
                                },
                                DARK: {
                                    accentColor: g?.hex(),
                                    backgroundColor: (0, r.WN)({ colorRGB: m, saturationFactor: n }),
                                    highlightColor: o?.toHexString(),
                                    opacity: d?.saturation < 0.1 ? 0.5 : 0.2,
                                },
                            };
                        })({ colors: t, saturationFactor: n });
                    return o.A.applyPlatformToThemedEmojiColorPalette({ palette: d, shouldProcessMobileColors: i });
                })({ colors: e, saturationFactor: t }),
                d = n ? i?.DARK : i?.LIGHT;
            return {
                backgroundColor: d?.backgroundColor,
                accentColor: d?.accentColor,
                highlightColor: d?.highlightColor,
                opacity: d?.opacity ?? 0.15,
            };
        },
    },
);
