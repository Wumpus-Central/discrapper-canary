var r = n(323845),
    i = Object.prototype.hasOwnProperty;
e.exports = function (e, t, n, a, o, u) {
    var s = 1 & n,
        l = r(e),
        c = l.length;
    if (c != r(t).length && !s) return !1;
    for (var f = c; f--;) {
        var d = l[f];
        if (!(s ? d in t : i.call(t, d))) return !1;
    }
    var h = u.get(e),
        p = u.get(t);
    if (h && p) return h == t && p == e;
    var m = !0;
    (u.set(e, t), u.set(t, e));
    for (var y = s; ++f < c;) {
        var v = e[(d = l[f])],
            g = t[d];
        if (a) var b = s ? a(g, v, d, t, e, u) : a(v, g, d, e, t, u);
        if (!(void 0 === b ? v === g || o(v, g, n, a, u) : b)) {
            m = !1;
            break;
        }
        y || (y = "constructor" == d);
    }
    if (m && !y) {
        var _ = e.constructor,
            w = t.constructor;
        _ != w &&
            "constructor" in e &&
            "constructor" in t &&
            !("function" == typeof _ && _ instanceof _ && "function" == typeof w && w instanceof w) &&
            (m = !1);
    }
    return (u.delete(e), u.delete(t), m);
};
