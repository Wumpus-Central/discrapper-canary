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
            return isNaN(o) ? new Date(0 / 0) : (o && n.setDate(n.getDate() + o), n);
        },
    },
);
