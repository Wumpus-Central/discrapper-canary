n.d(t, { k: () => s });
var r = n(855986),
    l = n(166403),
    i = n(526292);
let a = (0, n(945810).mj)({
    kind: "user",
    name: "2026-11-redeemed-discount-from-api",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function s() {
    let e = (0, r.bG)([l.A], () => l.A.getPremiumTypeSubscription()),
        t = (0, i.k5)(),
        n = e?.metadata?.active_discount_id,
        s = null != e && (0, i.RH)(e),
        { enabled: o } = a.useConfig({ location: "useActiveDiscountState" }, { autoTrackExposure: s });
    if (!o || !s) return { discountInfo: (0, i.cR)(n), showsActiveDiscount: t };
    let c = (0, i.yk)(e);
    return { discountInfo: c ?? void 0, showsActiveDiscount: null != c };
}
