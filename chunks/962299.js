var s = n(477900);
n(582128);
var r = n(503698),
    i = n.n(r),
    o = n(834730),
    c = n(28863),
    l = n(403581),
    a = n(812095),
    d = n(288106),
    u = n(741899),
    x = n(723807),
    h = n(831024),
    j = n(906383),
    k = n(421108),
    m = n(787844),
    p = n(91556),
    f = n(647474),
    I = n(188275),
    N = n(146587),
    v = n(279673);
function A(e) {
    let { Icon: t, text: n, termsUrl: r, className: l } = e;
    return (0, s.jsxs)("div", {
        className: i()(v.FS, l),
        children: [
            null != t && (0, s.jsx)(t, { size: "xs", color: "currentColor", className: v.Kk }),
            (0, s.jsxs)(o.E, {
                variant: "body-sm/normal",
                color: "currentColor",
                children: [
                    (0, a.U)(n),
                    null != r &&
                        (0, s.jsx)(c.Anchor, {
                            href: r,
                            target: "_blank",
                            className: v.nf,
                            children: N.intl.string(N.t.WQdkbb),
                        }),
                ],
            }),
        ],
    });
}
function b(e) {
    let { applicationId: t, coupon: n, analyticsLocations: r } = e,
        i = t === I.S3 && I.xO.has(n.skuId),
        o = (0, u.N)("slayer_storefront_storefront_banner", i);
    return (0, s.jsx)(m.d, {
        applicationId: t,
        coupon: n,
        discountPercent: i && o?.offerSkuId === n.skuId ? o.discountPercent : void 0,
        analyticsLocations: r,
        surface: "storefront",
    });
}
n.d(
    t,
    {},
    {
        M: function (e) {
            let { applicationId: t, analyticsLocations: n } = e,
                r = (0, h.u)({ surface: "storefront_banner", applicationId: t }),
                o = (0, j.Pc)(r),
                c = r?.endsAt ?? null,
                a = (0, k.tm)(c),
                u = (0, x.h)(r);
            if (null == r || (a && r.rewardStatus !== d.GM.EARNED)) return null;
            let m = t === I.S3 && r.id === I.ZX ? (0, I.X3)(t) : void 0;
            if ((0, j.ad)(o))
                return (0, s.jsx)(f.A, {
                    color: "nitro-pink",
                    sticky: !0,
                    children: (0, s.jsxs)("div", {
                        className: i()(v.kL, v.OQ),
                        children: [
                            (0, s.jsx)(A, { Icon: l.NitroWheelIcon, text: r.text, termsUrl: m }),
                            (0, s.jsxs)("div", {
                                className: v.jZ,
                                children: [
                                    (0, s.jsx)(f.S, { endDatetime: r.endsAt }),
                                    (0, s.jsx)(p.T, {
                                        applicationId: t,
                                        analyticsLocations: n,
                                        rewardRequirements: r.rewardRequirements,
                                    }),
                                ],
                            }),
                        ],
                    }),
                });
            if (null != u)
                return (0, s.jsxs)(f.A, {
                    className: v.kL,
                    color: "nitro-pink",
                    sticky: !0,
                    children: [
                        (0, s.jsx)(A, { Icon: l.NitroWheelIcon, text: r.text, termsUrl: m }),
                        (0, s.jsxs)("div", {
                            className: v.jZ,
                            children: [
                                (0, s.jsx)(f.S, { endDatetime: r.endsAt }),
                                (0, s.jsx)(b, { applicationId: t, coupon: u, analyticsLocations: n }),
                            ],
                        }),
                    ],
                });
            let N = "nitro" === r.flavor,
                y = N ? l.NitroWheelIcon : r.Icon;
            return (0, s.jsxs)(f.A, {
                sticky: !0,
                color: N ? "nitro-pink" : void 0,
                children: [
                    (0, s.jsx)(A, { Icon: y, text: r.text, termsUrl: m, className: v.kL }),
                    (0, s.jsx)(f.S, { endDatetime: r.endsAt }),
                ],
            });
        },
    },
);
