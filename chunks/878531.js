var r = n(219439),
    i = n(473951);
e.exports = function (e) {
    for (var t = i(e), n = t.length; n--;) {
        var a = t[n],
            o = e[a];
        t[n] = [a, o, r(o)];
    }
    return t;
};
