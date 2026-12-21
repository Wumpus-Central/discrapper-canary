var n = a(582128),
    l = a(655857),
    r = a(682689);
a.d(
    t,
    {},
    {
        x: function () {
            let { displayCurrency: e } = (0, l.Jn)(),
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
                c = n.useMemo(() => ({ currency: e, sku_id: u, is_gift: i, is_recurring: s }), [e, u, i, s]);
            return {
                createSetupIntent: n.useCallback(() => o(c, { forceRecreate: !0 }), [o, c]),
                createSetupIntentDeduped: n.useCallback(() => o(c), [o, c]),
            };
        },
    },
);
