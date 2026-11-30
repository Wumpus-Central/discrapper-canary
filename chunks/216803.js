var r = n(29583),
    a = n(618027),
    o = n(576103);
n.d(
    t,
    {},
    {
        A: function (e) {
            (0, a.A)(1, arguments);
            var t = (0, r.default)(e),
                n = t.getUTCFullYear(),
                i = new Date(0);
            (i.setUTCFullYear(n + 1, 0, 4), i.setUTCHours(0, 0, 0, 0));
            var u = (0, o.A)(i),
                l = new Date(0);
            (l.setUTCFullYear(n, 0, 4), l.setUTCHours(0, 0, 0, 0));
            var s = (0, o.A)(l);
            return t.getTime() >= u.getTime() ? n + 1 : t.getTime() >= s.getTime() ? n : n - 1;
        },
    },
);
