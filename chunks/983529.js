n.r(t);
var r = n(29583),
    a = n(618027);
n.d(
    t,
    {},
    {
        default: function (e) {
            (0, a.A)(1, arguments);
            var t = (0, r.default)(e),
                n = t.getMonth();
            return (t.setMonth(n - (n % 3), 1), t.setHours(0, 0, 0, 0), t);
        },
    },
);
