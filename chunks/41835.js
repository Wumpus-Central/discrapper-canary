var n = r(72290),
    i =
        Object.getOwnPropertyDescriptors ||
        function (e) {
            for (var t = Object.keys(e), r = {}, n = 0; n < t.length; n++)
                r[t[n]] = Object.getOwnPropertyDescriptor(e, t[n]);
            return r;
        },
    a = /%[sdj%]/g;
((t.format = function (e) {
    if (!b(e)) {
        for (var t = [], r = 0; r < arguments.length; r++) t.push(u(arguments[r]));
        return t.join(" ");
    }
    for (
        var r = 1,
            n = arguments,
            i = n.length,
            o = String(e).replace(a, function (e) {
                if ("%%" === e) return "%";
                if (r >= i) return e;
                switch (e) {
                    case "%s":
                        return String(n[r++]);
                    case "%d":
                        return Number(n[r++]);
                    case "%j":
                        try {
                            return JSON.stringify(n[r++]);
                        } catch (e) {
                            return "[Circular]";
                        }
                    default:
                        return e;
                }
            }),
            s = n[r];
        r < i;
        s = n[++r]
    )
        y(s) || !E(s) ? (o += " " + s) : (o += " " + u(s));
    return o;
}),
    (t.deprecate = function (e, r) {
        if (void 0 !== n && !0 === n.noDeprecation) return e;
        if (void 0 === n)
            return function () {
                return t.deprecate(e, r).apply(this, arguments);
            };
        var i = !1;
        return function () {
            if (!i) {
                if (n.throwDeprecation) throw Error(r);
                (n.traceDeprecation ? console.trace(r) : console.error(r), (i = !0));
            }
            return e.apply(this, arguments);
        };
    }));
var o = {},
    s = /^$/;
