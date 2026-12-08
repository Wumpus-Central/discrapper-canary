var t = l(477900);
l(582128);
var n = l(331322),
    e = l(580342),
    r = l(628886),
    s = l(621709),
    p = l(890746),
    d = l(258576),
    u = l(792996),
    c = l(566600);
l.d(
    i,
    {},
    {
        default: function (a) {
            let { projectId: i } = a,
                l = (0, s.A)(i);
            (0, e.A)(i);
            let { project: o } = l,
                h = u.intl.formatToPlainString(d.default.pgxjO4, { app: o?.name ?? "" });
            return (0, t.jsx)("div", {
                className: c.n,
                role: "dialog",
                "aria-label": h,
                children: (0, t.jsxs)(n.B, {
                    gap: 16,
                    children: [
                        (0, t.jsx)(r.A, { title: h, description: u.intl.string(d.default.mbybxl) }),
                        null == o ? null : (0, t.jsx)(p.A, { project: o, sharing: l, inPopout: !0 }),
                    ],
                }),
            });
        },
    },
);
