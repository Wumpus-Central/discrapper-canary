n(321073);
var r = n(855986),
    i = n(287809),
    l = n(927578),
    a = n(590180),
    s = n(993408),
    u = n(478168),
    o = n(818296),
    c = n(623373),
    d = n(347478),
    p = n(248180),
    f = n(518865),
    I = n(57020),
    m = n(758836);
n.d(
    t,
    {},
    {
        $6: function (e) {
            let {
                    productRecord: t,
                    selectedProduct: n,
                    prioritizedCurrency: g,
                    isDrilledBundleItemDynamic: h = !1,
                    skipGenericPromoBadge: v,
                } = e,
                x = (0, r.bG)([a.A], () => a.A.getCategoryForProduct(n.skuId)),
                C = (0, r.bG)([i.default], () => i.default.getCurrentUser()),
                A = l.Ay.canUseShopDiscounts(C),
                { isOrbExclusive: _, shouldCheckoutWithOrbs: E } = (0, I.F)({
                    product: n,
                    hasShopDiscount: A,
                    prioritizedCurrency: g,
                }),
                b = (0, o.g)(n),
                y = (0, u.w)(b, n.skuId);
            if (
                (function (e) {
                    let { hideBadge: t, badgeOverride: n } = e;
                    return !0 === t || "" === n;
                })(t)
            )
                return [];
            let R = [];
            return (
                null != t.badgeOverride && R.push({ type: m.Le.BADGE_OVERRIDE, text: t.badgeOverride }),
                R.push(
                    ...(function (e) {
                        let { promotion: t, orbsBack: n, shouldCheckoutWithOrbs: r, skipGenericPromoBadge: i = !1 } = e;
                        if (null == t) return [];
                        let l = [],
                            a = (0, p.G)(t);
                        return (
                            r || null == a || (0, f.Dj)(t) || l.push({ type: m.Le.PROMO_DISCOUNT, percentOff: a }),
                            r || null == n || l.push({ type: m.Le.PROMO_ORBS_BACK, orbCount: n }),
                            !i && 0 === l.length && (0, d.$)(t) && l.push({ type: m.Le.PROMOTION, promotion: t }),
                            l
                        );
                    })({ promotion: b, orbsBack: y, shouldCheckoutWithOrbs: E, skipGenericPromoBadge: v }),
                ),
                R.push(
                    ...(function (e) {
                        let { unpublishedAt: t, isPremium: n, isOrbExclusive: r, isDynamic: i } = e,
                            l = [];
                        return (
                            (0, s.HF)(t) && l.push({ type: m.Le.LIMITED_TIME, unpublishedAt: t }),
                            n && l.push({ type: m.Le.NITRO_EXCLUSIVE }),
                            r && l.push({ type: m.Le.ORBS_EXCLUSIVE }),
                            i && l.push({ type: m.Le.DYNAMIC }),
                            l
                        );
                    })({
                        unpublishedAt: n.categoryWillUnpublishAt ?? x?.unpublishedAt,
                        isPremium: (0, s.G0)(n),
                        isOrbExclusive: _,
                        isDynamic: h || (0, c.JQ)(n),
                    }),
                ),
                R
            );
        },
    },
);
