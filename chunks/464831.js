n.r(t);
var r = n(29583),
    a = n(998280),
    o = n(618027),
    i = n(98430);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, o.A)(1, arguments);
            var n,
                u,
                l,
                s,
                c,
                f,
                d,
                h,
                p = (0, i.q)(),
                y = (0, a.A)(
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
            var m = (0, r.default)(e),
                v = m.getDay();
            return (m.setDate(m.getDate() - (7 * (v < y) + v - y)), m.setHours(0, 0, 0, 0), m);
        },
    },
);
