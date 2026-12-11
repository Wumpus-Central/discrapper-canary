var r = n(577687),
    i = n(980320),
    a = n(574151),
    o = /^[-+]0x[0-9a-f]+$/i,
    u = /^0b[01]+$/i,
    s = /^0o[0-7]+$/i,
    l = parseInt;
e.exports = function (e) {
    if ("number" == typeof e) return e;
    if (a(e)) return 0 / 0;
    if (i(e)) {
        var t = "function" == typeof e.valueOf ? e.valueOf() : e;
        e = i(t) ? t + "" : t;
    }
    if ("string" != typeof e) return 0 === e ? e : +e;
    e = r(e);
    var n = u.test(e);
    return n || s.test(e) ? l(e.slice(2), n ? 2 : 8) : o.test(e) ? 0 / 0 : +e;
};
