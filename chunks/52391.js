var r = n(161858),
    i = n(415474),
    a = n(910119),
    o = n(486412),
    u = n(631488),
    s = n(849044);
e.exports = function (e, t, n) {
    t = r(t, e);
    for (var l = -1, c = t.length, f = !1; ++l < c;) {
        var d = s(t[l]);
        if (!(f = null != e && n(e, d))) break;
        e = e[d];
    }
    return f || ++l != c ? f : !!(c = null == e ? 0 : e.length) && u(c) && o(d, c) && (a(e) || i(e));
};
