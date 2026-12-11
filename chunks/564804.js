var r = n(29583),
    i = n(618027),
    a = n(327922),
    o = n(998280),
    u = n(98430);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            (0, i.A)(1, arguments);
            var n,
                s,
                l,
                c,
                f,
                d,
                h,
                p,
                m = (0, r.default)(e),
                y = m.getUTCFullYear(),
                v = (0, u.q)(),
                g = (0, o.A)(
                    null !=
                        (n =
                            null !=
                            (s =
                                null !=
                                (l =
                                    null != (c = null == t ? void 0 : t.firstWeekContainsDate)
                                        ? c
                                        : null == t || null == (f = t.locale) || null == (d = f.options)
                                          ? void 0
                                          : d.firstWeekContainsDate)
                                    ? l
                                    : v.firstWeekContainsDate)
                                ? s
                                : null == (h = v.locale) || null == (p = h.options)
                                  ? void 0
                                  : p.firstWeekContainsDate)
                        ? n
                        : 1,
                );
            if (!(g >= 1 && g <= 7)) throw RangeError("firstWeekContainsDate must be between 1 and 7 inclusively");
            var b = new Date(0);
            (b.setUTCFullYear(y + 1, 0, g), b.setUTCHours(0, 0, 0, 0));
            var _ = (0, a.A)(b, t),
                w = new Date(0);
            (w.setUTCFullYear(y, 0, g), w.setUTCHours(0, 0, 0, 0));
            var k = (0, a.A)(w, t);
            return m.getTime() >= _.getTime() ? y + 1 : m.getTime() >= k.getTime() ? y : y - 1;
        },
    },
);
