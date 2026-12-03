var n = i(477900);
i(582128);
var e = i(331322),
    r = i(534514),
    s = i(834730),
    t = i(580342),
    d = i(621709),
    c = i(890746),
    o = i(258576),
    p = i(792996),
    h = i(566600);
i.d(
    l,
    {},
    {
        default: function (a) {
            let { projectId: l } = a,
                i = (0, d.A)(l);
            (0, t.A)(l);
            let { project: u } = i,
                x = p.intl.formatToPlainString(o.default.pgxjO4, { app: u?.name ?? "" });
            return (0, n.jsx)("div", {
                className: h.n,
                role: "dialog",
                "aria-label": x,
                children: (0, n.jsxs)(e.B, {
                    gap: 16,
                    children: [
                        (0, n.jsxs)(e.B, {
                            gap: 4,
                            children: [
                                (0, n.jsx)(r.D, { variant: "heading-md/semibold", children: x }),
                                (0, n.jsx)(s.E, {
                                    variant: "body-sm/normal",
                                    color: "text-subtle",
                                    children: p.intl.string(o.default.mbybxl),
                                }),
                            ],
                        }),
                        null == u ? null : (0, n.jsx)(c.A, { project: u, sharing: i }),
                    ],
                }),
            });
        },
    },
);
