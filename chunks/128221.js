var i = n(26279);
let r = [],
    a = new Set([i.u4.ORBS, i.u4.SPLIT_FIAT_ORBS]);
function s(e) {
    if (2 !== e.length) return null;
    let t = e.some((e) => e.pricing_option === i.u4.FIAT),
        n = e.find((e) => a.has(e.pricing_option));
    return t && n?.orb_amount != null ? n : null;
}
n.d(
    t,
    {},
    {
        F4: function (e) {
            return {
                getPaymentOptionsDisplay: (t) => {
                    let { isOneButtonOneCheckoutEnabled: n } = t;
                    return (function (e, t) {
                        if (null == e) return null;
                        let n = e.pricing_options ?? r,
                            a = s(n);
                        if (!t && a?.pricing_option !== i.u4.SPLIT_FIAT_ORBS) return null;
                        let l = t ? e : null;
                        return {
                            pricingOptions: n,
                            showPricingOptionToggle: null != a,
                            showGiftCardToggle: l?.allow_gift_card_payment ?? !0,
                            showPaymentSourceDropdown: l?.allow_payment_source_dropdown ?? !0,
                            showCurrencySelect: l?.allow_currency_selection ?? !0,
                        };
                    })(e().get("checkoutPaymentOptions"), n);
                },
            };
        },
        IM: s,
    },
);
