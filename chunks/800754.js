var r = n(163785),
    a = n(614795),
    o = n(687382),
    i = Math.ceil,
    u = Math.max;
e.exports = function (e, t, n) {
    t = (n ? a(e, t, n) : void 0 === t) ? 1 : u(o(t), 0);
    var l = null == e ? 0 : e.length;
    if (!l || t < 1) return [];
    for (var s = 0, c = 0, f = Array(i(l / t)); s < l;) f[c++] = r(e, s, (s += t));
    return f;
};
