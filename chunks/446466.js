n.r(t);
var r = n(98430),
    a = n(29583),
    o = n(998280),
    i = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, i.A)(1, arguments);
            var n,
                u,
                l,
                s,
                c,
                f,
                d,
                h,
                p = (0, r.q)(),
                y = (0, o.A)(
                    null !=
                        (n =
                            null !=
                            (u =
                                null !=
                                (l =
                                    null != (s = null == t ? void 0 : t.weekStartsOn)
                                        ? s
                                        : null == t || null == (c = t.locale) || null == (f = c.options)
                                          ? void 0
                                          : f.weekStartsOn)
                                    ? l
                                    : p.weekStartsOn)
                                ? u
                                : null == (d = p.locale) || null == (h = d.options)
                                  ? void 0
                                  : h.weekStartsOn)
                        ? n
                        : 0,
                );
            if (!(y >= 0 && y <= 6)) throw RangeError("weekStartsOn must be between 0 and 6 inclusively");
            var m = (0, a.default)(e),
                v = m.getDay();
            return (m.setDate(m.getDate() + ((v < y ? -7 : 0) + 6 - (v - y))), m.setHours(23, 59, 59, 999), m);
        },
    },
);
