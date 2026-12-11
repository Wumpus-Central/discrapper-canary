(n.r(t), n.d(t, { default: () => o }));
var r = n(998280),
    i = n(29583),
    a = n(618027);
function o(e, t) {
    (0, a.A)(2, arguments);
    var n = (0, i.default)(e),
        o = (0, r.A)(t),
        u = n.getFullYear(),
        s = n.getDate(),
        l = new Date(0);
    (l.setFullYear(u, o, 15), l.setHours(0, 0, 0, 0));
    var c = (function (e) {
        (0, a.A)(1, arguments);
        var t = (0, i.default)(e),
            n = t.getFullYear(),
            r = t.getMonth(),
            o = new Date(0);
        return (o.setFullYear(n, r + 1, 0), o.setHours(0, 0, 0, 0), o.getDate());
    })(l);
    return (n.setMonth(o, Math.min(s, c)), n);
}
