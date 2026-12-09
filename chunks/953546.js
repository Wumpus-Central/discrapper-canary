n(321073);
var r = n(855986),
    i = n(287809),
    s = n(927578),
    l = n(590180),
    a = n(993408),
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
                    prioritizedCurrency: v,
                    isDrilledBundleItemDynamic: g = !1,
                    skipGenericPromoBadge: h,
                } = e,
                x = (0, r.bG)([l.A], () => l.A.getCategoryForProduct(n.skuId)),
                C = (0, r.bG)([i.default], () => i.default.getCurrentUser()),
                _ = s.Ay.canUseShopDiscounts(C),
                { isOrbExclusive: A, shouldCheckoutWithOrbs: E } = (0, I.F)({
                    product: n,
                    hasShopDiscount: _,
                    prioritizedCurrency: v,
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
                        let s = [],
                            l = (0, p.G)(t);
                        return (
                            r || null == l || (0, f.Dj)(t) || s.push({ type: m.Le.PROMO_DISCOUNT, percentOff: l }),
                            r || null == n || s.push({ type: m.Le.PROMO_ORBS_BACK, orbCount: n }),
                            !i && 0 === s.length && (0, d.$)(t) && s.push({ type: m.Le.PROMOTION, promotion: t }),
                            s
                        );
                    })({ promotion: b, orbsBack: y, shouldCheckoutWithOrbs: E, skipGenericPromoBadge: h }),
                ),
                R.push(
                    ...(function (e) {
                        let { unpublishedAt: t, isPremium: n, isOrbExclusive: r, isDynamic: i } = e,
                            s = [];
                        return (
                            (0, a.HF)(t) && s.push({ type: m.Le.LIMITED_TIME, unpublishedAt: t }),
                            n && s.push({ type: m.Le.NITRO_EXCLUSIVE }),
                            r && s.push({ type: m.Le.ORBS_EXCLUSIVE }),
                            i && s.push({ type: m.Le.DYNAMIC }),
                            s
                        );
                    })({
                        unpublishedAt: n.categoryWillUnpublishAt ?? x?.unpublishedAt,
                        isPremium: (0, a.G0)(n),
                        isOrbExclusive: A,
                        isDynamic: g || (0, c.JQ)(n),
                    }),
                ),
                R
            );
        },
    },
);
