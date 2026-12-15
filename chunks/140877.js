var r,
    i = n(477900),
    l = n(582128),
    s = n(164636),
    a = n(834730),
    u = n(287809),
    o = n(927578),
    c = n(298072),
    d = n(993408),
    p = n(740076),
    f = n(466459),
    I = n(623373),
    m = n(506742),
    g = n(219103),
    h = n(561769),
    v = n(57020),
    x = n(146587),
    C = n(178287),
    A = (((r = {}).INLINE = "INLINE"), (r.STACKED = "STACKED"), r);
function _(e) {
    let { product: t, prioritizedCurrency: n, promoPriceLayout: r, textVariant: c, discountIconSize: I = "sm" } = e,
        h = (0, s.bG)([u.default], () => u.default.getCurrentUser()),
        A = o.Ay.canUseCollectibles(h),
        _ = (0, d.xM)(h),
        E = null != _,
        { isDisabled: b } = (0, p.I)(t.skuId),
        { isPurchased: y, isPartiallyOwnedBundle: R } = (0, f.h)(t),
        k = (0, d.G0)(t),
        L = (0, d.tt)(t),
        {
            checkoutEligiblePrices: O,
            checkoutEligibleFormerPrices: S,
            hasSufficientOrbs: T,
            shouldCheckoutWithOrbs: j,
        } = (0, v.F)({ product: t, hasShopDiscount: E, prioritizedCurrency: n }),
        P = O[0]?.currency,
        N = l.useMemo(() => (0, d.fT)(t, E, P), [t, E, P]);
    if (b)
        return (0, i.jsx)(a.E, {
            variant: c ?? "body-md/medium",
            color: "text-muted",
            lineClamp: 1,
            children: x.intl.string(x.t.wu4gyV),
        });
    if (R)
        return (0, i.jsx)(a.E, {
            variant: c ?? "body-md/medium",
            color: "text-muted",
            lineClamp: 1,
            children: x.intl.string(x.t.BEjTij),
        });
    if (y && !(k && !A))
        return (0, i.jsx)(a.E, {
            variant: c ?? "body-md/medium",
            color: "text-muted",
            lineClamp: 1,
            children: x.intl.string(x.t["6cfuDj"]),
        });
    if (L)
        return (0, i.jsx)(a.E, {
            variant: c ?? "body-md/semibold",
            color: "text-strong",
            lineClamp: 1,
            children: x.intl.string(x.t.nBtvYB),
        });
    if (k)
        return (0, i.jsx)(a.E, {
            variant: c ?? "body-md/semibold",
            color: "text-strong",
            lineClamp: 1,
            children: x.intl.string(x.t.rt69oo),
        });
    if (0 === O.length) return null;
    let V = S[0],
        M = null != V,
        w = M && "STACKED" === r,
        D = j && !T ? C.cR : void 0,
        G = (0, i.jsx)(g.x, {
            priceAmount: O[0].amount,
            priceCurrency: O[0].currency,
            discount: M ? d.rr : N,
            discountIconConfig: E ? { displayMode: "default", source: _ ?? d.D0.NITRO, size: I } : void 0,
            className: w ? C.wC : D,
            variant: c ?? "body-md/semibold",
        });
    return M
        ? (0, i.jsxs)("div", {
              className: w ? C.rV : C.KQ,
              children: [
                  (0, i.jsx)(m.a, { price: V, variant: c ?? "body-md/medium", className: w ? C.ug : void 0 }),
                  G,
              ],
          })
        : G;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    skuId: t,
                    prioritizedCurrency: n,
                    promoPriceLayout: r = "INLINE",
                    textVariant: l,
                    discountIconSize: s,
                } = e,
                a = (0, h.Vm)(t),
                u = (0, c.Q)(a);
            if (null == a) return null;
            let o = (0, I.rb)(a, u);
            return (0, i.jsx)(_, {
                product: o,
                prioritizedCurrency: n,
                promoPriceLayout: r,
                textVariant: l,
                discountIconSize: s,
            });
        },
        e: A,
    },
);
