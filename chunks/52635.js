var l = n(477900),
    i = n(582128),
    r = n(855986),
    a = n(660298),
    s = n(587895),
    o = n(120700),
    u = n(818824),
    c = n(677959),
    d = n(682689),
    m = n(67480),
    p = n(418200),
    h = n(652215);
function f(e) {
    let { skuId: t, purchaseButtonText: n, checkoutLegalType: l = c.I0.OrbsGameShop, isGift: i = !1 } = e,
        { checkoutReviewButtonLabel: o } = (0, d.t4)((e) => ({
            checkoutReviewButtonLabel: e.checkoutReviewButtonLabel,
        })),
        u = (0, r.bG)([m.A], () => m.A.get(t), [t]),
        p = u?.productLine,
        f = u?.applicationId,
        C = (0, r.bG)([s.A], () => (p === h.EZt.SOCIAL_LAYER_GAME_ITEM ? s.A.getApplication(f) : null), [f, p]),
        { fetched: g, hasAlreadyLinked: E } = (0, a.RD)(C);
    return {
        type: l,
        purchaseButtonText: n ?? o,
        applicationName: C?.name,
        applicationId: f,
        shouldAppendDisclaimer: i || (g && E),
    };
}
n.d(
    t,
    {},
    {
        Bi: f,
        EB: function (e) {
            let { skuId: t, paymentSourceType: n = null, purchaseButtonText: i, isGift: r } = e,
                { immediateDelivery: a } = (0, u.U)(),
                s = f({ skuId: t, purchaseButtonText: i, isGift: r, checkoutLegalType: c.I0.GiftGameShop });
            return (0, l.jsx)(c._P, { variant: s, paymentSourceType: n, immediateDelivery: a });
        },
        T3: function (e) {
            let { paymentSourceType: t } = e,
                {
                    unifiedCheckoutFlow: n,
                    checkoutReviewButtonLabel: r,
                    isExpressCheckoutVisibleInFooter: a,
                } = (0, d.t4)((e) => ({
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                    checkoutReviewButtonLabel: e.checkoutReviewButtonLabel,
                    isExpressCheckoutVisibleInFooter:
                        e.getExpressCheckoutVisibilityState().isExpressCheckoutVisibleInFooter,
                })),
                { isGift: s } = (0, p.Pv)(),
                { immediateDelivery: m } = (0, u.U)(),
                h = i.useMemo(
                    () =>
                        n === o.C.PREMIUM_APPS_OTP_CHECKOUT
                            ? { type: c.I0.PremiumAppsOneTimePurchase, purchaseButtonText: r }
                            : n === o.C.GUILD_PRODUCT_CHECKOUT
                              ? { type: c.I0.GuildProductOneTimePurchase, purchaseButtonText: r }
                              : s
                                ? { type: c.I0.GiftShop, purchaseButtonText: r }
                                : { type: c.I0.Shop, purchaseButtonText: r },
                    [n, r, s],
                );
            return (0, l.jsx)(c._P, { variant: h, paymentSourceType: t, immediateDelivery: m, isExpressCheckout: a });
        },
    },
);
