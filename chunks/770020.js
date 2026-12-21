var l = n(477900),
    i = n(582128),
    r = n(284009),
    a = n.n(r),
    s = n(118751),
    o = n(855986),
    u = n(834730),
    c = n(854354),
    d = n(677959),
    m = n(682689),
    p = n(143133),
    h = n(767803),
    f = n(511484),
    C = n(387278),
    g = n(814576),
    E = n(813267),
    S = n(773669),
    I = n(97352),
    y = n(927578),
    A = n(580630),
    v = n(682901),
    P = n(146587),
    x = n(330446),
    _ = n(664490),
    T = n(182428);
n.d(
    t,
    {},
    {
        X: function (e) {
            let {
                    selectedPlanId: t,
                    priceOptions: n,
                    planOptions: r,
                    subscriptionPeriodEnd: b,
                    showPlanStatusSubText: N,
                    disabled: j = !1,
                    isInPlanSelectStep: R,
                    headingSubText: O,
                    planPricesLoading: M = !1,
                } = e,
                {
                    selectedPlan: L,
                    selectedPlanPrice: k,
                    isPrepaid: w,
                    isPlansEligibleForDiscount: D,
                    shouldShowHRKEuroWarning: U,
                    shouldShowTotalInSubscriptionFlow: G,
                    shouldShowTrialOrDiscountLayout: F,
                    userTrialOffer: B,
                    trialPeriodCopy: H,
                    isEligibleForTrial: W,
                    isEligibleForBOGOPromotion: V,
                    hasGiftExpirationContext: Y,
                    premiumSubscriptionPlan: K,
                    thePriceOptions: Z,
                    skuId: q,
                } = (0, g.RO)({
                    selectedPlanId: t,
                    priceOptions: n,
                    planOptions: r,
                    subscriptionPeriodEnd: b,
                    showTotal: R,
                }),
                { shouldShowPremiumSwitchPlanSelectText: z, premiumSwitchPlanSelectText: $ } = i.useMemo(() => {
                    let e = (0, g.U_)(K, { isEligibleForBOGOPromotion: V, hasGiftExpirationContext: Y });
                    return {
                        shouldShowPremiumSwitchPlanSelectText: e,
                        premiumSwitchPlanSelectText: e ? (0, g.yq)(K, q) : null,
                    };
                }, [K, V, Y, q]),
                Q = i.useMemo(
                    () => (R && W ? (0, g.Ct)(B, { subscriptionPeriodEnd: b, trialPeriodCopy: H }) : O),
                    [R, W, B, b, H, O],
                ),
                J = i.useMemo(() => (r.length > 0 ? v.hd[r[0]].premiumType : void 0), [r]),
                { setSelectedPlanId: X } = (0, m.t4)((e) => ({ setSelectedPlanId: e.setSelectedPlanId })),
                ee = i.useCallback(
                    (e) => {
                        X(e.value);
                    },
                    [X],
                ),
                et = (function (e, t) {
                    let {
                            disabled: n,
                            planPricesLoading: l,
                            isEligibleForDiscount: r,
                            priceOptions: u,
                            isEligibleForTrial: d,
                            isEligibleForBOGOPromotion: T,
                            showPlanStatusSubText: b,
                            isInPlanSelectStep: N,
                        } = t,
                        {
                            currentPremiumSubscriptionForCheckout: j,
                            isGift: R,
                            discountInfo: O,
                        } = (0, m.t4)((e) => ({
                            currentPremiumSubscriptionForCheckout: e.isGift ? null : e.activeSubscription,
                            isGift: e.isGift,
                            discountInfo: e.premiumDiscountInfo,
                        })),
                        M = (0, o.bG)([S.default], () => S.default.locale),
                        L = (0, h.A)(j),
                        { discountOffer: k, discountAmountOff: w, applicablePlan: D } = O;
                    return i.useMemo(
                        () =>
                            e.map((e) => {
                                let t,
                                    i,
                                    o,
                                    { isCurrentPlan: m, disabled: h } = (0, g.cD)(j, e, L),
                                    S = I.A.get(e);
                                a()(null != S, "Missing subscriptionPlan");
                                let O = (0, y.L_)({ planId: e, isGift: R, priceOptions: u, subscriptionPlan: S }),
                                    U = null != O && null == k,
                                    G = (0, y.y8)(e, !1, R, u),
                                    F = (0, E.gS)(j, S, {
                                        userLocale: M,
                                        isEligibleForBOGOPromotion: T,
                                        shouldShowSavingsPercent: U,
                                        isGift: R,
                                        planId: e,
                                        savingsPercent: O,
                                        priceOptions: u,
                                        isEligibleForTrial: d,
                                    }),
                                    B = (0, C.sR)({
                                        targetSubscriptionPlan: S,
                                        isGift: R,
                                        shouldShowSavingsPercent: U,
                                        isEligibleForTrial: d,
                                    }),
                                    H = (function (e, t) {
                                        let { isEligibleForTrial: n } = t;
                                        return n
                                            ? P.intl.formatToPlainString(P.t.hXcaLT, {
                                                  price: (0, A.$g)(0, e.currency, {
                                                      minimumFractionDigits: 0,
                                                      maximumFractionDigits: 0,
                                                  }),
                                              })
                                            : (0, A.$g)(e.amount, e.currency);
                                    })(G, { isEligibleForTrial: d }),
                                    W = H,
                                    V = r && null != D && e === D ? w : null;
                                if (
                                    (null != k &&
                                        !d &&
                                        ((0, f.p2)(k)
                                            ? S.interval === v.WT.YEAR
                                                ? (t = P.intl.format(x.default.ODKoJd, { percent: O ?? "" }))
                                                : S.interval === v.WT.MONTH &&
                                                  (null != V &&
                                                      (W = P.intl.format(P.t.hXcaLT, {
                                                          price: (0, A.$g)(G.amount - V, G.currency),
                                                      })),
                                                  (t = P.intl.format(x.default.JsSin7, {
                                                      priceRate: (0, A.CE)(H, S.interval, S.intervalCount),
                                                      intervalCount: k.discount.intervalCount,
                                                  })))
                                            : (0, f.hm)(k) &&
                                              S.interval === v.WT.YEAR &&
                                              null != V &&
                                              ((W = P.intl.format(P.t.hXcaLT, {
                                                  price: (0, A.$g)(G.amount - V, G.currency),
                                              })),
                                              (i = H),
                                              (t = P.intl.format(P.t.VZ8Tvh, { regularPrice: H })),
                                              (o = P.intl.formatToPlainString(x.default.nsG1jw, {
                                                  savingsText: (0, s.l9)(M, parseInt(k.discount.amount) / 100),
                                              })))),
                                    b &&
                                        (N && d
                                            ? (t = (0, E.O7)(S, G))
                                            : m
                                              ? (t = P.intl.string((0, p.dU)(P.t.ymSxhy, _.default["6LdapR"])))
                                              : "string" != typeof F || B || (t = F)),
                                    B && !m)
                                ) {
                                    let e = (0, C.Cj)(S, R, u);
                                    null != e && (t = e);
                                }
                                let Y = (function (e) {
                                    let { promoTextOverride: t, overrideBadgeText: n, defaultValue: l } = e;
                                    return t ?? n ?? l;
                                })({
                                    promoTextOverride: o,
                                    overrideBadgeText: null != F && "object" == typeof F ? (F.type, F.text) : null,
                                    defaultValue: (0, c.Nc)({
                                        subscriptionPlan: S,
                                        userLocale: M,
                                        discountOffer: k,
                                        savingsPercent: O,
                                        shouldHideSavingsBadge: null != j || null != k || T,
                                    }),
                                });
                                return {
                                    id: e,
                                    value: e,
                                    primaryText: (0, c.YR)(S.interval, S.intervalCount, !0),
                                    subText: l ? P.intl.string(P.t.ZTNur7) : W,
                                    subTextStrikethrough: l ? null : i,
                                    secondarySubText: l ? null : t,
                                    badgeText: l ? null : Y,
                                    isDisabled: h || n,
                                };
                            }),
                        [l, e, r, u, d, T, b, N, j, L, w, D, k, R, M, n],
                    );
                })(r, {
                    disabled: j,
                    planPricesLoading: M,
                    isEligibleForDiscount: D,
                    priceOptions: Z,
                    isEligibleForTrial: W,
                    isEligibleForBOGOPromotion: V,
                    showPlanStatusSubText: N,
                    isInPlanSelectStep: R,
                });
            return null == J
                ? null
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          z &&
                              (0, l.jsx)(u.E, {
                                  variant: "body-md/medium",
                                  color: "text-subtle",
                                  className: T.S,
                                  children: $,
                              }),
                          (0, l.jsx)(d.me, {
                              headingComponent: (0, l.jsx)(d.ec, { size: "sm", color: "text-strong", premiumType: J }),
                              headingSubText: Q,
                              planRadioOptions: et,
                              value: L?.id ?? "",
                              onChange: ee,
                          }),
                          R
                              ? (0, g.LR)({
                                    selectedPlan: L,
                                    selectedPlanPrice: k,
                                    isPrepaid: w,
                                    shouldShowHRKEuroWarning: U,
                                    shouldShowTrialOrDiscountLayout: F,
                                    showTotal: R,
                                    shouldShowTotalInSubscriptionFlow: G,
                                    previewTotalSectionClassName: T.$,
                                })
                              : null,
                      ],
                  });
        },
    },
);
