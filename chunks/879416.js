var i = n(855986),
    r = n(166403),
    l = n(197630),
    s = n(103411);
n.d(
    t,
    {},
    {
        x: function (e) {
            let { location: t, preventFetch: n = !0 } = e,
                a = (0, s.m)(n),
                { referralRewardType: o, useAltReferralCardArt: c } = (0, l.xR)(t),
                u = (0, i.bG)([r.A], () => r.A.getPremiumTypeSubscription()),
                d = null != u && !u.isPurchasedExternally,
                h = null != u && u.hasPremiumNitroMonthly,
                _ = !0 === a && o === l.xb.ORBS,
                A = !0 === a && o === l.xb.DISCOUNT && d && h;
            return { isEligibleForIncentive: _ || A, referralRewardType: o, useAltReferralCardArt: c };
        },
    },
);
