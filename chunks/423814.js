n.d(t, { O: () => d });
var i = n(164636),
    r = n(203528),
    a = n(742299),
    s = n(432779),
    l = n(682901);
function o(e, t) {
    return null == t || null == e || t.has(e.discountId) ? e : null;
}
function d() {
    return (function () {
        let e = r.A.canFractionalPremiumUserUseOffer(),
            t = (0, s.A)(l.TU, e),
            n = (0, s.A)(l.KG, e),
            d = (0, s.A)(l.lj, e),
            c = (0, s.A)(l.HF, e),
            u = (0, s.A)(l.V2, e),
            _ = (0, s.A)(l.UX, e),
            E = (0, s.A)(l.RG, e),
            A = (0, i.bG)([r.A], () => r.A.getGenericUserDiscountOfferId(l.gD.PREMIUM_MONTH_TIER_2)),
            f = (0, s.A)(A, e),
            h =
                o(t, void 0) ??
                o(n, void 0) ??
                o(d, void 0) ??
                o(c, void 0) ??
                o(u, void 0) ??
                o(_, void 0) ??
                o(E, void 0),
            I = f ?? _ ?? E,
            { enabled: p } = a.A.useConfig({ location: "usePremiumDiscountOfferCandidates" });
        return p ? I : h;
    })();
}
