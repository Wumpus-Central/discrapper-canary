var l = n(855986),
    r = n(160946),
    i = n(97352),
    o = n(71804),
    a = n(682689);
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, a.t4)((e) => e.selectedPlanId);
            return (0, l.bG)([i.A], () => (null != e ? i.A.get(e) : null), [e]);
        },
        D: function () {
            let {
                    selectedPlanId: e,
                    skuIds: t,
                    selectedSkuId: n,
                    unifiedCheckoutFlow: s,
                } = (0, a.t4)((e) => ({
                    selectedPlanId: e.selectedPlanId,
                    skuIds: e.skuIds,
                    selectedSkuId: e.selectedSkuId,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                })),
                u = (0, r.Y)(t),
                c = (0, l.bG)([i.A], () => (null != e ? i.A.get(e) : null), [e]);
            if (null == c || null == e)
                throw new o.v({
                    message:
                        "useCheckoutRequiredSelectedPlan: expected plan to be selected, but selected plan from Flux Store is null",
                    extraSentryInformation: {
                        unifiedCheckoutFlow: s,
                        selectedPlanId: e,
                        selectedPlanFromFluxStore: c,
                        selectedSkuId: n,
                        hasFetchedSubscriptionPlans: u,
                        checkoutSkuIds: t,
                    },
                });
            return { selectedPlanId: e, selectedPlanFromFluxStore: c };
        },
    },
);
