var r = n(20624),
    i = n(419965),
    a = n(9556);
e.exports = function (e, t, n, o, u, s) {
    var l = 1 & n,
        c = e.length,
        f = t.length;
    if (c != f && !(l && f > c)) return !1;
    var d = s.get(e),
        h = s.get(t);
    if (d && h) return d == t && h == e;
    var p = -1,
        m = !0,
        y = 2 & n ? new r() : void 0;
    for (s.set(e, t), s.set(t, e); ++p < c;) {
        var v = e[p],
            g = t[p];
        if (o) var b = l ? o(g, v, p, t, e, s) : o(v, g, p, e, t, s);
        if (void 0 !== b) {
            if (b) continue;
            m = !1;
            break;
        }
        if (y) {
            if (
                !i(t, function (e, t) {
                    if (!a(y, t) && (v === e || u(v, e, n, o, s))) return y.push(t);
                })
            ) {
                m = !1;
                break;
            }
        } else if (!(v === g || u(v, g, n, o, s))) {
            m = !1;
            break;
        }
    }
    return (s.delete(e), s.delete(t), m);
};
