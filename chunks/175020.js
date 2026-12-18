i.d(t, { A: () => g });
var n = i(477900);
i(582128);
var s = i(503698),
    a = i.n(s),
    l = i(315629),
    r = i(534514),
    c = i(834730),
    o = i(688810),
    d = i(65470),
    u = i(146587),
    m = i(719126),
    x = i(956537);
let g = function (e) {
    let { className: t, location: i, analyticsLocation: s, variant: g = "default", onGiftClick: h } = e,
        f = "settings" === g,
        { analyticsLocations: p } = (0, o.Ay)(i);
    return (0, n.jsx)(o.f5, {
        value: p,
        children: (0, n.jsxs)(l.h, {
            className: a()(m.kL, m.pm, t, { [m.W0]: f }),
            color: "purple",
            children: [
                (0, n.jsxs)("div", {
                    className: m.FS,
                    children: [
                        (0, n.jsx)(r.D, {
                            variant: f ? "heading-lg/semibold" : "heading-xxl/semibold",
                            className: m.R_,
                            children: u.intl.string(f ? u.t["3KomGa"] : u.t.Ve9Ge6),
                        }),
                        (0, n.jsx)(c.E, {
                            className: f ? m.OM : void 0,
                            variant: f ? "body-sm/normal" : "body-md/medium",
                            children: u.intl.string(u.t.yQ06u1),
                        }),
                        (0, n.jsx)("div", {
                            className: m.SB,
                            children: (0, n.jsx)(d.A, {
                                onClick: h,
                                buttonTextOverride: u.intl.string(u.t.Ve9Ge6),
                                premiumModalAnalyticsLocation: s,
                                variant: "secondary",
                            }),
                        }),
                    ],
                }),
                (0, n.jsx)("img", {
                    src: f
                        ? x
                        : "https://cdn.discordapp.com/assets/content/577cd1f06ad2e0559c8a531a20a840448c66d6a6251f5c0bac311ceba4d37396.png",
                    className: m._e,
                    alt: f ? "" : "gift nitro banner",
                }),
            ],
        }),
    });
};
