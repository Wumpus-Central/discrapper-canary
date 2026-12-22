var i = n(873298),
    r = n(817281),
    a = n(823459),
    s = n(47671),
    l = n(644235),
    o = n(332132),
    d = n(413599),
    u = n(964404),
    c = n(253932),
    _ = n(471865),
    E = n(967535),
    f = n(385803),
    A = n(185928);
n.d(
    t,
    {},
    {
        P: function () {
            (!d.A.isSameAsDeviceThemeEnabled() && (0, E.oB)(s.A.gradientPreset?.id)) ||
                (0, _.fv)({
                    clientTheme: (function () {
                        let e = s.A.gradientPreset;
                        if (d.A.isSameAsDeviceThemeEnabled())
                            return null == e || (0, E.oB)(e.id)
                                ? { theme: d.A.theme }
                                : { theme: e.theme, backgroundGradientPresetId: e.id };
                        if (null != e) return { theme: e.theme, backgroundGradientPresetId: e.id };
                        let { customUserThemeSettings: t } = c.eh.getSetting();
                        return (0, l.lo)(t)
                            ? { theme: d.A.theme, customThemeSettings: t }
                            : u.Ay.useSystemTheme === A.Q_.ON
                              ? { theme: "system" }
                              : { theme: d.A.theme };
                    })(),
                });
        },
        e: function (e, t) {
            let { theme: n, backgroundGradientPresetId: s, customThemeSettings: d } = e,
                u = null != s ? f.ag[s] : null;
            if (null != u) {
                ((0, o.X8)({ isPersisted: !0, analyticsLocations: t, themeName: i.ju[u.id] }),
                    (0, a.bc)(u.id),
                    (0, r.u_)({ backgroundGradientPresetId: u.id, theme: u.theme }));
                return;
            }
            if (((0, a.Py)(), "system" !== n && (0, l.lo)(d))) {
                ((0, o.X8)({ isPersisted: !0, analyticsLocations: t, themeName: "custom theme" }),
                    (0, r.u_)({ theme: n, customUserThemeSettings: d }));
                return;
            }
            ((0, o.X8)({ isPersisted: !0, analyticsLocations: t, themeName: `default ${n}` }), (0, r.u_)({ theme: n }));
        },
    },
);
