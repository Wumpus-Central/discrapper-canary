var r = n(941063),
    i = n(134627),
    a = n(161858);
e.exports = function (e, t, n) {
    for (var o = -1, u = t.length, s = {}; ++o < u;) {
        var l = t[o],
            c = r(e, l);
        n(c, l) && i(s, a(l, e), c);
    }
    return s;
};
