var l = a(997101);
let n = ["country", "city", "line1"],
    r = new Set([l.d.ID, l.d.CO, l.d.HK, l.d.AG, l.d.SM, l.d.VG]);
function i(e) {
    return n.every((t) => {
        if ("city" === t && l.M.OPTIONAL_CITY_BILLING_ADDRESS_COUNTRIES.has(e.country)) return !0;
        let a = e[t];
        return null != a && "" !== a;
    });
}
function s(e) {
    let { country: t, postalCode: a } = e;
    return !l.M.WITHOUT_POSTAL_CODES.has(t) && (null == a || "" === a);
}
a.d(
    t,
    {},
    {
        Qd: function (e) {
            return i(e) && !s(e);
        },
        Ro: function (e) {
            return i(e) && s(e);
        },
        im: r,
    },
);
