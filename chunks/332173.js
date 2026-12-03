var l = n(477900),
    s = n(582128),
    a = n(503698),
    i = n.n(a),
    r = n(317097),
    o = n(36075),
    c = n(939249),
    u = n(232042),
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
                    roleColors: h,
                    iconType: x,
                    onMouseEnter: p,
                    onMouseLeave: j,
                    ...f
                } = e,
                [g, v] = s.useState(!1),
                { gradientStyle: N, gradientClassname: I } = (0, o.v5)({
                    colorStrings: h ?? null,
                    roleStyle: "username",
                    animateGradient: g,
                }),
                b = s.useCallback(
                    (e) => {
                        (v(!0), p?.(e));
                    },
                    [v, p],
                ),
                E = s.useCallback(
                    (e) => {
                        (v(!1), j?.(e));
                    },
                    [v, j],
                ),
                A = {};
            return (
                null != m && (A = { color: (0, r.Hl)(m), backgroundColor: g ? (0, r.gq)(m, 0.3) : (0, r.gq)(m, 0.1) }),
                (0, l.jsx)(c.D, {
                    ...f,
                    innerRef: t,
                    tag: "span",
                    className: i()(a, { [d.i]: !0, interactive: f.onClick }),
                    onMouseEnter: b,
                    onMouseLeave: E,
                    style: A,
                    tabIndex: null != f.onClick ? 0 : -1,
                    children:
                        null != x
                            ? (0, l.jsx)(u.A, { iconType: x, children: n })
                            : null != h
                              ? (0, l.jsx)("span", { style: { ...N }, className: I, children: n })
                              : n,
                })
            );
        },
    },
);
