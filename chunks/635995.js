var l = n(477900);
n(582128);
var o = n(503698),
    a = n.n(o),
    r = n(43990),
    i = n(534514),
    d = n(821609),
    s = n(939249),
    u = n(789645),
    p = n(818348),
    c = n(146587),
    b = n(698833);
n.d(
    t,
    {},
    {
        In: function (e) {
            let { children: t } = e;
            return (0, l.jsx)(i.D, {
                variant: "heading-xs/medium",
                color: "text-strong",
                className: b.ut,
                children: t,
            });
        },
        T0: function (e) {
            let { className: t, ref: n, children: o, onClick: r } = e;
            return (0, l.jsx)(d.N, {
                theme: p.NJ.DARK,
                children: (e) =>
                    (0, l.jsxs)("div", {
                        ref: n,
                        className: a()(b.lm, e, t),
                        children: [
                            (0, l.jsx)("div", { className: b.qZ, children: o }),
                            (0, l.jsx)(s.D, {
                                focusProps: { offset: 6 },
                                className: b.b,
                                onClick: r,
                                "aria-label": c.intl.string(c.t.WAI6xu),
                                children: (0, l.jsx)(u.XSmallIcon, { size: "sm" }),
                            }),
                        ],
                    }),
            });
        },
        fY: function (e) {
            let { text: t, onClick: n, icon: o, iconPosition: a } = e;
            return (0, l.jsx)(r.$, {
                onClick: n,
                text: t,
                size: "sm",
                icon: o,
                iconPosition: a,
                variant: "overlay-primary",
            });
        },
    },
);
