var l = a(997101);
let n = ["country", "city", "line1"],
    r = new Set([l.d.VE, l.d.VN, l.d.KZ, l.d.PH, l.d.TH, l.d.AR, l.d.HR, l.d.JO, l.d.IQ]),
    i = new Set([l.d.ID, l.d.CO, l.d.SM, l.d.VG, l.d.HK, l.d.AG]);
function s(e) {
    return n.every((t) => {
        if ("city" === t && l.M.OPTIONAL_CITY_BILLING_ADDRESS_COUNTRIES.has(e.country)) return !0;
        let a = e[t];
        return null != a && "" !== a;
    });
}
function o(e) {
    let { country: t, postalCode: a } = e;
    return !l.M.WITHOUT_POSTAL_CODES.has(t) && (null == a || "" === a);
}
a.d(
    t,
    {},
    {
        Qd: function (e) {
            return s(e) && !o(e);
        },
        Ro: function (e) {
            return s(e) && o(e);
        },
        Zk: r,
        im: i,
    },
);
