var r = n(29583),
    a = n(618027);
n.d(
    t,
    {},
    {
        A: function (e) {
            (0, a.A)(1, arguments);
            var t = (0, r.default)(e),
                n = t.getUTCDay();
            return (t.setUTCDate(t.getUTCDate() - (7 * (n < 1) + n - 1)), t.setUTCHours(0, 0, 0, 0), t);
        },
    },
);
