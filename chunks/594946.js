function n(e, t) {
    let r = e,
        n = 0,
        i = t.toString(),
        a = i.toLowerCase().indexOf("e-");
    if (a > 0) n = Math.abs(Math.floor(Math.log10(Math.abs(t)))) + a;
    else {
        let e = i.indexOf(".");
        e >= 0 && (n = i.length - e);
    }
    if (n > 0) {
        let e = Math.pow(10, n);
        r = Math.round(r * e) / e;
    }
    return r;
}
r.d(
    t,
    {},
    {
        BU: function (e, t, r, i) {
            ((t = Number(t)), (r = Number(r)));
            let a = (e - (isNaN(t) ? 0 : t)) % i,
                o = n(2 * Math.abs(a) >= i ? e + Math.sign(a) * (i - Math.abs(a)) : e - a, i);
            return (
                isNaN(t)
                    ? !isNaN(r) && o > r && (o = Math.floor(n(r / i, i)) * i)
                    : o < t
                      ? (o = t)
                      : !isNaN(r) && o > r && (o = t + Math.floor(n((r - t) / i, i)) * i),
                (o = n(o, i))
            );
        },
        Nh: function (e, t) {
            let r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 10,
                n = Math.pow(r, t);
            return Math.round(e * n) / n;
        },
        qE: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0,
                r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1 / 0;
            return Math.min(Math.max(e, t), r);
        },
    },
);
