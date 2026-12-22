var l = a(582128),
    n = a(997101),
    r = a(855986),
    i = a(566980),
    s = a(615405),
    o = a(731619),
    u = a(682689);
a.d(
    t,
    {},
    {
        U: function () {
            let {
                    hasAcceptedTerms: e,
                    setHasAcceptedTerms: t,
                    isImmediateDeliveryCheckboxDisabled: a,
                } = (0, u.t4)((e) => ({
                    hasAcceptedTerms: e.hasAcceptedTerms,
                    setHasAcceptedTerms: e.setHasAcceptedTerms,
                    isImmediateDeliveryCheckboxDisabled:
                        e.getExpressCheckoutSubmitting() || e.purchaseState === i.h.PURCHASING,
                })),
                { enabled: c } = o.A.useConfig({ location: "useUnifiedCheckoutLegalState" }),
                d = (0, r.bG)([s.A], () =>
                    (c ? n.M.EEA_AND_UK_COUNTRIES : n.M.EEA_COUNTRIES).has(s.A.ipCountryCodeWithFallback),
                );
            return (
                l.useLayoutEffect(() => {
                    t(!d);
                }, [d, t]),
                { immediateDelivery: d ? { value: e, onChange: t, disabled: a, hasStatutoryRefundCopy: c } : void 0 }
            );
        },
    },
);
