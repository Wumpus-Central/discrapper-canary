var r = n(29583),
    i = n(618027),
    a = n(576103);
n.d(
    t,
    {},
    {
        A: function (e) {
            (0, i.A)(1, arguments);
            var t = (0, r.default)(e),
                n = t.getUTCFullYear(),
                o = new Date(0);
            (o.setUTCFullYear(n + 1, 0, 4), o.setUTCHours(0, 0, 0, 0));
            var u = (0, a.A)(o),
                s = new Date(0);
            (s.setUTCFullYear(n, 0, 4), s.setUTCHours(0, 0, 0, 0));
            var l = (0, a.A)(s);
            return t.getTime() >= u.getTime() ? n + 1 : t.getTime() >= l.getTime() ? n : n - 1;
        },
    },
);
