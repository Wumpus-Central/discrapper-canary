var n = l(477900),
    r = l(582128),
    a = l(503698),
    i = l.n(a),
    s = l(70283),
    u = l(855986),
    o = l(220839),
    d = l(775602),
    c = l(998304),
    _ = l(49253),
    m = l(988341),
    f = l(97192),
    g = l(589801);
function b(e, t) {
    return { previousTier: (0, m.YU)(e, t), currentTier: (0, m.DW)(e) };
}
function p(e, t, l) {
    return l ? t?.simple_icon_raster_url : (t?.simple_icon_raster_url ?? e.simple_icon_raster_url);
}
function x(e) {
    return 250 * !!e;
}
function v(e) {
    let {
            badge: t,
            tier: l,
            isStarted: a,
            isAmbient: s,
            isPreviousTier: u = !1,
            onLoad: d,
            className: m,
            fillClassName: b,
        } = e,
        x = u ? (l?.complex_icon_static_url ?? l?.simple_icon_url) : (0, _.NC)(t, l, !0).imageUrl,
        v = u ? l?.complex_icon_animated_url : (0, _.NC)(t, l, !1).animatedUrl,
        [y, S] = r.useState(null),
        N = s && "failed" !== y ? v : void 0;
    (0, o.A)(() => S((e) => e ?? "failed"), null != N && null == y ? 2e3 : null);
    let T = (0, f.C)(p(t, l, u)),
        A = T ?? f.P,
        [h, E] = r.useState(!1),
        R = r.useCallback(() => E(!0), []),
        C = h && null != T && (null == N || "loaded" === y),
        [U, k] = r.useState(!1);
    r.useEffect(() => {
        C && (k(!0), d());
    }, [C]);
    let j = r.useMemo(
        () => ({
            "--custom-badge-unlock-color": A,
            "--custom-badge-unlock-halo": (0, c.KU)(A, 0.6),
            "--custom-badge-unlock-art": null != x ? `url("${x}")` : "none",
        }),
        [A, x],
    );
    return null == x
        ? null
        : (0, n.jsx)("div", {
              className: i()(g.qd, U && a ? g.qG : g.R),
              style: j,
              children: (0, n.jsxs)("div", {
                  className: i()(g.qS, m),
                  children: [
                      (0, n.jsx)("img", {
                          className: i()(g.Qw, null != N && "loaded" === y && g.e0),
                          src: x,
                          alt: "",
                          crossOrigin: "anonymous",
                          draggable: !1,
                          onLoad: R,
                          onError: R,
                      }),
                      null != N &&
                          (0, n.jsx)("div", {
                              className: g.gN,
                              children: (0, n.jsx)("img", {
                                  className: g.G,
                                  src: N,
                                  alt: "",
                                  draggable: !1,
                                  onLoad: () => S("loaded"),
                                  onError: () => S("failed"),
                              }),
                          }),
                      (0, n.jsx)("div", { className: i()(g.ys, b), children: (0, n.jsx)("div", { className: g.GS }) }),
                  ],
              }),
          });
}
l.d(
    t,
    {},
    {
        AO: p,
        Ay: function (e) {
            let { badge: t, previousTierKey: l, size: a, startDelay: o, canStart: c = !0, onStart: _ } = e,
                m = (0, u.bG)([d.Ay], () => d.Ay.useReducedMotion),
                { previousTier: f, currentTier: p } = b(t, l),
                y = null != f,
                S = y && !m,
                N = t.badge_id === s.$.PREMIUM_TENURE && !m,
                T = o + x(y),
                [A, h] = r.useState(0),
                E = r.useCallback(() => h((e) => e + 1), []),
                [R, C] = r.useState(!1),
                U = A >= (S ? 2 : 1),
                k = c && (U || R),
                [j, w] = r.useState(!1);
            !k || U || j || w(!0);
            let O = k && !m && !j;
            (r.useEffect(() => {
                if (!c) return;
                let e = setTimeout(() => C(!0), 3e3);
                return () => clearTimeout(e);
            }, [c]),
                r.useEffect(() => {
                    k && _?.(j);
                }, [k]));
            let $ = r.useMemo(() => ({ "--custom-badge-unlock-swap": `${T}ms` }), [T]);
            return (0, n.jsxs)("div", {
                className: i()(g.Os, "large" === a ? g.as : g.EX, O && (y ? g.xH : g.YC)),
                style: $,
                children: [
                    S &&
                        !j &&
                        (0, n.jsx)(v, {
                            badge: t,
                            tier: f,
                            isStarted: k,
                            isAmbient: N,
                            isPreviousTier: !0,
                            onLoad: E,
                            className: i()(O && g.rH),
                            fillClassName: i()(g.Nl, O && g.Rt),
                        }),
                    (0, n.jsx)(v, {
                        badge: t,
                        tier: p,
                        isStarted: k,
                        isAmbient: N,
                        onLoad: E,
                        className: i()(O && g.CN),
                        fillClassName: i()(O && g.Eq),
                    }),
                ],
            });
        },
        VR: b,
        ux: x,
    },
);
