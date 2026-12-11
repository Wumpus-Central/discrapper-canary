var r = n(79011),
    i = n(629638),
    a = n(327073),
    o = n(735700),
    u = n(528674),
    s = n(484847),
    l = n(273590),
    c = "[object Map]",
    f = "[object Promise]",
    d = "[object Set]",
    h = "[object WeakMap]",
    p = "[object DataView]",
    m = l(r),
    y = l(i),
    v = l(a),
    g = l(o),
    b = l(u),
    _ = s;
(((r && _(new r(new ArrayBuffer(1))) != p) ||
    (i && _(new i()) != c) ||
    (a && _(a.resolve()) != f) ||
    (o && _(new o()) != d) ||
    (u && _(new u()) != h)) &&
    (_ = function (e) {
        var t = s(e),
            n = "[object Object]" == t ? e.constructor : void 0,
            r = n ? l(n) : "";
        if (r)
            switch (r) {
                case m:
                    return p;
                case y:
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
    (e.exports = _));
