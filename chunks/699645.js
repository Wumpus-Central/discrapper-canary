var r = n(72408),
    a = n(850666),
    o = n(484785),
    i = n(48106),
    u = n(109850),
    l = n(377482),
    s = n(208009),
    c = n(678270),
    f = "[object Arguments]",
    d = "[object Array]",
    h = "[object Object]",
    p = Object.prototype.hasOwnProperty;
e.exports = function (e, t, n, y, m, v) {
    var g = l(e),
        b = l(t),
        w = g ? d : u(e),
        _ = b ? d : u(t);
    ((w = w == f ? h : w), (_ = _ == f ? h : _));
    var k = w == h,
        x = _ == h,
        S = w == _;
    if (S && s(e)) {
        if (!s(t)) return !1;
        ((g = !0), (k = !1));
    }
    if (S && !k) return (v || (v = new r()), g || c(e) ? a(e, t, n, y, m, v) : o(e, t, w, n, y, m, v));
    if (!(1 & n)) {
        var O = k && p.call(e, "__wrapped__"),
            E = x && p.call(t, "__wrapped__");
        if (O || E) {
            var T = O ? e.value() : e,
                C = E ? t.value() : t;
            return (v || (v = new r()), m(T, C, n, y, v));
        }
    }
    return !!S && (v || (v = new r()), i(e, t, n, y, m, v));
};
