var n = r(404312),
    i = Object.prototype.hasOwnProperty,
    a = Array.isArray,
    o = (function () {
        for (var e = [], t = 0; t < 256; ++t) e.push("%" + ((t < 16 ? "0" : "") + t.toString(16)).toUpperCase());
        return e;
    })(),
    s = function (e) {
        for (; e.length > 1;) {
            var t = e.pop(),
                r = t.obj[t.prop];
            if (a(r)) {
                for (var n = [], i = 0; i < r.length; ++i) void 0 !== r[i] && n.push(r[i]);
                t.obj[t.prop] = n;
            }
        }
    },
    l = function (e, t) {
        for (var r = t && t.plainObjects ? { __proto__: null } : {}, n = 0; n < e.length; ++n)
            void 0 !== e[n] && (r[n] = e[n]);
        return r;
    };
e.exports = {
    arrayToObject: l,
    assign: function (e, t) {
        return Object.keys(t).reduce(function (e, r) {
            return ((e[r] = t[r]), e);
        }, e);
    },
    combine: function (e, t) {
        return [].concat(e, t);
    },
    compact: function (e) {
        for (var t = [{ obj: { o: e }, prop: "o" }], r = [], n = 0; n < t.length; ++n)
            for (var i = t[n], a = i.obj[i.prop], o = Object.keys(a), l = 0; l < o.length; ++l) {
                var u = o[l],
                    c = a[u];
                "object" == typeof c && null !== c && -1 === r.indexOf(c) && (t.push({ obj: a, prop: u }), r.push(c));
            }
        return (s(t), e);
    },
    decode: function (e, t, r) {
        var n = e.replace(/\+/g, " ");
        if ("iso-8859-1" === r) return n.replace(/%[0-9a-f]{2}/gi, unescape);
        try {
            return decodeURIComponent(n);
        } catch (e) {
            return n;
        }
    },
    encode: function (e, t, r, i, a) {
        if (0 === e.length) return e;
        var s = e;
        if (
            ("symbol" == typeof e ? (s = Symbol.prototype.toString.call(e)) : "string" != typeof e && (s = String(e)),
            "iso-8859-1" === r)
        )
            return escape(s).replace(/%u[0-9a-f]{4}/gi, function (e) {
                return "%26%23" + parseInt(e.slice(2), 16) + "%3B";
            });
        for (var l = "", u = 0; u < s.length; u += 1024) {
            for (var c = s.length >= 1024 ? s.slice(u, u + 1024) : s, d = [], f = 0; f < c.length; ++f) {
                var h = c.charCodeAt(f);
                if (
                    45 === h ||
                    46 === h ||
                    95 === h ||
                    126 === h ||
                    (h >= 48 && h <= 57) ||
                    (h >= 65 && h <= 90) ||
                    (h >= 97 && h <= 122) ||
                    (a === n.RFC1738 && (40 === h || 41 === h))
                ) {
                    d[d.length] = c.charAt(f);
                    continue;
                }
                if (h < 128) {
                    d[d.length] = o[h];
                    continue;
                }
                if (h < 2048) {
                    d[d.length] = o[192 | (h >> 6)] + o[128 | (63 & h)];
                    continue;
                }
                if (h < 55296 || h >= 57344) {
                    d[d.length] = o[224 | (h >> 12)] + o[128 | ((h >> 6) & 63)] + o[128 | (63 & h)];
                    continue;
                }
                ((f += 1),
                    (h = 65536 + (((1023 & h) << 10) | (1023 & c.charCodeAt(f)))),
                    (d[d.length] =
                        o[240 | (h >> 18)] + o[128 | ((h >> 12) & 63)] + o[128 | ((h >> 6) & 63)] + o[128 | (63 & h)]));
            }
            l += d.join("");
        }
        return l;
    },
    isBuffer: function (e) {
        return !!e && "object" == typeof e && !!(e.constructor && e.constructor.isBuffer && e.constructor.isBuffer(e));
    },
    isRegExp: function (e) {
        return "[object RegExp]" === Object.prototype.toString.call(e);
    },
    maybeMap: function (e, t) {
        if (a(e)) {
            for (var r = [], n = 0; n < e.length; n += 1) r.push(t(e[n]));
            return r;
        }
        return t(e);
    },
    merge: function e(t, r, n) {
        if (!r) return t;
        if ("object" != typeof r && "function" != typeof r) {
            if (a(t)) t.push(r);
            else {
                if (!t || "object" != typeof t) return [t, r];
                ((n && (n.plainObjects || n.allowPrototypes)) || !i.call(Object.prototype, r)) && (t[r] = !0);
            }
            return t;
        }
        if (!t || "object" != typeof t) return [t].concat(r);
        var o = t;
        return (a(t) && !a(r) && (o = l(t, n)), a(t) && a(r))
            ? (r.forEach(function (r, a) {
                  if (i.call(t, a)) {
                      var o = t[a];
                      o && "object" == typeof o && r && "object" == typeof r ? (t[a] = e(o, r, n)) : t.push(r);
                  } else t[a] = r;
              }),
              t)
            : Object.keys(r).reduce(function (t, a) {
                  var o = r[a];
                  return (i.call(t, a) ? (t[a] = e(t[a], o, n)) : (t[a] = o), t);
              }, o);
    },
};
