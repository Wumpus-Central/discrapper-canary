var l = i(477900),
    s = i(582128),
    a = i(503698),
    r = i.n(a),
    n = i(156150),
    c = i(23339),
    o = i(855986),
    u = i(646514),
    d = i(319060),
    A = i(192308),
    _ = i(403581),
    m = i(866665),
    E = i(939249),
    p = i(844222),
    y = i(866323),
    I = i(717421),
    f = i(212245),
    R = i(688810),
    h = i(402216),
    U = i(694080),
    b = i(82498),
    x = i(287809),
    S = i(129230),
    T = i(927578),
    g = i(650338),
    L = i(821715),
    O = i(286134),
    N = i(652215),
    D = i(682901),
    C = i(146587),
    k = i(288507);
let M = (0, c.xI)(d.A.LIVE_INDICATOR_BORDER_RADIUS),
    v = { opacity: 0, transform: "translate3d(100%, 0, 0)" },
    P = { opacity: 1, transform: "translate3d(0%, 0, 0)" },
    j = { opacity: 0 },
    V = { opacity: 1 },
    F = { borderRadius: `${M}px ${M}px ${M}px ${M}px` },
    G = { borderRadius: `0px ${M}px ${M}px 0px` },
    w = { mass: 1, tension: 500, friction: 18, clamp: !0 };
function H(e) {
    let t,
        a,
        {
            participant: n,
            isUpsellEnabled: c,
            shape: d,
            size: p,
            didTrackUpsellViewed: y,
            setDidTrackUpsellViewed: I,
            className: h,
            premiumIndicator: M,
            quality: v,
        } = e,
        { analyticsLocations: P } = (0, R.Ay)(),
        j = null != (0, L.A)(n);
    try {
        t = (0, g.HB)(v);
    } catch (e) {
        t = !1;
    }
    try {
        a = (0, g.OI)(v);
    } catch (e) {
        a = !1;
    }
    let V = t || a,
        { location: F } = (0, f.p)(),
        G = (0, o.bG)([x.default], () => x.default.getCurrentUser()),
        w = c && !T.Ay.isPremium(G, D.PremiumTypes.TIER_1) && !T.Ay.canStreamQuality(T.Ay.StreamQuality.MID, G),
        H = s.useCallback(() => {
            w &&
                V &&
                (0, A.mM)(async () => {
                    let { default: e } = await Promise.all([i.e(668867), i.e(18630)]).then(i.bind(i, 826789));
                    return (t) => (0, l.jsx)(e, { ...t, analyticsSource: F });
                });
        }, [w, V, F]);
    if (
        (s.useEffect(() => {
            !y &&
                V &&
                (S.default.track(N.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: D.e.STREAM_QUALITY_INDICATOR,
                    has_premium_stream_fps: t,
                    has_premium_stream_resolution: a,
                    location_stack: P,
                }),
                (0, U.sq)(N.U7l.PREMIUM_UPSELL_VIEWED, P, () => (0, b.uq)(D.e.STREAM_QUALITY_INDICATOR, t, a)),
                I(!0));
        }, [t, a, V, y, I, P]),
        null == v)
    )
        return null;
    let W = w && V,
        Y = r()(k.t5, d, j ? k.Y5 : k.Lc, { [k.vk]: W, [k.CF]: p === O.oY.SMALL }),
        Q = (0, l.jsxs)(l.Fragment, {
            children: [
                V ? (0, l.jsx)(_.NitroWheelIcon, { size: "md", color: "currentColor", className: k.fY }) : null,
                (0, l.jsx)("span", { className: k.UD, children: (0, g.ME)(v.maxResolution) }),
                (0, l.jsx)("span", { children: (0, g.Bs)(v.maxFrameRate) }),
            ],
        }),
        $ = (0, l.jsx)(m.m, {
            text: j ? C.intl.string(C.t.q8TiVt) : V ? C.intl.string(C.t.IHgpEn) : C.intl.string(C.t.vLb0VW),
            position: "bottom",
            children: W
                ? (0, l.jsx)(E.D, { onClick: H, className: Y, children: Q })
                : (0, l.jsx)("span", { className: Y, children: Q }),
        });
    return (0, l.jsx)(O.Ay, {
        text: $,
        className: r()(h, { [k.Dc]: V && M }),
        color: u.A.unsafe_rawColors.PRIMARY_500.css,
        shape: d,
        size: p,
    });
}
i.d(
    t,
    {},
    {
        A: (e) => {
            let {
                    participant: t,
                    showQuality: i,
                    isUpsellEnabled: a = !0,
                    size: c,
                    className: o,
                    premiumIndicator: u,
                } = e,
                [d, A] = s.useState(!1),
                _ = (0, g.N5)(t),
                { reducedMotion: m } = s.useContext(p.C),
                E = i && null != _,
                f = (0, y.p)(
                    E,
                    { enter: { from: m.enabled ? j : v, to: m.enabled ? V : P }, leave: m.enabled ? j : v, config: w },
                    "animate-always",
                ),
                R = (0, I.z)({ to: E ? G : F, config: w }, "animate-always");
            return ((e) => {
                let { className: i, popoutProps: s } = e;
                return (0, l.jsxs)("div", {
                    className: r()(k.dr, i),
                    ...s,
                    children: [
                        f((e, i) =>
                            i
                                ? (0, l.jsx)(n.animated.div, {
                                      style: e,
                                      children: (0, l.jsx)(H, {
                                          participant: t,
                                          size: c,
                                          shape: O.Qo.ROUND_LEFT,
                                          isUpsellEnabled: a,
                                          didTrackUpsellViewed: d,
                                          setDidTrackUpsellViewed: A,
                                          premiumIndicator: u,
                                          quality: _,
                                      }),
                                  })
                                : null,
                        ),
                        (0, l.jsx)(n.animated.div, {
                            style: R,
                            className: k.Ok,
                            children: (0, l.jsx)(h.Ay, {
                                look: h.gv.RED,
                                size: c,
                                shape: E ? O.Qo.ROUND_RIGHT : void 0,
                            }),
                        }),
                    ],
                });
            })({ className: o });
        },
    },
);
