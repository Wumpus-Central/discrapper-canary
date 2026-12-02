var r,
    i = n(477900),
    a = n(582128),
    l = n(164636),
    s = n(834730),
    u = n(287809),
    o = n(448645),
    c = n(298072),
    d = n(993408),
    I = n(740076),
    p = n(466459),
    f = n(623373),
    m = n(506742),
    v = n(219103),
    g = n(561769),
    x = n(57020),
    C = n(792996),
    h = n(178287),
    _ = (((r = {}).INLINE = "INLINE"), (r.STACKED = "STACKED"), r);
function E(e) {
    let { product: t, prioritizedCurrency: n, promoPriceLayout: r, textVariant: c, discountIconSize: f = "sm" } = e,
        g = (0, l.bG)([u.default], () => u.default.getCurrentUser()),
        _ = o.Ay.canUseCollectibles(g),
        E = (0, d.xM)(g),
        A = null != E,
        { isDisabled: b } = (0, I.I)(t.skuId),
        { isPurchased: R, isPartiallyOwnedBundle: k } = (0, p.h)(t),
        y = (0, d.G0)(t),
        L = (0, d.tt)(t),
        {
            checkoutEligiblePrices: O,
            checkoutEligibleFormerPrices: S,
            hasSufficientOrbs: T,
            shouldCheckoutWithOrbs: j,
        } = (0, x.F)({ product: t, hasShopDiscount: A, prioritizedCurrency: n }),
        P = O[0]?.currency,
        N = a.useMemo(() => (0, d.fT)(t, A, P), [t, A, P]);
    if (b)
        return (0, i.jsx)(s.E, {
            variant: c ?? "body-md/medium",
            color: "text-muted",
            lineClamp: 1,
            children: C.intl.string(C.t.wu4gyV),
        });
    if (k)
        return (0, i.jsx)(s.E, {
            variant: c ?? "body-md/medium",
            color: "text-muted",
            lineClamp: 1,
            children: C.intl.string(C.t.BEjTij),
        });
    if (R && !(y && !_))
        return (0, i.jsx)(s.E, {
            variant: c ?? "body-md/medium",
            color: "text-muted",
            lineClamp: 1,
            children: C.intl.string(C.t["6cfuDj"]),
        });
    if (L)
        return (0, i.jsx)(s.E, {
            variant: c ?? "body-md/semibold",
            color: "text-strong",
            lineClamp: 1,
            children: C.intl.string(C.t.nBtvYB),
        });
    if (y)
        return (0, i.jsx)(s.E, {
            variant: c ?? "body-md/semibold",
            color: "text-strong",
            lineClamp: 1,
            children: C.intl.string(C.t.rt69oo),
        });
    if (0 === O.length) return null;
    let V = S[0],
        M = null != V,
        D = M && "STACKED" === r,
        B = j && !T ? h.cR : void 0,
        w = (0, i.jsx)(v.x, {
            priceAmount: O[0].amount,
            priceCurrency: O[0].currency,
            discount: M ? d.rr : N,
            discountIconConfig: A ? { displayMode: "default", source: E ?? d.D0.NITRO, size: f } : void 0,
            className: D ? h.wC : B,
            variant: c ?? "body-md/semibold",
        });
    return M
        ? (0, i.jsxs)("div", {
              className: D ? h.rV : h.KQ,
              children: [
                  (0, i.jsx)(m.a, { price: V, variant: c ?? "body-md/medium", className: D ? h.ug : void 0 }),
                  w,
              ],
          })
        : w;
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
                    textVariant: a,
                    discountIconSize: l,
                } = e,
                s = (0, g.Vm)(t),
                u = (0, c.Q)(s);
            if (null == s) return null;
            let o = (0, f.rb)(s, u);
            return (0, i.jsx)(E, {
                product: o,
                prioritizedCurrency: n,
                promoPriceLayout: r,
                textVariant: a,
                discountIconSize: l,
            });
        },
        e: _,
    },
);
