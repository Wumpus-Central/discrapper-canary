var r = n(667349);
e.exports = function (e, t) {
    return function (n, a) {
        if (null == n) return n;
        if (!r(n)) return e(n, a);
        for (var o = n.length, i = t ? o : -1, u = Object(n); (t ? i-- : ++i < o) && !1 !== a(u[i], i, u););
        return n;
    };
};
