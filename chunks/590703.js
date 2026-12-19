var n = l(582128),
    o = l(503698),
    t = l.n(o),
    i = l(435558),
    s = l(855986),
    u = l(793943),
    a = l(476931),
    c = l(875317),
    d = l(413599),
    m = l(253932),
    h = l(141343),
    A = l(843010),
    f = l(467135),
    g = l(47671),
    E = l(162772);
function T(e) {
    return { colors: e?.colors ?? [], gradientAngle: e?.gradientAngle ?? 0, chassisMixAmount: e?.baseMix ?? 74 };
}
function p(e) {
    return { clientThemesCSS: e, clientThemesClassName: t()(E.Gc, E.hK) };
}
l.d(
    r,
    { Gc: () => E.Gc },
    {
        Ay: function () {
            let e,
                r = (0, s.bG)([d.A], () => d.A.theme),
                l = (0, c.Q)(),
                o = n.useMemo(() => {
                    if (null == l) return null;
                    if ("custom" === l.type) {
                        let e = l.customUserThemeSettings,
                            n = e.colors[0];
                        return null == n
                            ? null
                            : (0, E.dY)([...(0, a.kI)(n, r)], e.gradientAngle ?? 0, e.baseMix ?? 74, r);
                    }
                    let e = (0, a.oE)(l.preset, r);
                    return (0, E.dY)(
                        e.colors.map((e) => {
                            let { hex: r } = e;
                            return r;
                        }),
                        e.angle,
                        e.baseMix,
                        r,
                    );
                }, [l, r]),
                v = n.useMemo(() => (null == l ? "" : t()(E.Gc, E.hK)), [l]),
                b =
                    ((e = (0, s.bG)([g.A], () => g.A.gradientPreset)),
                    n.useMemo(() => {
                        if (null == e) return null;
                        let r = g.A.getLinearGradient();
                        return null == r ? null : (0, E.hm)(e, r);
                    }, [e])),
                O = (0, A.G)(),
                _ = (function (e) {
                    let r = (0, s.bG)([d.A], () => d.A.theme),
                        { colors: l, chassisMixAmount: o, gradientAngle: t, setAll: u } = (0, f.k)(),
                        a = m.eh.useSetting().customUserThemeSettings,
                        c = n.useRef(void 0);
                    return (
                        n.useEffect(() => {
                            (0, i.isEqual)(a, c.current) || ((c.current = a), u(T(a)));
                        }, [a, u]),
                        n.useMemo(() => {
                            let {
                                colors: n,
                                chassisMixAmount: i,
                                gradientAngle: s,
                            } = (function (e) {
                                let { draft: r, customThemesSettings: l, isUserSettingsOpen: n } = e;
                                return n ? T(l) : r;
                            })({
                                draft: { colors: l, chassisMixAmount: o, gradientAngle: t },
                                customThemesSettings: a,
                                isUserSettingsOpen: e,
                            });
                            return 0 === n.length ? null : (0, E.dY)(n, s, i, r);
                        }, [l, o, t, a, e, r])
                    );
                })(O),
                y = (0, u.fy)((e) => e.activePanel === u.HP.CUSTOM_THEME),
                D = (0, u.fy)((e) => e.activePanel === u.HP.CLIENT_THEMES);
            return (function (e) {
                let {
                        guildCSS: r,
                        guildClassName: l,
                        customThemeColorCSS: n,
                        backgroundGradientCSS: o,
                        isCustomThemePreviewActive: t,
                        isClientThemesEditorPreviewActive: i,
                        isPerModeThemingActive: s,
                        isNitroLocked: u,
                        isUserSettingsOpen: a,
                    } = e,
                    c = !(s && !u) && !a;
                return t && c && null != n
                    ? p(n)
                    : i && c && null != o
                      ? { clientThemesCSS: o, clientThemesClassName: E.Gc }
                      : null != r
                        ? { clientThemesCSS: r, clientThemesClassName: l }
                        : null == n || s
                          ? null == o
                              ? { clientThemesCSS: "", clientThemesClassName: "" }
                              : { clientThemesCSS: o, clientThemesClassName: E.Gc }
                          : p(n);
            })({
                guildCSS: o,
                guildClassName: v,
                customThemeColorCSS: _,
                backgroundGradientCSS: b,
                isCustomThemePreviewActive: y,
                isClientThemesEditorPreviewActive: D,
                isPerModeThemingActive: (0, h.V)(),
                isNitroLocked: (0, s.bG)([g.A], () => g.A.isPreview),
                isUserSettingsOpen: O,
            });
        },
        Vg: "data-client-themes",
    },
);
