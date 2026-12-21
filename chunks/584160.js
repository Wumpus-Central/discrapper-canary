var l = n(997101),
    i = n(278416),
    r = n(166532),
    a = n(682901),
    s = n(330446),
    o = n(146587);
let u = [r.pn.REVIEW, r.pn.ADD_PAYMENT_STEPS];
function c(e) {
    if (null != e) return null != l.d[e] ? e : void 0;
}
n.d(
    t,
    {},
    {
        u: function (e) {
            let {
                    skuId: t,
                    step: n,
                    storeCountryFromCheckoutContext: l,
                    relocationCountry: d,
                    headerBadgePreset: m,
                    headerBadgeText: p,
                    headerBadgeIcon: h,
                    headerBadgeVariant: f,
                } = e,
                C = o.intl.string(o.t.q9EGps);
            n === r.pn.ADD_PAYMENT_STEPS && (C = o.intl.string(o.t.CpOiEO));
            let g = { headerBadgeText: p, headerBadgeIcon: h, headerBadgeVariant: f };
            "beta" === m
                ? ((g.headerBadgeText = o.intl.string(o.t.oW0eUd)), (g.headerBadgeVariant = "secondary"))
                : "trial" === m
                  ? ((g.headerBadgeText = o.intl.string(s.default["mWL08+"])), (g.headerBadgeIcon = i.TagIcon))
                  : "promo" === m && (g.headerBadgeText = o.intl.string(s.default.Fjpyfj));
            let E = null != n && u.includes(n) ? { countryCode: c(l), relocationCountryCode: c(d) } : void 0;
            return null == t
                ? { title: C, gradientColor: void 0, ...E, ...g }
                : t === a.pe.TIER_0 || t === a.pe.TIER_1
                  ? { title: C, gradientColor: "nitro-green", ...E, ...g }
                  : t === a.pe.TIER_2
                    ? { title: C, gradientColor: "nitro-pink", ...E, ...g }
                    : { title: C, ...E, ...g };
        },
    },
);