if (n.env.NODE_DEBUG) {
    var l = n.env.NODE_DEBUG;
    s = RegExp(
        "^" +
            (l = l
                .replace(/[|\\{}()[\]^$+?.]/g, "\\$&")
                .replace(/\*/g, ".*")
                .replace(/,/g, "$|^")
                .toUpperCase()) +
            "$",
        "i",
    );
}
function u(e, r) {
    var n = { seen: [], stylize: d };
    return (
        arguments.length >= 3 && (n.depth = arguments[2]),
        arguments.length >= 4 && (n.colors = arguments[3]),
        g(r) ? (n.showHidden = r) : r && t._extend(n, r),
        w(n.showHidden) && (n.showHidden = !1),
        w(n.depth) && (n.depth = 2),
        w(n.colors) && (n.colors = !1),
        w(n.customInspect) && (n.customInspect = !0),
        n.colors && (n.stylize = c),
        f(n, e, n.depth)
    );
}
function c(e, t) {
    var r = u.styles[t];
    return r ? "\x1b[" + u.colors[r][0] + "m" + e + "\x1b[" + u.colors[r][1] + "m" : e;
}
function d(e, t) {
    return e;
}
function f(e, r, n) {
    if (
        e.customInspect &&
        r &&
        T(r.inspect) &&
        r.inspect !== t.inspect &&
        !(r.constructor && r.constructor.prototype === r)
    ) {
        var i,
            a,
            o,
            s,
            l,
            u,
            c = r.inspect(n, e);
        return (b(c) || (c = f(e, c, n)), c);
    }
    var d = (function (e, t) {
        if (w(t)) return e.stylize("undefined", "undefined");
        if (b(t)) {
            var r = "'" + JSON.stringify(t).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
            return e.stylize(r, "string");
        }
        return v(t)
            ? e.stylize("" + t, "number")
            : g(t)
              ? e.stylize("" + t, "boolean")
              : y(t)
                ? e.stylize("null", "null")
                : void 0;
    })(e, r);
    if (d) return d;
    var E = Object.keys(r),
        S =
            ((l = {}),
            E.forEach(function (e, t) {
                l[e] = !0;
            }),
            l);
    if (
        (e.showHidden && (E = Object.getOwnPropertyNames(r)),
        C(r) && (E.indexOf("message") >= 0 || E.indexOf("description") >= 0))
    )
        return p(r);
    if (0 === E.length) {
        if (T(r)) {
            var P = r.name ? ": " + r.name : "";
            return e.stylize("[Function" + P + "]", "special");
        }
        if (_(r)) return e.stylize(RegExp.prototype.toString.call(r), "regexp");
        if (x(r)) return e.stylize(Date.prototype.toString.call(r), "date");
        if (C(r)) return p(r);
    }
    var M = "",
        A = !1,
        R = ["{", "}"];
    if (
        (m(r) && ((A = !0), (R = ["[", "]"])),
        T(r) && (M = " [Function" + (r.name ? ": " + r.name : "") + "]"),
        _(r) && (M = " " + RegExp.prototype.toString.call(r)),
        x(r) && (M = " " + Date.prototype.toUTCString.call(r)),
        C(r) && (M = " " + p(r)),
        0 === E.length && (!A || 0 == r.length))
    )
        return R[0] + M + R[1];
    if (n < 0)
        if (_(r)) return e.stylize(RegExp.prototype.toString.call(r), "regexp");
        else return e.stylize("[Object]", "special");
    return (
        e.seen.push(r),
        (u = A
            ? (function (e, t, r, n, i) {
                  for (var a = [], o = 0, s = t.length; o < s; ++o)
                      k(t, String(o)) ? a.push(h(e, t, r, n, String(o), !0)) : a.push("");
                  return (
                      i.forEach(function (i) {
                          i.match(/^\d+$/) || a.push(h(e, t, r, n, i, !0));
                      }),
                      a
                  );
              })(e, r, n, S, E)
            : E.map(function (t) {
                  return h(e, r, n, S, t, A);
              })),
        e.seen.pop(),
        (i = u),
        (a = M),
        (o = R),
        (s = 0),
        i.reduce(function (e, t) {
            return (s++, t.indexOf("\n") >= 0 && s++, e + t.replace(/\u001b\[\d\d?m/g, "").length + 1);
        }, 0) > 60
            ? o[0] + ("" === a ? "" : a + "\n ") + " " + i.join(",\n  ") + " " + o[1]
            : o[0] + a + " " + i.join(", ") + " " + o[1]
    );
}
function p(e) {
    return "[" + Error.prototype.toString.call(e) + "]";
}
function h(e, t, r, n, i, a) {
    var o, s, l;
    if (
        ((l = Object.getOwnPropertyDescriptor(t, i) || { value: t[i] }).get
            ? (s = l.set ? e.stylize("[Getter/Setter]", "special") : e.stylize("[Getter]", "special"))
            : l.set && (s = e.stylize("[Setter]", "special")),
        k(n, i) || (o = "[" + i + "]"),
        !s &&
            (0 > e.seen.indexOf(l.value)
                ? (s = y(r) ? f(e, l.value, null) : f(e, l.value, r - 1)).indexOf("\n") > -1 &&
                  (s = a
                      ? s
                            .split("\n")
                            .map(function (e) {
                                return "  " + e;
                            })
                            .join("\n")
                            .slice(2)
                      : "\n" +
                        s
                            .split("\n")
                            .map(function (e) {
                                return "   " + e;
                            })
                            .join("\n"))
                : (s = e.stylize("[Circular]", "special"))),
        w(o))
    ) {
        if (a && i.match(/^\d+$/)) return s;
        (o = JSON.stringify("" + i)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)
            ? ((o = o.slice(1, -1)), (o = e.stylize(o, "name")))
            : ((o = o
                  .replace(/'/g, "\\'")
                  .replace(/\\"/g, '"')
                  .replace(/(^"|"$)/g, "'")),
              (o = e.stylize(o, "string")));
    }
    return o + ": " + s;
}
function m(e) {
    return Array.isArray(e);
}
function g(e) {
    return "boolean" == typeof e;
}
function y(e) {
    return null === e;
}
function v(e) {
    return "number" == typeof e;
}
function b(e) {
    return "string" == typeof e;
}
function w(e) {
    return void 0 === e;
}
function _(e) {
    return E(e) && "[object RegExp]" === S(e);
}
function E(e) {
    return "object" == typeof e && null !== e;
}
function x(e) {
    return E(e) && "[object Date]" === S(e);
}
function C(e) {
    return E(e) && ("[object Error]" === S(e) || e instanceof Error);
}
function T(e) {
    return "function" == typeof e;
}
function S(e) {
    return Object.prototype.toString.call(e);
}
function P(e) {
    return e < 10 ? "0" + e.toString(10) : e.toString(10);
}
((t.debuglog = function (e) {
    if (!o[(e = e.toUpperCase())])
        if (s.test(e)) {
            var r = n.pid;
            o[e] = function () {
                var n = t.format.apply(t, arguments);
                console.error("%s %d: %s", e, r, n);
            };
        } else o[e] = function () {};
    return o[e];
}),
    (t.inspect = u),
    (u.colors = {
        bold: [1, 22],
        italic: [3, 23],
        underline: [4, 24],
        inverse: [7, 27],
        white: [37, 39],
        grey: [90, 39],
        black: [30, 39],
        blue: [34, 39],
        cyan: [36, 39],
        green: [32, 39],
        magenta: [35, 39],
        red: [31, 39],
        yellow: [33, 39],
    }),
    (u.styles = {
        special: "cyan",
        number: "yellow",
        boolean: "yellow",
        undefined: "grey",
        null: "bold",
        string: "green",
        date: "magenta",
        regexp: "red",
    }),
    (t.types = r(709930)),
    (t.isArray = m),
    (t.isBoolean = g),
    (t.isNull = y),
    (t.isNullOrUndefined = function (e) {
        return null == e;
    }),
    (t.isNumber = v),
    (t.isString = b),
    (t.isSymbol = function (e) {
        return "symbol" == typeof e;
    }),
    (t.isUndefined = w),
    (t.isRegExp = _),
    (t.types.isRegExp = _),
    (t.isObject = E),
    (t.isDate = x),
    (t.types.isDate = x),
    (t.isError = C),
    (t.types.isNativeError = C),
    (t.isFunction = T),
    (t.isPrimitive = function (e) {
        return (
            null === e ||
            "boolean" == typeof e ||
            "number" == typeof e ||
            "string" == typeof e ||
            "symbol" == typeof e ||
            void 0 === e
        );
    }),
    (t.isBuffer = r(308505)));
var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function k(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
}
((t.log = function () {
    var e, r;
    console.log(
        "%s - %s",
        ((r = [P((e = new Date()).getHours()), P(e.getMinutes()), P(e.getSeconds())].join(":")),
        [e.getDate(), M[e.getMonth()], r].join(" ")),
        t.format.apply(t, arguments),
    );
}),
    (t.inherits = r(618628)),
    (t._extend = function (e, t) {
        if (!t || !E(t)) return e;
        for (var r = Object.keys(t), n = r.length; n--;) e[r[n]] = t[r[n]];
        return e;
    }));
var A = "u" > typeof Symbol ? Symbol("util.promisify.custom") : void 0;
function R(e, t) {
    if (!e) {
        var r = Error("Promise was rejected with a falsy value");
        ((r.reason = e), (e = r));
    }
    return t(e);
}
((t.promisify = function (e) {
    if ("function" != typeof e) throw TypeError('The "original" argument must be of type Function');
    if (A && e[A]) {
        var t = e[A];
        if ("function" != typeof t) throw TypeError('The "util.promisify.custom" argument must be of type Function');
        return (Object.defineProperty(t, A, { value: t, enumerable: !1, writable: !1, configurable: !0 }), t);
    }
    function t() {
        for (
            var t,
                r,
                n = new Promise(function (e, n) {
                    ((t = e), (r = n));
                }),
                i = [],
                a = 0;
            a < arguments.length;
            a++
        )
            i.push(arguments[a]);
        i.push(function (e, n) {
            e ? r(e) : t(n);
        });
        try {
            e.apply(this, i);
        } catch (e) {
            r(e);
        }
        return n;
    }
    return (
        Object.setPrototypeOf(t, Object.getPrototypeOf(e)),
        A && Object.defineProperty(t, A, { value: t, enumerable: !1, writable: !1, configurable: !0 }),
        Object.defineProperties(t, i(e))
    );
}),
    (t.promisify.custom = A),
    (t.callbackify = function (e) {
        if ("function" != typeof e) throw TypeError('The "original" argument must be of type Function');
        function t() {
            for (var t = [], r = 0; r < arguments.length; r++) t.push(arguments[r]);
            var i = t.pop();
            if ("function" != typeof i) throw TypeError("The last argument must be of type Function");
            var a = this,
                o = function () {
                    return i.apply(a, arguments);
                };
            e.apply(this, t).then(
                function (e) {
                    n.nextTick(o.bind(null, null, e));
                },
                function (e) {
                    n.nextTick(R.bind(null, e, o));
                },
            );
        }
        return (Object.setPrototypeOf(t, Object.getPrototypeOf(e)), Object.defineProperties(t, i(e)), t);
    }));
