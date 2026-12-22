var n = r(993001);
function i() {
    var t,
        r,
        a = "function" == typeof Symbol ? Symbol : {},
        o = a.iterator || "@@iterator",
        s = a.toStringTag || "@@toStringTag";
    function l(e, i, a, o) {
        var s = Object.create((i && i.prototype instanceof c ? i : c).prototype);
        return (
            n(
                s,
                "_invoke",
                (function (e, n, i) {
                    var a,
                        o,
                        s,
                        l = 0,
                        c = i || [],
                        d = !1,
                        f = {
                            p: 0,
                            n: 0,
                            v: t,
                            a: p,
                            f: p.bind(t, 4),
                            d: function (e, r) {
                                return ((a = e), (o = 0), (s = t), (f.n = r), u);
                            },
                        };
                    function p(e, n) {
                        for (o = e, s = n, r = 0; !d && l && !i && r < c.length; r++) {
                            var i,
                                a = c[r],
                                p = f.p,
                                h = a[2];
                            e > 3
                                ? (i = h === n) && ((s = a[(o = a[4]) ? 5 : ((o = 3), 3)]), (a[4] = a[5] = t))
                                : a[0] <= p &&
                                  ((i = e < 2 && p < a[1])
                                      ? ((o = 0), (f.v = n), (f.n = a[1]))
                                      : p < h &&
                                        (i = e < 3 || a[0] > n || n > h) &&
                                        ((a[4] = e), (a[5] = n), (f.n = h), (o = 0)));
                        }
                        if (i || e > 1) return u;
                        throw ((d = !0), n);
                    }
                    return function (i, c, h) {
                        if (l > 1) throw TypeError("Generator is already running");
                        for (d && 1 === c && p(c, h), o = c, s = h; (r = o < 2 ? t : s) || !d;) {
                            a || (o ? (o < 3 ? (o > 1 && (f.n = -1), p(o, s)) : (f.n = s)) : (f.v = s));
                            try {
                                if (((l = 2), a)) {
                                    if ((o || (i = "next"), (r = a[i]))) {
                                        if (!(r = r.call(a, s))) throw TypeError("iterator result is not an object");
                                        if (!r.done) return r;
                                        ((s = r.value), o < 2 && (o = 0));
                                    } else
                                        (1 === o && (r = a.return) && r.call(a),
                                            o < 2 &&
                                                ((s = TypeError("The iterator does not provide a '" + i + "' method")),
                                                (o = 1)));
                                    a = t;
                                } else if ((r = (d = f.n < 0) ? s : e.call(n, f)) !== u) break;
                            } catch (e) {
                                ((a = t), (o = 1), (s = e));
                            } finally {
                                l = 1;
                            }
                        }
                        return { value: r, done: d };
                    };
                })(e, a, o),
                !0,
            ),
            s
        );
    }
    var u = {};
    function c() {}
    function d() {}
    function f() {}
    r = Object.getPrototypeOf;
    var p =
        (f.prototype =
        c.prototype =
            Object.create(
                [][o]
                    ? r(r([][o]()))
                    : (n((r = {}), o, function () {
                          return this;
                      }),
                      r),
            ));
    function h(e) {
        return (
            Object.setPrototypeOf ? Object.setPrototypeOf(e, f) : ((e.__proto__ = f), n(e, s, "GeneratorFunction")),
            (e.prototype = Object.create(p)),
            e
        );
    }
    return (
        (d.prototype = f),
        n(p, "constructor", f),
        n(f, "constructor", d),
        (d.displayName = "GeneratorFunction"),
        n(f, s, "GeneratorFunction"),
        n(p),
        n(p, s, "Generator"),
        n(p, o, function () {
            return this;
        }),
        n(p, "toString", function () {
            return "[object Generator]";
        }),
        ((e.exports = i =
            function () {
                return { w: l, m: h };
            }),
        (e.exports.__esModule = !0),
        (e.exports.default = e.exports))()
    );
}
((e.exports = i), (e.exports.__esModule = !0), (e.exports.default = e.exports));
