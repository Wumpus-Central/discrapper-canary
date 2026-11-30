var r = n(557939),
    a = n(860511),
    o = n(230606),
    i = n(231977),
    u = n(4940).f,
    l = n(210140),
    s = n(61132),
    c = n(486724),
    f = n(862784),
    d = n(753609),
    h = n(949186),
    p = n(257943),
    y = n(105712),
    m = "DOMException",
    v = o("Error"),
    g = o(m),
    b = function () {
        s(this, w);
        var e = arguments.length,
            t = f(e < 1 ? void 0 : arguments[0]),
            n = f(e < 2 ? void 0 : arguments[1], "Error"),
            r = new g(t, n),
            a = new v(t);
        return ((a.name = m), u(r, "stack", i(1, h(a.stack, 1))), c(r, this, b), r);
    },
    w = (b.prototype = g.prototype),
    _ = "stack" in new v(m),
    k = "stack" in new g(1, 2),
    x = g && p && Object.getOwnPropertyDescriptor(a, m),
    S = !!x && !(x.writable && x.configurable),
    O = _ && !S && !k;
r({ global: !0, constructor: !0, forced: y || O }, { DOMException: O ? b : g });
var E = o(m),
    T = E.prototype;
if (T.constructor !== E) {
    for (var C in (y || u(T, "constructor", i(1, E)), d))
        if (l(d, C)) {
            var R = d[C],
                A = R.s;
            l(E, A) || u(E, A, i(6, R.c));
        }
}
