var e = n(463057),
    l = n(511484),
    r = n(792996);
n.d(
    i,
    {},
    {
        A: function (t) {
            let { trialOffer: i, discountOffer: n, subscriptionTier: a, hidePremiumOfferUpsell: s = !1 } = t,
                o = s ? null : (0, e.LE)(i, a);
            return null != o
                ? o
                : !s && null != n && (0, l.U9)(n, a)
                  ? r.intl.formatToPlainString(r.t.bkQ4bH, { percent: n.discount.amount })
                  : r.intl.string(r.t.pj0XBN);
        },
    },
);
