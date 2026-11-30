(n.r(t), n.d(t, { default: () => i }));
var r = n(998280),
    a = n(29583),
    o = n(618027);
function i(e, t) {
    (0, o.A)(2, arguments);
    var n = (0, a.default)(e),
        i = (0, r.A)(t),
        u = n.getFullYear(),
        l = n.getDate(),
        s = new Date(0);
    (s.setFullYear(u, i, 15), s.setHours(0, 0, 0, 0));
    var c = (function (e) {
        (0, o.A)(1, arguments);
        var t = (0, a.default)(e),
            n = t.getFullYear(),
            r = t.getMonth(),
            i = new Date(0);
        return (i.setFullYear(n, r + 1, 0), i.setHours(0, 0, 0, 0), i.getDate());
    })(s);
    return (n.setMonth(i, Math.min(l, c)), n);
}
