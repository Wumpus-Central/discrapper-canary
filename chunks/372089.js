n.d(t, { J: () => a });
var l = n(125423),
    i = n(418200);
let r = (0, n(945810).mj)({
    name: "2026-11-gifting-post-purchase-modal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function a(e) {
    let { isGift: t, giftRecipient: n } = (0, i.Pv)(),
        { orbsReward: a, isRecurringGift: s } = (0, l.t4)((e) => ({
            orbsReward: e.checkoutInvoicePreview?.orbsReward,
            isRecurringGift: e.getIsRecurringGiftCheckout(),
        }));
    return (function (e) {
        let { location: t, trackExposure: n = !0, isDMGift: l, hasOrbsReward: i = !1, isRecurringGift: a = !1 } = e,
            s = l && !i && !a,
            { enabled: o } = r.useConfig({ location: t }, { autoTrackExposure: n && s });
        return o && s;
    })({ ...e, isDMGift: t && null != n, hasOrbsReward: null != a && a > 0, isRecurringGift: s });
}
