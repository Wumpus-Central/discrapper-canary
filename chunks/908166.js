var l = a(582128),
    n = a(655857),
    r = a(125423);
a.d(
    t,
    {},
    {
        x: function () {
            let { displayCurrency: e } = (0, n.Jn)(),
                {
                    selectedSkuId: t,
                    skuIds: a,
                    isGift: i,
                    isRecurringGiftCheckout: s,
                    getOrCreateSetupIntent: o,
                } = (0, r.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    skuIds: e.skuIds,
                    isGift: e.isGift,
                    isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
                    getOrCreateSetupIntent: e.getOrCreateSetupIntent,
                })),
                u = t ?? (1 === a.length ? a[0] : void 0),
                c = l.useMemo(() => ({ currency: e, sku_id: u, is_gift: i, is_recurring: s }), [e, u, i, s]);
            return {
                createSetupIntent: l.useCallback(() => o(c, { forceRecreate: !0 }), [o, c]),
                createSetupIntentDeduped: l.useCallback(() => o(c), [o, c]),
            };
        },
    },
);
