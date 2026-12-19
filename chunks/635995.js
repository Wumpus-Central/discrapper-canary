var l = n(477900);
n(582128);
var a = n(503698),
    o = n.n(a),
    i = n(43990),
    r = n(534514),
    s = n(821609),
    d = n(939249),
    u = n(789645),
    c = n(818348),
    p = n(146587),
    m = n(698833);
n.d(
    t,
    {},
    {
        In: function (e) {
            let { children: t } = e;
            return (0, l.jsx)(r.D, {
                variant: "heading-xs/medium",
                color: "text-strong",
                className: m.ut,
                children: t,
            });
        },
        T0: function (e) {
            let { className: t, ref: n, children: a, onClick: i } = e;
            return (0, l.jsx)(s.N, {
                theme: c.NJ.DARK,
                children: (e) =>
                    (0, l.jsxs)("div", {
                        ref: n,
                        className: o()(m.lm, e, t),
                        children: [
                            (0, l.jsx)("div", { className: m.qZ, children: a }),
                            (0, l.jsx)(d.D, {
                                focusProps: { offset: 6 },
                                className: m.b,
                                onClick: i,
                                "aria-label": p.intl.string(p.t.WAI6xu),
                                children: (0, l.jsx)(u.XSmallIcon, { size: "sm" }),
                            }),
                        ],
                    }),
            });
        },
        fY: function (e) {
            let { text: t, onClick: n, icon: a, iconPosition: o } = e;
            return (0, l.jsx)(i.$, {
                onClick: n,
                text: t,
                size: "sm",
                icon: a,
                iconPosition: o,
                variant: "overlay-primary",
            });
        },
    },
);
