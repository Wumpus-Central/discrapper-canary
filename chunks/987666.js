var l = n(477900);
n(582128);
var i = n(232423),
    r = n(563020),
    a = n(860841),
    s = n(588857),
    o = n(677959),
    u = n(125423);
n.d(
    t,
    {},
    {
        $: function (e) {
            let {
                    plan: t,
                    paymentSourceType: n,
                    activeSubscription: c,
                    discriminatedInvoicePreview: d,
                    overrideRenewalDate: m,
                    fractionalPremiumInfo: p,
                    isInvoiceBilledImmediately: h = !0,
                    unifiedLegalType: f,
                    discountOffer: C,
                    subscriptionTrial: E,
                } = e,
                { immediateDelivery: g } = (0, s.U)(),
                { checkoutReviewButtonLabel: S, isExpressCheckoutVisibleInFooter: I } = (0, u.t4)((e) => ({
                    checkoutReviewButtonLabel: e.checkoutReviewButtonLabel,
                    isExpressCheckoutVisibleInFooter:
                        e.getExpressCheckoutVisibilityState().isExpressCheckoutVisibleInFooter,
                }));
            if (d.type === a.u$.LOADING) return null;
            let { invoicePreview: y } = d,
                A = ("renewalInvoicePreview" in d ? d.renewalInvoicePreview : null) ?? y,
                v = (0, r.de)({
                    overrideRenewalDate: m,
                    currentInvoice: h ? y : void 0,
                    renewalInvoice: A,
                    isSubscriptionUpdate: null != c,
                    fractionalPremiumInfo: p,
                }),
                { renewalPrice: P, multiPeriodDiscountAttributes: x } = (0, i.QM)(A, t, {
                    discountOffer: C,
                    subscriptionTrial: E,
                }),
                _ = {
                    purchaseButtonText: S,
                    totalDue: h ? y.total : 0,
                    renewalPrice: P,
                    multiPeriodDiscountAttributes: x,
                    currency: y.currency,
                    interval: t.interval,
                    intervalCount: t.intervalCount,
                    startDate: v,
                };
            return (0, l.jsx)(o._P, {
                variant: { type: f, ..._ },
                paymentSourceType: n,
                immediateDelivery: g,
                isExpressCheckout: I,
            });
        },
    },
);
