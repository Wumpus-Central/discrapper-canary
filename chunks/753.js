var r = n(548178),
    a = n(667349),
    o = n(473951);
e.exports = function (e) {
    return function (t, n, i) {
        var u = Object(t);
        if (!a(t)) {
            var l = r(n, 3);
            ((t = o(t)),
                (n = function (e) {
                    return l(u[e], e, u);
                }));
        }
        var s = e(t, n, i);
        return s > -1 ? u[l ? t[s] : s] : void 0;
    };
};
