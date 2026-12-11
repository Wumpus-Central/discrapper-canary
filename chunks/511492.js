var r = n(998178),
    i = n(413053);
e.exports = function (e, t, n, a) {
    var o = !n;
    n || (n = {});
    for (var u = -1, s = t.length; ++u < s;) {
        var l = t[u],
            c = a ? a(n[l], e[l], l, n, e) : void 0;
        (void 0 === c && (c = e[l]), o ? i(n, l, c) : r(n, l, c));
    }
    return n;
};
