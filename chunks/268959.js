var r = n(477900);
n(582128);
var i = n(855986),
    a = n(287809),
    l = n(463057),
    s = n(590180),
    u = n(298072),
    o = n(993408),
    c = n(478168),
    d = n(818296),
    I = n(466459),
    p = n(623373),
    f = n(248180),
    m = n(844477),
    v = n(561769),
    g = n(57020),
    x = n(758836);
function C(e) {
    let {
            product: t,
            badgeOverride: n,
            productBadgeOverride: u,
            className: v,
            prioritizedCurrency: C,
            tabIndex: h,
        } = e,
        { isPurchased: _, isPartiallyOwnedBundle: E } = (0, I.h)(t),
        A = (0, o.G0)(t),
        b = (0, i.bG)([s.A], () => s.A.getCategoryForProduct(t.skuId)),
        R = t.categoryWillUnpublishAt ?? b?.unpublishedAt,
        k = (0, i.bG)([a.default], () => a.default.getCurrentUser()),
        y = l.Ay.canUseShopDiscounts(k),
        { isOrbExclusive: L, shouldCheckoutWithOrbs: O } = (0, g.F)({
            product: t,
            hasShopDiscount: y,
            prioritizedCurrency: C,
        }),
        S = (0, d.g)(t),
        T = (0, f.G)(S),
        j = (0, c.w)(S, t.skuId),
        P = n;
    if (
        (null == P &&
            (null != u
                ? (P = x.Le.BADGE_OVERRIDE)
                : O || null == T
                  ? O || null == j
                      ? (0, p.JQ)(t)
                          ? (P = x.Le.DYNAMIC)
                          : (0, o.HF)(R)
                            ? (P = x.Le.LIMITED_TIME)
                            : !E && !_ && (0, o.aT)(t.skuId)
                              ? (P = x.Le.NEW)
                              : L
                                ? (P = x.Le.ORBS_EXCLUSIVE)
                                : A && (P = x.Le.NITRO_EXCLUSIVE)
                      : (P = x.Le.PROMO_ORBS_BACK)
                  : (P = x.Le.PROMO_DISCOUNT)),
        null == P || P === x.Le.NONE)
    )
        return null;
    let N = null;
    switch (P) {
        case x.Le.PROMO_DISCOUNT:
            null != T && (N = { type: P, percentOff: T });
            break;
        case x.Le.PROMO_ORBS_BACK:
            null != j && (N = { type: P, orbCount: j });
            break;
        case x.Le.LIMITED_TIME:
            N = { type: P, unpublishedAt: R };
            break;
        case x.Le.BADGE_OVERRIDE:
            null != u && "" !== u && (N = { type: P, text: u });
            break;
        case x.Le.DYNAMIC:
        case x.Le.NEW:
        case x.Le.ORBS_EXCLUSIVE:
        case x.Le.NITRO_EXCLUSIVE:
            N = { type: P };
    }
    return null == N ? null : (0, r.jsx)(m.A, { badge: N, className: v, tabIndex: h });
}
n.d(
    t,
    { s: () => m.s },
    {
        A: function (e) {
            let { skuId: t, badgeOverride: n, className: i, prioritizedCurrency: a, tabIndex: l } = e,
                s = (0, v.Vm)(t),
                o = (0, u.Q)(s);
            if (null == s || s.hideBadge) return null;
            let c = (0, p.rb)(s, o);
            return (0, r.jsx)(C, {
                product: c,
                badgeOverride: n,
                productBadgeOverride: s.badgeOverride,
                className: i,
                prioritizedCurrency: a,
                tabIndex: l,
            });
        },
    },
);
