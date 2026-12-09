n.d(t, { U: () => c });
var l = n(582128),
    i = n(997101),
    r = n(855986),
    a = n(566980),
    s = n(615405);
let o = (0, n(945810).mj)({
    name: "2026-12-eea-uk-immediate-delivery-checkbox",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var u = n(125423);
function c() {
    let {
            hasAcceptedTerms: e,
            setHasAcceptedTerms: t,
            isImmediateDeliveryCheckboxDisabled: n,
        } = (0, u.t4)((e) => ({
            hasAcceptedTerms: e.hasAcceptedTerms,
            setHasAcceptedTerms: e.setHasAcceptedTerms,
            isImmediateDeliveryCheckboxDisabled: e.getExpressCheckoutSubmitting() || e.purchaseState === a.h.PURCHASING,
        })),
        { enabled: c } = o.useConfig({ location: "useUnifiedCheckoutLegalState" }),
        d = (0, r.bG)([s.A], () =>
            (c ? i.M.EEA_AND_UK_COUNTRIES : i.M.EEA_COUNTRIES).has(s.A.ipCountryCodeWithFallback),
        );
    return (
        l.useLayoutEffect(() => {
            t(!d);
        }, [d, t]),
        { immediateDelivery: d ? { value: e, onChange: t, disabled: n, hasStatutoryRefundCopy: c } : void 0 }
    );
}
