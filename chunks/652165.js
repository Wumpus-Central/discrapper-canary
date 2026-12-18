var o = n(192308),
    i = n(73153),
    a = n(589078);
let l = "orb-checkout-payment-modal-key";
n.d(
    e,
    {},
    {
        B4: function (t) {
            let {
                    skuId: e,
                    onComplete: n,
                    analyticsLocations: o = [],
                    analyticsSourceLocation: c,
                    discoverySessionId: d,
                    applicationId: r,
                    contextKey: u,
                    onCloseCallback: s,
                } = t,
                p = !1;
            return (function (t) {
                let {
                    discoverySessionId: e,
                    skuId: n,
                    onComplete: o,
                    analyticsLocations: c = [],
                    analyticsSourceLocation: d,
                    applicationId: r,
                    contextKey: u,
                    onCloseCallback: s,
                } = t;
                return (
                    i.h.dispatch({ type: "PAYMENT_MODAL_OPEN" }),
                    a.UnifiedCheckoutFlowManagerSingletons[a.CL.ORB_CHECKOUT]
                        .get()
                        .openCheckoutModal({
                            checkoutConfiguration: { discoverySessionId: e, skuId: n, applicationId: r },
                            sharedCheckoutParams: { skipConfirm: !0 },
                            unifiedCheckoutProviderProps: { analyticsLocations: c, analyticsSourceLocation: d },
                            checkoutHandlers: { onComplete: o },
                            modalAPIOptions: { contextKey: u, onCloseCallback: s, modalKey: l },
                        })
                );
            })({
                discoverySessionId: d,
                skuId: e,
                onComplete: (t) => {
                    (p || n(t), (p = !0));
                },
                applicationId: r,
                contextKey: u,
                analyticsLocations: o,
                analyticsSourceLocation: c,
                onCloseCallback: s,
            });
        },
        o6: function () {
            return (0, o.Ry)(l);
        },
    },
);
