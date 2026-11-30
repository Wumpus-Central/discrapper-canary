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
            return isNaN(i) ? new Date(0 / 0) : (i && n.setDate(n.getDate() + i), n);
        },
    },
);
