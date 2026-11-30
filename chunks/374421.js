var r = n(143029),
    a = n(808638);
e.exports = function e(t, n, o, i, u) {
    var l = -1,
        s = t.length;
    for (o || (o = a), u || (u = []); ++l < s;) {
        var c = t[l];
        n > 0 && o(c) ? (n > 1 ? e(c, n - 1, o, i, u) : r(u, c)) : i || (u[u.length] = c);
    }
    return u;
};
