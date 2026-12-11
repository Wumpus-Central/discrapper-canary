e = r.nmd(e);
var n = (function () {
    "use strict";
    var e = u(0x20000000000000),
        t = "0123456789abcdefghijklmnopqrstuvwxyz",
        r = "function" == typeof BigInt;
    function i(e, t, r, n) {
        return void 0 === e ? i[0] : void 0 !== t && (10 != +t || r) ? j(e, t, r, n) : W(e);
    }
    function a(e, t) {
        ((this.value = e), (this.sign = t), (this.isSmall = !1));
    }
    function o(e) {
        ((this.value = e), (this.sign = e < 0), (this.isSmall = !0));
    }
    function s(e) {
        this.value = e;
    }
    function l(e) {
        return -0x20000000000000 < e && e < 0x20000000000000;
    }
    function u(e) {
        return e < 1e7
            ? [e]
            : e < 1e14
              ? [e % 1e7, Math.floor(e / 1e7)]
              : [e % 1e7, Math.floor(e / 1e7) % 1e7, Math.floor(e / 1e14)];
    }
    function c(t) {
        d(t);
        var r = t.length;
        if (r < 4 && 0 > P(t, e))
            switch (r) {
                case 0:
                    return 0;
                case 1:
                    return t[0];
                case 2:
                    return t[0] + 1e7 * t[1];
                default:
                    return t[0] + (t[1] + 1e7 * t[2]) * 1e7;
            }
        return t;
    }
    function d(e) {
        for (var t = e.length; 0 === e[--t];);
        e.length = t + 1;
    }
    function f(e) {
        for (var t = Array(e), r = -1; ++r < e;) t[r] = 0;
        return t;
    }
    function h(e) {
        return e > 0 ? Math.floor(e) : Math.ceil(e);
    }
    function p(e, t) {
        var r,
            n,
            i = e.length,
            a = t.length,
            o = Array(i),
            s = 0;
        for (n = 0; n < a; n++) ((s = +((r = e[n] + t[n] + s) >= 1e7)), (o[n] = r - 1e7 * s));
        for (; n < i;) ((s = +(1e7 === (r = e[n] + s))), (o[n++] = r - 1e7 * s));
        return (s > 0 && o.push(s), o);
    }
    function m(e, t) {
        return e.length >= t.length ? p(e, t) : p(t, e);
    }
    function g(e, t) {
        var r,
            n,
            i = e.length,
            a = Array(i);
        for (n = 0; n < i; n++) ((t = Math.floor((r = e[n] - 1e7 + t) / 1e7)), (a[n] = r - 1e7 * t), (t += 1));
        for (; t > 0;) ((a[n++] = t % 1e7), (t = Math.floor(t / 1e7)));
        return a;
    }
    function y(e, t) {
        var r,
            n,
            i = e.length,
            a = t.length,
            o = Array(i),
            s = 0;
        for (r = 0; r < a; r++) ((n = e[r] - s - t[r]) < 0 ? ((n += 1e7), (s = 1)) : (s = 0), (o[r] = n));
        for (r = a; r < i; r++) {
            if ((n = e[r] - s) < 0) n += 1e7;
            else {
                o[r++] = n;
                break;
            }
            o[r] = n;
        }
        for (; r < i; r++) o[r] = e[r];
        return (d(o), o);
    }
    function v(e, t, r) {
        var n,
            i,
            s = e.length,
            l = Array(s),
            u = -t;
        for (n = 0; n < s; n++) ((u = Math.floor((i = e[n] + u) / 1e7)), (i %= 1e7), (l[n] = i < 0 ? i + 1e7 : i));
        return "number" == typeof (l = c(l)) ? (r && (l = -l), new o(l)) : new a(l, r);
    }
    function b(e, t) {
        var r,
            n,
            i,
            a,
            o = e.length,
            s = t.length,
            l = f(o + s);
        for (i = 0; i < o; ++i) {
            a = e[i];
            for (var u = 0; u < s; ++u)
                ((n = Math.floor((r = a * t[u] + l[i + u]) / 1e7)), (l[i + u] = r - 1e7 * n), (l[i + u + 1] += n));
        }
        return (d(l), l);
    }
    function _(e, t) {
        var r,
            n,
            i = e.length,
            a = Array(i),
            o = 0;
        for (n = 0; n < i; n++) ((o = Math.floor((r = e[n] * t + o) / 1e7)), (a[n] = r - 1e7 * o));
        for (; o > 0;) ((a[n++] = o % 1e7), (o = Math.floor(o / 1e7)));
        return a;
    }
    function w(e, t) {
        for (var r = []; t-- > 0;) r.push(0);
        return r.concat(e);
    }
    function E(e, t, r) {
        return e < 1e7 ? new a(_(t, e), r) : new a(b(t, u(e)), r);
    }
    function x(e) {
        var t,
            r,
            n,
            i,
            a = e.length,
            o = f(a + a);
        for (n = 0; n < a; n++) {
            r = 0 - (i = e[n]) * i;
            for (var s = n; s < a; s++)
                ((r = Math.floor((t = i * e[s] * 2 + o[n + s] + r) / 1e7)), (o[n + s] = t - 1e7 * r));
            o[n + a] = r;
        }
        return (d(o), o);
    }
    function T(e, t) {
        var r,
            n,
            i,
            a,
            o = e.length,
            s = f(o);
        for (i = 0, r = o - 1; r >= 0; --r) ((n = h((a = 1e7 * i + e[r]) / t)), (i = a - n * t), (s[r] = 0 | n));
        return [s, 0 | i];
    }
    function C(e, t) {
        var n,
            l,
            p = W(t);
        if (r) return [new s(e.value / p.value), new s(e.value % p.value)];
        var m = e.value,
            g = p.value;
        if (0 === g) throw Error("Cannot divide by zero");
        if (e.isSmall) return p.isSmall ? [new o(h(m / g)), new o(m % g)] : [i[0], e];
        if (p.isSmall) {
            if (1 === g) return [e, i[0]];
            if (-1 == g) return [e.negate(), i[0]];
            var v = Math.abs(g);
            if (v < 1e7) {
                n = c((l = T(m, v))[0]);
                var b = l[1];
                return (e.sign && (b = -b), "number" == typeof n)
                    ? (e.sign !== p.sign && (n = -n), [new o(n), new o(b)])
                    : [new a(n, e.sign !== p.sign), new o(b)];
            }
            g = u(v);
        }
        var w = P(m, g);
        if (-1 === w) return [i[0], e];
        if (0 === w) return [i[e.sign === p.sign ? 1 : -1], i[0]];
        n = (l =
            m.length + g.length <= 200
                ? (function (e, t) {
                      var r,
                          n,
                          i,
                          a,
                          o,
                          s,
                          l,
                          u = e.length,
                          d = t.length,
                          h = f(t.length),
                          p = t[d - 1],
                          m = Math.ceil(1e7 / (2 * p)),
                          g = _(e, m),
                          y = _(t, m);
                      for (g.length <= u && g.push(0), y.push(0), p = y[d - 1], n = u - d; n >= 0; n--) {
                          for (
                              r = 1e7 - 1,
                                  g[n + d] !== p && (r = Math.floor((1e7 * g[n + d] + g[n + d - 1]) / p)),
                                  i = 0,
                                  a = 0,
                                  s = y.length,
                                  o = 0;
                              o < s;
                              o++
                          )
                              ((i += r * y[o]),
                                  (l = Math.floor(i / 1e7)),
                                  (a += g[n + o] - (i - 1e7 * l)),
                                  (i = l),
                                  a < 0 ? ((g[n + o] = a + 1e7), (a = -1)) : ((g[n + o] = a), (a = 0)));
                          for (; 0 !== a;) {
                              for (r -= 1, i = 0, o = 0; o < s; o++)
                                  (i += g[n + o] - 1e7 + y[o]) < 0
                                      ? ((g[n + o] = i + 1e7), (i = 0))
                                      : ((g[n + o] = i), (i = 1));
                              a += i;
                          }
                          h[n] = r;
                      }
                      return ((g = T(g, m)[0]), [c(h), c(g)]);
                  })(m, g)
                : (function (e, t) {
                      for (var r, n, i, a, o, s = e.length, l = t.length, u = [], f = []; s;) {
                          if ((f.unshift(e[--s]), d(f), 0 > P(f, t))) {
                              u.push(0);
                              continue;
                          }
                          ((n = f.length),
                              (i = 1e7 * f[n - 1] + f[n - 2]),
                              (a = 1e7 * t[l - 1] + t[l - 2]),
                              n > l && (i = (i + 1) * 1e7),
                              (r = Math.ceil(i / a)));
                          do {
                              if (0 >= P((o = _(t, r)), f)) break;
                              r--;
                          } while (r);
                          (u.push(r), (f = y(f, o)));
                      }
                      return (u.reverse(), [c(u), c(f)]);
                  })(m, g))[0];
        var E = e.sign !== p.sign,
            x = l[1],
            C = e.sign;
        return (
            "number" == typeof n ? (E && (n = -n), (n = new o(n))) : (n = new a(n, E)),
            "number" == typeof x ? (C && (x = -x), (x = new o(x))) : (x = new a(x, C)),
            [n, x]
        );
    }
    function P(e, t) {
        if (e.length !== t.length) return e.length > t.length ? 1 : -1;
        for (var r = e.length - 1; r >= 0; r--) if (e[r] !== t[r]) return e[r] > t[r] ? 1 : -1;
        return 0;
    }
    function S(e) {
        var t = e.abs();
        return (
            !t.isUnit() &&
            (!!(t.equals(2) || t.equals(3) || t.equals(5)) ||
                (!(t.isEven() || t.isDivisibleBy(3) || t.isDivisibleBy(5)) && (!!t.lesser(49) || void 0)))
        );
    }
    function k(e, t) {
        for (var r, i, a, o = e.prev(), s = o, l = 0; s.isEven();) ((s = s.divide(2)), l++);
        t: for (i = 0; i < t.length; i++)
            if (!e.lesser(t[i]) && !((a = n(t[i]).modPow(s, e)).isUnit() || a.equals(o))) {
                for (r = l - 1; 0 != r && !(a = a.square().mod(e)).isUnit(); r--) if (a.equals(o)) continue t;
                return !1;
            }
        return !0;
    }
    ((a.prototype = Object.create(i.prototype)),
        (o.prototype = Object.create(i.prototype)),
        (s.prototype = Object.create(i.prototype)),
        (a.prototype.add = function (e) {
            var t = W(e);
            if (this.sign !== t.sign) return this.subtract(t.negate());
            var r = this.value,
                n = t.value;
            return t.isSmall ? new a(g(r, Math.abs(n)), this.sign) : new a(m(r, n), this.sign);
        }),
        (a.prototype.plus = a.prototype.add),
        (o.prototype.add = function (e) {
            var t = W(e),
                r = this.value;
            if (r < 0 !== t.sign) return this.subtract(t.negate());
            var n = t.value;
            if (t.isSmall) {
                if (l(r + n)) return new o(r + n);
                n = u(Math.abs(n));
            }
            return new a(g(n, Math.abs(r)), r < 0);
        }),
        (o.prototype.plus = o.prototype.add),
        (s.prototype.add = function (e) {
            return new s(this.value + W(e).value);
        }),
        (s.prototype.plus = s.prototype.add),
        (a.prototype.subtract = function (e) {
            var t,
                r,
                n = W(e);
            if (this.sign !== n.sign) return this.add(n.negate());
            var i = this.value,
                s = n.value;
            return n.isSmall
                ? v(i, Math.abs(s), this.sign)
                : ((t = this.sign),
                  (P(i, s) >= 0 ? (r = y(i, s)) : ((r = y(s, i)), (t = !t)), "number" == typeof (r = c(r)))
                      ? (t && (r = -r), new o(r))
                      : new a(r, t));
        }),
        (a.prototype.minus = a.prototype.subtract),
        (o.prototype.subtract = function (e) {
            var t = W(e),
                r = this.value;
            if (r < 0 !== t.sign) return this.add(t.negate());
            var n = t.value;
            return t.isSmall ? new o(r - n) : v(n, Math.abs(r), r >= 0);
        }),
        (o.prototype.minus = o.prototype.subtract),
        (s.prototype.subtract = function (e) {
            return new s(this.value - W(e).value);
        }),
        (s.prototype.minus = s.prototype.subtract),
        (a.prototype.negate = function () {
            return new a(this.value, !this.sign);
        }),
        (o.prototype.negate = function () {
            var e = this.sign,
                t = new o(-this.value);
            return ((t.sign = !e), t);
        }),
        (s.prototype.negate = function () {
            return new s(-this.value);
        }),
        (a.prototype.abs = function () {
            return new a(this.value, !1);
        }),
        (o.prototype.abs = function () {
            return new o(Math.abs(this.value));
        }),
        (s.prototype.abs = function () {
            return new s(this.value >= 0 ? this.value : -this.value);
        }),
        (a.prototype.multiply = function (e) {
            var t,
                r,
                n,
                o = W(e),
                s = this.value,
                l = o.value,
                c = this.sign !== o.sign;
            if (o.isSmall) {
                if (0 === l) return i[0];
                if (1 === l) return this;
                if (-1 === l) return this.negate();
                if ((n = Math.abs(l)) < 1e7) return new a(_(s, n), c);
                l = u(n);
            }
            return -0.012 * (t = s.length) - 0.012 * (r = l.length) + 15e-6 * t * r > 0
                ? new a(
                      (function e(t, r) {
                          var n = Math.max(t.length, r.length);
                          if (n <= 30) return b(t, r);
                          n = Math.ceil(n / 2);
                          var i = t.slice(n),
                              a = t.slice(0, n),
                              o = r.slice(n),
                              s = r.slice(0, n),
                              l = e(a, s),
                              u = e(i, o),
                              c = e(m(a, i), m(s, o)),
                              f = m(m(l, w(y(y(c, l), u), n)), w(u, 2 * n));
                          return (d(f), f);
                      })(s, l),
                      c,
                  )
                : new a(b(s, l), c);
        }),
        (a.prototype.times = a.prototype.multiply),
        (o.prototype._multiplyBySmall = function (e) {
            return l(e.value * this.value)
                ? new o(e.value * this.value)
                : E(Math.abs(e.value), u(Math.abs(this.value)), this.sign !== e.sign);
        }),
        (a.prototype._multiplyBySmall = function (e) {
            return 0 === e.value
                ? i[0]
                : 1 === e.value
                  ? this
                  : -1 === e.value
                    ? this.negate()
                    : E(Math.abs(e.value), this.value, this.sign !== e.sign);
        }),
        (o.prototype.multiply = function (e) {
            return W(e)._multiplyBySmall(this);
        }),
        (o.prototype.times = o.prototype.multiply),
        (s.prototype.multiply = function (e) {
            return new s(this.value * W(e).value);
        }),
        (s.prototype.times = s.prototype.multiply),
        (a.prototype.square = function () {
            return new a(x(this.value), !1);
        }),
        (o.prototype.square = function () {
            var e = this.value * this.value;
            return l(e) ? new o(e) : new a(x(u(Math.abs(this.value))), !1);
        }),
        (s.prototype.square = function (e) {
            return new s(this.value * this.value);
        }),
        (a.prototype.divmod = function (e) {
            var t = C(this, e);
            return { quotient: t[0], remainder: t[1] };
        }),
        (s.prototype.divmod = o.prototype.divmod = a.prototype.divmod),
        (a.prototype.divide = function (e) {
            return C(this, e)[0];
        }),
        (s.prototype.over = s.prototype.divide =
            function (e) {
                return new s(this.value / W(e).value);
            }),
        (o.prototype.over = o.prototype.divide = a.prototype.over = a.prototype.divide),
        (a.prototype.mod = function (e) {
            return C(this, e)[1];
        }),
        (s.prototype.mod = s.prototype.remainder =
            function (e) {
                return new s(this.value % W(e).value);
            }),
        (o.prototype.remainder = o.prototype.mod = a.prototype.remainder = a.prototype.mod),
        (a.prototype.pow = function (e) {
            var t,
                r,
                n,
                a = W(e),
                s = this.value,
                u = a.value;
            if (0 === u) return i[1];
            if (0 === s) return i[0];
            if (1 === s) return i[1];
            if (-1 === s) return a.isEven() ? i[1] : i[-1];
            if (a.sign) return i[0];
            if (!a.isSmall) throw Error("The exponent " + a.toString() + " is too large.");
            if (this.isSmall && l((t = Math.pow(s, u)))) return new o(h(t));
            for (r = this, n = i[1]; !0 & u && ((n = n.times(r)), --u), 0 !== u;) ((u /= 2), (r = r.square()));
            return n;
        }),
        (o.prototype.pow = a.prototype.pow),
        (s.prototype.pow = function (e) {
            var t = W(e),
                r = this.value,
                n = t.value,
                a = BigInt(0),
                o = BigInt(1),
                l = BigInt(2);
            if (n === a) return i[1];
            if (r === a) return i[0];
            if (r === o) return i[1];
            if (r === BigInt(-1)) return t.isEven() ? i[1] : i[-1];
            if (t.isNegative()) return new s(a);
            for (var u = this, c = i[1]; (n & o) === o && ((c = c.times(u)), --n), n !== a;)
                ((n /= l), (u = u.square()));
            return c;
        }),
        (a.prototype.modPow = function (e, t) {
            if (((e = W(e)), (t = W(t)).isZero())) throw Error("Cannot take modPow with modulus 0");
            var r = i[1],
                n = this.mod(t);
            for (e.isNegative() && ((e = e.multiply(i[-1])), (n = n.modInv(t))); e.isPositive();) {
                if (n.isZero()) return i[0];
                (e.isOdd() && (r = r.multiply(n).mod(t)), (e = e.divide(2)), (n = n.square().mod(t)));
            }
            return r;
        }),
        (s.prototype.modPow = o.prototype.modPow = a.prototype.modPow),
        (a.prototype.compareAbs = function (e) {
            var t = W(e),
                r = this.value,
                n = t.value;
            return t.isSmall ? 1 : P(r, n);
        }),
        (o.prototype.compareAbs = function (e) {
            var t = W(e),
                r = Math.abs(this.value),
                n = t.value;
            return t.isSmall ? (r === (n = Math.abs(n)) ? 0 : r > n ? 1 : -1) : -1;
        }),
        (s.prototype.compareAbs = function (e) {
            var t = this.value,
                r = W(e).value;
            return (t = t >= 0 ? t : -t) === (r = r >= 0 ? r : -r) ? 0 : t > r ? 1 : -1;
        }),
        (a.prototype.compare = function (e) {
            if (1 / 0 === e) return -1;
            if (-1 / 0 === e) return 1;
            var t = W(e),
                r = this.value,
                n = t.value;
            return this.sign !== t.sign
                ? t.sign
                    ? 1
                    : -1
                : t.isSmall
                  ? this.sign
                      ? -1
                      : 1
                  : P(r, n) * (this.sign ? -1 : 1);
        }),
        (a.prototype.compareTo = a.prototype.compare),
        (o.prototype.compare = function (e) {
            if (1 / 0 === e) return -1;
            if (-1 / 0 === e) return 1;
            var t = W(e),
                r = this.value,
                n = t.value;
            return t.isSmall ? (r == n ? 0 : r > n ? 1 : -1) : r < 0 !== t.sign ? (r < 0 ? -1 : 1) : r < 0 ? 1 : -1;
        }),
        (o.prototype.compareTo = o.prototype.compare),
        (s.prototype.compare = function (e) {
            if (1 / 0 === e) return -1;
            if (-1 / 0 === e) return 1;
            var t = this.value,
                r = W(e).value;
            return t === r ? 0 : t > r ? 1 : -1;
        }),
        (s.prototype.compareTo = s.prototype.compare),
        (a.prototype.equals = function (e) {
            return 0 === this.compare(e);
        }),
        (s.prototype.eq =
            s.prototype.equals =
            o.prototype.eq =
            o.prototype.equals =
            a.prototype.eq =
                a.prototype.equals),
        (a.prototype.notEquals = function (e) {
            return 0 !== this.compare(e);
        }),
        (s.prototype.neq =
            s.prototype.notEquals =
            o.prototype.neq =
            o.prototype.notEquals =
            a.prototype.neq =
                a.prototype.notEquals),
        (a.prototype.greater = function (e) {
            return this.compare(e) > 0;
        }),
        (s.prototype.gt =
            s.prototype.greater =
            o.prototype.gt =
            o.prototype.greater =
            a.prototype.gt =
                a.prototype.greater),
        (a.prototype.lesser = function (e) {
            return 0 > this.compare(e);
        }),
        (s.prototype.lt =
            s.prototype.lesser =
            o.prototype.lt =
            o.prototype.lesser =
            a.prototype.lt =
                a.prototype.lesser),
        (a.prototype.greaterOrEquals = function (e) {
            return this.compare(e) >= 0;
        }),
        (s.prototype.geq =
            s.prototype.greaterOrEquals =
            o.prototype.geq =
            o.prototype.greaterOrEquals =
            a.prototype.geq =
                a.prototype.greaterOrEquals),
        (a.prototype.lesserOrEquals = function (e) {
            return 0 >= this.compare(e);
        }),
        (s.prototype.leq =
            s.prototype.lesserOrEquals =
            o.prototype.leq =
            o.prototype.lesserOrEquals =
            a.prototype.leq =
                a.prototype.lesserOrEquals),
        (a.prototype.isEven = function () {
            return (1 & this.value[0]) == 0;
        }),
        (o.prototype.isEven = function () {
            return (1 & this.value) == 0;
        }),
        (s.prototype.isEven = function () {
            return (this.value & BigInt(1)) === BigInt(0);
        }),
        (a.prototype.isOdd = function () {
            return (1 & this.value[0]) == 1;
        }),
        (o.prototype.isOdd = function () {
            return (1 & this.value) == 1;
        }),
        (s.prototype.isOdd = function () {
            return (this.value & BigInt(1)) === BigInt(1);
        }),
        (a.prototype.isPositive = function () {
            return !this.sign;
        }),
        (o.prototype.isPositive = function () {
            return this.value > 0;
        }),
        (s.prototype.isPositive = o.prototype.isPositive),
        (a.prototype.isNegative = function () {
            return this.sign;
        }),
        (o.prototype.isNegative = function () {
            return this.value < 0;
        }),
        (s.prototype.isNegative = o.prototype.isNegative),
        (a.prototype.isUnit = function () {
            return !1;
        }),
        (o.prototype.isUnit = function () {
            return 1 === Math.abs(this.value);
        }),
        (s.prototype.isUnit = function () {
            return this.abs().value === BigInt(1);
        }),
        (a.prototype.isZero = function () {
            return !1;
        }),
        (o.prototype.isZero = function () {
            return 0 === this.value;
        }),
        (s.prototype.isZero = function () {
            return this.value === BigInt(0);
        }),
        (a.prototype.isDivisibleBy = function (e) {
            var t = W(e);
            return !t.isZero() && (!!t.isUnit() || (0 === t.compareAbs(2) ? this.isEven() : this.mod(t).isZero()));
        }),
        (s.prototype.isDivisibleBy = o.prototype.isDivisibleBy = a.prototype.isDivisibleBy),
        (a.prototype.isPrime = function (e) {
            var t = S(this);
            if (void 0 !== t) return t;
            var r = this.abs(),
                i = r.bitLength();
            if (i <= 64) return k(r, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]);
            for (
                var a = Math.log(2) * i.toJSNumber(), o = Math.ceil(!0 === e ? 2 * Math.pow(a, 2) : a), s = [], l = 0;
                l < o;
                l++
            )
                s.push(n(l + 2));
            return k(r, s);
        }),
        (s.prototype.isPrime = o.prototype.isPrime = a.prototype.isPrime),
        (a.prototype.isProbablePrime = function (e, t) {
            var r = S(this);
            if (void 0 !== r) return r;
            for (var i = this.abs(), a = void 0 === e ? 5 : e, o = [], s = 0; s < a; s++)
                o.push(n.randBetween(2, i.minus(2), t));
            return k(i, o);
        }),
        (s.prototype.isProbablePrime = o.prototype.isProbablePrime = a.prototype.isProbablePrime),
        (a.prototype.modInv = function (e) {
            for (var t, r, i, a = n.zero, o = n.one, s = W(e), l = this.abs(); !l.isZero();)
                ((t = s.divide(l)),
                    (r = a),
                    (i = s),
                    (a = o),
                    (s = l),
                    (o = r.subtract(t.multiply(o))),
                    (l = i.subtract(t.multiply(l))));
            if (!s.isUnit()) throw Error(this.toString() + " and " + e.toString() + " are not co-prime");
            return (-1 === a.compare(0) && (a = a.add(e)), this.isNegative()) ? a.negate() : a;
        }),
        (s.prototype.modInv = o.prototype.modInv = a.prototype.modInv),
        (a.prototype.next = function () {
            var e = this.value;
            return this.sign ? v(e, 1, this.sign) : new a(g(e, 1), this.sign);
        }),
        (o.prototype.next = function () {
            var t = this.value;
            return t + 1 < 0x20000000000000 ? new o(t + 1) : new a(e, !1);
        }),
        (s.prototype.next = function () {
            return new s(this.value + BigInt(1));
        }),
        (a.prototype.prev = function () {
            var e = this.value;
            return this.sign ? new a(g(e, 1), !0) : v(e, 1, this.sign);
        }),
        (o.prototype.prev = function () {
            var t = this.value;
            return t - 1 > -0x20000000000000 ? new o(t - 1) : new a(e, !0);
        }),
        (s.prototype.prev = function () {
            return new s(this.value - BigInt(1));
        }));
    for (var A = [1]; 2 * A[A.length - 1] <= 1e7;) A.push(2 * A[A.length - 1]);
    var M = A.length,
        R = A[M - 1];
    function O(e) {
        return 1e7 >= Math.abs(e);
    }
    function I(e, t, r) {
        t = W(t);
        for (
            var i = e.isNegative(),
                a = t.isNegative(),
                o = i ? e.not() : e,
                s = a ? t.not() : t,
                l = 0,
                u = 0,
                c = null,
                d = null,
                f = [];
            !o.isZero() || !s.isZero();
        )
            ((l = (c = C(o, R))[1].toJSNumber()),
                i && (l = R - 1 - l),
                (u = (d = C(s, R))[1].toJSNumber()),
                a && (u = R - 1 - u),
                (o = c[0]),
                (s = d[0]),
                f.push(r(l, u)));
        for (var h = 0 !== r(+!!i, +!!a) ? n(-1) : n(0), p = f.length - 1; p >= 0; p -= 1)
            h = h.multiply(R).add(n(f[p]));
        return h;
    }
    ((a.prototype.shiftLeft = function (e) {
        var t = W(e).toJSNumber();
        if (!O(t)) throw Error(String(t) + " is too large for shifting.");
        if (t < 0) return this.shiftRight(-t);
        var r = this;
        if (r.isZero()) return r;
        for (; t >= M;) ((r = r.multiply(R)), (t -= M - 1));
        return r.multiply(A[t]);
    }),
        (s.prototype.shiftLeft = o.prototype.shiftLeft = a.prototype.shiftLeft),
        (a.prototype.shiftRight = function (e) {
            var t,
                r = W(e).toJSNumber();
            if (!O(r)) throw Error(String(r) + " is too large for shifting.");
            if (r < 0) return this.shiftLeft(-r);
            for (var n = this; r >= M;) {
                if (n.isZero() || (n.isNegative() && n.isUnit())) return n;
                ((n = (t = C(n, R))[1].isNegative() ? t[0].prev() : t[0]), (r -= M - 1));
            }
            return (t = C(n, A[r]))[1].isNegative() ? t[0].prev() : t[0];
        }),
        (s.prototype.shiftRight = o.prototype.shiftRight = a.prototype.shiftRight),
        (a.prototype.not = function () {
            return this.negate().prev();
        }),
        (s.prototype.not = o.prototype.not = a.prototype.not),
        (a.prototype.and = function (e) {
            return I(this, e, function (e, t) {
                return e & t;
            });
        }),
        (s.prototype.and = o.prototype.and = a.prototype.and),
        (a.prototype.or = function (e) {
            return I(this, e, function (e, t) {
                return e | t;
            });
        }),
        (s.prototype.or = o.prototype.or = a.prototype.or),
        (a.prototype.xor = function (e) {
            return I(this, e, function (e, t) {
                return e ^ t;
            });
        }),
        (s.prototype.xor = o.prototype.xor = a.prototype.xor));
    function D(e) {
        var t = e.value,
            r =
                "number" == typeof t
                    ? 0x40000000 | t
                    : "bigint" == typeof t
                      ? t | BigInt(0x40000000)
                      : (t[0] + 1e7 * t[1]) | 0x40004000;
        return r & -r;
    }
    function L(e, t) {
        return ((e = W(e)), (t = W(t)), e.greater(t) ? e : t);
    }
    function N(e, t) {
        return ((e = W(e)), (t = W(t)), e.lesser(t) ? e : t);
    }
    function F(e, t) {
        if (((e = W(e).abs()), (t = W(t).abs()), e.equals(t))) return e;
        if (e.isZero()) return t;
        if (t.isZero()) return e;
        for (var r, n, a = i[1]; e.isEven() && t.isEven();)
            ((r = N(D(e), D(t))), (e = e.divide(r)), (t = t.divide(r)), (a = a.multiply(r)));
        for (; e.isEven();) e = e.divide(D(e));
        do {
            for (; t.isEven();) t = t.divide(D(t));
            (e.greater(t) && ((n = t), (t = e), (e = n)), (t = t.subtract(e)));
        } while (!t.isZero());
        return a.isUnit() ? e : e.multiply(a);
    }
    ((a.prototype.bitLength = function () {
        var e = this;
        return (0 > e.compareTo(n(0)) && (e = e.negate().subtract(n(1))), 0 === e.compareTo(n(0)))
            ? n(0)
            : n(
                  (function e(t, r) {
                      if (0 >= r.compareTo(t)) {
                          var i = e(t, r.square(r)),
                              a = i.p,
                              o = i.e,
                              s = a.multiply(r);
                          return 0 >= s.compareTo(t) ? { p: s, e: 2 * o + 1 } : { p: a, e: 2 * o };
                      }
                      return { p: n(1), e: 0 };
                  })(e, n(2)).e,
              ).add(n(1));
    }),
        (s.prototype.bitLength = o.prototype.bitLength = a.prototype.bitLength));
    var j = function (e, r, n, i) {
        ((n = n || t), (e = String(e)), i || ((e = e.toLowerCase()), (n = n.toLowerCase())));
        var a,
            o = e.length,
            s = Math.abs(r),
            l = {};
        for (a = 0; a < n.length; a++) l[n[a]] = a;
        for (a = 0; a < o; a++) {
            var u = e[a];
            if ("-" !== u && u in l && l[u] >= s) {
                if ("1" === u && 1 === s) continue;
                throw Error(u + " is not a valid digit in base " + r + ".");
            }
        }
        r = W(r);
        var c = [],
            d = "-" === e[0];
        for (a = +!!d; a < e.length; a++) {
            var u = e[a];
            if (u in l) c.push(W(l[u]));
            else if ("<" === u) {
                var f = a;
                do a++;
                while (">" !== e[a] && a < e.length);
                c.push(W(e.slice(f + 1, a)));
            } else throw Error(u + " is not a valid character");
        }
        return V(c, r, d);
    };
    function V(e, t, r) {
        var n,
            a = i[0],
            o = i[1];
        for (n = e.length - 1; n >= 0; n--) ((a = a.add(e[n].times(o))), (o = o.times(t)));
        return r ? a.negate() : a;
    }
    function B(e, t) {
        if ((t = n(t)).isZero()) {
            if (e.isZero()) return { value: [0], isNegative: !1 };
            throw Error("Cannot convert nonzero numbers to base 0.");
        }
        if (t.equals(-1)) {
            if (e.isZero()) return { value: [0], isNegative: !1 };
            if (e.isNegative())
                return {
                    value: [].concat.apply(
                        [],
                        Array.apply(null, Array(-e.toJSNumber())).map(Array.prototype.valueOf, [1, 0]),
                    ),
                    isNegative: !1,
                };
            var r = Array.apply(null, Array(e.toJSNumber() - 1)).map(Array.prototype.valueOf, [0, 1]);
            return (r.unshift([1]), { value: [].concat.apply([], r), isNegative: !1 });
        }
        var i = !1;
        if ((e.isNegative() && t.isPositive() && ((i = !0), (e = e.abs())), t.isUnit()))
            return e.isZero()
                ? { value: [0], isNegative: !1 }
                : { value: Array.apply(null, Array(e.toJSNumber())).map(Number.prototype.valueOf, 1), isNegative: i };
        for (var a, o = [], s = e; s.isNegative() || s.compareAbs(t) >= 0;) {
            s = (a = s.divmod(t)).quotient;
            var l = a.remainder;
            (l.isNegative() && ((l = t.minus(l).abs()), (s = s.next())), o.push(l.toJSNumber()));
        }
        return (o.push(s.toJSNumber()), { value: o.reverse(), isNegative: i });
    }
    function U(e, r, n) {
        var i = B(e, r);
        return (
            (i.isNegative ? "-" : "") +
            i.value
                .map(function (e) {
                    var r;
                    return e < (r = (r = n) || t).length ? r[e] : "<" + e + ">";
                })
                .join("")
        );
    }
    function $(e) {
        if (l(+e)) {
            var t = +e;
            if (t === h(t)) return r ? new s(BigInt(t)) : new o(t);
            throw Error("Invalid integer: " + e);
        }
        var n = "-" === e[0];
        n && (e = e.slice(1));
        var i = e.split(/e/i);
        if (i.length > 2) throw Error("Invalid integer: " + i.join("e"));
        if (2 === i.length) {
            var u = i[1];
            if (("+" === u[0] && (u = u.slice(1)), (u *= 1) !== h(u) || !l(u)))
                throw Error("Invalid integer: " + u + " is not a valid exponent.");
            var c = i[0],
                f = c.indexOf(".");
            if ((f >= 0 && ((u -= c.length - f - 1), (c = c.slice(0, f) + c.slice(f + 1))), u < 0))
                throw Error("Cannot include negative exponent part for integers");
            ((c += Array(u + 1).join("0")), (e = c));
        }
        if (!/^([0-9][0-9]*)$/.test(e)) throw Error("Invalid integer: " + e);
        if (r) return new s(BigInt(n ? "-" + e : e));
        for (var p = [], m = e.length, g = m - 7; m > 0;) (p.push(+e.slice(g, m)), (g -= 7) < 0 && (g = 0), (m -= 7));
        return (d(p), new a(p, n));
    }
    function W(e) {
        if ("number" == typeof e) {
            if (r) return new s(BigInt(e));
            if (l(e)) {
                if (e !== h(e)) throw Error(e + " is not an integer.");
                return new o(e);
            }
            return $(e.toString());
        }
        return "string" == typeof e ? $(e) : "bigint" == typeof e ? new s(e) : e;
    }
    ((a.prototype.toArray = function (e) {
        return B(this, e);
    }),
        (o.prototype.toArray = function (e) {
            return B(this, e);
        }),
        (s.prototype.toArray = function (e) {
            return B(this, e);
        }),
        (a.prototype.toString = function (e, t) {
            if ((void 0 === e && (e = 10), 10 !== e)) return U(this, e, t);
            for (var r, n = this.value, i = n.length, a = String(n[--i]); --i >= 0;)
                ((r = String(n[i])), (a += "0000000".slice(r.length) + r));
            return (this.sign ? "-" : "") + a;
        }),
        (o.prototype.toString = function (e, t) {
            return (void 0 === e && (e = 10), 10 != e) ? U(this, e, t) : String(this.value);
        }),
        (s.prototype.toString = o.prototype.toString),
        (s.prototype.toJSON =
            a.prototype.toJSON =
            o.prototype.toJSON =
                function () {
                    return this.toString();
                }),
        (a.prototype.valueOf = function () {
            return parseInt(this.toString(), 10);
        }),
        (a.prototype.toJSNumber = a.prototype.valueOf),
        (o.prototype.valueOf = function () {
            return this.value;
        }),
        (o.prototype.toJSNumber = o.prototype.valueOf),
        (s.prototype.valueOf = s.prototype.toJSNumber =
            function () {
                return parseInt(this.toString(), 10);
            }));
    for (var H = 0; H < 1e3; H++) ((i[H] = W(H)), H > 0 && (i[-H] = W(-H)));
    return (
        (i.one = i[1]),
        (i.zero = i[0]),
        (i.minusOne = i[-1]),
        (i.max = L),
        (i.min = N),
        (i.gcd = F),
        (i.lcm = function (e, t) {
            return ((e = W(e).abs()), (t = W(t).abs()), e.divide(F(e, t)).multiply(t));
        }),
        (i.isInstance = function (e) {
            return e instanceof a || e instanceof o || e instanceof s;
        }),
        (i.randBetween = function (e, t, r) {
            e = W(e);
            var n = r || Math.random,
                a = N(e, (t = W(t))),
                o = L(e, t).subtract(a).add(1);
            if (o.isSmall) return a.add(Math.floor(n() * o));
            for (var s = B(o, 1e7).value, l = [], u = !0, c = 0; c < s.length; c++) {
                var d = u ? s[c] : 1e7,
                    f = h(n() * d);
                (l.push(f), f < d && (u = !1));
            }
            return a.add(i.fromArray(l, 1e7, !1));
        }),
        (i.fromArray = function (e, t, r) {
            return V(e.map(W), W(t || 10), r);
        }),
        i
    );
})();
(e.hasOwnProperty("exports") && (e.exports = n),
    "function" == typeof define &&
        define.amd &&
        define(function () {
            return n;
        }));
