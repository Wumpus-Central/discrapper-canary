var l = n(716722),
    r = n(41793),
    i = n(682689);
let a = "useIsOneButtonOneCheckoutOrder";
function s() {
    let { enabled: e } = r.A.useConfig({ location: a }, { autoTrackExposure: !1 }),
        { enabled: t } = (0, l.J)({ location: a }, { autoTrackExposure: !1 });
    return e && t;
}
n.d(
    t,
    {},
    {
        Y: function () {
            let e = s(),
                t = (0, i.t4)((e) => null != e.order);
            return e && t;
        },
        d: s,
    },
);
