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
                    headerBadgeVariant: C,
                } = e,
                f = o.intl.string(o.t.q9EGps);
            n === r.pn.ADD_PAYMENT_STEPS && (f = o.intl.string(o.t.CpOiEO));
            let E = { headerBadgeText: p, headerBadgeIcon: h, headerBadgeVariant: C };
            "beta" === m
                ? ((E.headerBadgeText = o.intl.string(o.t.oW0eUd)), (E.headerBadgeVariant = "secondary"))
                : "trial" === m
                  ? ((E.headerBadgeText = o.intl.string(s.default["mWL08+"])), (E.headerBadgeIcon = i.TagIcon))
                  : "promo" === m && (E.headerBadgeText = o.intl.string(s.default.Fjpyfj));
            let g = null != n && u.includes(n) ? { countryCode: c(l), relocationCountryCode: c(d) } : void 0;
            return null == t
                ? { title: f, gradientColor: void 0, ...g, ...E }
                : t === a.pe.TIER_0 || t === a.pe.TIER_1
                  ? { title: f, gradientColor: "nitro-green", ...g, ...E }
                  : t === a.pe.TIER_2
                    ? { title: f, gradientColor: "nitro-pink", ...g, ...E }
                    : { title: f, ...g, ...E };
        },
    },
);
