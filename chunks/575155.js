var r = n(462887),
    l = n(817281),
    i = n(47671),
    s = n(644235),
    a = n(967535),
    o = n(973654),
    c = n(413599),
    u = n(185928);
n.d(
    t,
    {},
    {
        V: function (e) {
            if (
                (l.Ay.setShouldSyncAppearanceSettings(!1),
                null == c.A.getSyncedClientTheme(u.Fc.LIGHT) && null == c.A.getSyncedClientTheme(u.Fc.DARK))
            ) {
                let t = c.A.theme,
                    n = null == e ? t : (0, s.Zu)(t),
                    l = (0, r.M)(n) ? u.Fc.DARK : u.Fc.LIGHT,
                    d = i.A.gradientPreset?.id,
                    h = !i.A.isPreview || (0, a.oB)(d) ? d : void 0;
                ((0, o.NA)({ [l]: n }),
                    null != e
                        ? (0, o.qX)(l, { customUserThemeSettings: e })
                        : null != h
                          ? (0, o.qX)(l, { backgroundGradientPresetId: h })
                          : (0, o.qX)(l, { theme: n }));
            }
            ((0, o.ZM)(!0), (0, o.k7)(u.Q_.ON));
        },
        i: function () {
            ((0, o.k7)(u.Q_.OFF), (0, o.ZM)(!1));
        },
    },
);
