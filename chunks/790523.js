var r = n(941063),
    a = n(134627),
    o = n(161858);
e.exports = function (e, t, n) {
    for (var i = -1, u = t.length, l = {}; ++i < u;) {
        var s = t[i],
            c = r(e, s);
        n(c, s) && a(l, o(s, e), c);
    }
    return l;
};
