var u = i(448645),
    l = i(511484),
    r = i(792996);
i.d(
    n,
    {},
    {
        A: function (t) {
            let { trialOffer: n, discountOffer: i, subscriptionTier: p, hidePremiumOfferUpsell: s = !1 } = t,
                a = s ? null : (0, u.LE)(n, p);
            return null != a
                ? a
                : !s && null != i && (0, l.U9)(i, p)
                  ? r.intl.formatToPlainString(r.t.bkQ4bH, { percent: i.discount.amount })
                  : r.intl.string(r.t.pj0XBN);
        },
    },
);
