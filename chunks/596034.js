var n,
    a = l(477900);
l(582128);
var r = l(834730),
    i = l(150934),
    s = l(118982),
    o = l(403362),
    c = l(975571),
    d = l(927578),
    u = l(580630),
    m = l(652215),
    x = l(682901),
    f = l(330446),
    p = l(146587),
    h = l(484742);
function v(e) {
    let { value: t, onChange: l, disabled: n, hasStatutoryRefundCopy: s } = e;
    return (0, a.jsxs)(a.Fragment, {
        children: [
            (0, a.jsx)(r.E, {
                variant: "body-xs/normal",
                color: "text-muted",
                children:
                    !0 === s
                        ? p.intl.format(f.default.WW8FQx, { refundPolicyUrl: c.A.getArticleURL(m.MVz.REFUND_POLICY) })
                        : p.intl.string(f.default["5dmUS+"]),
            }),
            (0, a.jsx)(i.S, { disabled: n, label: p.intl.string(f.default.XBtSMa), checked: t, onChange: l }),
        ],
    });
}
let j = { [x.WT.DAY]: f.default.iPorlt, [x.WT.MONTH]: f.default["8CYJ8Y"], [x.WT.YEAR]: f.default.gvaGGA };
function b(e) {
    let {
            purchaseButtonText: t,
            totalDue: l,
            renewalPrice: n,
            currency: a,
            interval: r,
            intervalCount: i,
            startDate: s,
            multiPeriodDiscountAttributes: o,
        } = e,
        x = (0, u.$g)(l, a),
        f = (0, u.$g)(n, a),
        h = m.X7G.PAID_TERMS,
        v = m.qF7.CONTACT_US,
        b = c.A.getArticleURL(m.MVz.BILLING);
    return {
        purchaseButtonText: t,
        totalDue: x,
        renewalPrice: f,
        interval: p.intl.formatToPlainString(j[r], { intervalCount: i }),
        startDate: s,
        multiPeriodDiscountAttributes: (function (e) {
            let { currency: t, multiPeriodDiscountAttributes: l } = e;
            if (null != l)
                return {
                    discountedRenewalPrice: (0, u.$g)(l.discountedRenewalPrice, t),
                    discountEndDate: l.discountEndDate,
                    priceWithoutDiscount: (0, u.$g)(l.priceWithoutDiscount, t),
                    trialDuration: (0, d.re)({ intervalType: l.intervalType, intervalCount: l.intervalCount }),
                };
        })({ multiPeriodDiscountAttributes: o, currency: a }),
        paidServicesTermsUrl: h,
        contactUsUrl: v,
        subscriptionsFaqUrl: b,
    };
}
var E =
    (((n = {})[(n.Subscription = 0)] = "Subscription"),
    (n[(n.SubscriptionTrial = 1)] = "SubscriptionTrial"),
    (n[(n.SubscriptionApplication = 2)] = "SubscriptionApplication"),
    (n[(n.GuildProductOneTimePurchase = 3)] = "GuildProductOneTimePurchase"),
    (n[(n.OrbsRedemption = 4)] = "OrbsRedemption"),
    (n[(n.Shop = 5)] = "Shop"),
    (n[(n.PremiumAppsOneTimePurchase = 6)] = "PremiumAppsOneTimePurchase"),
    (n[(n.GiftNitro = 7)] = "GiftNitro"),
    (n[(n.GiftShop = 8)] = "GiftShop"),
    (n[(n.GiftGameShop = 9)] = "GiftGameShop"),
    (n[(n.OrbsGameShop = 10)] = "OrbsGameShop"),
    n);
