n.d(t, { k: () => s });
var r = n(855986),
    i = n(166403),
    l = n(526292);
let a = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-redeemed-discount-from-api",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function s() {
    let e = (0, r.bG)([i.A], () => i.A.getPremiumTypeSubscription()),
        t = (0, l.k5)(),
        n = e?.metadata?.active_discount_id,
        s = null != e && (0, l.RH)(e),
        { enabled: o } = a.useConfig({ location: "useActiveDiscountState" }, { autoTrackExposure: s });
    if (!o || !s) return { discountInfo: (0, l.cR)(n), showsActiveDiscount: t };
    let c = (0, l.yk)(e);
    return { discountInfo: c ?? void 0, showsActiveDiscount: null != c };
}
