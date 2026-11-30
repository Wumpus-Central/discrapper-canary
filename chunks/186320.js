e.exports = function (e, t, n) {
    for (var r = -1, a = null == e ? 0 : e.length; ++r < a;) if (n(t, e[r])) return !0;
    return !1;
};
