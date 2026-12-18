var i = n(823459),
    r = n(47671),
    s = n(506988),
    a = n(973654),
    l = n(413599),
    o = n(575155),
    c = n(471865),
    d = n(332560),
    u = n(967535),
    h = n(397504),
    A = n(211824),
    g = n(385803);
n.d(
    t,
    {},
    {
        r: async function (e) {
            if (!(await (0, c.Br)(A.vB.CLIENT_THEME))) return !1;
            r.A.isPreview && ((0, i.S8)(), (0, a.XG)());
            let t = l.A.isSameAsDeviceThemeEnabled(),
                n = (0, u.oB)(r.A.gradientPreset?.id);
            return (
                (!!n && !t) ||
                ((0, h.P)(),
                t && (0, o.i)(),
                (0, h.e)({ theme: g.eJ.theme, backgroundGradientPresetId: g.eJ.id }, e),
                (0, c.VN)(A.vB.CLIENT_THEME),
                !!n ||
                    ((0, d.Cy)({
                        perks: [A.vB.CLIENT_THEME],
                        content: s.uF.CLIENT_THEME_SETTINGS,
                        contentSurface: d.rl.THEME_PICKER,
                    }),
                    !0))
            );
        },
    },
);
