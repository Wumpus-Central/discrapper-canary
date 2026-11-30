var r = n(554861);
e.exports = function (e, t, n) {
    for (var a = -1, o = e.criteria, i = t.criteria, u = o.length, l = n.length; ++a < u;) {
        var s = r(o[a], i[a]);
        if (s) {
            if (a >= l) return s;
            return s * ("desc" == n[a] ? -1 : 1);
        }
    }
    return e.index - t.index;
};
