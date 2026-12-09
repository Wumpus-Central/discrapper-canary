var l = n(855986),
    i = n(287809),
    r = n(620295),
    s = n(423814),
    a = n(77528),
    o = n(832608),
    u = n(682901);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { location: t, fallback: n } = e,
                c = r.R.useConfig({ location: t }),
                d = (0, a.V)(),
                h = (0, s.O)(),
                f = (0, l.bG)([i.default], () => i.default.getCurrentUser()?.premiumType);
            return c
                ? (0, o.A)({ trialOffer: d, discountOffer: h, subscriptionTier: u.pe.TIER_2, currentPremiumType: f })
                : n;
        },
    },
);