let g = new Set([4, 10]);
l.d(
    t,
    {},
    {
        I: E,
        _: function (e) {
            let t = g.has(e.variant.type) ? void 0 : e.immediateDelivery;
            return (0, a.jsxs)("div", {
                className: h.k,
                children: [
                    null != t && (0, a.jsx)(v, { ...t }),
                    (0, a.jsx)(r.E, {
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: (function (e) {
                            let { variant: t, isExpressCheckout: l } = e,
                                n = m.X7G.PAID_TERMS,
                                a = m.X7G.PAID_TERMS_VIRTUAL_GOODS;
                            switch (t.type) {
                                case 0:
                                case 1:
                                    let r = b(t);
                                    if (null != r.multiPeriodDiscountAttributes) {
                                        let {
                                                discountEndDate: e,
                                                discountedRenewalPrice: t,
                                                priceWithoutDiscount: n,
                                                trialDuration: a,
                                            } = r.multiPeriodDiscountAttributes,
                                            i = {
                                                totalDue: r.totalDue,
                                                trialOrDiscountPrice: t,
                                                trialDuration: a,
                                                trialOrDiscountEndDate: e,
                                                fullRenewalPrice: n,
                                                interval: r.interval,
                                                subscriptionsFaqUrl: r.subscriptionsFaqUrl,
                                                paidServicesTermsUrl: r.paidServicesTermsUrl,
                                                contactUsUrl: r.contactUsUrl,
                                            };
                                        return p.intl.format(l ? f.default.R85gcN : f.default["A+qfZ+"], {
                                            ...i,
                                            purchaseButtonText: r.purchaseButtonText,
                                        });
                                    }
                                    if (1 === t.type) return p.intl.format(f.default["2pNIbI"], r);
                                    return p.intl.format(l ? f.default.FqlTCu : f.default.OH1Evm, r);
                                case 2:
                                    return p.intl.format(f.default.bbgJdE, b(t));
                                case 4:
                                    return p.intl.format(f.default.IP93kX, {
                                        ...t,
                                        paidServicesTermsUrl: n,
                                        virtualGoodsTermsUrl: a,
                                    });
                                case 5:
                                    return p.intl.format(l ? f.default["ztU/1y"] : f.default.ITY3j6, {
                                        ...t,
                                        paidServicesTermsUrl: n,
                                        virtualGoodsTermsUrl: a,
                                    });
                                case 3:
                                    return p.intl.format(f.default.EOOWpo, { ...t, paidServicesTermsUrl: n });
                                case 6:
                                    return p.intl.format(f.default.G0nk6B, { ...t, paidServicesTermsUrl: n });
                                case 7:
                                    return p.intl.format(f.default.P5KfYx, { ...t, paidServicesTermsUrl: n });
                                case 8:
                                    return p.intl.format(l ? f.default["4EZ0L7"] : f.default.BkYev7, {
                                        ...t,
                                        paidServicesTermsUrl: n,
                                        virtualGoodsTermsUrl: a,
                                    });
                                case 9:
                                case 10:
                                    let { applicationId: i, applicationName: c, shouldAppendDisclaimer: d } = t,
                                        u = c ?? "",
                                        x = (0, s.k3)(null != i ? { id: i, name: u } : void 0);
                                    if (d)
                                        return p.intl.format(9 === t.type ? f.default["0Zl+Xt"] : f.default["5fbNBX"], {
                                            ...t,
                                            applicationName: u,
                                            paidServicesTermsUrl: n,
                                            platformInfo: x,
                                            virtualGoodsTermsUrl: m.X7G.PAID_TERMS_VIRTUAL_GOODS,
                                        });
                                    return p.intl.format(9 === t.type ? f.default.OVhTE7 : f.default.cwuBkH, {
                                        ...t,
                                        applicationName: u,
                                        paidServicesTermsUrl: n,
                                        virtualGoodsTermsUrl: m.X7G.PAID_TERMS_VIRTUAL_GOODS,
                                    });
                                default:
                                    (0, o.xb)(t);
                            }
                        })({ variant: e.variant, isExpressCheckout: e.isExpressCheckout ?? !1 }),
                    }),
                    e.paymentSourceType === m.hes.PAYSAFE_CARD &&
                        (0, a.jsx)(r.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: p.intl.string(p.t.kj9VLI),
                        }),
                    e.paymentSourceType === m.hes.SOFORT &&
                        (0, a.jsx)(r.E, {
                            variant: "body-xs/normal",
                            color: "text-muted",
                            children: p.intl.string(p.t["UYy1/h"]),
                        }),
                ],
            });
        },
    },
);
