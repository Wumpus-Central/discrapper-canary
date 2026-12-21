var i = n(927578),
    r = n(511484),
    a = n(682901),
    s = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    trialOffer: t,
                    discountOffer: n,
                    subscriptionTier: l,
                    hidePremiumOfferUpsell: o = !1,
                    currentPremiumType: d,
                } = e,
                c = o ? null : (0, i.LE)(t, l);
            return null != c
                ? c
                : !o && null != n && (0, r.U9)(n, l)
                  ? s.intl.formatToPlainString(s.t.bkQ4bH, { percent: n.discount.amount })
                  : d === a.PremiumTypes.TIER_0 || d === a.PremiumTypes.TIER_1
                    ? s.intl.string(s.t.IJI7yk)
                    : s.intl.string(s.t.pj0XBN);
        },
    },
);
