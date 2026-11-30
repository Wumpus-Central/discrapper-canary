var r = n(574151),
    a = Math.floor,
    o = Math.min;
e.exports = function (e, t, n, i) {
    var u = 0,
        l = null == e ? 0 : e.length;
    if (0 === l) return 0;
    for (var s = (t = n(t)) != t, c = null === t, f = r(t), d = void 0 === t; u < l;) {
        var h = a((u + l) / 2),
            p = n(e[h]),
            y = void 0 !== p,
            m = null === p,
            v = p == p,
            g = r(p);
        if (s) var b = i || v;
        else
            b = d
                ? v && (i || y)
                : c
                  ? v && y && (i || !m)
                  : f
                    ? v && y && !m && (i || !g)
                    : !m && !g && (i ? p <= t : p < t);
        b ? (u = h + 1) : (l = h);
    }
    return o(l, 0xfffffffe);
};
