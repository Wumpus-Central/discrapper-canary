var n =
        Object.assign ||
        function (e) {
            for (var t = 1; t < arguments.length; t++) {
                var r = arguments[t];
                for (var n in r) Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
            }
            return e;
        },
    i = (function () {
        function e(e, t) {
            for (var r = 0; r < t.length; r++) {
                var n = t[r];
                ((n.enumerable = n.enumerable || !1),
                    (n.configurable = !0),
                    "value" in n && (n.writable = !0),
                    Object.defineProperty(e, n.key, n));
            }
        }
        return function (t, r, n) {
            return (r && e(t.prototype, r), n && e(t, n), t);
        };
    })(),
    a = r(297920),
    o = r(284009),
    s = function (e) {
        return e;
    },
    l = (function () {
        function e() {
            if (!(this instanceof e)) throw TypeError("Cannot call a class as a function");
        }
        return (
            i(e, null, [
                {
                    key: "create",
                    value: function (e) {
                        if (e.outputRange && "string" == typeof e.outputRange[0]) {
                            var t, r, i, a, f;
                            return (
                                o((r = (t = e).outputRange).length >= 2, "Bad output range"),
                                (function (e) {
                                    for (var t = e[0].replace(c, ""), r = 1; r < e.length; ++r)
                                        o(t === e[r].replace(c, ""), "invalid pattern " + e[0] + " and " + e[r]);
                                })((r = r.map(u))),
                                (i = r[0].match(c).map(function () {
                                    return [];
                                })),
                                r.forEach(function (e) {
                                    e.match(c).forEach(function (e, t) {
                                        i[t].push(+e);
                                    });
                                }),
                                (a = r[0].match(c).map(function (e, r) {
                                    return l.create(n({}, t, { outputRange: i[r] }));
                                })),
                                (f = /^rgb/.test(r[0])),
                                function (e) {
                                    var t = 0;
                                    return r[0].replace(c, function () {
                                        var r = a[t++](e);
                                        return String(f && t < 4 ? Math.round(r) : r);
                                    });
                                }
                            );
                        }
                        var h = e.outputRange;
                        d("outputRange", h);
                        var p = e.inputRange;
                        (d("inputRange", p),
                            (function (e) {
                                o(e.length >= 2, "inputRange must have at least 2 elements");
                                for (var t = 1; t < e.length; ++t)
                                    o(e[t] >= e[t - 1], "inputRange must be monotonically increasing " + e);
                            })(p),
                            o(
                                p.length === h.length,
                                "inputRange (" +
                                    p.length +
                                    ") and outputRange (" +
                                    h.length +
                                    ") must have the same length",
                            ));
                        var m = e.easing || s,
                            g = "extend";
                        void 0 !== e.extrapolateLeft
                            ? (g = e.extrapolateLeft)
                            : void 0 !== e.extrapolate && (g = e.extrapolate);
                        var y = "extend";
                        return (
                            void 0 !== e.extrapolateRight
                                ? (y = e.extrapolateRight)
                                : void 0 !== e.extrapolate && (y = e.extrapolate),
                            function (e) {
                                o("number" == typeof e, "Cannot interpolation an input which is not a number");
                                var t = (function (e, t) {
                                    for (var r = 1; r < t.length - 1 && !(t[r] >= e); ++r);
                                    return r - 1;
                                })(e, p);
                                return (function (e, t, r, n, i, a, o, s) {
                                    var l = e;
                                    if (l < t)
                                        if ("identity" === o) return l;
                                        else "clamp" === o && (l = t);
                                    if (l > r)
                                        if ("identity" === s) return l;
                                        else "clamp" === s && (l = r);
                                    return n === i
                                        ? n
                                        : t === r
                                          ? e <= t
                                              ? n
                                              : i
                                          : (-1 / 0 === t ? (l = -l) : 1 / 0 === r ? (l -= t) : (l = (l - t) / (r - t)),
                                            (l = a(l)),
                                            -1 / 0 === n ? (l = -l) : 1 / 0 === i ? (l += n) : (l = l * (i - n) + n),
                                            l);
                                })(e, p[t], p[t + 1], h[t], h[t + 1], m, g, y);
                            }
                        );
                    },
                },
            ]),
            e
        );
    })();
function u(e) {
    var t = a(e);
    return null === t
        ? e
        : "rgba(" +
              ((0xff000000 & (t = t || 0)) >>> 24) +
              ", " +
              ((0xff0000 & t) >>> 16) +
              ", " +
              ((65280 & t) >>> 8) +
              ", " +
              (255 & t) / 255 +
              ")";
}
var c = /[0-9\.-]+/g;
function d(e, t) {
    (o(t.length >= 2, e + " must have at least 2 elements"),
        o(2 !== t.length || -1 / 0 !== t[0] || 1 / 0 !== t[1], e + "cannot be ]-infinity;+infinity[ " + t));
}
e.exports = l;
