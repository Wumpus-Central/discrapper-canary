n(321073);
var r = n(855104),
    i = n(623373),
    s = n(181170),
    l = n(758836),
    a = n(652215);
n.d(
    t,
    {},
    {
        F: function (e) {
            let { product: t, hasShopDiscount: n, prioritizedCurrency: u } = e,
                o = (0, s.vF)(t.skuId, "use_shop_product_prices"),
                {
                    orbPrice: c,
                    fiatPrice: d,
                    isOrbExclusive: p,
                    formerFiatPrice: f,
                } = (function (e) {
                    let { product: t, hasShopDiscount: n, storefrontPrices: r } = e,
                        l = (0, i.CW)({ product: t, hasShopDiscount: n }),
                        a = (0, i.$K)({ product: t, hasShopDiscount: n }) ?? void 0,
                        u = (0, s.QV)({ storefrontPrices: r, nonPromoPrice: a }),
                        o = u ?? a,
                        c = null != u ? (a ?? null) : null;
                    return { orbPrice: l, fiatPrice: o, isOrbExclusive: (0, i.Ab)(t), formerFiatPrice: c };
                })({ product: t, hasShopDiscount: n, storefrontPrices: o }),
                I = (0, r.kj)(null != c ? c.amount : null);
            return (function (e) {
                let {
                        hasSufficientOrbs: t,
                        orbPrice: n,
                        fiatPrice: r,
                        isOrbExclusive: i,
                        formerFiatPrice: s,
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
                let p = o.length > 0 && o[0]?.currency === a.Yri.DISCORD_ORB,
                    f = o.map((e) => (e.currency === a.Yri.DISCORD_ORB ? null : s)),
                    I = null != f[0];
                return {
                    checkoutEligiblePrices: o,
                    checkoutEligibleFormerPrices: f,
                    isShowingPromoPrice: I,
                    isOrbExclusive: i,
                    hasSufficientOrbs: t,
                    shouldCheckoutWithOrbs: p,
                };
            })({
                orbPrice: c,
                fiatPrice: d,
                isOrbExclusive: p,
                formerFiatPrice: f,
                hasSufficientOrbs: I,
                prioritizedCurrency: u,
            });
        },
    },
);
