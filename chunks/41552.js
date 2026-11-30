e.exports = function (e, t, n, r) {
    for (var a = -1, o = null == e ? 0 : e.length; ++a < o;) {
        var i = e[a];
        t(r, i, n(i), e);
    }
    return r;
};
