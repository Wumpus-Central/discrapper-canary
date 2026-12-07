var r = n(477900);
n(582128);
var l = n(503698),
    i = n.n(l),
    a = n(536637),
    s = n.n(a),
    o = n(855986),
    c = n(534514),
    u = n(531260),
    m = n(287809),
    d = n(166403),
    g = n(448645),
    I = n(887257),
    x = n(423814),
    T = n(77528),
    f = n(511484),
    p = n(156601),
    h = n(682901),
    A = n(792996),
    E = n(832773);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    isGift: t,
                    premiumTier: n,
                    offerTierMatchesCard: l,
                    offerType: a,
                    showYearlyPrice: P,
                    priceOptions: v,
                    textVariant: R,
                    className: j,
                    isApplicationHome: y,
                    enablePremiumBrandRefresh: N,
                    headerClassName: _,
                    headingVariant: S = "heading-sm/medium",
                    headingColor: C,
                } = e,
                M = (0, o.bG)([d.A], () => d.A.getPremiumTypeSubscription()),
                b = (0, o.bG)([m.default], () => m.default.getCurrentUser()),
                U = (0, u.A)(),
                { discountInfo: L, showsActiveDiscount: k } = (0, I.k)(),
                O = n === h.PremiumTypes.TIER_0 ? h.pe.TIER_0 : h.pe.TIER_2,
                w = M?.hasActiveTrial ? b?.premiumType : k ? h.PremiumTypes.TIER_2 : null,
                D = (0, T.V)(),
                G = (0, x.O)(),
                F = n === h.PremiumTypes.TIER_0 ? h.gD.PREMIUM_MONTH_TIER_0 : h.gD.PREMIUM_MONTH_TIER_2,
                H = (0, f.N1)(F),
                V = null != G && (0, f.YJ)(G) === F,
                B = D?.subscriptionTrial;
            if (!y && !t && null != w && n === w && null != M && null != M.planIdFromItems) {
                let e = null != M.trialEndsAt ? s()(M?.trialEndsAt).diff(s()(), "d") : 0,
                    t = h.hd[M.planIdFromItems],
                    n = g.Ay.formatPriceString(g.Ay.getDefaultPrice(t.id), t.interval),
                    l = a === h.Vk.PREMIUM_TRIAL,
                    o = M.planIdFromItems === h.gD.PREMIUM_YEAR_TIER_2;
                return (0, r.jsx)(c.D, {
                    variant: S,
                    color: C,
                    className: i()((l || !o) && E.K, _),
                    children:
                        null == M
                            ? null
                            : l
                              ? A.intl.format(A.t["2CGBri"], { remainingTime: e, price: n })
                              : o
                                ? A.intl.format(A.t.z2oQtA, {
                                      percent: L?.percentage ?? 20,
                                      regularPrice: n,
                                      renewalDate: g.Ay.getExpectedRenewalDate(M, U),
                                  })
                                : A.intl.formatToPlainString(A.t["3ZiutU"], {
                                      percent: L?.percentage ?? 30,
                                      regularPrice: n,
                                      numMonths: L?.duration ?? 1,
                                  }),
                });
            }
            if (!y && !t && l) {
                let e = g.Ay.formatPriceString(
                    g.Ay.getDefaultPrice(
                        n === h.PremiumTypes.TIER_0 ? h.gD.PREMIUM_MONTH_TIER_0 : h.gD.PREMIUM_MONTH_TIER_2,
                    ),
                    h.WT.MONTH,
                );
                if (a === h.Vk.PREMIUM_TRIAL)
                    return (0, r.jsx)(c.D, {
                        variant: S,
                        color: C,
                        className: i()(E.K, _),
                        children: A.intl.format(A.t["9vyovu"], {
                            planName: (0, g.RH)(h.En[B?.skuId ?? h.pe.NONE] ?? h.gD.PREMIUM_MONTH_TIER_2),
                            duration: (0, g.re)({
                                intervalType: B?.interval ?? h.WT.DAY,
                                intervalCount: B?.intervalCount ?? 30,
                                capitalize: !1,
                            }),
                            price: e,
                        }),
                    });
                if (null != G && null != H && V)
                    return (0, r.jsx)(c.D, {
                        variant: S,
                        color: C,
                        className: i()(E.K, _),
                        children: A.intl.format(A.t.sJTwHQ, {
                            numMonths: G.discount.intervalCount ?? 1,
                            discountedPrice: H,
                            regularPrice: e,
                        }),
                    });
            }
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(p.A, {
                        subscriptionTier: O,
                        isGift: t,
                        className: null != j ? j : E.q,
                        priceOptions: v,
                        variant: R,
                        isApplicationHome: y,
                        enablePremiumBrandRefresh: N,
                    }),
                    P &&
                        (0, r.jsx)(p.A, {
                            subscriptionTier: O,
                            interval: h.WT.YEAR,
                            className: null != j ? j : E.q,
                            isGift: t,
                            priceOptions: v,
                            variant: R,
                            isApplicationHome: y,
                            enablePremiumBrandRefresh: N,
                        }),
                ],
            });
        },
    },
);
