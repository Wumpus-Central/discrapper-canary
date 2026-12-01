var n = r(672722),
    i = r(132803),
    a = function (e, t, r) {
        if (i.is.fun(e)) return e;
        if (i.is.arr(e)) return a({ range: e, output: t, extrapolate: r });
        if (i.is.str(e.output[0])) return n.createStringInterpolator(e);
        var o = e.output,
            s = e.range || [0, 1],
            l = e.extrapolateLeft || e.extrapolate || "extend",
            u = e.extrapolateRight || e.extrapolate || "extend",
            c =
                e.easing ||
                function (e) {
                    return e;
                };
        return function (t) {
            var r = (function (e, t) {
                for (var r = 1; r < t.length - 1 && !(t[r] >= e); ++r);
                return r - 1;
            })(t, s);
            return (function (e, t, r, n, i, a, o, s, l) {
                var u = l ? l(e) : e;
                if (u < t)
                    if ("identity" === o) return u;
                    else "clamp" === o && (u = t);
                if (u > r)
                    if ("identity" === s) return u;
                    else "clamp" === s && (u = r);
                return n === i
                    ? n
                    : t === r
                      ? e <= t
                          ? n
                          : i
                      : (-1 / 0 === t ? (u = -u) : 1 / 0 === r ? (u -= t) : (u = (u - t) / (r - t)),
                        (u = a(u)),
                        -1 / 0 === n ? (u = -u) : 1 / 0 === i ? (u += n) : (u = u * (i - n) + n),
                        u);
            })(t, s[r], s[r + 1], o[r], o[r + 1], c, l, u, e.map);
        };
    };
r.d(t, {}, { k: a });
