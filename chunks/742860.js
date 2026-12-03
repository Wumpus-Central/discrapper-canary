var l = n(477900),
    s = n(582128),
    r = n(503698),
    a = n.n(r),
    i = n(156150),
    o = n(568329),
    u = n(241762),
    c = n(506500);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { children: t, header: n, layoutVariant: r } = e,
                { collapsedHeight: d, isExpanded: p } = (0, u.H)(),
                { expansionSpring: m } = s.useContext(o.PW);
            return (0, l.jsxs)(i.animated.div, {
                "aria-hidden": !p,
                className: a()(c.R, { [c.w]: "inset" === r }),
                style: {
                    transform: (0, i.to)(
                        [m.to({ range: [0, 1], output: [0, -100] }), m.to({ range: [0, 1], output: [0, d] })],
                        (e, t) => `translateY(calc(${e}% + ${t}px))`,
                    ),
                },
                children: [n, (0, l.jsx)(i.animated.div, { style: { opacity: 1 }, children: t })],
            });
        },
    },
);
