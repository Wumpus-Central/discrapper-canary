var n = "function" == typeof Map && Map.prototype,
    i = Object.getOwnPropertyDescriptor && n ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null,
    a = n && i && "function" == typeof i.get ? i.get : null,
    o = n && Map.prototype.forEach,
    s = "function" == typeof Set && Set.prototype,
    l = Object.getOwnPropertyDescriptor && s ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null,
    u = s && l && "function" == typeof l.get ? l.get : null,
    c = s && Set.prototype.forEach,
    d = "function" == typeof WeakMap && WeakMap.prototype ? WeakMap.prototype.has : null,
    f = "function" == typeof WeakSet && WeakSet.prototype ? WeakSet.prototype.has : null,
    h = "function" == typeof WeakRef && WeakRef.prototype ? WeakRef.prototype.deref : null,
    p = Boolean.prototype.valueOf,
    m = Object.prototype.toString,
    g = Function.prototype.toString,
    y = String.prototype.match,
    v = String.prototype.slice,
    b = String.prototype.replace,
    _ = String.prototype.toUpperCase,
    w = String.prototype.toLowerCase,
    E = RegExp.prototype.test,
    x = Array.prototype.concat,
    T = Array.prototype.join,
    C = Array.prototype.slice,
    P = Math.floor,
    S = "function" == typeof BigInt ? BigInt.prototype.valueOf : null,
    k = Object.getOwnPropertySymbols,
    A = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? Symbol.prototype.toString : null,
    M = "function" == typeof Symbol && "object" == typeof Symbol.iterator,
    R =
        "function" == typeof Symbol && Symbol.toStringTag && (typeof Symbol.toStringTag === M ? "object" : "symbol")
            ? Symbol.toStringTag
            : null,
    O = Object.prototype.propertyIsEnumerable,
    I =
        ("function" == typeof Reflect ? Reflect.getPrototypeOf : Object.getPrototypeOf) ||
        ([].__proto__ === Array.prototype
            ? function (e) {
                  return e.__proto__;
              }
            : null);
