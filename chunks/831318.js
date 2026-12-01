var e = n(477900);
n(582128);
var a = n(403581),
    l = n(772707),
    r = n(448645),
    s = n(423814),
    o = n(77528),
    c = n(783420),
    u = n(511484),
    p = n(682901),
    d = n(792996),
    b = n(356757);
n.d(
    t,
    {},
    {
        A: function (i) {
            let {
                    transitionState: t,
                    title: n,
                    subtitle: v,
                    graphic: k,
                    guildBoostProps: h,
                    onClose: C,
                    onSecondaryClick: m,
                    onSubscribeModalClose: x,
                    secondaryCTA: T,
                    gradientColor: y = "nitro-pink",
                    badgeType: g = null,
                    badgeVariant: f = "expressive",
                    premiumModalAnalyticsLocation: j,
                    subscriptionTier: w = p.pe.TIER_2,
                    hidePremiumOfferUpsell: _,
                    brandRefresh: z = !1,
                    children: A,
                } = i,
                I = (0, o.V)(),
                N = (0, s.O)(),
                S = !_ && (I?.subscriptionTrial?.skuId === w || (0, u.U9)(N, w)) && null == h,
                M = d.intl.string(d.t.pj0XBN);
            S &&
                (null != I
                    ? (M = (0, r.FY)({
                          intervalType: I?.subscriptionTrial?.interval,
                          intervalCount: I?.subscriptionTrial?.intervalCount,
                      }))
                    : null != N && (M = d.intl.formatToPlainString(d.t.bkQ4bH, { percent: N.discount.amount })));
            let $ = "beta" === g ? "beta" : null != I ? "free_trial" : g;
            return (0, e.jsx)(c.A, {
                subscriptionTier: w,
                onSubscribeModalClose: x,
                premiumModalAnalyticsLocation: j,
                children: (i) => {
                    let { onClick: r } = i,
                        s = (0, e.jsx)(l.k, {
                            title: n,
                            subtitle: v,
                            graphic: k,
                            gradientColor: y,
                            transitionState: t,
                            onClose: async () => await C(),
                            actions: [
                                { text: T, variant: "secondary", size: "md", onClick: m },
                                {
                                    text: M,
                                    variant: "expressive",
                                    size: "md",
                                    onClick: async (i) => {
                                        (null == x && (await C()), r(i));
                                    },
                                    icon: a.NitroWheelIcon,
                                },
                            ],
                            ...(!z && null !== $ && { badge: { type: $, variant: f } }),
                            children: A,
                        });
                    return z ? (0, e.jsx)("div", { className: `${b.z4} ${b.df}`, children: s }) : s;
                },
            });
        },
    },
);
