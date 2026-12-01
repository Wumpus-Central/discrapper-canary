var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(317097),
    o = n(36075),
    u = n(939249),
    c = n(232042),
    d = n(209599);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    ref: t,
                    children: n,
                    className: a,
                    color: m,
                    roleColors: x,
                    iconType: h,
                    onMouseEnter: p,
                    onMouseLeave: j,
                    ...g
                } = e,
                [v, f] = s.useState(!1),
                { gradientStyle: N, gradientClassname: I } = (0, o.v5)({
                    colorStrings: x ?? null,
                    roleStyle: "username",
                    animateGradient: v,
                }),
                b = s.useCallback(
                    (e) => {
                        (f(!0), p?.(e));
                    },
                    [f, p],
                ),
                E = s.useCallback(
                    (e) => {
                        (f(!1), j?.(e));
                    },
                    [f, j],
                ),
                A = {};
            return (
                null != m && (A = { color: (0, r.Hl)(m), backgroundColor: v ? (0, r.gq)(m, 0.3) : (0, r.gq)(m, 0.1) }),
                (0, l.jsx)(u.D, {
                    ...g,
                    innerRef: t,
                    tag: "span",
                    className: i()(a, { [d.i]: !0, interactive: g.onClick }),
                    onMouseEnter: b,
                    onMouseLeave: E,
                    style: A,
                    tabIndex: null != g.onClick ? 0 : -1,
                    children:
                        null != h
                            ? (0, l.jsx)(c.A, { iconType: h, children: n })
                            : null != x
                              ? (0, l.jsx)("span", { style: { ...N }, className: I, children: n })
                              : n,
                })
            );
        },
    },
);
