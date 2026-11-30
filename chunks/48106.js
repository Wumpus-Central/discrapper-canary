var r = n(323845),
    a = Object.prototype.hasOwnProperty;
e.exports = function (e, t, n, o, i, u) {
    var l = 1 & n,
        s = r(e),
        c = s.length;
    if (c != r(t).length && !l) return !1;
    for (var f = c; f--;) {
        var d = s[f];
        if (!(l ? d in t : a.call(t, d))) return !1;
    }
    var h = u.get(e),
        p = u.get(t);
    if (h && p) return h == t && p == e;
    var y = !0;
    (u.set(e, t), u.set(t, e));
    for (var m = l; ++f < c;) {
        var v = e[(d = s[f])],
            g = t[d];
        if (o) var b = l ? o(g, v, d, t, e, u) : o(v, g, d, e, t, u);
        if (!(void 0 === b ? v === g || i(v, g, n, o, u) : b)) {
            y = !1;
            break;
        }
        m || (m = "constructor" == d);
    }
    if (y && !m) {
        var w = e.constructor,
            _ = t.constructor;
        w != _ &&
            "constructor" in e &&
            "constructor" in t &&
            !("function" == typeof w && w instanceof w && "function" == typeof _ && _ instanceof _) &&
            (y = !1);
    }
    return (u.delete(e), u.delete(t), y);
};
