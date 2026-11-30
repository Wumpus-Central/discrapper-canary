var r = n(577687),
    a = n(980320),
    o = n(574151),
    i = /^[-+]0x[0-9a-f]+$/i,
    u = /^0b[01]+$/i,
    l = /^0o[0-7]+$/i,
    s = parseInt;
e.exports = function (e) {
    if ("number" == typeof e) return e;
    if (o(e)) return 0 / 0;
    if (a(e)) {
        var t = "function" == typeof e.valueOf ? e.valueOf() : e;
        e = a(t) ? t + "" : t;
    }
    if ("string" != typeof e) return 0 === e ? e : +e;
    e = r(e);
    var n = u.test(e);
    return n || l.test(e) ? s(e.slice(2), n ? 2 : 8) : i.test(e) ? 0 / 0 : +e;
};
