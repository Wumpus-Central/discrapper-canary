var n = r(593206),
    o = r(183631),
    a = r(733076),
    i = r(689582),
    u = r(909816),
    l = r(415474),
    s = r(910119),
    p = r(487239),
    c = r(613242),
    f = r(52608),
    d = r(740391),
    h = r(242933),
    v = r(981321),
    b = r(476615),
    g = r(253270);
e.exports = function (e, t, r, y, w, m, _) {
    var x = b(e, r),
        O = b(t, r),
        C = _.get(O);
    if (C) return void n(e, r, C);
    var j = m ? m(x, O, r + "", e, t, _) : void 0,
        E = void 0 === j;
    if (E) {
        var M = s(O),
            S = !M && c(O),
            k = !M && !S && v(O);
        ((j = O),
            M || S || k
                ? s(x)
                    ? (j = x)
                    : p(x)
                      ? (j = i(x))
                      : S
                        ? ((E = !1), (j = o(O, !0)))
                        : k
                          ? ((E = !1), (j = a(O, !0)))
                          : (j = [])
                : h(O) || l(O)
                  ? ((j = x), l(x) ? (j = g(x)) : (!d(x) || f(x)) && (j = u(O)))
                  : (E = !1));
    }
    (E && (_.set(O, j), w(j, O, y, m, _), _.delete(O)), n(e, r, j));
};
