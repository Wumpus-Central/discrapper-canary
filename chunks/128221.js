var i = n(26279);
let r = [],
    a = new Set([i.u4.ORBS, i.u4.SPLIT_FIAT_ORBS]);
function s(e) {
    if (2 !== e.length) return null;
    let t = e.some((e) => e.pricing_option === i.u4.FIAT),
        n = e.find((e) => a.has(e.pricing_option));
    return t && null != n ? n : null;
}
n.d(
    t,
    {},
    {
        F4: function (e) {
            return {
                getPaymentOptionsDisplay: (t) => {
                    let n,
                        { isOneButtonOneCheckoutEnabled: i } = t;
                    var a = e().get("checkoutPaymentOptions");
                    if (!i || null == a) return null;
                    let l = a.pricing_options ?? r;
                    return {
                        pricingOptions: l,
                        showPricingOptionToggle: null != (n = s(l)) && null != n.orb_amount,
                        showGiftCardToggle: a.allow_gift_card_payment,
                        showPaymentSourceDropdown: a.allow_payment_source_dropdown,
                        showCurrencySelect: a.allow_currency_selection,
                    };
                },
            };
        },
        IM: s,
    },
);
