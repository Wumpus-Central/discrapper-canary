var l = a(855986),
    n = a(160946),
    r = a(97352),
    i = a(71804),
    s = a(682689);
a.d(
    t,
    {},
    {
        A: function () {
            let e = (0, s.t4)((e) => e.selectedPlanId);
            return (0, l.bG)([r.A], () => (null != e ? r.A.get(e) : null), [e]);
        },
        D: function () {
            let {
                    selectedPlanId: e,
                    skuIds: t,
                    selectedSkuId: a,
                    unifiedCheckoutFlow: o,
                } = (0, s.t4)((e) => ({
                    selectedPlanId: e.selectedPlanId,
                    skuIds: e.skuIds,
                    selectedSkuId: e.selectedSkuId,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                })),
                u = (0, n.Y)(t),
                c = (0, l.bG)([r.A], () => (null != e ? r.A.get(e) : null), [e]);
            if (null == c || null == e)
                throw new i.v({
                    message:
                        "useCheckoutRequiredSelectedPlan: expected plan to be selected, but selected plan from Flux Store is null",
                    extraSentryInformation: {
                        unifiedCheckoutFlow: o,
                        selectedPlanId: e,
                        selectedPlanFromFluxStore: c,
                        selectedSkuId: a,
                        hasFetchedSubscriptionPlans: u,
                        checkoutSkuIds: t,
                    },
                });
            return { selectedPlanId: e, selectedPlanFromFluxStore: c };
        },
    },
);
