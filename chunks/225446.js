var n = l(477900),
    r = l(582128),
    i = l(646514),
    a = l(194261),
    s = l(534514),
    u = l(834730),
    o = l(817784),
    d = l(146587),
    c = l(211514);
l.d(
    t,
    {},
    {
        A: function (e) {
            let { title: t, children: l } = e,
                f = r.useId();
            return (0, n.jsxs)("section", {
                className: c.nd,
                "aria-labelledby": f,
                children: [
                    (0, n.jsxs)("div", {
                        className: c.wx,
                        children: [
                            (0, n.jsx)("span", {
                                className: c.oL,
                                children: (0, n.jsx)(a.LockIcon, {
                                    size: "sm",
                                    color: i.A.colors.ICON_SUBTLE,
                                    "aria-hidden": !0,
                                }),
                            }),
                            (0, n.jsxs)("div", {
                                className: c.YC,
                                children: [
                                    (0, n.jsx)(s.D, { variant: "heading-sm/semibold", id: f, children: t }),
                                    (0, n.jsx)(u.E, {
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
