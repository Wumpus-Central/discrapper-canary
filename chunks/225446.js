var n = l(477900),
    i = l(582128),
    a = l(646514),
    r = l(194261),
    u = l(534514),
    s = l(834730),
    o = l(258576),
    d = l(146587),
    c = l(211514);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, children: l } = e,
                f = i.useId();
            return (0, n.jsxs)("section", {
                className: c.nd,
                "aria-labelledby": f,
                children: [
                    (0, n.jsxs)("div", {
                        className: c.wx,
                        children: [
                            (0, n.jsx)("span", {
                                className: c.oL,
                                children: (0, n.jsx)(r.LockIcon, {
                                    size: "sm",
                                    color: a.A.colors.ICON_SUBTLE,
                                    "aria-hidden": !0,
                                }),
                            }),
                            (0, n.jsxs)("div", {
                                className: c.YC,
                                children: [
                                    (0, n.jsx)(u.D, { variant: "heading-sm/semibold", id: f, children: t }),
                                    (0, n.jsx)(s.E, {
                                        variant: "body-xs/normal",
                                        color: "text-muted",
                                        selectable: !0,
                                        children: d.intl.string(o.default.jgDBJZ),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    l,
                ],
            });
        },
    },
);
