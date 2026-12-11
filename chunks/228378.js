n.r(t);
var r = n(998280),
    i = n(29583),
    a = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, a.A)(2, arguments);
            var n = (0, i.default)(e),
                o = (0, r.A)(t);
            if (isNaN(o)) return new Date(0 / 0);
            if (!o) return n;
            var u = n.getDate(),
                s = new Date(n.getTime());
            return (s.setMonth(n.getMonth() + o + 1, 0), u >= s.getDate())
                ? s
                : (n.setFullYear(s.getFullYear(), s.getMonth(), u), n);
        },
    },
);
