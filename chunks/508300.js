var r = n(557939),
    i = n(860511),
    a = n(230606),
    o = n(231977),
    u = n(4940).f,
    s = n(210140),
    l = n(61132),
    c = n(486724),
    f = n(862784),
    d = n(753609),
    h = n(949186),
    p = n(257943),
    m = n(105712),
    y = "DOMException",
    v = a("Error"),
    g = a(y),
    b = function () {
        l(this, _);
        var e = arguments.length,
            t = f(e < 1 ? void 0 : arguments[0]),
            n = f(e < 2 ? void 0 : arguments[1], "Error"),
            r = new g(t, n),
            i = new v(t);
        return ((i.name = y), u(r, "stack", o(1, h(i.stack, 1))), c(r, this, b), r);
    },
    _ = (b.prototype = g.prototype),
    w = "stack" in new v(y),
    k = "stack" in new g(1, 2),
    x = g && p && Object.getOwnPropertyDescriptor(i, y),
    S = !!x && !(x.writable && x.configurable),
    O = w && !S && !k;
r({ global: !0, constructor: !0, forced: m || O }, { DOMException: O ? b : g });
var E = a(y),
    T = E.prototype;
if (T.constructor !== E) {
    for (var A in (m || u(T, "constructor", o(1, E)), d))
        if (s(d, A)) {
            var P = d[A],
                C = P.s;
            s(E, C) || u(E, C, o(6, P.c));
        }
}
