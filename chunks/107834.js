var s = i(477900);
i(582128);
var n = i(855986),
    a = i(821609),
    l = i(403581),
    r = i(820284),
    c = i(736653),
    o = i(793574),
    d = i(742589),
    u = i(65470),
    m = i(521440),
    x = i(46653),
    g = i(652215),
    h = i(146587),
    p = i(906367);
i.d(
    t,
    {},
    {
        A: function () {
            let e = (0, n.bG)([x.default], () => x.default.isAuthenticated()),
                t = (0, c.Ay)();
            return (0, s.jsx)(r.A, {
                section: g.JJy.NAVIGATION,
                children: (0, s.jsx)(a.N, {
                    theme: t,
                    children: (t) =>
                        (0, s.jsxs)(d.A, {
                            isAuthenticated: e,
                            className: t,
                            toolbar: (0, s.jsxs)("div", {
                                className: p.fI,
                                children: [
                                    (0, s.jsx)(m.l, {
                                        size: "sm",
                                        variant: "secondary",
                                        location: o.A.PREMIUM_WISHLIST_NITRO_MEMBER_HUB,
                                    }),
                                    (0, s.jsx)(u.A, { variant: "secondary", size: "sm" }),
                                ],
                            }),
                            role: "navigation",
                            children: [
                                (0, s.jsx)(d.A.Icon, { icon: l.NitroWheelIcon, "aria-hidden": !0 }),
                                (0, s.jsx)(d.A.Title, { children: h.intl.string(h.t.Ipxkog) }),
                            ],
                        }),
                }),
            });
        },
    },
);
