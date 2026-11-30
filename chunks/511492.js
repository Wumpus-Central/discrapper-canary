var r = n(998178),
    a = n(413053);
e.exports = function (e, t, n, o) {
    var i = !n;
    n || (n = {});
    for (var u = -1, l = t.length; ++u < l;) {
        var s = t[u],
            c = o ? o(n[s], e[s], s, n, e) : void 0;
        (void 0 === c && (c = e[s]), i ? a(n, s, c) : r(n, s, c));
    }
    return n;
};
