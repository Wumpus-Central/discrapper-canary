var n = i(561573),
    r = i(832163);
i.d(
    t,
    {},
    {
        I: function (e) {
            let t = r.A.getStorefrontDataForApplicationId(e)?.storefront?.promotions;
            if (null == t) return;
            let i = Date.now();
            return Object.values(t)
                .filter((e) => null == e.endsAt || Date.parse(e.endsAt) > i)
                .map((e) => e.id);
        },
        Z: function (e) {
            return n.A.getPromotionIdsForSkuId(e)?.[0];
        },
    },
);
