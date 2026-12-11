var e = n(477900);
n(582128);
var r = n(403581),
    l = n(617020),
    a = n(927578),
    s = n(423814),
    o = n(77528),
    c = n(363075),
    u = n(783420),
    p = n(511484),
    d = n(832608),
    b = n(682901),
    v = n(146587),
    h = n(356757);
n.d(
    t,
    {},
    {
        A: function (i) {
            let {
                    transitionState: t,
                    title: n,
                    subtitle: k,
                    graphic: f,
                    guildBoostProps: C,
                    onClose: m,
                    onSecondaryClick: g,
                    onSubscribeModalClose: x,
                    secondaryCTA: T,
                    gradientColor: y = "nitro-pink",
                    badgeType: j = null,
                    badgeVariant: w = "expressive",
                    premiumModalAnalyticsLocation: z,
                    subscriptionTier: A = b.pe.TIER_2,
                    hidePremiumOfferUpsell: O,
                    brandRefresh: _ = !1,
                    children: I,
                } = i,
                N = null != C,
                S = (0, o.V)(),
                M = (0, s.O)(),
                P = (0, c.r6)(),
                U = !O && (S?.subscriptionTrial?.skuId === A || (0, p.U9)(M, A)) && !N,
                $ = _
                    ? (0, d.A)({ trialOffer: S, discountOffer: M, subscriptionTier: A, hidePremiumOfferUpsell: O || N })
                    : v.intl.string(v.t.pj0XBN);
            !_ &&
                U &&
                (null != S
                    ? ($ = (0, a.FY)({
                          intervalType: S?.subscriptionTrial?.interval,
                          intervalCount: S?.subscriptionTrial?.intervalCount,
                      }))
                    : null != M && ($ = v.intl.formatToPlainString(v.t.bkQ4bH, { percent: M.discount.amount })));
            let B = "beta" === j ? "beta" : null != S ? "free_trial" : j;
            return (0, e.jsx)(u.A, {
                subscriptionTier: A,
                onSubscribeModalClose: x,
                premiumModalAnalyticsLocation: z,
                children: (i) => {
                    let { onClick: a } = i,
                        s = (0, e.jsx)(l.k, {
                            title: n,
                            subtitle: k,
                            graphic: f,
                            gradientColor: y,
                            transitionState: t,
                            onClose: async () => await m(),
                            actions: [
                                { text: T, variant: "secondary", size: "md", onClick: g },
                                {
                                    text: P ? v.intl.string(v.t.zpi5pg) : $,
                                    variant: "expressive",
                                    size: "md",
                                    onClick: async (i) => {
                                        (null == x && (await m()), a(i));
                                    },
                                    icon: r.NitroWheelIcon,
                                },
                            ],
                            ...(!_ && null !== B && { badge: { type: B, variant: w } }),
                            children: I,
                        });
                    return _ ? (0, e.jsx)("div", { className: `${h.z4} ${h.df}`, children: s }) : s;
                },
            });
        },
    },
);
