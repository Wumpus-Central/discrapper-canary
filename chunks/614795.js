var r = n(149758),
    i = n(311168),
    a = n(486412),
    o = n(740391);
e.exports = function (e, t, n) {
    if (!o(n)) return !1;
    var u = typeof t;
    return ("number" == u ? !!(i(n) && a(t, n.length)) : "string" == u && t in n) && r(n[t], e);
};
