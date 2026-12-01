var t = n(582128),
    u = n(598748),
    i = n(991690),
    a = n(855986),
    r = n(294323),
    d = n(627363),
    o = n(457827),
    c = n(25451),
    s = n(46653),
    f = n(373677),
    m = n(238490),
    p = n(754027),
    h = n(165610);
let _ = 221552 == n.j ? [] : null,
    g = 221552 == n.j ? [] : null,
    v = [i.U.APP_CHANNEL];
function E(e, l, n) {
    return l !== i.U.APP_CHANNEL || n.length < 2 ? null : null != e && n.includes(e) ? e : n[0];
}
n.d(
    l,
    {},
    {
        h: E,
        p: function (e) {
            let {
                    applicationId: l,
                    previewApplicationId: n,
                    declaredActivity: i,
                    previewSupportedSurfaces: R,
                    installScope: y,
                    ownerAuthorizationRevoked: C,
                    testAppAuthorizationMissing: I,
                    mainCardOnly: k = !1,
                    supportsOverlay: w = !1,
                    previewAppChannels: S = _,
                    previewViews: T = g,
                    initialSelection: b,
                    onSelectionChange: A,
                } = e,
                [M, P] = t.useState(b?.mode ?? null),
                [x, G] = t.useState(b?.frameSurface ?? null),
                [N, O] = t.useState(b?.appChannel ?? null),
                [j, B] = t.useState(b?.view ?? null),
                [D, L] = t.useState(l);
            D !== l && (L(l), null != D && (P(null), G(null), O(null), B(null)));
            let U = t.useRef(A);
            (t.useLayoutEffect(() => {
                U.current = A;
            }),
                t.useEffect(() => {
                    U.current?.({ mode: M, frameSurface: x, appChannel: N, view: j });
                }, [M, x, N, j]));
            let Y = null != n && n === l ? n : null,
                H = (0, a.bG)([s.default], () => s.default.getId()),
                { applicationWidgetConfig: J } = (0, r.A)(H, Y ?? void 0),
                X = J?.surfaces,
                F = (0, m.yZ)({
                    widgetTop: X?.[u.m.WIDGET_TOP] != null,
                    widgetBottom: X?.[u.m.WIDGET_BOTTOM] != null,
                    miniProfile: X?.[u.m.MINI_PROFILE] != null,
                }),
                W = null != Y && (k ? F.hasMainCard : F.hasAny),
                { data: Z } = (0, d.YY)(n ?? void 0),
                z = null != n && Z?.bot?.id != null,
                { data: Q, isLoading: $ } = (0, d.YY)(l ?? void 0),
                q = i || (0, c.X)(Q),
                K = null != l && $ && null == Q,
                V = (0, m.P5)(R, {
                    legacy: { hasFrame: q, hasProfileWidget: W, hasBotDm: z },
                    widgetResolvable: null != Y,
                    botDmResolvable: z,
                }),
                ee = T.length > 0,
                el = (0, m.Xm)({
                    installScope: y,
                    ...V,
                    hasFrame: V.hasFrame || ee,
                    hasOverlay: w,
                    ownerAuthorizationRevoked: C,
                    testAppAuthorizationMissing: I,
                }),
                en = t.useMemo(() => (ee ? v : (0, f.hR)(R)), [ee, R]),
                et = (0, f.PH)(x, en),
                eu = ee
                    ? (T.find((e) => {
                          let { id: l } = e;
                          return l === j;
                      }) ?? T[0])
                    : null,
                ei = ee ? null : E(N, et, S),
                ea = eu?.id ?? ei,
                er = t.useMemo(() => (null == ea ? void 0 : { customId: ea }), [ea]);
            return (
                t.useEffect(() => {
                    if (null != l)
                        for (let e of (0, p.Mm)(l)) {
                            let l = e.surface.type !== (0, f.BR)(et),
                                n = (((0, h.x1)(e) ? e.data.launch.customId : e.launch?.customId) ?? null) !== ea;
                            (l || n) && (0, o.r)(e.id);
                        }
                }, [l, et, ea]),
                {
                    availability: el,
                    isResolving: K,
                    activeMode: K ? null : (0, m.Qs)(M, el),
                    setMode: P,
                    frameSurface: et,
                    frameSurfaceOptions: en,
                    setFrameSurface: G,
                    appChannel: ei,
                    setAppChannel: O,
                    view: eu,
                    setView: B,
                    frameLaunchParams: er,
                    widgetApplicationId: Y,
                }
            );
        },
    },
);
