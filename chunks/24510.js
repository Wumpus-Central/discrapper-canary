n.r(t);
var r = n(998280),
    i = n(29583),
    a = n(535305),
    o = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, o.A)(2, arguments);
            var n = (0, i.default)(e),
                u = (0, r.A)(t),
                s = Math.floor(n.getMonth() / 3) + 1;
            return (0, a.default)(n, n.getMonth() + 3 * (u - s));
        },
    },
);
