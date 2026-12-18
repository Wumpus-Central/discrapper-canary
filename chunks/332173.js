var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(317097),
    o = n(36075),
    d = n(939249),
    u = n(232042),
    c = n(209599);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    ref: t,
                    children: n,
                    className: a,
                    color: _,
                    roleColors: E,
                    iconType: f,
                    onMouseEnter: A,
                    onMouseLeave: h,
                    ...I
                } = e,
                [p, m] = r.useState(!1),
                { gradientStyle: g, gradientClassname: T } = (0, o.v5)({
                    colorStrings: E ?? null,
                    roleStyle: "username",
                    animateGradient: p,
                }),
                S = r.useCallback(
                    (e) => {
                        (m(!0), A?.(e));
                    },
                    [m, A],
                ),
                N = r.useCallback(
                    (e) => {
                        (m(!1), h?.(e));
                    },
                    [m, h],
                ),
                C = {};
            return (
                null != _ && (C = { color: (0, l.Hl)(_), backgroundColor: p ? (0, l.gq)(_, 0.3) : (0, l.gq)(_, 0.1) }),
                (0, i.jsx)(d.D, {
                    ...I,
                    innerRef: t,
                    tag: "span",
                    className: s()(a, { [c.i]: !0, interactive: I.onClick }),
                    onMouseEnter: S,
                    onMouseLeave: N,
                    style: C,
                    tabIndex: null != I.onClick ? 0 : -1,
                    children:
                        null != f
                            ? (0, i.jsx)(u.A, { iconType: f, children: n })
                            : null != E
                              ? (0, i.jsx)("span", { style: { ...g }, className: T, children: n })
                              : n,
                })
            );
        },
    },
);
