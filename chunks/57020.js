n(321073);
var r = n(855104),
    i = n(623373),
    a = n(181170),
    l = n(758836),
    s = n(652215);
n.d(
    t,
    {},
    {
        F: function (e) {
            let { product: t, hasShopDiscount: n, prioritizedCurrency: u } = e,
                o = (0, a.vF)(t.skuId, "use_shop_product_prices"),
                {
                    orbPrice: c,
                    fiatPrice: d,
                    isOrbExclusive: I,
                    formerFiatPrice: p,
                } = (function (e) {
                    let { product: t, hasShopDiscount: n, storefrontPrices: r } = e,
                        l = (0, i.CW)({ product: t, hasShopDiscount: n }),
                        s = (0, i.$K)({ product: t, hasShopDiscount: n }) ?? void 0,
                        u = (0, a.QV)({ storefrontPrices: r, nonPromoPrice: s }),
                        o = u ?? s,
                        c = null != u ? (s ?? null) : null;
                    return { orbPrice: l, fiatPrice: o, isOrbExclusive: (0, i.Ab)(t), formerFiatPrice: c };
                })({ product: t, hasShopDiscount: n, storefrontPrices: o }),
                f = (0, r.kj)(null != c ? c.amount : null);
            return (function (e) {
                let {
                        hasSufficientOrbs: t,
                        orbPrice: n,
                        fiatPrice: r,
                        isOrbExclusive: i,
                        formerFiatPrice: a,
                        prioritizedCurrency: u = null,
                    } = e,
                    o = [],
                    c = u === l.Hi.ORBS,
                    d = u === l.Hi.FIAT;
                null != n && null != r
                    ? c || (!d && t)
                        ? o.push(n, r)
                        : o.push(r, n)
                    : null != n
                      ? o.push(n)
                      : null != r && o.push(r);
                let I = o.length > 0 && o[0]?.currency === s.Yri.DISCORD_ORB,
                    p = o.map((e) => (e.currency === s.Yri.DISCORD_ORB ? null : a)),
                    f = null != p[0];
                return {
                    checkoutEligiblePrices: o,
                    checkoutEligibleFormerPrices: p,
                    isShowingPromoPrice: f,
                    isOrbExclusive: i,
                    hasSufficientOrbs: t,
                    shouldCheckoutWithOrbs: I,
                };
            })({
                orbPrice: c,
                fiatPrice: d,
                isOrbExclusive: I,
                formerFiatPrice: p,
                hasSufficientOrbs: f,
                prioritizedCurrency: u,
            });
        },
    },
);