function D(e, t) {
    if (1 / 0 === e || -1 / 0 === e || e != e || (e && e > -1e3 && e < 1e3) || E.call(/e/, t)) return t;
    var r = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
    if ("number" == typeof e) {
        var n = e < 0 ? -P(-e) : P(e);
        if (n !== e) {
            var i = String(n),
                a = v.call(t, i.length + 1);
            return b.call(i, r, "$&_") + "." + b.call(b.call(a, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
    }
    return b.call(t, r, "$&_");
}
var L = r(234629),
    N = L.custom,
    F = H(N) ? N : null,
    j = { __proto__: null, double: '"', single: "'" },
    V = { __proto__: null, double: /(["\\])/g, single: /(['\\])/g };
function B(e, t, r) {
    var n = j[r.quoteStyle || t];
    return n + e + n;
}
function U(e) {
    return !R || !("object" == typeof e && (R in e || void 0 !== e[R]));
}
function $(e) {
    return "[object Array]" === G(e) && U(e);
}
function W(e) {
    return "[object RegExp]" === G(e) && U(e);
}
function H(e) {
    if (M) return e && "object" == typeof e && e instanceof Symbol;
    if ("symbol" == typeof e) return !0;
    if (!e || "object" != typeof e || !A) return !1;
    try {
        return (A.call(e), !0);
    } catch (e) {}
    return !1;
}
e.exports = function e(t, n, i, s) {
    var l,
        m,
        _,
        E,
        P,
        k = n || {};
    if (K(k, "quoteStyle") && !K(j, k.quoteStyle)) throw TypeError('option "quoteStyle" must be "single" or "double"');
    if (
        K(k, "maxStringLength") &&
        ("number" == typeof k.maxStringLength
            ? k.maxStringLength < 0 && 1 / 0 !== k.maxStringLength
            : null !== k.maxStringLength)
    )
        throw TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
    var N = !K(k, "customInspect") || k.customInspect;
    if ("boolean" != typeof N && "symbol" !== N)
        throw TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
    if (
        K(k, "indent") &&
        null !== k.indent &&
        "	" !== k.indent &&
        !(parseInt(k.indent, 10) === k.indent && k.indent > 0)
    )
        throw TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
    if (K(k, "numericSeparator") && "boolean" != typeof k.numericSeparator)
        throw TypeError('option "numericSeparator", if provided, must be `true` or `false`');
    var z = k.numericSeparator;
    if (void 0 === t) return "undefined";
    if (null === t) return "null";
    if ("boolean" == typeof t) return t ? "true" : "false";
    if ("string" == typeof t)
        return (function e(t, r) {
            if (t.length > r.maxStringLength) {
                var n = t.length - r.maxStringLength;
                return e(v.call(t, 0, r.maxStringLength), r) + ("... " + n) + " more character" + (n > 1 ? "s" : "");
            }
            var i = V[r.quoteStyle || "single"];
            return ((i.lastIndex = 0), B(b.call(b.call(t, i, "\\$1"), /[\x00-\x1f]/g, q), "single", r));
        })(t, k);
    if ("number" == typeof t) {
        if (0 === t) return 1 / 0 / t > 0 ? "0" : "-0";
        var et = String(t);
        return z ? D(t, et) : et;
    }
    if ("bigint" == typeof t) {
        var er = String(t) + "n";
        return z ? D(t, er) : er;
    }
    var en = void 0 === k.depth ? 5 : k.depth;
    if ((void 0 === i && (i = 0), i >= en && en > 0 && "object" == typeof t)) return $(t) ? "[Array]" : "[Object]";
    var ei = (function (e, t) {
        var r;
        if ("	" === e.indent) r = "	";
        else {
            if ("number" != typeof e.indent || !(e.indent > 0)) return null;
            r = T.call(Array(e.indent + 1), " ");
        }
        return { base: r, prev: T.call(Array(t + 1), r) };
    })(k, i);
    if (void 0 === s) s = [];
    else if (Y(s, t) >= 0) return "[Circular]";
    function ea(t, r, n) {
        if ((r && (s = C.call(s)).push(r), n)) {
            var a = { depth: k.depth };
            return (K(k, "quoteStyle") && (a.quoteStyle = k.quoteStyle), e(t, a, i + 1, s));
        }
        return e(t, k, i + 1, s);
    }
    if ("function" == typeof t && !W(t)) {
        var eo = (function (e) {
                if (e.name) return e.name;
                var t = y.call(g.call(e), /^function\s*([\w$]+)/);
                return t ? t[1] : null;
            })(t),
            es = ee(t, ea);
        return (
            "[Function" +
            (eo ? ": " + eo : " (anonymous)") +
            "]" +
            (es.length > 0 ? " { " + T.call(es, ", ") + " }" : "")
        );
    }
    if (H(t)) {
        var el = M ? b.call(String(t), /^(Symbol\(.*\))_[^)]*$/, "$1") : A.call(t);
        return "object" != typeof t || M ? el : X(el);
    }
    if (
        (eu = t) &&
        "object" == typeof eu &&
        (("u" > typeof HTMLElement && eu instanceof HTMLElement) ||
            ("string" == typeof eu.nodeName && "function" == typeof eu.getAttribute))
    ) {
        for (var eu, ec, ed = "<" + w.call(String(t.nodeName)), ef = t.attributes || [], eh = 0; eh < ef.length; eh++) {
            ed += " " + ef[eh].name + "=" + B(((ec = ef[eh].value), b.call(String(ec), /"/g, "&quot;")), "double", k);
        }
        return (
            (ed += ">"),
            t.childNodes && t.childNodes.length && (ed += "..."),
            (ed += "</" + w.call(String(t.nodeName)) + ">")
        );
    }
    if ($(t)) {
        if (0 === t.length) return "[]";
        var ep = ee(t, ea);
        return ei &&
            !(function (e) {
                for (var t = 0; t < e.length; t++) if (Y(e[t], "\n") >= 0) return !1;
                return !0;
            })(ep)
            ? "[" + Q(ep, ei) + "]"
            : "[ " + T.call(ep, ", ") + " ]";
    }
    if ("[object Error]" === G((l = t)) && U(l)) {
        var em = ee(t, ea);
        return "cause" in Error.prototype || !("cause" in t) || O.call(t, "cause")
            ? 0 === em.length
                ? "[" + String(t) + "]"
                : "{ [" + String(t) + "] " + T.call(em, ", ") + " }"
            : "{ [" + String(t) + "] " + T.call(x.call("[cause]: " + ea(t.cause), em), ", ") + " }";
    }
    if ("object" == typeof t && N) {
        if (F && "function" == typeof t[F] && L) return L(t, { depth: en - i });
        else if ("symbol" !== N && "function" == typeof t.inspect) return t.inspect();
    }
    if (
        (function (e) {
            if (!a || !e || "object" != typeof e) return !1;
            try {
                a.call(e);
                try {
                    u.call(e);
                } catch (e) {
                    return !0;
                }
                return e instanceof Map;
            } catch (e) {}
            return !1;
        })(t)
    ) {
        var eg = [];
        return (
            o &&
                o.call(t, function (e, r) {
                    eg.push(ea(r, t, !0) + " => " + ea(e, t));
                }),
            Z("Map", a.call(t), eg, ei)
        );
    }
    if (
        (function (e) {
            if (!u || !e || "object" != typeof e) return !1;
            try {
                u.call(e);
                try {
                    a.call(e);
                } catch (e) {
                    return !0;
                }
                return e instanceof Set;
            } catch (e) {}
            return !1;
        })(t)
    ) {
        var ey = [];
        return (
            c &&
                c.call(t, function (e) {
                    ey.push(ea(e, t));
                }),
            Z("Set", u.call(t), ey, ei)
        );
    }
    if (
        (function (e) {
            if (!d || !e || "object" != typeof e) return !1;
            try {
                d.call(e, d);
                try {
                    f.call(e, f);
                } catch (e) {
                    return !0;
                }
                return e instanceof WeakMap;
            } catch (e) {}
            return !1;
        })(t)
    )
        return J("WeakMap");
    if (
        (function (e) {
            if (!f || !e || "object" != typeof e) return !1;
            try {
                f.call(e, f);
                try {
                    d.call(e, d);
                } catch (e) {
                    return !0;
                }
                return e instanceof WeakSet;
            } catch (e) {}
            return !1;
        })(t)
    )
        return J("WeakSet");
    if (
        (function (e) {
            if (!h || !e || "object" != typeof e) return !1;
            try {
                return (h.call(e), !0);
            } catch (e) {}
            return !1;
        })(t)
    )
        return J("WeakRef");
    if ("[object Number]" === G((m = t)) && U(m)) return X(ea(Number(t)));
    if (
        (function (e) {
            if (!e || "object" != typeof e || !S) return !1;
            try {
                return (S.call(e), !0);
            } catch (e) {}
            return !1;
        })(t)
    )
        return X(ea(S.call(t)));
    if ("[object Boolean]" === G((_ = t)) && U(_)) return X(p.call(t));
    if ("[object String]" === G((E = t)) && U(E)) return X(ea(String(t)));
    if ("u" > typeof window && t === window) return "{ [object Window] }";
    if (("u" > typeof globalThis && t === globalThis) || (void 0 !== r.g && t === r.g))
        return "{ [object globalThis] }";
    if (!("[object Date]" === G((P = t)) && U(P)) && !W(t)) {
        var ev = ee(t, ea),
            eb = I ? I(t) === Object.prototype : t instanceof Object || t.constructor === Object,
            e_ = t instanceof Object ? "" : "null prototype",
            ew = !eb && R && Object(t) === t && R in t ? v.call(G(t), 8, -1) : e_ ? "Object" : "",
            eE =
                (eb || "function" != typeof t.constructor ? "" : t.constructor.name ? t.constructor.name + " " : "") +
                (ew || e_ ? "[" + T.call(x.call([], ew || [], e_ || []), ": ") + "] " : "");
        return 0 === ev.length ? eE + "{}" : ei ? eE + "{" + Q(ev, ei) + "}" : eE + "{ " + T.call(ev, ", ") + " }";
    }
    return String(t);
};
var z =
    Object.prototype.hasOwnProperty ||
    function (e) {
        return e in this;
    };
function K(e, t) {
    return z.call(e, t);
}
function G(e) {
    return m.call(e);
}
function Y(e, t) {
    if (e.indexOf) return e.indexOf(t);
    for (var r = 0, n = e.length; r < n; r++) if (e[r] === t) return r;
    return -1;
}
function q(e) {
    var t = e.charCodeAt(0),
        r = { 8: "b", 9: "t", 10: "n", 12: "f", 13: "r" }[t];
    return r ? "\\" + r : "\\x" + (t < 16 ? "0" : "") + _.call(t.toString(16));
}
function X(e) {
    return "Object(" + e + ")";
}
function J(e) {
    return e + " { ? }";
}
function Z(e, t, r, n) {
    return e + " (" + t + ") {" + (n ? Q(r, n) : T.call(r, ", ")) + "}";
}
function Q(e, t) {
    if (0 === e.length) return "";
    var r = "\n" + t.prev + t.base;
    return r + T.call(e, "," + r) + "\n" + t.prev;
}
function ee(e, t) {
    var r,
        n = $(e),
        i = [];
    if (n) {
        i.length = e.length;
        for (var a = 0; a < e.length; a++) i[a] = K(e, a) ? t(e[a], e) : "";
    }
    var o = "function" == typeof k ? k(e) : [];
    if (M) {
        r = {};
        for (var s = 0; s < o.length; s++) r["$" + o[s]] = o[s];
    }
    for (var l in e)
        if (K(e, l) && (!n || String(Number(l)) !== l || !(l < e.length)))
            if (M && r["$" + l] instanceof Symbol) continue;
            else E.call(/[^\w$]/, l) ? i.push(t(l, e) + ": " + t(e[l], e)) : i.push(l + ": " + t(e[l], e));
    if ("function" == typeof k)
        for (var u = 0; u < o.length; u++) O.call(e, o[u]) && i.push("[" + t(o[u]) + "]: " + t(e[o[u]], e));
    return i;
}
