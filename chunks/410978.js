var r = n(20624),
    a = n(232520),
    o = n(186320),
    i = n(9556),
    u = n(899996),
    l = n(18352);
e.exports = function (e, t, n) {
    var s = -1,
        c = a,
        f = e.length,
        d = !0,
        h = [],
        p = h;
    if (n) ((d = !1), (c = o));
    else if (f >= 200) {
        var y = t ? null : u(e);
        if (y) return l(y);
        ((d = !1), (c = i), (p = new r()));
    } else p = t ? [] : h;
    e: for (; ++s < f;) {
        var m = e[s],
            v = t ? t(m) : m;
        if (((m = n || 0 !== m ? m : 0), d && v == v)) {
            for (var g = p.length; g--;) if (p[g] === v) continue e;
            (t && p.push(v), h.push(m));
        } else c(p, v, n) || (p !== h && p.push(v), h.push(m));
    }
    return h;
};
