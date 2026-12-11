var r = n(143029),
    i = n(808638);
e.exports = function e(t, n, a, o, u) {
    var s = -1,
        l = t.length;
    for (a || (a = i), u || (u = []); ++s < l;) {
        var c = t[s];
        n > 0 && a(c) ? (n > 1 ? e(c, n - 1, a, o, u) : r(u, c)) : o || (u[u.length] = c);
    }
    return u;
};
