n.d(t, { O: () => d });
var i = n(164636),
    r = n(875112),
    a = n(742299),
    s = n(432779),
    l = n(682901);
function o(e, t) {
    return null == t || null == e || t.has(e.discountId) ? e : null;
}
function d() {
    return (function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : a.A,
            n = r.A.canFractionalPremiumUserUseOffer(),
            d = (0, s.A)(l.TU, n),
            u = (0, s.A)(l.KG, n),
            c = (0, s.A)(l.lj, n),
            _ = (0, s.A)(l.HF, n),
            E = (0, s.A)(l.V2, n),
            f = (0, s.A)(l.UX, n),
            A = (0, s.A)(l.RG, n),
            h = (0, i.bG)([r.A], () => r.A.getGenericUserDiscountOfferId(l.gD.PREMIUM_MONTH_TIER_2)),
            I = (0, s.A)(h, n),
            p = o(d, e) ?? o(u, e) ?? o(c, e) ?? o(_, e) ?? o(E, e) ?? o(f, e) ?? o(A, e),
            m = I ?? f ?? A,
            { enabled: g } = t.useConfig({ location: "usePremiumDiscountOfferCandidates" });
        return g ? m : p;
    })();
}
