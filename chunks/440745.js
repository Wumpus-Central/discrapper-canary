!(function (t) {
    var r,
        n,
        i,
        a = /^\s+/,
        o = /\s+$/,
        s = 0,
        l = t.round,
        u = t.min,
        c = t.max,
        d = t.random;
    function f(e, r) {
        if (((r = r || {}), (e = e || "") instanceof f)) return e;
        if (!(this instanceof f)) return new f(e, r);
        var n,
            i,
            d,
            p,
            h,
            m,
            g,
            y,
            v,
            b,
            w,
            _,
            E,
            C,
            x,
            T,
            S,
            P,
            M,
            k,
            R =
                ((i = { r: 0, g: 0, b: 0 }),
                (d = 1),
                (p = null),
                (h = null),
                (m = null),
                (g = !1),
                (y = !1),
                "string" == typeof (n = e) &&
                    (n = (function (e) {
                        e = e.replace(a, "").replace(o, "").toLowerCase();
                        var t,
                            r = !1;
                        if (A[e]) ((e = A[e]), (r = !0));
                        else if ("transparent" == e) return { r: 0, g: 0, b: 0, a: 0, format: "name" };
                        return (t = B.rgb.exec(e))
                            ? { r: t[1], g: t[2], b: t[3] }
                            : (t = B.rgba.exec(e))
                              ? { r: t[1], g: t[2], b: t[3], a: t[4] }
                              : (t = B.hsl.exec(e))
                                ? { h: t[1], s: t[2], l: t[3] }
                                : (t = B.hsla.exec(e))
                                  ? { h: t[1], s: t[2], l: t[3], a: t[4] }
                                  : (t = B.hsv.exec(e))
                                    ? { h: t[1], s: t[2], v: t[3] }
                                    : (t = B.hsva.exec(e))
                                      ? { h: t[1], s: t[2], v: t[3], a: t[4] }
                                      : (t = B.hex8.exec(e))
                                        ? {
                                              r: N(t[1]),
                                              g: N(t[2]),
                                              b: N(t[3]),
                                              a: N(t[4]) / 255,
                                              format: r ? "name" : "hex8",
                                          }
                                        : (t = B.hex6.exec(e))
                                          ? { r: N(t[1]), g: N(t[2]), b: N(t[3]), format: r ? "name" : "hex" }
                                          : (t = B.hex4.exec(e))
                                            ? {
                                                  r: N(t[1] + "" + t[1]),
                                                  g: N(t[2] + "" + t[2]),
                                                  b: N(t[3] + "" + t[3]),
                                                  a: N(t[4] + "" + t[4]) / 255,
                                                  format: r ? "name" : "hex8",
                                              }
                                            : !!(t = B.hex3.exec(e)) && {
                                                  r: N(t[1] + "" + t[1]),
                                                  g: N(t[2] + "" + t[2]),
                                                  b: N(t[3] + "" + t[3]),
                                                  format: r ? "name" : "hex",
                                              };
                    })(n)),
                "object" == typeof n &&
                    ($(n.r) && $(n.g) && $(n.b)
                        ? ((v = n.r),
                          (b = n.g),
                          (w = n.b),
                          (i = { r: 255 * I(v, 255), g: 255 * I(b, 255), b: 255 * I(w, 255) }),
                          (g = !0),
                          (y = "%" === String(n.r).substr(-1) ? "prgb" : "rgb"))
                        : $(n.h) && $(n.s) && $(n.v)
                          ? ((p = F(n.s)),
                            (h = F(n.v)),
                            (_ = n.h),
                            (E = p),
                            (C = h),
                            (_ = 6 * I(_, 360)),
                            (E = I(E, 100)),
                            (C = I(C, 100)),
                            (x = t.floor(_)),
                            (T = _ - x),
                            (S = C * (1 - E)),
                            (P = C * (1 - T * E)),
                            (M = C * (1 - (1 - T) * E)),
                            (i = {
                                r: 255 * [C, P, S, S, M, C][(k = x % 6)],
                                g: 255 * [M, C, C, P, S, S][k],
                                b: 255 * [S, S, M, C, C, P][k],
                            }),
                            (g = !0),
                            (y = "hsv"))
                          : $(n.h) &&
                            $(n.s) &&
                            $(n.l) &&
                            ((p = F(n.s)),
                            (m = F(n.l)),
                            (i = (function (e, t, r) {
                                var n, i, a;
                                function o(e, t, r) {
                                    return (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6)
                                        ? e + (t - e) * 6 * r
                                        : r < 0.5
                                          ? t
                                          : r < 2 / 3
                                            ? e + (t - e) * (2 / 3 - r) * 6
                                            : e;
                                }
                                if (((e = I(e, 360)), (t = I(t, 100)), (r = I(r, 100)), 0 === t)) n = i = a = r;
                                else {
                                    var s = r < 0.5 ? r * (1 + t) : r + t - r * t,
                                        l = 2 * r - s;
                                    ((n = o(l, s, e + 1 / 3)), (i = o(l, s, e)), (a = o(l, s, e - 1 / 3)));
                                }
                                return { r: 255 * n, g: 255 * i, b: 255 * a };
                            })(n.h, p, m)),
                            (g = !0),
                            (y = "hsl")),
                    n.hasOwnProperty("a") && (d = n.a)),
                (d = O(d)),
                {
                    ok: g,
                    format: n.format || y,
                    r: u(255, c(i.r, 0)),
                    g: u(255, c(i.g, 0)),
                    b: u(255, c(i.b, 0)),
                    a: d,
                });
        ((this._originalInput = e),
            (this._r = R.r),
            (this._g = R.g),
            (this._b = R.b),
            (this._a = R.a),
            (this._roundA = l(100 * this._a) / 100),
            (this._format = r.format || R.format),
            (this._gradientType = r.gradientType),
            this._r < 1 && (this._r = l(this._r)),
            this._g < 1 && (this._g = l(this._g)),
            this._b < 1 && (this._b = l(this._b)),
            (this._ok = R.ok),
            (this._tc_id = s++));
    }
    function p(e, t, r) {
        e = I(e, 255);
        var n,
            i,
            a = c(e, (t = I(t, 255)), (r = I(r, 255))),
            o = u(e, t, r),
            s = (a + o) / 2;
        if (a == o) n = i = 0;
        else {
            var l = a - o;
            switch (((i = s > 0.5 ? l / (2 - a - o) : l / (a + o)), a)) {
                case e:
                    n = (t - r) / l + 6 * (t < r);
                    break;
                case t:
                    n = (r - e) / l + 2;
                    break;
                case r:
                    n = (e - t) / l + 4;
            }
            n /= 6;
        }
        return { h: n, s: i, l: s };
    }
    function h(e, t, r) {
        e = I(e, 255);
        var n,
            i = c(e, (t = I(t, 255)), (r = I(r, 255))),
            a = u(e, t, r),
            o = i - a;
        if (i == a) n = 0;
        else {
            switch (i) {
                case e:
                    n = (t - r) / o + 6 * (t < r);
                    break;
                case t:
                    n = (r - e) / o + 2;
                    break;
                case r:
                    n = (e - t) / o + 4;
            }
            n /= 6;
        }
        return { h: n, s: 0 === i ? 0 : o / i, v: i };
    }
    function m(e, t, r, n) {
        var i = [L(l(e).toString(16)), L(l(t).toString(16)), L(l(r).toString(16))];
        return n &&
            i[0].charAt(0) == i[0].charAt(1) &&
            i[1].charAt(0) == i[1].charAt(1) &&
            i[2].charAt(0) == i[2].charAt(1)
            ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
            : i.join("");
    }
    function g(e, t, r, n) {
        return [L(j(n)), L(l(e).toString(16)), L(l(t).toString(16)), L(l(r).toString(16))].join("");
    }
    function y(e, t) {
        t = 0 === t ? 0 : t || 10;
        var r = f(e).toHsl();
        return ((r.s -= t / 100), (r.s = D(r.s)), f(r));
    }
    function v(e, t) {
        t = 0 === t ? 0 : t || 10;
        var r = f(e).toHsl();
        return ((r.s += t / 100), (r.s = D(r.s)), f(r));
    }
    function b(e) {
        return f(e).desaturate(100);
    }
    function w(e, t) {
        t = 0 === t ? 0 : t || 10;
        var r = f(e).toHsl();
        return ((r.l += t / 100), (r.l = D(r.l)), f(r));
    }
    function _(e, t) {
        t = 0 === t ? 0 : t || 10;
        var r = f(e).toRgb();
        return (
            (r.r = c(0, u(255, r.r - l(-((t / 100) * 255))))),
            (r.g = c(0, u(255, r.g - l(-((t / 100) * 255))))),
            (r.b = c(0, u(255, r.b - l(-((t / 100) * 255))))),
            f(r)
        );
    }
    function E(e, t) {
        t = 0 === t ? 0 : t || 10;
        var r = f(e).toHsl();
        return ((r.l -= t / 100), (r.l = D(r.l)), f(r));
    }
    function C(e, t) {
        var r = f(e).toHsl(),
            n = (r.h + t) % 360;
        return ((r.h = n < 0 ? 360 + n : n), f(r));
    }
    function x(e) {
        var t = f(e).toHsl();
        return ((t.h = (t.h + 180) % 360), f(t));
    }
    function T(e) {
        var t = f(e).toHsl(),
            r = t.h;
        return [f(e), f({ h: (r + 120) % 360, s: t.s, l: t.l }), f({ h: (r + 240) % 360, s: t.s, l: t.l })];
    }
    function S(e) {
        var t = f(e).toHsl(),
            r = t.h;
        return [
            f(e),
            f({ h: (r + 90) % 360, s: t.s, l: t.l }),
            f({ h: (r + 180) % 360, s: t.s, l: t.l }),
            f({ h: (r + 270) % 360, s: t.s, l: t.l }),
        ];
    }
    function P(e) {
        var t = f(e).toHsl(),
            r = t.h;
        return [f(e), f({ h: (r + 72) % 360, s: t.s, l: t.l }), f({ h: (r + 216) % 360, s: t.s, l: t.l })];
    }
    function M(e, t, r) {
        ((t = t || 6), (r = r || 30));
        var n = f(e).toHsl(),
            i = 360 / r,
            a = [f(e)];
        for (n.h = (n.h - ((i * t) >> 1) + 720) % 360; --t;) ((n.h = (n.h + i) % 360), a.push(f(n)));
        return a;
    }
    function k(e, t) {
        t = t || 6;
        for (var r = f(e).toHsv(), n = r.h, i = r.s, a = r.v, o = [], s = 1 / t; t--;)
            (o.push(f({ h: n, s: i, v: a })), (a = (a + s) % 1));
        return o;
    }
    ((f.prototype = {
        isDark: function () {
            return 128 > this.getBrightness();
        },
        isLight: function () {
            return !this.isDark();
        },
        isValid: function () {
            return this._ok;
        },
        getOriginalInput: function () {
            return this._originalInput;
        },
        getFormat: function () {
            return this._format;
        },
        getAlpha: function () {
            return this._a;
        },
        getBrightness: function () {
            var e = this.toRgb();
            return (299 * e.r + 587 * e.g + 114 * e.b) / 1e3;
        },
        getLuminance: function () {
            var e,
                r,
                n,
                i,
                a = this.toRgb();
            return (
                (e = a.r / 255),
                (r = a.g / 255),
                (n = a.b / 255),
                (i = e <= 0.03928 ? e / 12.92 : t.pow((e + 0.055) / 1.055, 2.4)),
                0.2126 * i +
                    0.7152 * (r <= 0.03928 ? r / 12.92 : t.pow((r + 0.055) / 1.055, 2.4)) +
                    0.0722 * (n <= 0.03928 ? n / 12.92 : t.pow((n + 0.055) / 1.055, 2.4))
            );
        },
        setAlpha: function (e) {
            return ((this._a = O(e)), (this._roundA = l(100 * this._a) / 100), this);
        },
        toHsv: function () {
            var e = h(this._r, this._g, this._b);
            return { h: 360 * e.h, s: e.s, v: e.v, a: this._a };
        },
        toHsvString: function () {
            var e = h(this._r, this._g, this._b),
                t = l(360 * e.h),
                r = l(100 * e.s),
                n = l(100 * e.v);
            return 1 == this._a
                ? "hsv(" + t + ", " + r + "%, " + n + "%)"
                : "hsva(" + t + ", " + r + "%, " + n + "%, " + this._roundA + ")";
        },
        toHsl: function () {
            var e = p(this._r, this._g, this._b);
            return { h: 360 * e.h, s: e.s, l: e.l, a: this._a };
        },
        toHslString: function () {
            var e = p(this._r, this._g, this._b),
                t = l(360 * e.h),
                r = l(100 * e.s),
                n = l(100 * e.l);
            return 1 == this._a
                ? "hsl(" + t + ", " + r + "%, " + n + "%)"
                : "hsla(" + t + ", " + r + "%, " + n + "%, " + this._roundA + ")";
        },
        toHex: function (e) {
            return m(this._r, this._g, this._b, e);
        },
        toHexString: function (e) {
            return "#" + this.toHex(e);
        },
        toHex8: function (e) {
            var t, r, n, i, a, o;
            return (
                (t = this._r),
                (r = this._g),
                (n = this._b),
                (i = this._a),
                (a = e),
                (o = [L(l(t).toString(16)), L(l(r).toString(16)), L(l(n).toString(16)), L(j(i))]),
                a &&
                o[0].charAt(0) == o[0].charAt(1) &&
                o[1].charAt(0) == o[1].charAt(1) &&
                o[2].charAt(0) == o[2].charAt(1) &&
                o[3].charAt(0) == o[3].charAt(1)
                    ? o[0].charAt(0) + o[1].charAt(0) + o[2].charAt(0) + o[3].charAt(0)
                    : o.join("")
            );
        },
        toHex8String: function (e) {
            return "#" + this.toHex8(e);
        },
        toRgb: function () {
            return { r: l(this._r), g: l(this._g), b: l(this._b), a: this._a };
        },
        toRgbString: function () {
            return 1 == this._a
                ? "rgb(" + l(this._r) + ", " + l(this._g) + ", " + l(this._b) + ")"
                : "rgba(" + l(this._r) + ", " + l(this._g) + ", " + l(this._b) + ", " + this._roundA + ")";
        },
        toPercentageRgb: function () {
            return {
                r: l(100 * I(this._r, 255)) + "%",
                g: l(100 * I(this._g, 255)) + "%",
                b: l(100 * I(this._b, 255)) + "%",
                a: this._a,
            };
        },
        toPercentageRgbString: function () {
            return 1 == this._a
                ? "rgb(" +
                      l(100 * I(this._r, 255)) +
                      "%, " +
                      l(100 * I(this._g, 255)) +
                      "%, " +
                      l(100 * I(this._b, 255)) +
                      "%)"
                : "rgba(" +
                      l(100 * I(this._r, 255)) +
                      "%, " +
                      l(100 * I(this._g, 255)) +
                      "%, " +
                      l(100 * I(this._b, 255)) +
                      "%, " +
                      this._roundA +
                      ")";
        },
        toName: function () {
            return 0 === this._a ? "transparent" : !(this._a < 1) && (R[m(this._r, this._g, this._b, !0)] || !1);
        },
        toFilter: function (e) {
            var t = "#" + g(this._r, this._g, this._b, this._a),
                r = t,
                n = this._gradientType ? "GradientType = 1, " : "";
            if (e) {
                var i = f(e);
                r = "#" + g(i._r, i._g, i._b, i._a);
            }
            return "progid:DXImageTransform.Microsoft.gradient(" + n + "startColorstr=" + t + ",endColorstr=" + r + ")";
        },
        toString: function (e) {
            var t = !!e;
            e = e || this._format;
            var r = !1,
                n = this._a < 1 && this._a >= 0;
            return !t &&
                n &&
                ("hex" === e || "hex6" === e || "hex3" === e || "hex4" === e || "hex8" === e || "name" === e)
                ? "name" === e && 0 === this._a
                    ? this.toName()
                    : this.toRgbString()
                : ("rgb" === e && (r = this.toRgbString()),
                  "prgb" === e && (r = this.toPercentageRgbString()),
                  ("hex" === e || "hex6" === e) && (r = this.toHexString()),
                  "hex3" === e && (r = this.toHexString(!0)),
                  "hex4" === e && (r = this.toHex8String(!0)),
                  "hex8" === e && (r = this.toHex8String()),
                  "name" === e && (r = this.toName()),
                  "hsl" === e && (r = this.toHslString()),
                  "hsv" === e && (r = this.toHsvString()),
                  r || this.toHexString());
        },
        clone: function () {
            return f(this.toString());
        },
        _applyModification: function (e, t) {
            var r = e.apply(null, [this].concat([].slice.call(t)));
            return ((this._r = r._r), (this._g = r._g), (this._b = r._b), this.setAlpha(r._a), this);
        },
        lighten: function () {
            return this._applyModification(w, arguments);
        },
        brighten: function () {
            return this._applyModification(_, arguments);
        },
        darken: function () {
            return this._applyModification(E, arguments);
        },
        desaturate: function () {
            return this._applyModification(y, arguments);
        },
        saturate: function () {
            return this._applyModification(v, arguments);
        },
        greyscale: function () {
            return this._applyModification(b, arguments);
        },
        spin: function () {
            return this._applyModification(C, arguments);
        },
        _applyCombination: function (e, t) {
            return e.apply(null, [this].concat([].slice.call(t)));
        },
        analogous: function () {
            return this._applyCombination(M, arguments);
        },
        complement: function () {
            return this._applyCombination(x, arguments);
        },
        monochromatic: function () {
            return this._applyCombination(k, arguments);
        },
        splitcomplement: function () {
            return this._applyCombination(P, arguments);
        },
        triad: function () {
            return this._applyCombination(T, arguments);
        },
        tetrad: function () {
            return this._applyCombination(S, arguments);
        },
    }),
        (f.fromRatio = function (e, t) {
            if ("object" == typeof e) {
                var r = {};
                for (var n in e) e.hasOwnProperty(n) && ("a" === n ? (r[n] = e[n]) : (r[n] = F(e[n])));
                e = r;
            }
            return f(e, t);
        }),
        (f.equals = function (e, t) {
            return !!e && !!t && f(e).toRgbString() == f(t).toRgbString();
        }),
        (f.random = function () {
            return f.fromRatio({ r: d(), g: d(), b: d() });
        }),
        (f.mix = function (e, t, r) {
            r = 0 === r ? 0 : r || 50;
            var n = f(e).toRgb(),
                i = f(t).toRgb(),
                a = r / 100;
            return f({
                r: (i.r - n.r) * a + n.r,
                g: (i.g - n.g) * a + n.g,
                b: (i.b - n.b) * a + n.b,
                a: (i.a - n.a) * a + n.a,
            });
        }),
        (f.readability = function (e, r) {
            var n = f(e),
                i = f(r);
            return (
                (t.max(n.getLuminance(), i.getLuminance()) + 0.05) / (t.min(n.getLuminance(), i.getLuminance()) + 0.05)
            );
        }),
        (f.isReadable = function (e, t, r) {
            var n,
                i,
                a,
                o,
                s,
                l = f.readability(e, t);
            switch (
                ((s = !1),
                ((i = ((n = (n = r) || { level: "AA", size: "small" }).level || "AA").toUpperCase()),
                (a = (n.size || "small").toLowerCase()),
                "AA" !== i && "AAA" !== i && (i = "AA"),
                "small" !== a && "large" !== a && (a = "small"),
                (o = { level: i, size: a })).level + o.size)
            ) {
                case "AAsmall":
                case "AAAlarge":
                    s = l >= 4.5;
                    break;
                case "AAlarge":
                    s = l >= 3;
                    break;
                case "AAAsmall":
                    s = l >= 7;
            }
            return s;
        }),
        (f.mostReadable = function (e, t, r) {
            var n,
                i,
                a,
                o,
                s = null,
                l = 0;
            ((i = (r = r || {}).includeFallbackColors), (a = r.level), (o = r.size));
            for (var u = 0; u < t.length; u++) (n = f.readability(e, t[u])) > l && ((l = n), (s = f(t[u])));
            return f.isReadable(e, s, { level: a, size: o }) || !i
                ? s
                : ((r.includeFallbackColors = !1), f.mostReadable(e, ["#fff", "#000"], r));
        }));
    var A = (f.names = {
            aliceblue: "f0f8ff",
            antiquewhite: "faebd7",
            aqua: "0ff",
            aquamarine: "7fffd4",
            azure: "f0ffff",
            beige: "f5f5dc",
            bisque: "ffe4c4",
            black: "000",
            blanchedalmond: "ffebcd",
            blue: "00f",
            blueviolet: "8a2be2",
            brown: "a52a2a",
            burlywood: "deb887",
            burntsienna: "ea7e5d",
            cadetblue: "5f9ea0",
            chartreuse: "7fff00",
            chocolate: "d2691e",
            coral: "ff7f50",
            cornflowerblue: "6495ed",
            cornsilk: "fff8dc",
            crimson: "dc143c",
            cyan: "0ff",
            darkblue: "00008b",
            darkcyan: "008b8b",
            darkgoldenrod: "b8860b",
            darkgray: "a9a9a9",
            darkgreen: "006400",
            darkgrey: "a9a9a9",
            darkkhaki: "bdb76b",
            darkmagenta: "8b008b",
            darkolivegreen: "556b2f",
            darkorange: "ff8c00",
            darkorchid: "9932cc",
            darkred: "8b0000",
            darksalmon: "e9967a",
            darkseagreen: "8fbc8f",
            darkslateblue: "483d8b",
            darkslategray: "2f4f4f",
            darkslategrey: "2f4f4f",
            darkturquoise: "00ced1",
            darkviolet: "9400d3",
            deeppink: "ff1493",
            deepskyblue: "00bfff",
            dimgray: "696969",
            dimgrey: "696969",
            dodgerblue: "1e90ff",
            firebrick: "b22222",
            floralwhite: "fffaf0",
            forestgreen: "228b22",
            fuchsia: "f0f",
            gainsboro: "dcdcdc",
            ghostwhite: "f8f8ff",
            gold: "ffd700",
            goldenrod: "daa520",
            gray: "808080",
            green: "008000",
            greenyellow: "adff2f",
            grey: "808080",
            honeydew: "f0fff0",
            hotpink: "ff69b4",
            indianred: "cd5c5c",
            indigo: "4b0082",
            ivory: "fffff0",
            khaki: "f0e68c",
            lavender: "e6e6fa",
            lavenderblush: "fff0f5",
            lawngreen: "7cfc00",
            lemonchiffon: "fffacd",
            lightblue: "add8e6",
            lightcoral: "f08080",
            lightcyan: "e0ffff",
            lightgoldenrodyellow: "fafad2",
            lightgray: "d3d3d3",
            lightgreen: "90ee90",
            lightgrey: "d3d3d3",
            lightpink: "ffb6c1",
            lightsalmon: "ffa07a",
            lightseagreen: "20b2aa",
            lightskyblue: "87cefa",
            lightslategray: "789",
            lightslategrey: "789",
            lightsteelblue: "b0c4de",
            lightyellow: "ffffe0",
            lime: "0f0",
            limegreen: "32cd32",
            linen: "faf0e6",
            magenta: "f0f",
            maroon: "800000",
            mediumaquamarine: "66cdaa",
            mediumblue: "0000cd",
            mediumorchid: "ba55d3",
            mediumpurple: "9370db",
            mediumseagreen: "3cb371",
            mediumslateblue: "7b68ee",
            mediumspringgreen: "00fa9a",
            mediumturquoise: "48d1cc",
            mediumvioletred: "c71585",
            midnightblue: "191970",
            mintcream: "f5fffa",
            mistyrose: "ffe4e1",
            moccasin: "ffe4b5",
            navajowhite: "ffdead",
            navy: "000080",
            oldlace: "fdf5e6",
            olive: "808000",
            olivedrab: "6b8e23",
            orange: "ffa500",
            orangered: "ff4500",
            orchid: "da70d6",
            palegoldenrod: "eee8aa",
            palegreen: "98fb98",
            paleturquoise: "afeeee",
            palevioletred: "db7093",
            papayawhip: "ffefd5",
            peachpuff: "ffdab9",
            peru: "cd853f",
            pink: "ffc0cb",
            plum: "dda0dd",
            powderblue: "b0e0e6",
            purple: "800080",
            rebeccapurple: "663399",
            red: "f00",
            rosybrown: "bc8f8f",
            royalblue: "4169e1",
            saddlebrown: "8b4513",
            salmon: "fa8072",
            sandybrown: "f4a460",
            seagreen: "2e8b57",
            seashell: "fff5ee",
            sienna: "a0522d",
            silver: "c0c0c0",
            skyblue: "87ceeb",
            slateblue: "6a5acd",
            slategray: "708090",
            slategrey: "708090",
            snow: "fffafa",
            springgreen: "00ff7f",
            steelblue: "4682b4",
            tan: "d2b48c",
            teal: "008080",
            thistle: "d8bfd8",
            tomato: "ff6347",
            turquoise: "40e0d0",
            violet: "ee82ee",
            wheat: "f5deb3",
            white: "fff",
            whitesmoke: "f5f5f5",
            yellow: "ff0",
            yellowgreen: "9acd32",
        }),
        R = (f.hexNames = (function (e) {
            var t = {};
            for (var r in e) e.hasOwnProperty(r) && (t[e[r]] = r);
            return t;
        })(A));
    function O(e) {
        return ((isNaN((e = parseFloat(e))) || e < 0 || e > 1) && (e = 1), e);
    }
    function I(e, r) {
        "string" == typeof (n = e) && -1 != n.indexOf(".") && 1 === parseFloat(n) && (e = "100%");
        var n,
            i,
            a = "string" == typeof (i = e) && -1 != i.indexOf("%");
        return ((e = u(r, c(0, parseFloat(e)))), a && (e = parseInt(e * r, 10) / 100), 1e-6 > t.abs(e - r))
            ? 1
            : (e % r) / parseFloat(r);
    }
    function D(e) {
        return u(1, c(0, e));
    }
    function N(e) {
        return parseInt(e, 16);
    }
    function L(e) {
        return 1 == e.length ? "0" + e : "" + e;
    }
    function F(e) {
        return (e <= 1 && (e = 100 * e + "%"), e);
    }
    function j(e) {
        return t.round(255 * parseFloat(e)).toString(16);
    }
    var B =
        ((n =
            "[\\s|\\(]+(" +
            (r = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)") +
            ")[,|\\s]+(" +
            r +
            ")[,|\\s]+(" +
            r +
            ")\\s*\\)?"),
        (i = "[\\s|\\(]+(" + r + ")[,|\\s]+(" + r + ")[,|\\s]+(" + r + ")[,|\\s]+(" + r + ")\\s*\\)?"),
        {
            CSS_UNIT: new RegExp(r),
            rgb: RegExp("rgb" + n),
            rgba: RegExp("rgba" + i),
            hsl: RegExp("hsl" + n),
            hsla: RegExp("hsla" + i),
            hsv: RegExp("hsv" + n),
            hsva: RegExp("hsva" + i),
            hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
            hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
            hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
            hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
        });
    function $(e) {
        return !!B.CSS_UNIT.exec(e);
    }
    e.exports
        ? (e.exports = f)
        : "function" == typeof define && define.amd
          ? define(function () {
                return f;
            })
          : (window.tinycolor = f);
})(Math);
