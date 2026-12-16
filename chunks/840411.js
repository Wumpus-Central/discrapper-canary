var l = n(431955);
(n(993046), n(872472), n(394300), n(721932));
var r = n(652215),
    i = n(682901),
    u = n(146587);
n.d(
    t,
    {},
    {
        Ap: function (e, t, n, l) {
            let r = null,
                i = null;
            n < l
                ? ((r = t[l]?.skuId ?? null), (i = t[l + 1]?.skuId ?? null))
                : ((r = t[l - 1]?.skuId ?? null), (i = t[l]?.skuId ?? null));
            let u = [...t],
                [a] = u.splice(n, 1);
            return (u.splice(l, 0, a), { newWishlistData: e.set("items", u), previousSkuId: r, nextSkuId: i });
        },
        rI: function () {
            return new l.A({
                id: i.pe.TIER_2,
                productLine: r.EZt.PREMIUM,
                name: u.intl.string(u.t.lG6a5x),
                features: new Set(),
                genres: new Set(),
                manifests: [],
                availableRegions: [],
                locales: [],
                bundledSkuIds: [],
                selectedOptions: [],
                eligibleOffers: [],
                prices: {},
            });
        },
    },
);
