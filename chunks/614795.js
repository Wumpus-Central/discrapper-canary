var r = n(86177),
    i = n(667349),
    a = n(486412),
    o = n(980320);
e.exports = function (e, t, n) {
    if (!o(n)) return !1;
    var u = typeof t;
    return ("number" == u ? !!(i(n) && a(t, n.length)) : "string" == u && t in n) && r(n[t], e);
};
