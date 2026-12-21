var l = n(582128),
    r = n(997101),
    i = n(855986),
    o = n(566980),
    a = n(615405),
    s = n(731619),
    u = n(682689);
n.d(
    t,
    {},
    {
        U: function () {
            let {
                    hasAcceptedTerms: e,
                    setHasAcceptedTerms: t,
                    isImmediateDeliveryCheckboxDisabled: n,
                } = (0, u.t4)((e) => ({
                    hasAcceptedTerms: e.hasAcceptedTerms,
                    setHasAcceptedTerms: e.setHasAcceptedTerms,
                    isImmediateDeliveryCheckboxDisabled:
                        e.getExpressCheckoutSubmitting() || e.purchaseState === o.h.PURCHASING,
                })),
                { enabled: c } = s.A.useConfig({ location: "useUnifiedCheckoutLegalState" }),
                d = (0, i.bG)([a.A], () =>
                    (c ? r.M.EEA_AND_UK_COUNTRIES : r.M.EEA_COUNTRIES).has(a.A.ipCountryCodeWithFallback),
                );
            return (
                l.useLayoutEffect(() => {
                    t(!d);
                }, [d, t]),
                { immediateDelivery: d ? { value: e, onChange: t, disabled: n, hasStatutoryRefundCopy: c } : void 0 }
            );
        },
    },
);
