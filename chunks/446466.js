n.r(t);
var r = n(98430),
    i = n(29583),
    a = n(998280),
    o = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, o.A)(1, arguments);
            var n,
                u,
                s,
                l,
                c,
                f,
                d,
                h,
                p = (0, r.q)(),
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
            var y = (0, i.default)(e),
                v = y.getDay();
            return (y.setDate(y.getDate() + ((v < m ? -7 : 0) + 6 - (v - m))), y.setHours(23, 59, 59, 999), y);
        },
    },
);
