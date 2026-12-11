var r = n(554861);
e.exports = function (e, t, n) {
    for (var i = -1, a = e.criteria, o = t.criteria, u = a.length, s = n.length; ++i < u;) {
        var l = r(a[i], o[i]);
        if (l) {
            if (i >= s) return l;
            return l * ("desc" == n[i] ? -1 : 1);
        }
    }
    return e.index - t.index;
};
