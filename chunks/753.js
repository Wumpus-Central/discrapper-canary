var r = n(548178),
    i = n(667349),
    a = n(473951);
e.exports = function (e) {
    return function (t, n, o) {
        var u = Object(t);
        if (!i(t)) {
            var s = r(n, 3);
            ((t = a(t)),
                (n = function (e) {
                    return s(u[e], e, u);
                }));
        }
        var l = e(t, n, o);
        return l > -1 ? u[s ? t[l] : l] : void 0;
    };
};
