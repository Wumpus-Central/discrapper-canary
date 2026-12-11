var r = n(574151),
    i = Math.floor,
    a = Math.min;
e.exports = function (e, t, n, o) {
    var u = 0,
        s = null == e ? 0 : e.length;
    if (0 === s) return 0;
    for (var l = (t = n(t)) != t, c = null === t, f = r(t), d = void 0 === t; u < s;) {
        var h = i((u + s) / 2),
            p = n(e[h]),
            m = void 0 !== p,
            y = null === p,
            v = p == p,
            g = r(p);
        if (l) var b = o || v;
        else
            b = d
                ? v && (o || m)
                : c
                  ? v && m && (o || !y)
                  : f
                    ? v && m && !y && (o || !g)
                    : !y && !g && (o ? p <= t : p < t);
        b ? (u = h + 1) : (s = h);
    }
    return a(s, 0xfffffffe);
};
