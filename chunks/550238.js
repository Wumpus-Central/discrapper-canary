var l = n(997101);
let r = ["country", "city", "line1"],
    i = new Set([l.d.VE, l.d.VN, l.d.KZ, l.d.PH, l.d.TH, l.d.AR, l.d.HR, l.d.JO, l.d.IQ]),
    o = new Set([l.d.ID, l.d.CO, l.d.SM, l.d.VG, l.d.HK, l.d.AG]);
function a(e) {
    return r.every((t) => {
        if ("city" === t && l.M.OPTIONAL_CITY_BILLING_ADDRESS_COUNTRIES.has(e.country)) return !0;
        let n = e[t];
        return null != n && "" !== n;
    });
}
function s(e) {
    let { country: t, postalCode: n } = e;
    return !l.M.WITHOUT_POSTAL_CODES.has(t) && (null == n || "" === n);
}
n.d(
    t,
    {},
    {
        Qd: function (e) {
            return a(e) && !s(e);
        },
        Ro: function (e) {
            return a(e) && s(e);
        },
        Zk: i,
        im: o,
    },
);
