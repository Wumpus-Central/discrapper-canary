var i = l(477900),
    s = l(582128),
    a = l(503698),
    n = l.n(a),
    r = l(156150),
    c = l(23339),
    u = l(855986),
    d = l(646514),
    o = l(319060),
    A = l(192308),
    _ = l(403581),
    m = l(866665),
    p = l(939249),
    E = l(844222),
    y = l(866323),
    I = l(717421),
    R = l(212245),
    f = l(688810),
    h = l(402216),
    x = l(694080),
    S = l(82498),
    T = l(287809),
    U = l(129230),
    b = l(448645),
    L = l(650338),
    O = l(821715),
    g = l(286134),
    N = l(652215),
    D = l(682901),
    C = l(792996),
    k = l(288507);
let M = (0, c.xI)(o.A.LIVE_INDICATOR_BORDER_RADIUS),
    P = { opacity: 0, transform: "translate3d(100%, 0, 0)" },
    v = { opacity: 1, transform: "translate3d(0%, 0, 0)" },
    j = { opacity: 0 },
    V = { opacity: 1 },
    G = { borderRadius: `${M}px ${M}px ${M}px ${M}px` },
    w = { borderRadius: `0px ${M}px ${M}px 0px` },
    F = { mass: 1, tension: 500, friction: 18, clamp: !0 };
function H(e) {
    let t,
        a,
        {
            participant: r,
            isUpsellEnabled: c,
            shape: o,
            size: E,
            didTrackUpsellViewed: y,
            setDidTrackUpsellViewed: I,
            className: h,
            premiumIndicator: M,
            quality: P,
        } = e,
        { analyticsLocations: v } = (0, f.Ay)(),
        j = null != (0, O.A)(r);
    try {
        t = (0, L.HB)(P);
    } catch (e) {
        t = !1;
    }
    try {
        a = (0, L.OI)(P);
    } catch (e) {
        a = !1;
    }
    let V = t || a,
        { location: G } = (0, R.p)(),
        w = (0, u.bG)([T.default], () => T.default.getCurrentUser()),
        F = c && !b.Ay.isPremium(w, D.PremiumTypes.TIER_1) && !b.Ay.canStreamQuality(b.Ay.StreamQuality.MID, w),
        H = s.useCallback(() => {
            F &&
                V &&
                (0, A.mM)(async () => {
                    let { default: e } = await Promise.all([l.e(668867), l.e(18630)]).then(l.bind(l, 826789));
                    return (t) => (0, i.jsx)(e, { ...t, analyticsSource: G });
                });
        }, [F, V, G]);
    if (
        (s.useEffect(() => {
            !y &&
                V &&
                (U.default.track(N.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: D.e.STREAM_QUALITY_INDICATOR,
                    has_premium_stream_fps: t,
                    has_premium_stream_resolution: a,
                    location_stack: v,
                }),
                (0, x.sq)(N.U7l.PREMIUM_UPSELL_VIEWED, v, () => (0, S.uq)(D.e.STREAM_QUALITY_INDICATOR, t, a)),
                I(!0));
        }, [t, a, V, y, I, v]),
        null == P)
    )
        return null;
    let W = F && V,
        Y = n()(k.t5, o, j ? k.Y5 : k.Lc, { [k.vk]: W, [k.CF]: E === g.oY.SMALL }),
        Q = (0, i.jsxs)(i.Fragment, {
            children: [
                V ? (0, i.jsx)(_.NitroWheelIcon, { size: "md", color: "currentColor", className: k.fY }) : null,
                (0, i.jsx)("span", { className: k.UD, children: (0, L.ME)(P.maxResolution) }),
                (0, i.jsx)("span", { children: (0, L.Bs)(P.maxFrameRate) }),
            ],
        }),
        $ = (0, i.jsx)(m.m, {
            text: j ? C.intl.string(C.t.q8TiVt) : V ? C.intl.string(C.t.IHgpEn) : C.intl.string(C.t.vLb0VW),
            position: "bottom",
            children: W
                ? (0, i.jsx)(p.D, { onClick: H, className: Y, children: Q })
                : (0, i.jsx)("span", { className: Y, children: Q }),
        });
    return (0, i.jsx)(g.Ay, {
        text: $,
        className: n()(h, { [k.Dc]: V && M }),
        color: d.A.unsafe_rawColors.PRIMARY_500.css,
        shape: o,
        size: E,
    });
}
l.d(
    t,
    {},
    {
        A: (e) => {
            let {
                    participant: t,
                    showQuality: l,
                    isUpsellEnabled: a = !0,
                    size: c,
                    className: u,
                    premiumIndicator: d,
                } = e,
                [o, A] = s.useState(!1),
                _ = (0, L.N5)(t),
                { reducedMotion: m } = s.useContext(E.C),
                p = l && null != _,
                R = (0, y.p)(
                    p,
                    { enter: { from: m.enabled ? j : P, to: m.enabled ? V : v }, leave: m.enabled ? j : P, config: F },
                    "animate-always",
                ),
                f = (0, I.z)({ to: p ? w : G, config: F }, "animate-always");
            return ((e) => {
                let { className: l, popoutProps: s } = e;
                return (0, i.jsxs)("div", {
                    className: n()(k.dr, l),
                    ...s,
                    children: [
                        R((e, l) =>
                            l
                                ? (0, i.jsx)(r.animated.div, {
                                      style: e,
                                      children: (0, i.jsx)(H, {
                                          participant: t,
                                          size: c,
                                          shape: g.Qo.ROUND_LEFT,
                                          isUpsellEnabled: a,
                                          didTrackUpsellViewed: o,
                                          setDidTrackUpsellViewed: A,
                                          premiumIndicator: d,
                                          quality: _,
                                      }),
                                  })
                                : null,
                        ),
                        (0, i.jsx)(r.animated.div, {
                            style: f,
                            className: k.Ok,
                            children: (0, i.jsx)(h.Ay, {
                                look: h.gv.RED,
                                size: c,
                                shape: p ? g.Qo.ROUND_RIGHT : void 0,
                            }),
                        }),
                    ],
                });
            })({ className: u });
        },
    },
);
