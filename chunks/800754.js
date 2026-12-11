var r = n(163785),
    i = n(614795),
    a = n(687382),
    o = Math.ceil,
    u = Math.max;
e.exports = function (e, t, n) {
    t = (n ? i(e, t, n) : void 0 === t) ? 1 : u(a(t), 0);
    var s = null == e ? 0 : e.length;
    if (!s || t < 1) return [];
    for (var l = 0, c = 0, f = Array(o(s / t)); l < s;) f[c++] = r(e, l, (l += t));
    return f;
};
