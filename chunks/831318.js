var i = n(477900);
n(582128);
var r = n(403581),
    a = n(617020),
    s = n(927578),
    l = n(423814),
    o = n(77528),
    d = n(363075),
    c = n(783420),
    u = n(511484),
    _ = n(832608),
    E = n(682901),
    A = n(146587),
    f = n(356757);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    transitionState: t,
                    title: n,
                    subtitle: h,
                    graphic: I,
                    guildBoostProps: p,
                    onClose: m,
                    onSecondaryClick: g,
                    onSubscribeModalClose: T,
                    secondaryCTA: S,
                    gradientColor: N = "nitro-pink",
                    badgeType: C = null,
                    badgeVariant: O = "expressive",
                    premiumModalAnalyticsLocation: R,
                    subscriptionTier: y = E.pe.TIER_2,
                    hidePremiumOfferUpsell: L,
                    brandRefresh: b = !1,
                    children: D,
                } = e,
                v = null != p,
                P = (0, o.V)(),
                M = (0, l.O)(),
                U = (0, d.r6)(),
                w = !L && (P?.subscriptionTrial?.skuId === y || (0, u.U9)(M, y)) && !v,
                G = b
                    ? (0, _.A)({ trialOffer: P, discountOffer: M, subscriptionTier: y, hidePremiumOfferUpsell: L || v })
                    : A.intl.string(A.t.pj0XBN);
            !b &&
                w &&
                (null != P
                    ? (G = (0, s.FY)({
                          intervalType: P?.subscriptionTrial?.interval,
                          intervalCount: P?.subscriptionTrial?.intervalCount,
                      }))
                    : null != M && (G = A.intl.formatToPlainString(A.t.bkQ4bH, { percent: M.discount.amount })));
            let x = "beta" === C ? "beta" : null != P ? "free_trial" : C;
            return (0, i.jsx)(c.A, {
                subscriptionTier: y,
                onSubscribeModalClose: T,
                premiumModalAnalyticsLocation: R,
                children: (e) => {
                    let { onClick: s } = e,
                        l = (0, i.jsx)(a.k, {
                            title: n,
                            subtitle: h,
                            graphic: I,
                            gradientColor: N,
                            transitionState: t,
                            onClose: async () => await m(),
                            actions: [
                                { text: S, variant: "secondary", size: "md", onClick: g },
                                {
                                    text: U ? A.intl.string(A.t.zpi5pg) : G,
                                    variant: "expressive",
                                    size: "md",
                                    onClick: async (e) => {
                                        (null == T && (await m()), s(e));
                                    },
                                    icon: r.NitroWheelIcon,
                                },
                            ],
                            ...(!b && null !== x && { badge: { type: x, variant: O } }),
                            children: D,
                        });
                    return b ? (0, i.jsx)("div", { className: `${f.z4} ${f.df}`, children: l }) : l;
                },
            });
        },
    },
);
