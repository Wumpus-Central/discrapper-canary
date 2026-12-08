var l = r(855986);
r(723702);
var n = r(821925);
function c() {
    return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : n.A.getNativeStorefrontCountry(), {});
}
function i() {
    let { payment_gateway: e, country_code: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : c();
    return null != e ? `${e}:${t ?? ""}` : "";
}
(r(652215),
    r.d(
        t,
        {},
        {
            Kd: i,
            Nm: function () {
                return (0, l.bG)([n.A], () => i(c(n.A.getNativeStorefrontCountry())));
            },
            tz: c,
        },
    ));
