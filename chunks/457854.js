var r = n(528414),
    a = n(548178),
    o = n(687382),
    i = Math.max,
    u = Math.min;
e.exports = function (e, t, n) {
    var l = null == e ? 0 : e.length;
    if (!l) return -1;
    var s = l - 1;
    return (void 0 !== n && ((s = o(n)), (s = n < 0 ? i(l + s, 0) : u(s, l - 1))), r(e, a(t, 3), s, !0));
};
