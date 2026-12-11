var r = n(29583),
    i = n(618027),
    a = n(998280),
    o = n(98430);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            (0, i.A)(1, arguments);
            var n,
                u,
                s,
                l,
                c,
                f,
                d,
                h,
                p = (0, o.q)(),
                m = (0, a.A)(
                    null !=
                        (n =
                            null !=
                            (u =
                                null !=
                                (s =
                                    null != (l = null == t ? void 0 : t.weekStartsOn)
                                        ? l
                                        : null == t || null == (c = t.locale) || null == (f = c.options)
                                          ? void 0
                                          : f.weekStartsOn)
                                    ? s
                                    : p.weekStartsOn)
                                ? u
                                : null == (d = p.locale) || null == (h = d.options)
                                  ? void 0
                                  : h.weekStartsOn)
                        ? n
                        : 0,
                );
            if (!(m >= 0 && m <= 6)) throw RangeError("weekStartsOn must be between 0 and 6 inclusively");
            var y = (0, r.default)(e),
                v = y.getUTCDay();
            return (y.setUTCDate(y.getUTCDate() - (7 * (v < m) + v - m)), y.setUTCHours(0, 0, 0, 0), y);
        },
    },
);
