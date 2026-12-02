((e = r.nmd(e)),
    (function (n) {
        var i = t && !t.nodeType && t,
            a = e && !e.nodeType && e,
            o = "object" == typeof r.g && r.g;
        (o.global === o || o.window === o || o.self === o) && (n = o);
        var s,
            l,
            u = /^xn--/,
            c = /[^\x20-\x7E]/,
            d = /[\x2E\u3002\uFF0E\uFF61]/g,
            f = {
                overflow: "Overflow: input needs wider integers to process",
                "not-basic": "Illegal input >= 0x80 (not a basic code point)",
                "invalid-input": "Invalid input",
            },
            p = Math.floor,
            h = String.fromCharCode;
        function m(e) {
            throw RangeError(f[e]);
        }
        function g(e, t) {
            for (var r = e.length, n = []; r--;) n[r] = t(e[r]);
            return n;
        }
        function y(e, t) {
            var r = e.split("@"),
                n = "";
            return (
                r.length > 1 && ((n = r[0] + "@"), (e = r[1])), n + g((e = e.replace(d, ".")).split("."), t).join(".")
            );
        }
        function v(e) {
            for (var t, r, n = [], i = 0, a = e.length; i < a;)
                (t = e.charCodeAt(i++)) >= 55296 && t <= 56319 && i < a
                    ? (64512 & (r = e.charCodeAt(i++))) == 56320
                        ? n.push(((1023 & t) << 10) + (1023 & r) + 65536)
                        : (n.push(t), i--)
                    : n.push(t);
            return n;
        }
        function b(e) {
            return g(e, function (e) {
                var t = "";
                return (
                    e > 65535 && ((e -= 65536), (t += h(((e >>> 10) & 1023) | 55296)), (e = 56320 | (1023 & e))),
                    (t += h(e))
                );
            }).join("");
        }
        function w(e, t) {
            return e + 22 + 75 * (e < 26) - ((0 != t) << 5);
        }
        function _(e, t, r) {
            var n = 0;
            for (e = r ? p(e / 700) : e >> 1, e += p(e / t); e > 455; n += 36) e = p(e / 35);
            return p(n + (36 * e) / (e + 38));
        }
        function E(e) {
            var t,
                r,
                n,
                i,
                a,
                o,
                s,
                l,
                u,
                c,
                d,
                f = [],
                h = e.length,
                g = 0,
                y = 128,
                v = 72;
            for ((n = e.lastIndexOf("-")) < 0 && (n = 0), i = 0; i < n; ++i)
                (e.charCodeAt(i) >= 128 && m("not-basic"), f.push(e.charCodeAt(i)));
            for (a = n > 0 ? n + 1 : 0; a < h;) {
                for (
                    o = g, s = 1, l = 36;
                    a >= h && m("invalid-input"),
                        ((u =
                            (t = e.charCodeAt(a++)) - 48 < 10
                                ? t - 22
                                : t - 65 < 26
                                  ? t - 65
                                  : t - 97 < 26
                                    ? t - 97
                                    : 36) >= 36 ||
                            u > p((0x7fffffff - g) / s)) &&
                            m("overflow"),
                        (g += u * s),
                        !(u < (c = l <= v ? 1 : l >= v + 26 ? 26 : l - v));
                    l += 36
                ) {
                    (s > p(0x7fffffff / (d = 36 - c)) && m("overflow"), (s *= d));
                }
                ((v = _(g - o, (r = f.length + 1), 0 == o)),
                    p(g / r) > 0x7fffffff - y && m("overflow"),
                    (y += p(g / r)),
                    (g %= r),
                    f.splice(g++, 0, y));
            }
            return b(f);
        }
        function C(e) {
            var t,
                r,
                n,
                i,
                a,
                o,
                s,
                l,
                u,
                c,
                d,
                f,
                g,
                y,
                b,
                E = [];
            for (f = (e = v(e)).length, t = 128, r = 0, a = 72, o = 0; o < f; ++o) (d = e[o]) < 128 && E.push(h(d));
            for (n = i = E.length, i && E.push("-"); n < f;) {
                for (s = 0x7fffffff, o = 0; o < f; ++o) (d = e[o]) >= t && d < s && (s = d);
                for (
                    s - t > p((0x7fffffff - r) / (g = n + 1)) && m("overflow"), r += (s - t) * g, t = s, o = 0;
                    o < f;
                    ++o
                )
                    if (((d = e[o]) < t && ++r > 0x7fffffff && m("overflow"), d == t)) {
                        for (l = r, u = 36; !(l < (c = u <= a ? 1 : u >= a + 26 ? 26 : u - a)); u += 36)
                            ((b = l - c), (y = 36 - c), E.push(h(w(c + (b % y), 0))), (l = p(b / y)));
                        (E.push(h(w(l, 0))), (a = _(r, g, n == i)), (r = 0), ++n);
                    }
                (++r, ++t);
            }
            return E.join("");
        }
        if (
            ((s = {
                version: "1.4.1",
                ucs2: { decode: v, encode: b },
                decode: E,
                encode: C,
                toASCII: function (e) {
                    return y(e, function (e) {
                        return c.test(e) ? "xn--" + C(e) : e;
                    });
                },
                toUnicode: function (e) {
                    return y(e, function (e) {
                        return u.test(e) ? E(e.slice(4).toLowerCase()) : e;
                    });
                },
            }),
            "function" == typeof define && "object" == typeof define.amd && define.amd)
        )
            define("punycode", function () {
                return s;
            });
        else if (i && a)
            if (e.exports == i) a.exports = s;
            else for (l in s) s.hasOwnProperty(l) && (i[l] = s[l]);
        else n.punycode = s;
    })(this));
