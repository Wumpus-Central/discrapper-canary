var i = n(462887),
    r = n(817281),
    s = n(47671),
    a = n(644235),
    l = n(967535),
    o = n(973654),
    c = n(413599),
    d = n(185928);
n.d(
    t,
    {},
    {
        V: function (e) {
            if (
                (r.Ay.setShouldSyncAppearanceSettings(!1),
                null == c.A.getSyncedClientTheme(d.Fc.LIGHT) && null == c.A.getSyncedClientTheme(d.Fc.DARK))
            ) {
                let t = c.A.theme,
                    n = null == e ? t : (0, a.Zu)(t),
                    r = (0, i.M)(n) ? d.Fc.DARK : d.Fc.LIGHT,
                    u = s.A.gradientPreset?.id,
                    h = !s.A.isPreview || (0, l.oB)(u) ? u : void 0;
                ((0, o.NA)({ [r]: n }),
                    null != e
                        ? (0, o.qX)(r, { customUserThemeSettings: e })
                        : null != h
                          ? (0, o.qX)(r, { backgroundGradientPresetId: h })
                          : (0, o.qX)(r, { theme: n }));
            }
            ((0, o.ZM)(!0), (0, o.k7)(d.Q_.ON));
        },
        i: function () {
            ((0, o.k7)(d.Q_.OFF), (0, o.ZM)(!1));
        },
    },
);
