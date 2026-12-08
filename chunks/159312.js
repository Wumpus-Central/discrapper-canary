var t = i(477900);
i(582128);
var e = i(331322),
    n = i(580342),
    r = i(628886),
    s = i(621709),
    d = i(890746),
    p = i(258576),
    c = i(792996),
    u = i(566600);
i.d(
    l,
    {},
    {
        default: function (a) {
            let { projectId: l } = a,
                i = (0, s.A)(l);
            (0, n.A)(l);
            let { project: o } = i,
                h = c.intl.formatToPlainString(p.default.pgxjO4, { app: o?.name ?? "" });
            return (0, t.jsx)("div", {
                className: u.n,
                role: "dialog",
                "aria-label": h,
                children: (0, t.jsxs)(e.B, {
                    gap: 16,
                    children: [
                        (0, t.jsx)(r.A, { title: h, description: c.intl.string(p.default.mbybxl) }),
                        null == o ? null : (0, t.jsx)(d.A, { project: o, sharing: i }),
                    ],
                }),
            });
        },
    },
);
