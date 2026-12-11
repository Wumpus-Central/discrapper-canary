var r = n(528414),
    i = n(548178),
    a = n(687382),
    o = Math.max,
    u = Math.min;
e.exports = function (e, t, n) {
    var s = null == e ? 0 : e.length;
    if (!s) return -1;
    var l = s - 1;
    return (void 0 !== n && ((l = a(n)), (l = n < 0 ? o(s + l, 0) : u(l, s - 1))), r(e, i(t, 3), l, !0));
};
