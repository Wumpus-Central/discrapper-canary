var l = n(477900),
    i = n(582128),
    r = n(166532),
    a = n(610111),
    s = n(660505),
    o = n(69882),
    u = n(682689),
    c = n(146587);
n.d(
    t,
    {},
    {
        p: function (e) {
            let {
                    isGift: t,
                    invoicePreview: n,
                    isCheckoutDataLoading: d,
                } = (0, u.t4)((e) => ({
                    isGift: e.isGift,
                    invoicePreview: e.checkoutInvoicePreview,
                    isCheckoutDataLoading: e.get("isCheckoutDataLoading"),
                })),
                m = n?.total === 0,
                p = e.handleStepChange,
                h = e.handlePaymentSourceAdd,
                f = i.useCallback(() => {
                    if (t) return void p(r.pn.GIFT_CUSTOMIZATION);
                }, [p, t]),
                C = i.useCallback(
                    () =>
                        d
                            ? (0, l.jsx)(o.Ed, { shouldShowUnifiedHeader: !0 })
                            : (0, l.jsx)(a.RL, { handlePaymentSourceAdd: h }),
                    [d, h],
                ),
                g = i.useMemo(
                    () =>
                        (function (e) {
                            let { isGift: t, isFree: n } = e,
                                l = c.intl.string(c.t.ExD0Ng);
                            return (
                                t ? (l = c.intl.string(c.t.ouo4FK)) : n && (l = c.intl.string(c.t["302tKP"])),
                                { variant: "active", text: l, dataTestId: "purchase" }
                            );
                        })({ isGift: t, isFree: m }),
                    [t, m],
                ),
                E = i.useMemo(
                    () => ({ tenantProvidedReviewButtonProps: g, onBack: f, backButtonEligible: t }),
                    [f, g, t],
                );
            return (0, l.jsx)(s.Y, { ...e, renderStepBody: C, tenantCheckoutFooterProps: E });
        },
    },
);
