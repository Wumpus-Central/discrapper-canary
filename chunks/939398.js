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
                    initialSelection: S,
                    onSelectionChange: x,
                } = e,
                [A, M] = t.useState(S?.mode ?? null),
                [j, G] = t.useState(S?.frameSurface ?? null),
                [O, T] = t.useState(S?.appChannel ?? null),
                [B, N] = t.useState(S?.view ?? null),
                [D, L] = t.useState(l);
            D !== l && (L(l), null != D && (M(null), G(null), T(null), N(null)));
            let Y = t.useRef(x);
            (t.useLayoutEffect(() => {
                Y.current = x;
            }),
                t.useEffect(() => {
                    Y.current?.({ mode: A, frameSurface: j, appChannel: O, view: B });
                }, [A, j, O, B]));
            let H = null != n && n === l ? n : null,
                F = (0, a.bG)([s.default], () => s.default.getId()),
                { applicationWidgetConfig: U } = (0, r.A)(F, H ?? void 0),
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
                et = (0, f.PH)(j, en),
                eu = ee
                    ? (P.find((e) => {
                          let { id: l } = e;
                          return l === B;
                      }) ?? P[0])
                    : null,
                ei = ee ? null : k(O, et, I),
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
                    activeMode: K ? null : (0, m.Qs)(A, el),
                    setMode: M,
                    frameSurface: et,
                    frameSurfaceOptions: en,
                    setFrameSurface: G,
                    appChannel: ei,
                    setAppChannel: T,
                    view: eu,
                    setView: N,
                    frameLaunchParams: er,
                    widgetApplicationId: H,
                }
            );
        },
    },
);
