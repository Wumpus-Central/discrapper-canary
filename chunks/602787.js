var l = n(582128),
    i = n(416226),
    r = n(423814),
    a = n(77528),
    s = n(563020),
    o = n(120700),
    u = n(125423),
    c = n(652215),
    d = n(682901);
n.d(
    t,
    {},
    {
        R: function (e) {
            let { hasOpenInvoice: t } = e,
                {
                    activeSubscription: n,
                    unifiedCheckoutFlow: i,
                    setStartingIsInPastDueCheckout: r,
                } = (0, u.t4)((e) => ({
                    activeSubscription: e.activeSubscription,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                    setStartingIsInPastDueCheckout: e.setStartingIsInPastDueCheckout,
                })),
                a = i === o.C.PREMIUM_CHECKOUT && null != n && n.status === c.Dmq.PAST_DUE && t;
            return (
                l.useEffect(() => {
                    a && r(!0);
                }, [a, r]),
                a
            );
        },
        i: function () {
            let {
                    checkoutInvoicePreview: e,
                    selectedSkuId: t,
                    isPremium: n,
                    isPremiumGroupPurchase: c,
                    premiumTenantParams: m,
                    isGift: p,
                } = (0, u.t4)((e) => {
                    let t = e.get("selectedPlanAttributes");
                    return {
                        checkoutInvoicePreview: e.checkoutInvoicePreview,
                        selectedSkuId: e.selectedSkuId,
                        premiumTenantParams: e.getTenantParams(o.C.PREMIUM_CHECKOUT) ?? {},
                        isGift: e.isGift,
                        isPremium: t.isPremiumPurchase,
                        isPremiumGroupPurchase: t.isPremiumGroupPurchase,
                    };
                }),
                { referralTrialOfferId: h } = m,
                C = (0, a.V)(h),
                f = !c && !p && null != t,
                E = !!(f && null != C && (0, i.d)(C, t) && !c),
                S = (0, r.O)(),
                g =
                    null != t &&
                    null != S &&
                    null != S.discount &&
                    null != S.discount.planIds &&
                    S.discount.planIds.some((e) => d.hd[e].skuId === t),
                I = !!(f && null != S && g),
                y = l.useMemo(
                    () => null != S && null != S.discount && null != e && (0, s.Ro)(e, S.discount.id),
                    [S, e],
                );
            return l.useMemo(
                () => ({
                    isPremium: n,
                    isPremiumGroupPurchase: c,
                    isEligibleForTrial: E,
                    isEligibleForDiscount: I,
                    userTrialOffer: C,
                    discountOffer: S,
                    currentInvoiceHasMatchingDiscountOffer: y,
                }),
                [n, c, E, I, C, S, y],
            );
        },
    },
);
