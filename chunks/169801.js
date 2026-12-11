var l = n(120700),
    i = n(125423),
    r = n(416226),
    a = n(77528);
function s(e) {
    let { userTrialOffer: t, isGift: n, skuId: l } = e;
    return !n && null != t && null != l && (0, r.d)(t, l);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { isGift: t, skuId: n } = e,
                r = (0, i.t4)((e) => e.getTenantParams(l.C.PREMIUM_CHECKOUT)),
                o = null != r ? r.referralTrialOfferId : void 0;
            return s({ userTrialOffer: (0, a.V)(o), isGift: t, skuId: n });
        },
        t: s,
    },
);
