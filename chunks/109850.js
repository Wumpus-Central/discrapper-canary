var r = n(79011),
    a = n(629638),
    o = n(327073),
    i = n(735700),
    u = n(528674),
    l = n(484847),
    s = n(273590),
    c = "[object Map]",
    f = "[object Promise]",
    d = "[object Set]",
    h = "[object WeakMap]",
    p = "[object DataView]",
    y = s(r),
    m = s(a),
    v = s(o),
    g = s(i),
    b = s(u),
    w = l;
(((r && w(new r(new ArrayBuffer(1))) != p) ||
    (a && w(new a()) != c) ||
    (o && w(o.resolve()) != f) ||
    (i && w(new i()) != d) ||
    (u && w(new u()) != h)) &&
    (w = function (e) {
        var t = l(e),
            n = "[object Object]" == t ? e.constructor : void 0,
            r = n ? s(n) : "";
        if (r)
            switch (r) {
                case y:
                    return p;
                case m:
                    return c;
                case v:
                    return f;
                case g:
                    return d;
                case b:
                    return h;
            }
        return t;
    }),
    (e.exports = w));
