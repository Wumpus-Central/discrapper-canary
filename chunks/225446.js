var n = t(477900),
    r = t(582128),
    i = t(646514),
    a = t(194261),
    s = t(534514),
    u = t(834730),
    o = t(215380),
    d = t(146587),
    c = t(211514);
t.d(
    l,
    {},
    {
        A: function (e) {
            let { title: l, children: t } = e,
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
                                    (0, n.jsx)(s.D, { variant: "heading-sm/semibold", id: f, children: l }),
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
                    t,
                ],
            });
        },
    },
);
