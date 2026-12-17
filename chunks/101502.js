var l = n(716722),
    r = n(41793),
    i = n(682689);
let a = "CheckoutPaymentSourceSelector";
n.d(
    t,
    {},
    {
        U: function () {
            let { trackExposure: e } =
                    arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : { trackExposure: !0 },
                { enabled: t } = r.A.useConfig({ location: a }, { autoTrackExposure: !1 }),
                n = (0, i.t4)((e) => null != e.order),
                s = (0, i.t4)((e) => null != e.get("checkoutPaymentOptions")),
                u = t && n && s,
                { enabled: o } = (0, l.J)({ location: a }, { autoTrackExposure: e && u });
            return (0, i.t4)((e) => e.getPaymentOptionsDisplay({ isOneButtonOneCheckoutEnabled: u && o }));
        },
    },
);
