e.exports = function (e, t, n, r) {
    var a = -1,
        o = null == e ? 0 : e.length;
    for (r && o && (n = e[++a]); ++a < o;) n = t(n, e[a], a, e);
    return n;
};
