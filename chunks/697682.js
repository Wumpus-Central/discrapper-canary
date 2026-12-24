n.d(t, { A: () => E });
var r = n(477900),
    i = n(582128),
    l = n(503698),
    a = n.n(l),
    o = n(646514),
    s = n(97808),
    u = n(654107),
    c = n(707683);
let d = function (e) {
    let { children: t, shouldAnimate: n } = e;
    return n
        ? (0, r.jsx)("div", { className: c.nw, children: (0, r.jsx)("div", { className: c.WH, children: t }) })
        : t;
};
var h = n(543699),
    m = n(527212),
    f = n(991988),
    p = n(917445);
let g = (0, n(945810).mj)({
    name: "2026-09-video-background-profile-fetch",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var A = n(652215),
    v = n(996988),
    b = n(621647);
let E = function (e) {
    let {
            style: t,
            src: n,
            backgroundSrc: l,
            userId: c,
            guildId: E,
            pulseSpeakingIndicator: y = !1,
            speaking: I = !1,
            ...C
        } = e,
        S = l ?? n,
        x = (0, u.Ay)(S, o.A.unsafe_rawColors.PRIMARY_800.css),
        w = g.useConfig({ location: "VideoBackground" }).enabled,
        T = (0, m.Ay)(c ?? "", E),
        k = (0, h.tM)(T?.themeColors?.[0]) ?? A.NJ8.DARK,
        { profileThemeStyle: _, profileThemeClassName: R } = (0, f.A)({
            theme: k,
            themeType: v.d.VIDEO_TILE_BACKGROUND,
            primaryColor: T?.themeColors?.[0] ?? null,
            secondaryColor: T?.themeColors?.[1] ?? null,
        }),
        P = T?.themeColors?.[0] != null && T?.themeColors?.[1] != null;
    if (
        (i.useEffect(() => {
            null != c && w && (0, p.A)(c, void 0, { guildId: E });
        }, [w, c, E]),
        null == n)
    )
        return null;
    let M = (0, r.jsx)(s.eu, { className: b.R, src: n, ...C }),
        O = { ...t, backgroundColor: x };
    return (0, r.jsx)("div", {
        style: P ? { ...t, ..._ } : { ...O },
        className: a()(b.T, { [R]: P }),
        children: y ? (0, r.jsx)(d, { shouldAnimate: I, children: M }) : M,
    });
};
