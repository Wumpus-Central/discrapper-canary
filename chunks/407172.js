n.d(t, { U: () => s });
let r = (0, n(945810).mj)({
    name: "2026-11-one-button-one-checkout",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var l = n(41793),
    i = n(682689);
let a = "CheckoutPaymentSourceSelector";
function s() {
    var e, t;
    let { trackExposure: n } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { trackExposure: !0 },
        { enabled: s } = l.A.useConfig({ location: a }, { autoTrackExposure: !1 }),
        u = (0, i.t4)((e) => null != e.order),
        o = (0, i.t4)((e) => null != e.get("checkoutPaymentOptions")),
        c = s && u && o,
        { enabled: d } =
            ((e = { location: a }), (t = { autoTrackExposure: n && c }), { enabled: r.useConfig(e, t).enabled });
    return (0, i.t4)((e) => e.getPaymentOptionsDisplay({ isOneButtonOneCheckoutEnabled: c && d }));
}
