n.r(t);
var r = n(998280),
    a = n(29583),
    o = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, o.A)(2, arguments);
            var n = (0, a.default)(e),
                i = (0, r.A)(t);
            if (isNaN(i)) return new Date(0 / 0);
            if (!i) return n;
            var u = n.getDate(),
                l = new Date(n.getTime());
            return (l.setMonth(n.getMonth() + i + 1, 0), u >= l.getDate())
                ? l
                : (n.setFullYear(l.getFullYear(), l.getMonth(), u), n);
        },
    },
);
