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
    g = n(463057),
    I = n(526292),
    x = n(423814),
    T = n(77528),
    f = n(511484),
    p = n(156601),
    h = n(682901),
    E = n(792996),
    A = n(832773);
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
                    priceOptions: R,
                    textVariant: j,
                    className: v,
                    isApplicationHome: N,
                    enablePremiumBrandRefresh: y,
                    headerClassName: _,
                    headingVariant: S = "heading-sm/medium",
                    headingColor: M,
                } = e,
                C = (0, o.bG)([d.A], () => d.A.getPremiumTypeSubscription()),
                b = (0, o.bG)([m.default], () => m.default.getCurrentUser()),
                U = (0, u.A)(),
                L = (0, I.k5)(),
                k = (0, I.nf)(),
                O = n === h.PremiumTypes.TIER_0 ? h.pe.TIER_0 : h.pe.TIER_2,
                w = C?.hasActiveTrial ? b?.premiumType : L ? h.PremiumTypes.TIER_2 : null,
                D = (0, T.V)(),
                G = (0, x.O)(),
                F = n === h.PremiumTypes.TIER_0 ? h.gD.PREMIUM_MONTH_TIER_0 : h.gD.PREMIUM_MONTH_TIER_2,
                H = (0, f.N1)(F),
                V = null != G && (0, f.YJ)(G) === F,
                B = D?.subscriptionTrial;
            if (!N && !t && null != w && n === w && null != C && null != C.planIdFromItems) {
                let e = null != C.trialEndsAt ? s()(C?.trialEndsAt).diff(s()(), "d") : 0,
                    t = h.hd[C.planIdFromItems],
                    n = g.Ay.formatPriceString(g.Ay.getDefaultPrice(t.id), t.interval),
                    l = a === h.Vk.PREMIUM_TRIAL,
                    o = C.planIdFromItems === h.gD.PREMIUM_YEAR_TIER_2;
                return (0, r.jsx)(c.D, {
                    variant: S,
                    color: M,
                    className: i()((l || !o) && A.K, _),
                    children:
                        null == C
                            ? null
                            : l
                              ? E.intl.format(E.t["2CGBri"], { remainingTime: e, price: n })
                              : o
                                ? E.intl.format(E.t.z2oQtA, {
                                      percent: k?.percentage ?? 20,
                                      regularPrice: n,
                                      renewalDate: g.Ay.getExpectedRenewalDate(C, U),
                                  })
                                : E.intl.formatToPlainString(E.t["3ZiutU"], {
                                      percent: k?.percentage ?? 30,
                                      regularPrice: n,
                                      numMonths: k?.duration ?? 1,
                                  }),
                });
            }
            if (!N && !t && l) {
                let e = g.Ay.formatPriceString(
                    g.Ay.getDefaultPrice(
                        n === h.PremiumTypes.TIER_0 ? h.gD.PREMIUM_MONTH_TIER_0 : h.gD.PREMIUM_MONTH_TIER_2,
                    ),
                    h.WT.MONTH,
                );
                if (a === h.Vk.PREMIUM_TRIAL)
                    return (0, r.jsx)(c.D, {
                        variant: S,
                        color: M,
                        className: i()(A.K, _),
                        children: E.intl.format(E.t["9vyovu"], {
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
                        color: M,
                        className: i()(A.K, _),
                        children: E.intl.format(E.t.sJTwHQ, {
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
                        className: null != v ? v : A.q,
                        priceOptions: R,
                        variant: j,
                        isApplicationHome: N,
                        enablePremiumBrandRefresh: y,
                    }),
                    P &&
                        (0, r.jsx)(p.A, {
                            subscriptionTier: O,
                            interval: h.WT.YEAR,
                            className: null != v ? v : A.q,
                            isGift: t,
                            priceOptions: R,
                            variant: j,
                            isApplicationHome: N,
                            enablePremiumBrandRefresh: y,
                        }),
                ],
            });
        },
    },
);
