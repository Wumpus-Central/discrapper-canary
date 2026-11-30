var r = n(998178),
    a = n(161858),
    o = n(486412),
    i = n(980320),
    u = n(849044);
e.exports = function (e, t, n, l) {
    if (!i(e)) return e;
    t = a(t, e);
    for (var s = -1, c = t.length, f = c - 1, d = e; null != d && ++s < c;) {
        var h = u(t[s]),
            p = n;
        if ("__proto__" === h || "constructor" === h || "prototype" === h) break;
        if (s != f) {
            var y = d[h];
            void 0 === (p = l ? l(y, h, d) : void 0) && (p = i(y) ? y : o(t[s + 1]) ? [] : {});
        }
        (r(d, h, p), (d = d[h]));
    }
    return e;
};
