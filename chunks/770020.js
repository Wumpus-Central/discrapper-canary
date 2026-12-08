var l = n(477900),
    i = n(582128),
    r = n(284009),
    a = n.n(r),
    s = n(118751),
    o = n(855986),
    u = n(834730),
    c = n(854354),
    d = n(677959),
    m = n(125423),
    p = n(767803),
    h = n(511484),
    C = n(387278),
    f = n(814576),
    E = n(813267),
    S = n(773669),
    g = n(97352),
    I = n(927578),
    y = n(580630),
    A = n(682901),
    v = n(792996),
    P = n(60498),
    x = n(182428);
n.d(
    t,
    {},
    {
        X: function (e) {
            let {
                    selectedPlanId: t,
                    priceOptions: n,
                    planOptions: r,
                    subscriptionPeriodEnd: _,
                    showPlanStatusSubText: T,
                    disabled: b = !1,
                    isInPlanSelectStep: N,
                    headingSubText: j,
                    planPricesLoading: R = !1,
                } = e,
                {
                    selectedPlan: O,
                    selectedPlanPrice: M,
                    isPrepaid: L,
                    isPlansEligibleForDiscount: k,
                    shouldShowHRKEuroWarning: w,
                    shouldShowTotalInSubscriptionFlow: D,
                    shouldShowTrialOrDiscountLayout: U,
                    userTrialOffer: G,
                    trialPeriodCopy: F,
                    isEligibleForTrial: B,
                    isEligibleForBOGOPromotion: H,
                    hasGiftExpirationContext: W,
                    premiumSubscriptionPlan: V,
                    thePriceOptions: Y,
                    skuId: K,
                } = (0, f.RO)({
                    selectedPlanId: t,
                    priceOptions: n,
                    planOptions: r,
                    subscriptionPeriodEnd: _,
                    showTotal: N,
                }),
                { shouldShowPremiumSwitchPlanSelectText: Z, premiumSwitchPlanSelectText: q } = i.useMemo(() => {
                    let e = (0, f.U_)(V, { isEligibleForBOGOPromotion: H, hasGiftExpirationContext: W });
                    return {
                        shouldShowPremiumSwitchPlanSelectText: e,
                        premiumSwitchPlanSelectText: e ? (0, f.yq)(V, K) : null,
                    };
                }, [V, H, W, K]),
                z = i.useMemo(
                    () => (N && B ? (0, f.Ct)(G, { subscriptionPeriodEnd: _, trialPeriodCopy: F }) : j),
                    [N, B, G, _, F, j],
                ),
                $ = i.useMemo(() => (r.length > 0 ? A.hd[r[0]].premiumType : void 0), [r]),
                { setSelectedPlanId: Q } = (0, m.t4)((e) => ({ setSelectedPlanId: e.setSelectedPlanId })),
                J = i.useCallback(
                    (e) => {
                        Q(e.value);
                    },
                    [Q],
                ),
                X = (function (e, t) {
                    let {
                            disabled: n,
                            planPricesLoading: l,
                            isEligibleForDiscount: r,
                            priceOptions: u,
                            isEligibleForTrial: d,
                            isEligibleForBOGOPromotion: x,
                            showPlanStatusSubText: _,
                            isInPlanSelectStep: T,
                        } = t,
                        {
                            currentPremiumSubscriptionForCheckout: b,
                            isGift: N,
                            discountInfo: j,
                        } = (0, m.t4)((e) => ({
                            currentPremiumSubscriptionForCheckout: e.isGift ? null : e.activeSubscription,
                            isGift: e.isGift,
                            discountInfo: e.premiumDiscountInfo,
                        })),
                        R = (0, o.bG)([S.default], () => S.default.locale),
                        O = (0, p.A)(b),
                        { discountOffer: M, discountAmountOff: L, applicablePlan: k } = j;
                    return i.useMemo(
                        () =>
                            e.map((e) => {
                                let t,
                                    i,
                                    o,
                                    { isCurrentPlan: m, disabled: p } = (0, f.cD)(b, e, O),
                                    S = g.A.get(e);
                                a()(null != S, "Missing subscriptionPlan");
                                let j = (0, I.L_)({ planId: e, isGift: N, priceOptions: u, subscriptionPlan: S }),
                                    w = null != j && null == M,
                                    D = (0, I.y8)(e, !1, N, u),
                                    U = (0, E.gS)(b, S, {
                                        userLocale: R,
                                        isEligibleForBOGOPromotion: x,
                                        shouldShowSavingsPercent: w,
                                        isGift: N,
                                        planId: e,
                                        savingsPercent: j,
                                        priceOptions: u,
                                        isEligibleForTrial: d,
                                    }),
                                    G = (0, C.sR)({
                                        targetSubscriptionPlan: S,
                                        isGift: N,
                                        shouldShowSavingsPercent: w,
                                        isEligibleForTrial: d,
                                    }),
                                    F = (function (e, t) {
                                        let { isEligibleForTrial: n } = t;
                                        return n
                                            ? v.intl.formatToPlainString(v.t.hXcaLT, {
                                                  price: (0, y.$g)(0, e.currency, {
                                                      minimumFractionDigits: 0,
                                                      maximumFractionDigits: 0,
                                                  }),
                                              })
                                            : (0, y.$g)(e.amount, e.currency);
                                    })(D, { isEligibleForTrial: d }),
                                    B = F,
                                    H = r && null != k && e === k ? L : null;
                                if (
                                    (null != M &&
                                        !d &&
                                        ((0, h.p2)(M)
                                            ? S.interval === A.WT.YEAR
                                                ? (t = v.intl.format(P.default.ODKoJd, { percent: j ?? "" }))
                                                : S.interval === A.WT.MONTH &&
                                                  (null != H &&
                                                      (B = v.intl.format(v.t.hXcaLT, {
                                                          price: (0, y.$g)(D.amount - H, D.currency),
                                                      })),
                                                  (t = v.intl.format(P.default.JsSin7, {
                                                      priceRate: (0, y.CE)(F, S.interval, S.intervalCount),
                                                      intervalCount: M.discount.intervalCount,
                                                  })))
                                            : (0, h.hm)(M) &&
                                              S.interval === A.WT.YEAR &&
                                              null != H &&
                                              ((B = v.intl.format(v.t.hXcaLT, {
                                                  price: (0, y.$g)(D.amount - H, D.currency),
                                              })),
                                              (i = F),
                                              (t = v.intl.format(v.t.VZ8Tvh, { regularPrice: F })),
                                              (o = v.intl.formatToPlainString(P.default.nsG1jw, {
                                                  savingsText: (0, s.l9)(R, parseInt(M.discount.amount) / 100),
                                              })))),
                                    _ &&
                                        (T && d
                                            ? (t = (0, E.O7)(S, D))
                                            : m
                                              ? (t = v.intl.string(v.t.ymSxhy))
                                              : "string" != typeof U || G || (t = U)),
                                    G && !m)
                                ) {
                                    let e = (0, C.Cj)(S, N, u);
                                    null != e && (t = e);
                                }
                                let W = (function (e) {
                                    let { promoTextOverride: t, overrideBadgeText: n, defaultValue: l } = e;
                                    return t ?? n ?? l;
                                })({
                                    promoTextOverride: o,
                                    overrideBadgeText: null != U && "object" == typeof U ? (U.type, U.text) : null,
                                    defaultValue: (0, c.Nc)({
                                        subscriptionPlan: S,
                                        userLocale: R,
                                        discountOffer: M,
                                        savingsPercent: j,
                                        shouldHideSavingsBadge: null != b || null != M || x,
                                    }),
                                });
                                return {
                                    id: e,
                                    value: e,
                                    primaryText: (0, c.YR)(S.interval, S.intervalCount, !0),
                                    subText: l ? v.intl.string(v.t.ZTNur7) : B,
                                    subTextStrikethrough: l ? null : i,
                                    secondarySubText: l ? null : t,
                                    badgeText: l ? null : W,
                                    isDisabled: p || n,
                                };
                            }),
                        [l, e, r, u, d, x, _, T, b, O, L, k, M, N, R, n],
                    );
                })(r, {
                    disabled: b,
                    planPricesLoading: R,
                    isEligibleForDiscount: k,
                    priceOptions: Y,
                    isEligibleForTrial: B,
                    isEligibleForBOGOPromotion: H,
                    showPlanStatusSubText: T,
                    isInPlanSelectStep: N,
                });
            return null == $
                ? null
                : (0, l.jsxs)(l.Fragment, {
                      children: [
                          Z &&
                              (0, l.jsx)(u.E, {
                                  variant: "body-md/medium",
                                  color: "text-subtle",
                                  className: x.S,
                                  children: q,
                              }),
                          (0, l.jsx)(d.me, {
                              headingComponent: (0, l.jsx)(d.ec, { size: "sm", color: "text-strong", premiumType: $ }),
                              headingSubText: z,
                              planRadioOptions: X,
                              value: O?.id ?? "",
                              onChange: J,
                          }),
                          N
                              ? (0, f.LR)({
                                    selectedPlan: O,
                                    selectedPlanPrice: M,
                                    isPrepaid: L,
                                    shouldShowHRKEuroWarning: w,
                                    shouldShowTrialOrDiscountLayout: U,
                                    showTotal: N,
                                    shouldShowTotalInSubscriptionFlow: D,
                                    previewTotalSectionClassName: x.$,
                                })
                              : null,
                      ],
                  });
        },
    },
);
