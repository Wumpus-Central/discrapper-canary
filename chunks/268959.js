var r = n(477900);
n(582128);
var i = n(855986),
    l = n(287809),
    a = n(448645),
    s = n(590180),
    u = n(298072),
    o = n(993408),
    c = n(478168),
    d = n(818296),
    I = n(623373),
    p = n(248180),
    f = n(844477),
    m = n(561769),
    v = n(57020),
    g = n(758836);
function x(e) {
    let {
            product: t,
            badgeOverride: n,
            productBadgeOverride: u,
            className: m,
            prioritizedCurrency: x,
            tabIndex: C,
        } = e,
        h = (0, o.G0)(t),
        _ = (0, i.bG)([s.A], () => s.A.getCategoryForProduct(t.skuId)),
        A = t.categoryWillUnpublishAt ?? _?.unpublishedAt,
        E = (0, i.bG)([l.default], () => l.default.getCurrentUser()),
        b = a.Ay.canUseShopDiscounts(E),
        { isOrbExclusive: R, shouldCheckoutWithOrbs: k } = (0, v.F)({
            product: t,
            hasShopDiscount: b,
            prioritizedCurrency: x,
        }),
        y = (0, d.g)(t),
        O = (0, p.G)(y),
        L = (0, c.w)(y, t.skuId),
        S = n;
    if (
        (null == S &&
            (null != u
                ? (S = g.Le.BADGE_OVERRIDE)
                : k || null == O
                  ? k || null == L
                      ? (0, I.JQ)(t)
                          ? (S = g.Le.DYNAMIC)
                          : (0, o.HF)(A)
                            ? (S = g.Le.LIMITED_TIME)
                            : R
                              ? (S = g.Le.ORBS_EXCLUSIVE)
                              : h && (S = g.Le.NITRO_EXCLUSIVE)
                      : (S = g.Le.PROMO_ORBS_BACK)
                  : (S = g.Le.PROMO_DISCOUNT)),
        null == S || S === g.Le.NONE)
    )
        return null;
    let T = null;
    switch (S) {
        case g.Le.PROMO_DISCOUNT:
            null != O && (T = { type: S, percentOff: O });
            break;
        case g.Le.PROMO_ORBS_BACK:
            null != L && (T = { type: S, orbCount: L });
            break;
        case g.Le.LIMITED_TIME:
            T = { type: S, unpublishedAt: A };
            break;
        case g.Le.BADGE_OVERRIDE:
            null != u && "" !== u && (T = { type: S, text: u });
            break;
        case g.Le.DYNAMIC:
        case g.Le.NEW:
        case g.Le.ORBS_EXCLUSIVE:
        case g.Le.NITRO_EXCLUSIVE:
            T = { type: S };
    }
    return null == T ? null : (0, r.jsx)(f.A, { badge: T, className: m, tabIndex: C });
}
n.d(
    t,
    { s: () => f.s },
    {
        A: function (e) {
            let { skuId: t, badgeOverride: n, className: i, prioritizedCurrency: l, tabIndex: a } = e,
                s = (0, m.Vm)(t),
                o = (0, u.Q)(s);
            if (null == s || s.hideBadge) return null;
            let c = (0, I.rb)(s, o);
            return (0, r.jsx)(x, {
                product: c,
                badgeOverride: n,
                productBadgeOverride: s.badgeOverride,
                className: i,
                prioritizedCurrency: l,
                tabIndex: a,
            });
        },
    },
);
