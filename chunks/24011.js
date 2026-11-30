t.exports = function (t, r) {
    for (var e = -1, o = null == t ? 0 : t.length, n = Array(o); ++e < o;) n[e] = r(t[e], e, t);
    return n;
};
