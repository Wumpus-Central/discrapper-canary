n.r(t);
var r = n(998280),
    a = n(29583),
    o = n(535305),
    i = n(618027);
n.d(
    t,
    {},
    {
        default: function (e, t) {
            (0, i.A)(2, arguments);
            var n = (0, a.default)(e),
                u = (0, r.A)(t),
                l = Math.floor(n.getMonth() / 3) + 1;
            return (0, o.default)(n, n.getMonth() + 3 * (u - l));
        },
    },
);
