n.d(t, { A: () => u });
var r = n(29583),
    i = n(576103),
    a = n(216803),
    o = n(618027);
function u(e) {
    (0, o.A)(1, arguments);
    var t = (0, r.default)(e);
    return (
        Math.round(
            ((0, i.A)(t).getTime() -
                (function (e) {
                    (0, o.A)(1, arguments);
                    var t = (0, a.A)(e),
                        n = new Date(0);
                    return (n.setUTCFullYear(t, 0, 4), n.setUTCHours(0, 0, 0, 0), (0, i.A)(n));
                })(t).getTime()) /
                6048e5,
        ) + 1
    );
}
