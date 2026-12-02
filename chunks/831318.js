var e = n(477900);
n(582128);
var l = n(403581),
    r = n(772707),
    a = n(448645),
    s = n(423814),
    o = n(77528),
    u = n(783420),
    c = n(511484),
    p = n(832608),
    d = n(682901),
    b = n(792996),
    v = n(356757);
n.d(
    i,
    {},
    {
        A: function (t) {
            let {
                    transitionState: i,
                    title: n,
                    subtitle: f,
                    graphic: k,
                    guildBoostProps: h,
                    onClose: m,
                    onSecondaryClick: C,
                    onSubscribeModalClose: T,
                    secondaryCTA: g,
                    gradientColor: x = "nitro-pink",
                    badgeType: y = null,
                    badgeVariant: j = "expressive",
                    premiumModalAnalyticsLocation: A,
                    subscriptionTier: w = d.pe.TIER_2,
                    hidePremiumOfferUpsell: N,
                    brandRefresh: O = !1,
                    children: S,
                } = t,
                _ = null != h,
                z = (0, o.V)(),
                I = (0, s.O)(),
                P = !N && (z?.subscriptionTrial?.skuId === w || (0, c.U9)(I, w)) && !_,
                U = O
                    ? (0, p.A)({ trialOffer: z, discountOffer: I, subscriptionTier: w, hidePremiumOfferUpsell: N || _ })
                    : b.intl.string(b.t.pj0XBN);
            !O &&
                P &&
                (null != z
                    ? (U = (0, a.FY)({
                          intervalType: z?.subscriptionTrial?.interval,
                          intervalCount: z?.subscriptionTrial?.intervalCount,
                      }))
                    : null != I && (U = b.intl.formatToPlainString(b.t.bkQ4bH, { percent: I.discount.amount })));
            let B = "beta" === y ? "beta" : null != z ? "free_trial" : y;
            return (0, e.jsx)(u.A, {
                subscriptionTier: w,
                onSubscribeModalClose: T,
                premiumModalAnalyticsLocation: A,
                children: (t) => {
                    let { onClick: a } = t,
                        s = (0, e.jsx)(r.k, {
                            title: n,
                            subtitle: f,
                            graphic: k,
                            gradientColor: x,
                            transitionState: i,
                            onClose: async () => await m(),
                            actions: [
                                { text: g, variant: "secondary", size: "md", onClick: C },
                                {
                                    text: U,
                                    variant: "expressive",
                                    size: "md",
                                    onClick: async (t) => {
                                        (null == T && (await m()), a(t));
                                    },
                                    icon: l.NitroWheelIcon,
                                },
                            ],
                            ...(!O && null !== B && { badge: { type: B, variant: j } }),
                            children: S,
                        });
                    return O ? (0, e.jsx)("div", { className: `${v.z4} ${v.df}`, children: s }) : s;
                },
            });
        },
    },
);
