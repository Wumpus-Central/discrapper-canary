var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(536637),
    s = n.n(a),
    o = n(855986),
    c = n(534514),
    u = n(531260),
    m = n(287809),
    d = n(166403),
    g = n(927578),
    I = n(887257),
    x = n(423814),
    T = n(77528),
    f = n(511484),
    p = n(156601),
    h = n(682901),
    E = n(146587),
    A = n(832773);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    isGift: t,
                    premiumTier: n,
                    offerTierMatchesCard: i,
                    offerType: a,
                    showYearlyPrice: v,
                    priceOptions: R,
                    textVariant: P,
                    className: j,
                    isApplicationHome: y,
                    enablePremiumBrandRefresh: N,
                    headerClassName: _,
                    headingVariant: S = "heading-sm/medium",
                    headingColor: C,
                } = e,
                b = (0, o.bG)([d.A], () => d.A.getPremiumTypeSubscription()),
                M = (0, o.bG)([m.default], () => m.default.getCurrentUser()),
                U = (0, u.A)(),
                { discountInfo: L, showsActiveDiscount: k } = (0, I.k)(),
                O = n === h.PremiumTypes.TIER_0 ? h.pe.TIER_0 : h.pe.TIER_2,
                w = b?.hasActiveTrial ? M?.premiumType : k ? h.PremiumTypes.TIER_2 : null,
                D = (0, T.V)(),
                G = (0, x.O)(),
                F = n === h.PremiumTypes.TIER_0 ? h.gD.PREMIUM_MONTH_TIER_0 : h.gD.PREMIUM_MONTH_TIER_2,
                B = (0, f.N1)(F),
                H = null != G && (0, f.YJ)(G) === F,
                V = D?.subscriptionTrial;
            if (!y && !t && null != w && n === w && null != b && null != b.planIdFromItems) {
                let e = null != b.trialEndsAt ? s()(b?.trialEndsAt).diff(s()(), "d") : 0,
                    t = h.hd[b.planIdFromItems],
                    n = g.Ay.formatPriceString(g.Ay.getDefaultPrice(t.id), t.interval),
                    i = a === h.Vk.PREMIUM_TRIAL,
                    o = b.planIdFromItems === h.gD.PREMIUM_YEAR_TIER_2;
                return (0, r.jsx)(c.D, {
                    variant: S,
                    color: C,
                    className: l()((i || !o) && A.K, _),
                    children:
                        null == b
                            ? null
                            : i
                              ? E.intl.format(E.t["2CGBri"], { remainingTime: e, price: n })
                              : o
                                ? E.intl.format(E.t.z2oQtA, {
                                      percent: L?.percentage ?? 20,
                                      regularPrice: n,
                                      renewalDate: g.Ay.getExpectedRenewalDate(b, U),
                                  })
                                : E.intl.formatToPlainString(E.t["3ZiutU"], {
                                      percent: L?.percentage ?? 30,
                                      regularPrice: n,
                                      numMonths: L?.duration ?? 1,
                                  }),
                });
            }
            if (!y && !t && i) {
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
                        className: l()(A.K, _),
                        children: E.intl.format(E.t["9vyovu"], {
                            planName: (0, g.RH)(h.En[V?.skuId ?? h.pe.NONE] ?? h.gD.PREMIUM_MONTH_TIER_2),
                            duration: (0, g.re)({
                                intervalType: V?.interval ?? h.WT.DAY,
                                intervalCount: V?.intervalCount ?? 30,
                                capitalize: !1,
                            }),
                            price: e,
                        }),
                    });
                if (null != G && null != B && H)
                    return (0, r.jsx)(c.D, {
                        variant: S,
                        color: C,
                        className: l()(A.K, _),
                        children: E.intl.format(E.t.sJTwHQ, {
                            numMonths: G.discount.intervalCount ?? 1,
                            discountedPrice: B,
                            regularPrice: e,
                        }),
                    });
            }
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(p.A, {
                        subscriptionTier: O,
                        isGift: t,
                        className: null != j ? j : A.q,
                        priceOptions: R,
                        variant: P,
                        isApplicationHome: y,
                        enablePremiumBrandRefresh: N,
                    }),
                    v &&
                        (0, r.jsx)(p.A, {
                            subscriptionTier: O,
                            interval: h.WT.YEAR,
                            className: null != j ? j : A.q,
                            isGift: t,
                            priceOptions: R,
                            variant: P,
                            isApplicationHome: y,
                            enablePremiumBrandRefresh: N,
                        }),
                ],
            });
        },
    },
);
