e.exports = function (e, t) {
    for (var n = -1, r = null == e ? 0 : e.length, a = 0, o = []; ++n < r;) {
        var i = e[n];
        t(i, n, e) && (o[a++] = i);
    }
    return o;
};
