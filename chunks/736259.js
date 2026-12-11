n.d(t, { A: () => l });
var r = n(29583),
    i = n(327922),
    a = n(564804),
    o = n(618027),
    u = n(998280),
    s = n(98430);
function l(e, t) {
    (0, o.A)(1, arguments);
    var n = (0, r.default)(e);
    return (
        Math.round(
            ((0, i.A)(n, t).getTime() -
                (function (e, t) {
                    (0, o.A)(1, arguments);
                    var n,
                        r,
                        l,
                        c,
                        f,
                        d,
                        h,
                        p,
                        m = (0, s.q)(),
                        y = (0, u.A)(
                            null !=
                                (n =
                                    null !=
                                    (r =
                                        null !=
                                        (l =
                                            null != (c = null == t ? void 0 : t.firstWeekContainsDate)
                                                ? c
                                                : null == t || null == (f = t.locale) || null == (d = f.options)
                                                  ? void 0
                                                  : d.firstWeekContainsDate)
                                            ? l
                                            : m.firstWeekContainsDate)
                                        ? r
                                        : null == (h = m.locale) || null == (p = h.options)
                                          ? void 0
                                          : p.firstWeekContainsDate)
                                ? n
                                : 1,
                        ),
                        v = (0, a.A)(e, t),
                        g = new Date(0);
                    return (g.setUTCFullYear(v, 0, y), g.setUTCHours(0, 0, 0, 0), (0, i.A)(g, t));
                })(n, t).getTime()) /
                6048e5,
        ) + 1
    );
}
