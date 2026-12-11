(n.r(t), n.d(t, { default: () => u }));
var r = n(29583),
    i = n(464831),
    a = n(618027);
function o(e) {
    return ((0, a.A)(1, arguments), (0, i.default)(e, { weekStartsOn: 1 }));
}
function u(e) {
    (0, a.A)(1, arguments);
    var t = (0, r.default)(e);
    return (
        Math.round(
            (o(t).getTime() -
                (function (e) {
                    (0, a.A)(1, arguments);
                    var t = (function (e) {
                            (0, a.A)(1, arguments);
                            var t = (0, r.default)(e),
                                n = t.getFullYear(),
                                i = new Date(0);
                            (i.setFullYear(n + 1, 0, 4), i.setHours(0, 0, 0, 0));
                            var u = o(i),
                                s = new Date(0);
                            (s.setFullYear(n, 0, 4), s.setHours(0, 0, 0, 0));
                            var l = o(s);
                            return t.getTime() >= u.getTime() ? n + 1 : t.getTime() >= l.getTime() ? n : n - 1;
                        })(e),
                        n = new Date(0);
                    return (n.setFullYear(t, 0, 4), n.setHours(0, 0, 0, 0), o(n));
                })(t).getTime()) /
                6048e5,
        ) + 1
    );
}
