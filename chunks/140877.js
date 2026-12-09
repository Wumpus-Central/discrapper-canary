var r,
    i = n(477900),
    s = n(582128),
    l = n(164636),
    a = n(834730),
    u = n(287809),
    o = n(927578),
    c = n(298072),
    d = n(993408),
    p = n(740076),
    f = n(466459),
    I = n(623373),
    m = n(506742),
    v = n(219103),
    g = n(561769),
    h = n(57020),
    x = n(792996),
    C = n(178287),
    _ = (((r = {}).INLINE = "INLINE"), (r.STACKED = "STACKED"), r);
function A(e) {
    let { product: t, prioritizedCurrency: n, promoPriceLayout: r, textVariant: c, discountIconSize: I = "sm" } = e,
        g = (0, l.bG)([u.default], () => u.default.getCurrentUser()),
        _ = o.Ay.canUseCollectibles(g),
        A = (0, d.xM)(g),
        E = null != A,
        { isDisabled: b } = (0, p.I)(t.skuId),
        { isPurchased: y, isPartiallyOwnedBundle: R } = (0, f.h)(t),
        k = (0, d.G0)(t),
        L = (0, d.tt)(t),
        {
            checkoutEligiblePrices: O,
            checkoutEligibleFormerPrices: S,
            hasSufficientOrbs: T,
            shouldCheckoutWithOrbs: P,
        } = (0, h.F)({ product: t, hasShopDiscount: E, prioritizedCurrency: n }),
        j = O[0]?.currency,
        N = s.useMemo(() => (0, d.fT)(t, E, j), [t, E, j]);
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
    if (y && !(k && !_))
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
        D = M && "STACKED" === r,
        w = P && !T ? C.cR : void 0,
        B = (0, i.jsx)(v.x, {
            priceAmount: O[0].amount,
            priceCurrency: O[0].currency,
            discount: M ? d.rr : N,
            discountIconConfig: E ? { displayMode: "default", source: A ?? d.D0.NITRO, size: I } : void 0,
            className: D ? C.wC : w,
            variant: c ?? "body-md/semibold",
        });
    return M
        ? (0, i.jsxs)("div", {
              className: D ? C.rV : C.KQ,
              children: [
                  (0, i.jsx)(m.a, { price: V, variant: c ?? "body-md/medium", className: D ? C.ug : void 0 }),
                  B,
              ],
          })
        : B;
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
                    textVariant: s,
                    discountIconSize: l,
                } = e,
                a = (0, g.Vm)(t),
                u = (0, c.Q)(a);
            if (null == a) return null;
            let o = (0, I.rb)(a, u);
            return (0, i.jsx)(A, {
                product: o,
                prioritizedCurrency: n,
                promoPriceLayout: r,
                textVariant: s,
                discountIconSize: l,
            });
        },
        e: _,
    },
);
