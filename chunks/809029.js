var l = n(477900),
    i = n(582128),
    r = n(403581),
    a = n(166532),
    s = n(367210),
    o = n(335056),
    u = n(927578),
    c = n(615396),
    d = n(120700),
    m = n(660505),
    p = n(558620),
    h = n(682689),
    f = n(602787),
    C = n(549652),
    g = n(146587);
n.d(
    t,
    {},
    {
        E: function (e) {
            let { isEligibleForTrial: t, isPremiumGroupPurchase: n, userTrialOffer: E } = (0, f.i)(),
                {
                    activeSubscription: S,
                    isPremium: I,
                    isGift: y,
                    checkoutPriceOptions: A,
                    isInOneStepSubscriptionCheckout: v,
                    shouldDisallowPlanSelection: P,
                    verifiedTrialId: x,
                    effectivePlanGroup: _,
                    isRecurringGiftCheckout: T,
                    premiumTenantParams: b,
                    openInvoiceId: N,
                    reviewWarningMessage: j,
                    initialPlanId: R,
                    shouldShowFreeSkuSelectStep: O,
                } = (0, h.t4)((e) => ({
                    initialPlanId: e.getInitialPlanId(),
                    activeSubscription: e.activeSubscription,
                    isPremium: e.get("isPremiumPurchase"),
                    isGift: e.isGift,
                    checkoutPriceOptions: e.checkoutPriceOptions,
                    isInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout({ isTrial: t }),
                    shouldDisallowPlanSelection: e.getShouldDisallowPlanSelection(),
                    verifiedTrialId: e.getVerifiedTrialId(),
                    effectivePlanGroup: e.getEffectivePlanGroup(),
                    openInvoiceId: e.getSharedCheckoutParams().openInvoiceId,
                    reviewWarningMessage: e.getSharedCheckoutParams().reviewWarningMessage,
                    isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
                    premiumTenantParams: e.getTenantParams(d.C.PREMIUM_CHECKOUT) ?? {},
                    shouldShowFreeSkuSelectStep: e.getShouldShowSelectFreeSkuStep(),
                })),
                { subscriptionTier: M } = b,
                L = (0, p.A)(),
                k = e.handlePaymentSourceAdd,
                w = null != N,
                D = null == R && null == M,
                U = i.useMemo(() => !P && (v ? D && I : I), [v, D, I, P]),
                G = e.handleStepChange,
                F = (0, u.J$)(A.paymentSourceId),
                B = (0, f.R)({ hasOpenInvoice: w ?? !1 }),
                H = null != S && !y,
                W = i.useCallback(
                    () =>
                        H
                            ? (0, l.jsx)(o.A, {
                                  handlePaymentSourceAdd: k,
                                  planGroup: _,
                                  hasOpenInvoice: w,
                                  isInPastDueCheckout: B,
                              })
                            : (0, l.jsx)(s.M, {
                                  handlePaymentSourceAdd: k,
                                  handleStepChange: G,
                                  planGroup: _,
                                  verifiedTrialId: x,
                                  reviewWarningMessage: j,
                              }),
                    [k, H, _, x, j, w, B, G],
                ),
                V = null != E ? E.id : void 0,
                Y = i.useMemo(() => ({ user_trial_offer_id: V }), [V]),
                K = i.useMemo(
                    () =>
                        (function (e) {
                            let {
                                isGift: t,
                                isRecurringGiftCheckout: n,
                                selectedPlan: l,
                                premiumSubscription: i,
                                planGroup: r,
                                isPrepaidPaymentSource: a,
                                isInPastDueCheckout: s,
                            } = e;
                            if (n) return g.intl.string(g.t.YScQSF);
                            if (t) return g.intl.string(g.t.ouo4FK);
                            if (null != l && (0, u.ys)(l.id))
                                return s
                                    ? g.intl.string(C.default.LvcUx4)
                                    : a
                                      ? g.intl.string(g.t.cRCCJ3)
                                      : null != i
                                        ? i.isPausedAllowsResumeButNotUpdates
                                            ? g.intl.string(g.t.zpi5pg)
                                            : (0, c.Ge)(i, l.id, r)
                                              ? g.intl.string(g.t.IJI7yk)
                                              : g.intl.string(g.t.VPuTc5)
                                        : (0, u.ff)(null, l);
                            return g.intl.string(g.t.YScQSF);
                        })({
                            isGift: y,
                            isRecurringGiftCheckout: T,
                            selectedPlan: L,
                            premiumSubscription: S,
                            planGroup: _,
                            isPrepaidPaymentSource: F,
                            isInPastDueCheckout: B,
                        }),
                    [y, T, L, S, F, B, _],
                ),
                Z = i.useMemo(
                    () =>
                        (function (e) {
                            let { isPremiumTrial: t, buttonLabel: n } = e;
                            return t
                                ? {
                                      variant: "expressive",
                                      text: n,
                                      iconPosition: "start",
                                      icon: () => (0, l.jsx)(r.NitroWheelIcon, { color: "currentColor" }),
                                  }
                                : { variant: "active", text: n, dataTestId: "purchase" };
                        })({ isPremiumTrial: t, buttonLabel: K }),
                    [t, K],
                ),
                q = i.useCallback(
                    () =>
                        v
                            ? void G(a.pn.SKU_SELECT)
                            : n
                              ? void G(a.pn.ADD_PAYMENT_STEPS)
                              : O
                                ? void G(a.pn.SELECT_FREE_SKU)
                                : G(a.pn.PLAN_SELECT),
                    [G, v, O, n],
                ),
                z = i.useMemo(
                    () => ({
                        onBack: q,
                        tenantProvidedReviewButtonProps: Z,
                        metadata: Y,
                        backButtonEligible: U,
                        trialId: x,
                        planGroup: _,
                    }),
                    [q, Z, Y, U, x, _],
                );
            return (0, l.jsx)(m.Y, { ...e, renderStepBody: W, tenantCheckoutFooterProps: z, isTrial: t });
        },
    },
);
