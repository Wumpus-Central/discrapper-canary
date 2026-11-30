var r = n(161858),
    a = n(114727),
    o = n(377482),
    i = n(486412),
    u = n(59471),
    l = n(849044);
e.exports = function (e, t, n) {
    t = r(t, e);
    for (var s = -1, c = t.length, f = !1; ++s < c;) {
        var d = l(t[s]);
        if (!(f = null != e && n(e, d))) break;
        e = e[d];
    }
    return f || ++s != c ? f : !!(c = null == e ? 0 : e.length) && u(c) && i(d, c) && (o(e) || a(e));
};
