var t = n(582128),
    u = n(598748),
    i = n(991690),
    r = n(855986),
    a = n(294323),
    d = n(627363),
    o = n(457827),
    c = n(25451),
    s = n(46653),
    f = n(373677),
    m = n(238490),
    p = n(754027),
    h = n(165610);
let _ = 221552 == n.j ? [] : null,
    v = 221552 == n.j ? [] : null,
    g = [i.U.APP_CHANNEL];
function k(e, l, n) {
    return l !== i.U.APP_CHANNEL || n.length < 2 ? null : null != e && n.includes(e) ? e : n[0];
}
n.d(
    l,
    {},
    {
        h: k,
        p: function (e) {
            let {
                    applicationId: l,
                    previewApplicationId: n,
                    declaredActivity: i,
                    previewSupportedSurfaces: w,
                    installScope: y,
                    ownerAuthorizationRevoked: C,
                    testAppAuthorizationMissing: b,
                    mainCardOnly: E = !1,
                    supportsOverlay: R = !1,
                    previewAppChannels: I = _,
                    previewViews: P = v,
                    initialSelection: x,
                    onSelectionChange: A,
                } = e,
                [S, M] = t.useState(x?.mode ?? null),
                [O, T] = t.useState(x?.frameSurface ?? null),
                [j, G] = t.useState(x?.appChannel ?? null),
                [B, N] = t.useState(x?.view ?? null),
                [L, Y] = t.useState(l);
            L !== l && (Y(l), null != L && (M(null), T(null), G(null), N(null)));
            let D = t.useRef(A);
            (t.useLayoutEffect(() => {
                D.current = A;
            }),
                t.useEffect(() => {
                    D.current?.({ mode: S, frameSurface: O, appChannel: j, view: B });
                }, [S, O, j, B]));
            let H = null != n && n === l ? n : null,
                F = (0, r.bG)([s.default], () => s.default.getId()),
                { applicationWidgetConfig: U } = (0, a.A)(F, H ?? void 0),
                J = U?.surfaces,
                W = (0, m.yZ)({
                    widgetTop: J?.[u.m.WIDGET_TOP] != null,
                    widgetBottom: J?.[u.m.WIDGET_BOTTOM] != null,
                    miniProfile: J?.[u.m.MINI_PROFILE] != null,
                }),
                X = null != H && (E ? W.hasMainCard : W.hasAny),
                { data: Z } = (0, d.YY)(n ?? void 0),
                z = null != n && Z?.bot?.id != null,
                { data: Q, isLoading: $ } = (0, d.YY)(l ?? void 0),
                q = i || (0, c.X)(Q),
                K = null != l && $ && null == Q,
                V = (0, m.P5)(w, {
                    legacy: { hasFrame: q, hasProfileWidget: X, hasBotDm: z },
                    widgetResolvable: null != H,
                    botDmResolvable: z,
                }),
                ee = P.length > 0,
                el = (0, m.Xm)({
                    installScope: y,
                    ...V,
                    hasFrame: V.hasFrame || ee,
                    hasOverlay: R,
                    ownerAuthorizationRevoked: C,
                    testAppAuthorizationMissing: b,
                }),
                en = t.useMemo(() => (ee ? g : (0, f.hR)(w)), [ee, w]),
                et = (0, f.PH)(O, en),
                eu = ee
                    ? (P.find((e) => {
                          let { id: l } = e;
                          return l === B;
                      }) ?? P[0])
                    : null,
                ei = ee ? null : k(j, et, I),
                er = eu?.id ?? ei,
                ea = t.useMemo(() => (null == er ? void 0 : { customId: er }), [er]);
            return (
                t.useEffect(() => {
                    if (null != l)
                        for (let e of (0, p.Mm)(l)) {
                            let l = e.surface.type !== (0, f.BR)(et),
                                n = (((0, h.x1)(e) ? e.data.launch.customId : e.launch?.customId) ?? null) !== er;
                            (l || n) && (0, o.r)(e.id);
                        }
                }, [l, et, er]),
                {
                    availability: el,
                    isResolving: K,
                    activeMode: K ? null : (0, m.Qs)(S, el),
                    setMode: M,
                    frameSurface: et,
                    frameSurfaceOptions: en,
                    setFrameSurface: T,
                    appChannel: ei,
                    setAppChannel: G,
                    view: eu,
                    setView: N,
                    frameLaunchParams: ea,
                    widgetApplicationId: H,
                }
            );
        },
    },
);
