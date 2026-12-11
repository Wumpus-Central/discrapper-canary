var r = n(20624),
    i = n(232520),
    a = n(186320),
    o = n(9556),
    u = n(899996),
    s = n(18352);
e.exports = function (e, t, n) {
    var l = -1,
        c = i,
        f = e.length,
        d = !0,
        h = [],
        p = h;
    if (n) ((d = !1), (c = a));
    else if (f >= 200) {
        var m = t ? null : u(e);
        if (m) return s(m);
        ((d = !1), (c = o), (p = new r()));
    } else p = t ? [] : h;
    e: for (; ++l < f;) {
        var y = e[l],
            v = t ? t(y) : y;
        if (((y = n || 0 !== y ? y : 0), d && v == v)) {
            for (var g = p.length; g--;) if (p[g] === v) continue e;
            (t && p.push(v), h.push(y));
        } else c(p, v, n) || (p !== h && p.push(v), h.push(y));
    }
    return h;
};
