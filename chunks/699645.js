var r = n(72408),
    i = n(850666),
    a = n(484785),
    o = n(48106),
    u = n(109850),
    s = n(377482),
    l = n(208009),
    c = n(678270),
    f = "[object Arguments]",
    d = "[object Array]",
    h = "[object Object]",
    p = Object.prototype.hasOwnProperty;
e.exports = function (e, t, n, m, y, v) {
    var g = s(e),
        b = s(t),
        _ = g ? d : u(e),
        w = b ? d : u(t);
    ((_ = _ == f ? h : _), (w = w == f ? h : w));
    var k = _ == h,
        x = w == h,
        S = _ == w;
    if (S && l(e)) {
        if (!l(t)) return !1;
        ((g = !0), (k = !1));
    }
    if (S && !k) return (v || (v = new r()), g || c(e) ? i(e, t, n, m, y, v) : a(e, t, _, n, m, y, v));
    if (!(1 & n)) {
        var O = k && p.call(e, "__wrapped__"),
            E = x && p.call(t, "__wrapped__");
        if (O || E) {
            var T = O ? e.value() : e,
                A = E ? t.value() : t;
            return (v || (v = new r()), y(T, A, n, m, v));
        }
    }
    return !!S && (v || (v = new r()), o(e, t, n, m, y, v));
};
