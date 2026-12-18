n.d(r, { A: () => a });
var u = n(575223),
    e = n(29583),
    o = n(618027),
    i = {
        ceil: Math.ceil,
        round: Math.round,
        floor: Math.floor,
        trunc: function (t) {
            return t < 0 ? Math.ceil(t) : Math.floor(t);
        },
    };
function a(t, r, n) {
    (0, o.A)(2, arguments);
    var a,
        c =
            (function (t, r) {
                return ((0, o.A)(2, arguments), (0, e.default)(t).getTime() - (0, e.default)(r).getTime());
            })(t, r) / u.s0;
    return ((a = null == n ? void 0 : n.roundingMethod) ? i[a] : i.trunc)(c);
}
