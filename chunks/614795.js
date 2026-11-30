var r = n(86177),
    a = n(667349),
    o = n(486412),
    i = n(980320);
e.exports = function (e, t, n) {
    if (!i(n)) return !1;
    var u = typeof t;
    return ("number" == u ? !!(a(n) && o(t, n.length)) : "string" == u && t in n) && r(n[t], e);
};
