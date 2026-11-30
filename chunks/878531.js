var r = n(219439),
    a = n(473951);
e.exports = function (e) {
    for (var t = a(e), n = t.length; n--;) {
        var o = t[n],
            i = e[o];
        t[n] = [o, i, r(i)];
    }
    return t;
};
