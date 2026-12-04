n.d(t, { A: () => a });
var l = n(855986),
    i = n(60558);
let r = (0, n(945810).mj)({
    name: "2026-12-gift-nitro-expiration-winback",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function a(e) {
    let { enabled: t } = r.useConfig({ location: "useHasGiftExpirationContext" }, { autoTrackExposure: !1 }),
        n = (0, l.bG)([i.A], () => null != i.A.getContext(e), [e]);
    return t && n;
}
