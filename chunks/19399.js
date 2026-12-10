var i = n(477900);
n(582128);
var r = n(192308),
    a = n(778705),
    s = n(363075);
n.d(
    t,
    {},
    {
        A: function (e) {
            if (!0 !== e.isGift && null == e.subscription && null == e.openInvoiceId) {
                let t = (0, s.I3)();
                if (null != t)
                    return void (0, a.A)({
                        initialPlanId: t.premiumPlanIdFromItems,
                        subscription: t,
                        skipConfirm: !0,
                        analyticsLocation: e.analyticsLocation,
                        analyticsLocations: e.analyticsLocations,
                        analyticsObject: e.analyticsObject,
                        analyticsSourceLocation: e.analyticsSourceLocation,
                        returnRef: e.returnRef,
                        onClose: e.onClose,
                        onComplete: e.onComplete,
                        onSubscriptionConfirmation: () => {
                            (e.onSubscriptionConfirmation?.(),
                                (0, r.mM)(async () => {
                                    let { default: e } = await Promise.all([
                                        n.e(454048),
                                        n.e(257709),
                                        n.e(420912),
                                        n.e(896238),
                                        n.e(448549),
                                    ]).then(n.bind(n, 43844));
                                    return (t) => (0, i.jsx)(e, { ...t });
                                }));
                        },
                    });
            }
            (0, a.A)(e);
        },
    },
);
