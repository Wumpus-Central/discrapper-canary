var n = r(477900),
    l = r(582128),
    a = r(503698),
    i = r.n(a),
    o = r(834730),
    s = r(123292),
    c = r(265872),
    u = r(866665),
    d = r(939249),
    f = r(783977),
    m = r(344587),
    p = r(534554),
    g = r(392208),
    h = r(822313),
    x = r(2372),
    b = r(590221),
    v = r(359589),
    j = r(258576),
    y = r(792996),
    w = r(254575);
function C(e) {
    let [t, r] = l.useState(e),
        [n, a] = l.useState(!1),
        [i, o] = l.useState(e);
    return (
        i !== e && (o(e), e ? r(!0) : a(!1)),
        l.useEffect(() => {
            if (e || !t) return;
            let n = setTimeout(() => r(!1), 150);
            return () => clearTimeout(n);
        }, [e, t]),
        l.useEffect(() => {
            if (!t || !e) return;
            let r = 0,
                n = requestAnimationFrame(() => {
                    r = requestAnimationFrame(() => a(!0));
                });
            return () => {
                (cancelAnimationFrame(n), cancelAnimationFrame(r));
            };
        }, [t, e]),
        { mounted: t, entered: n }
    );
}
function R(e) {
    let { settings: t, tiers: r, choices: a, disabled: c, onChange: u, placement: d, open: f, entered: h } = e,
        [R, S] = l.useState(!1),
        k = C(R),
        I = g.P.indexOf(t.tier),
        U = (0, p.hl)(a),
        E = g.P.map(p.pL),
        N = (0, p.Tc)(t.tier),
        { text: T, phase: L } = (0, m.Q)(N);
    return (0, n.jsx)("div", {
        className: w.qd,
        "data-placement": d ?? void 0,
        children: (0, n.jsxs)("div", {
            className: i()(w.t$, { [w.Zr]: f && h, [w.GF]: !f }),
            role: "dialog",
            "aria-label": y.intl.string(j.default["3E7Yc0"]),
            children: [
                U && k.mounted
                    ? (0, n.jsx)("div", {
                          className: i()(w.Nr, w.uO, { [w.Zr]: R && k.entered, [w.GF]: !R }),
                          children: (0, n.jsx)(v.b, { settings: t, tiers: r, choices: a, disabled: c, onChange: u }),
                      })
                    : null,
                (0, n.jsxs)("div", {
                    className: `${w.Nr} ${w.rF}`,
                    children: [
                        (0, n.jsxs)("div", {
                            className: w.wx,
                            children: [
                                (0, n.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: y.intl.string(j.default.aBPQxX),
                                }),
                                (0, n.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    className: i()(w.Z, { [w.xQ]: "exit" === L, [w.lm]: "enter" === L }),
                                    children: T,
                                }),
                            ],
                        }),
                        (0, n.jsxs)("div", {
                            className: w.hs,
                            children: [
                                (0, n.jsx)(x.A, {}),
                                (0, n.jsx)(b.A, {
                                    activeIndex: I,
                                    stops: E,
                                    lockedStops: p.bt,
                                    ariaLabel: y.intl.string(j.default.aBPQxX),
                                    disabled: c,
                                    onSelect: function (e) {
                                        let r = g.P[e];
                                        null != r && r !== t.tier && (0, p.g_)(r) && u((0, p.CM)((0, p.j6)(t, r)));
                                    },
                                }),
                            ],
                        }),
                        U
                            ? (0, n.jsx)("div", {
                                  className: w.XF,
                                  children: (0, n.jsx)(s.Q, {
                                      text: y.intl.string(j.default.YLHRzA),
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      "aria-expanded": R,
                                      onClick: () => S((e) => !e),
                                  }),
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
r.d(
    t,
    {},
    {
        A: function (e) {
            let { settings: t, tiers: r, choices: a, disabled: i, onChange: o, className: s, icon: m } = e,
                p = l.useRef(null),
                [g, x] = (0, h.A)(t, o),
                [b, v] = l.useState(!1),
                { mounted: S, entered: k } = C(b);
            return (0, n.jsx)(c.Y, {
                targetElementRef: p,
                position: "top",
                align: "right",
                shouldShow: S,
                onRequestClose: () => v(!1),
                animation: c.Y.Animation.NONE,
                renderPopout: (e) => {
                    let { position: t } = e;
                    return (0, n.jsx)(R, {
                        settings: g,
                        tiers: r ?? null,
                        choices: a,
                        disabled: i,
                        onChange: x,
                        placement: t,
                        open: b,
                        entered: k,
                    });
                },
                children: (e, t) => {
                    let { isShown: r } = t;
                    return (0, n.jsx)(u.m, {
                        text: y.intl.string(j.default["k2JN/p"]),
                        shouldShow: !r,
                        ariaHidden: !0,
                        children: (0, n.jsx)(d.D, {
                            innerRef: p,
                            className: s ?? w.hZ,
                            "aria-label": y.intl.string(j.default["k2JN/p"]),
                            ...e,
                            onClick: () => v((e) => !e),
                            "aria-expanded": b,
                            children:
                                m ??
                                (0, n.jsx)(f.FiltersHorizontalIcon, {
                                    size: "xxs",
                                    color: "currentColor",
                                    "aria-hidden": !0,
                                }),
                        }),
                    });
                },
            });
        },
    },
);
