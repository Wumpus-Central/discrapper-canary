var a = t(20624),
    n = t(232520),
    o = t(186320),
    c = t(24011),
    s = t(26352),
    i = t(9556);
e.exports = function (e, r, t, u) {
    var f = -1,
        l = n,
        p = !0,
        h = e.length,
        y = [],
        v = r.length;
    if (!h) return y;
    (t && (r = c(r, s(t))), u ? ((l = o), (p = !1)) : r.length >= 200 && ((l = i), (p = !1), (r = new a(r))));
    e: for (; ++f < h;) {
        var d = e[f],
            g = null == t ? d : t(d);
        if (((d = u || 0 !== d ? d : 0), p && g == g)) {
            for (var w = v; w--;) if (r[w] === g) continue e;
            y.push(d);
        } else l(r, g, u) || y.push(d);
    }
    return y;
};
