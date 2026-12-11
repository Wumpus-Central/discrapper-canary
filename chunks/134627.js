var r = n(998178),
    i = n(161858),
    a = n(486412),
    o = n(980320),
    u = n(849044);
e.exports = function (e, t, n, s) {
    if (!o(e)) return e;
    t = i(t, e);
    for (var l = -1, c = t.length, f = c - 1, d = e; null != d && ++l < c;) {
        var h = u(t[l]),
            p = n;
        if ("__proto__" === h || "constructor" === h || "prototype" === h) break;
        if (l != f) {
            var m = d[h];
            void 0 === (p = s ? s(m, h, d) : void 0) && (p = o(m) ? m : a(t[l + 1]) ? [] : {});
        }
        (r(d, h, p), (d = d[h]));
    }
    return e;
};
