var e = n(477900);
n(582128);
var r = n(403581),
    l = n(617020),
    a = n(927578),
    s = n(423814),
    o = n(77528),
    c = n(783420),
    u = n(511484),
    p = n(832608),
    d = n(682901),
    b = n(792996),
    v = n(356757);
n.d(
    t,
    {},
    {
        A: function (i) {
            let {
                    transitionState: t,
                    title: n,
                    subtitle: h,
                    graphic: k,
                    guildBoostProps: f,
                    onClose: C,
                    onSecondaryClick: m,
                    onSubscribeModalClose: x,
                    secondaryCTA: T,
                    gradientColor: y = "nitro-pink",
                    badgeType: g = null,
                    badgeVariant: j = "expressive",
                    premiumModalAnalyticsLocation: w,
                    subscriptionTier: A = d.pe.TIER_2,
                    hidePremiumOfferUpsell: O,
                    brandRefresh: _ = !1,
                    children: z,
                } = i,
                I = null != f,
                N = (0, o.V)(),
                S = (0, s.O)(),
                M = !O && (N?.subscriptionTrial?.skuId === A || (0, u.U9)(S, A)) && !I,
                P = _
                    ? (0, p.A)({ trialOffer: N, discountOffer: S, subscriptionTier: A, hidePremiumOfferUpsell: O || I })
                    : b.intl.string(b.t.pj0XBN);
            !_ &&
                M &&
                (null != N
                    ? (P = (0, a.FY)({
                          intervalType: N?.subscriptionTrial?.interval,
                          intervalCount: N?.subscriptionTrial?.intervalCount,
                      }))
                    : null != S && (P = b.intl.formatToPlainString(b.t.bkQ4bH, { percent: S.discount.amount })));
            let U = "beta" === g ? "beta" : null != N ? "free_trial" : g;
            return (0, e.jsx)(c.A, {
                subscriptionTier: A,
                onSubscribeModalClose: x,
                premiumModalAnalyticsLocation: w,
                children: (i) => {
                    let { onClick: a } = i,
                        s = (0, e.jsx)(l.k, {
                            title: n,
                            subtitle: h,
                            graphic: k,
                            gradientColor: y,
                            transitionState: t,
                            onClose: async () => await C(),
                            actions: [
                                { text: T, variant: "secondary", size: "md", onClick: m },
                                {
                                    text: P,
                                    variant: "expressive",
                                    size: "md",
                                    onClick: async (i) => {
                                        (null == x && (await C()), a(i));
                                    },
                                    icon: r.NitroWheelIcon,
                                },
                            ],
                            ...(!_ && null !== U && { badge: { type: U, variant: j } }),
                            children: z,
                        });
                    return _ ? (0, e.jsx)("div", { className: `${v.z4} ${v.df}`, children: s }) : s;
                },
            });
        },
    },
);
