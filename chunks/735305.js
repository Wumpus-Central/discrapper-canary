var l = n(284009),
    i = n.n(l),
    r = n(476231),
    a = n(202475),
    s = n(211083),
    o = n(883645),
    u = n(601194),
    c = n(125423),
    d = n(602787),
    m = n(129230),
    p = n(723702),
    h = n(418200),
    f = n(166532),
    C = n(566980),
    E = n(671334),
    g = n(652215),
    S = n(682901);
n.d(
    t,
    {},
    {
        x: function (e) {
            let {
                    analyticsData: t,
                    initialPlanId: n,
                    handleStepChange: l,
                    onReturn: I,
                    continueSessionToInitialStep: y,
                } = e,
                { paymentSources: A } = (0, a.j)(),
                {
                    selectedSkuId: v,
                    setPurchaseState: P,
                    contextMetadata: x,
                    paymentSourceId: _,
                    setPaymentSourceId: T,
                    purchaseError: b,
                    setPurchaseError: N,
                    activeSubscription: j,
                } = (0, c.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    setPurchaseState: e.setPurchaseState,
                    contextMetadata: e.contextMetadata,
                    paymentSourceId: e.paymentSourceId,
                    setPaymentSourceId: e.setPaymentSourceId,
                    purchaseError: e.purchaseError,
                    setPurchaseError: e.setPurchaseError,
                    activeSubscription: e.activeSubscription,
                })),
                { purchaseErrorBlockRef: R } = (0, u.Gm)(),
                { paymentAuthenticationState: O } = (0, s.o)(),
                { isPremiumGroupPurchase: L, isEligibleForTrial: M } = (0, d.i)(),
                { step: k } = (0, o.Ay)(),
                { isGift: w } = (0, h.Pv)(),
                D = {
                    ...(0, E.p)(),
                    paymentSources: A,
                    paymentSourceId: _,
                    setPaymentSourceId: T,
                    purchaseError: b,
                    setPurchaseError: N,
                    purchaseErrorBlockRef: R,
                    paymentAuthenticationState: O,
                    isGift: w,
                },
                U =
                    I ??
                    function () {
                        l(Object.values(A).length < 1 && null == n ? f.pn.PLAN_SELECT : f.pn.REVIEW, {
                            trackedFromStep: f.pn.PAYMENT_ELEMENT,
                        });
                    };
            i()(null != k, "Step should be set here");
            let G = (0, r.A)(() => Date.now(), [k]),
                F = f.pn.PAYMENT_ELEMENT;
            return (0, E.Y)({
                addPaymentMethodStepState: D,
                initialStep: F,
                prependSteps: [f.pn.PROMOTION_INFO],
                appendSteps: [f.pn.REVIEW, f.pn.CONFIRM],
                useCheckoutStep: !0,
                analyticsData: t,
                onReturn: L ? void 0 : U,
                onComplete: (e) => {
                    f.l_.has(e)
                        ? (P(C.h.COMPLETED), l(f.pn.CONFIRM, { trackedFromStep: e }))
                        : l(f.pn.REVIEW, { trackedFromStep: e });
                },
                onStepChange: (e) => {
                    let { currentStep: n, toStep: l } = e,
                        i = Date.now();
                    m.default.track(g.HAw.PAYMENT_FLOW_STEP, {
                        ...t,
                        from_step: n,
                        to_step: l,
                        step_duration_ms: i - G,
                        flow_duration_ms: i - x.startTime,
                    });
                },
                isEligibleForTrial: M,
                allowDesktopRedirectPurchase:
                    (0, p.xl)() && null != v && [S.pe.TIER_0, S.pe.TIER_2].includes(v) && !w && null == j,
                continueSessionToInitialStep: y,
            });
        },
    },
);
