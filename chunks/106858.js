(n.r(t), n.d(t, { default: () => u }));
var r = n(29583),
    a = n(464831),
    o = n(618027);
function i(e) {
    return ((0, o.A)(1, arguments), (0, a.default)(e, { weekStartsOn: 1 }));
}
function u(e) {
    (0, o.A)(1, arguments);
    var t = (0, r.default)(e);
    return (
        Math.round(
            (i(t).getTime() -
                (function (e) {
                    (0, o.A)(1, arguments);
                    var t = (function (e) {
                            (0, o.A)(1, arguments);
                            var t = (0, r.default)(e),
                                n = t.getFullYear(),
                                a = new Date(0);
                            (a.setFullYear(n + 1, 0, 4), a.setHours(0, 0, 0, 0));
                            var u = i(a),
                                l = new Date(0);
                            (l.setFullYear(n, 0, 4), l.setHours(0, 0, 0, 0));
                            var s = i(l);
                            return t.getTime() >= u.getTime() ? n + 1 : t.getTime() >= s.getTime() ? n : n - 1;
                        })(e),
                        n = new Date(0);
                    return (n.setFullYear(t, 0, 4), n.setHours(0, 0, 0, 0), i(n));
                })(t).getTime()) /
                6048e5,
        ) + 1
    );
}
