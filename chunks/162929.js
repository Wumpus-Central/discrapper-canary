var r,
    i,
    a = "0123456789abcdef",
    o =
        "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",
    u =
        "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",
    s = { precision: 20, rounding: 4, modulo: 1, toExpNeg: -7, toExpPos: 21, minE: -9e15, maxE: 9e15, crypto: !1 },
    l = !0,
    c = "[DecimalError] ",
    f = c + "Invalid argument: ",
    d = c + "Precision limit exceeded",
    h = c + "crypto unavailable",
    p = "[object Decimal]",
    m = Math.floor,
    y = Math.pow,
    v = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
    g = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
    b = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
    _ = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
    w = o.length - 1,
    k = u.length - 1,
    x = { toStringTag: p };
function S(e) {
    var t,
        n,
        r,
        i = e.length - 1,
        a = "",
        o = e[0];
    if (i > 0) {
        for (a += o, t = 1; t < i; t++) ((n = 7 - (r = e[t] + "").length) && (a += z(n)), (a += r));
        (n = 7 - (r = (o = e[t]) + "").length) && (a += z(n));
    } else if (0 === o) return "0";
    for (; o % 10 == 0;) o /= 10;
    return a + o;
}
function O(e, t, n) {
    if (e !== ~~e || e < t || e > n) throw Error(f + e);
}
function E(e, t, n, r) {
    var i, a, o, u;
    for (a = e[0]; a >= 10; a /= 10) --t;
    return (
        --t < 0 ? ((t += 7), (i = 0)) : ((i = Math.ceil((t + 1) / 7)), (t %= 7)),
        (a = y(10, 7 - t)),
        (u = (e[i] % a) | 0),
        null == r
            ? t < 3
                ? (0 == t ? (u = (u / 100) | 0) : 1 == t && (u = (u / 10) | 0),
                  (o = (n < 4 && 99999 == u) || (n > 3 && 49999 == u) || 5e4 == u || 0 == u))
                : (o =
                      (((n < 4 && u + 1 == a) || (n > 3 && u + 1 == a / 2)) &&
                          ((e[i + 1] / a / 100) | 0) == y(10, t - 2) - 1) ||
                      ((u == a / 2 || 0 == u) && ((e[i + 1] / a / 100) | 0) == 0))
            : t < 4
              ? (0 == t ? (u = (u / 1e3) | 0) : 1 == t ? (u = (u / 100) | 0) : 2 == t && (u = (u / 10) | 0),
                (o = ((r || n < 4) && 9999 == u) || (!r && n > 3 && 4999 == u)))
              : (o =
                    (((r || n < 4) && u + 1 == a) || (!r && n > 3 && u + 1 == a / 2)) &&
                    ((e[i + 1] / a / 1e3) | 0) == y(10, t - 3) - 1),
        o
    );
}
function T(e, t, n) {
    for (var r, i, o = [0], u = 0, s = e.length; u < s;) {
        for (i = o.length; i--;) o[i] *= t;
        for (o[0] += a.indexOf(e.charAt(u++)), r = 0; r < o.length; r++)
            o[r] > n - 1 && (void 0 === o[r + 1] && (o[r + 1] = 0), (o[r + 1] += (o[r] / n) | 0), (o[r] %= n));
    }
    return o.reverse();
}
((x.absoluteValue = x.abs =
    function () {
        var e = new this.constructor(this);
        return (e.s < 0 && (e.s = 1), P(e));
    }),
    (x.ceil = function () {
        return P(new this.constructor(this), this.e + 1, 2);
    }),
    (x.clampedTo = x.clamp =
        function (e, t) {
            var n = this.constructor;
            if (((e = new n(e)), (t = new n(t)), !e.s || !t.s)) return new n(0 / 0);
            if (e.gt(t)) throw Error(f + t);
            return 0 > this.cmp(e) ? e : this.cmp(t) > 0 ? t : new n(this);
        }),
    (x.comparedTo = x.cmp =
        function (e) {
            var t,
                n,
                r,
                i,
                a = this.d,
                o = (e = new this.constructor(e)).d,
                u = this.s,
                s = e.s;
            if (!a || !o) return u && s ? (u !== s ? u : a === o ? 0 : !a ^ (u < 0) ? 1 : -1) : 0 / 0;
            if (!a[0] || !o[0]) return a[0] ? u : o[0] ? -s : 0;
            if (u !== s) return u;
            if (this.e !== e.e) return (this.e > e.e) ^ (u < 0) ? 1 : -1;
            for (r = a.length, t = 0, n = r < (i = o.length) ? r : i; t < n; ++t)
                if (a[t] !== o[t]) return (a[t] > o[t]) ^ (u < 0) ? 1 : -1;
            return r === i ? 0 : (r > i) ^ (u < 0) ? 1 : -1;
        }),
    (x.cosine = x.cos =
        function () {
            var e,
                t,
                n = this,
                r = n.constructor;
            return n.d
                ? n.d[0]
                    ? ((e = r.precision),
                      (t = r.rounding),
                      (r.precision = e + Math.max(n.e, n.sd()) + 7),
                      (r.rounding = 1),
                      (n = (function (e, t) {
                          var n, r, i;
                          if (t.isZero()) return t;
                          ((r = t.d.length) < 32
                              ? (i = (1 / W(4, (n = Math.ceil(r / 3)))).toString())
                              : ((n = 16), (i = "2.3283064365386962890625e-10")),
                              (e.precision += n),
                              (t = Z(e, 1, t.times(i), new e(1))));
                          for (var a = n; a--;) {
                              var o = t.times(t);
                              t = o.times(o).minus(o).times(8).plus(1);
                          }
                          return ((e.precision -= n), t);
                      })(r, B(r, n))),
                      (r.precision = e),
                      (r.rounding = t),
                      P(2 == i || 3 == i ? n.neg() : n, e, t, !0))
                    : new r(1)
                : new r(0 / 0);
        }),
    (x.cubeRoot = x.cbrt =
        function () {
            var e,
                t,
                n,
                r,
                i,
                a,
                o,
                u,
                s,
                c,
                f = this.constructor;
            if (!this.isFinite() || this.isZero()) return new f(this);
            for (
                l = !1,
                    (a = this.s * y(this.s * this, 1 / 3)) && 1 / 0 != Math.abs(a)
                        ? (r = new f(a.toString()))
                        : ((n = S(this.d)),
                          (a = ((e = this.e) - n.length + 1) % 3) && (n += 1 == a || -2 == a ? "0" : "00"),
                          (a = y(n, 1 / 3)),
                          (e = m((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2))),
                          ((r = new f(
                              (n = 1 / 0 == a ? "5e" + e : (n = a.toExponential()).slice(0, n.indexOf("e") + 1) + e),
                          )).s = this.s)),
                    o = (e = f.precision) + 3;
                ;
            )
                if (
                    ((r = A((c = (s = (u = r).times(u).times(u)).plus(this)).plus(this).times(u), c.plus(s), o + 2, 1)),
                    S(u.d).slice(0, o) === (n = S(r.d)).slice(0, o))
                ) {
                    if ("9999" != (n = n.slice(o - 3, o + 1)) && (i || "4999" != n)) {
                        (+n && (+n.slice(1) || "5" != n.charAt(0))) ||
                            (P(r, e + 1, 1), (t = !r.times(r).times(r).eq(this)));
                        break;
                    }
                    if (!i && (P(u, e + 1, 0), u.times(u).times(u).eq(this))) {
                        r = u;
                        break;
                    }
                    ((o += 4), (i = 1));
                }
            return ((l = !0), P(r, e, f.rounding, t));
        }),
    (x.decimalPlaces = x.dp =
        function () {
            var e,
                t = this.d,
                n = 0 / 0;
            if (t) {
                if (((n = ((e = t.length - 1) - m(this.e / 7)) * 7), (e = t[e]))) for (; e % 10 == 0; e /= 10) n--;
                n < 0 && (n = 0);
            }
            return n;
        }),
    (x.dividedBy = x.div =
        function (e) {
            return A(this, new this.constructor(e));
        }),
    (x.dividedToIntegerBy = x.divToInt =
        function (e) {
            var t = this.constructor;
            return P(A(this, new t(e), 0, 1, 1), t.precision, t.rounding);
        }),
    (x.equals = x.eq =
        function (e) {
            return 0 === this.cmp(e);
        }),
    (x.floor = function () {
        return P(new this.constructor(this), this.e + 1, 3);
    }),
    (x.greaterThan = x.gt =
        function (e) {
            return this.cmp(e) > 0;
        }),
    (x.greaterThanOrEqualTo = x.gte =
        function (e) {
            var t = this.cmp(e);
            return 1 == t || 0 === t;
        }),
    (x.hyperbolicCosine = x.cosh =
        function () {
            var e,
                t,
                n,
                r,
                i,
                a = this,
                o = a.constructor,
                u = new o(1);
            if (!a.isFinite()) return new o(a.s ? 1 / 0 : 0 / 0);
            if (a.isZero()) return u;
            ((n = o.precision),
                (r = o.rounding),
                (o.precision = n + Math.max(a.e, a.sd()) + 4),
                (o.rounding = 1),
                (i = a.d.length) < 32
                    ? (t = (1 / W(4, (e = Math.ceil(i / 3)))).toString())
                    : ((e = 16), (t = "2.3283064365386962890625e-10")),
                (a = Z(o, 1, a.times(t), new o(1), !0)));
            for (var s, l = e, c = new o(8); l--;) ((s = a.times(a)), (a = u.minus(s.times(c.minus(s.times(c))))));
            return P(a, (o.precision = n), (o.rounding = r), !0);
        }),
    (x.hyperbolicSine = x.sinh =
        function () {
            var e,
                t,
                n,
                r,
                i = this,
                a = i.constructor;
            if (!i.isFinite() || i.isZero()) return new a(i);
            if (
                ((t = a.precision),
                (n = a.rounding),
                (a.precision = t + Math.max(i.e, i.sd()) + 4),
                (a.rounding = 1),
                (r = i.d.length) < 3)
            )
                i = Z(a, 2, i, i, !0);
            else {
                ((e = (e = 1.4 * Math.sqrt(r)) > 16 ? 16 : 0 | e), (i = Z(a, 2, (i = i.times(1 / W(5, e))), i, !0)));
                for (var o, u = new a(5), s = new a(16), l = new a(20); e--;)
                    ((o = i.times(i)), (i = i.times(u.plus(o.times(s.times(o).plus(l))))));
            }
            return ((a.precision = t), (a.rounding = n), P(i, t, n, !0));
        }),
    (x.hyperbolicTangent = x.tanh =
        function () {
            var e,
                t,
                n = this.constructor;
            return this.isFinite()
                ? this.isZero()
                    ? new n(this)
                    : ((e = n.precision),
                      (t = n.rounding),
                      (n.precision = e + 7),
                      (n.rounding = 1),
                      A(this.sinh(), this.cosh(), (n.precision = e), (n.rounding = t)))
                : new n(this.s);
        }),
    (x.inverseCosine = x.acos =
        function () {
            var e = this,
                t = e.constructor,
                n = e.abs().cmp(1),
                r = t.precision,
                i = t.rounding;
            return -1 !== n
                ? 0 === n
                    ? e.isNeg()
                        ? D(t, r, i)
                        : new t(0)
                    : new t(0 / 0)
                : e.isZero()
                  ? D(t, r + 4, i).times(0.5)
                  : ((t.precision = r + 6),
                    (t.rounding = 1),
                    (e = new t(1).minus(e).div(e.plus(1)).sqrt().atan()),
                    (t.precision = r),
                    (t.rounding = i),
                    e.times(2));
        }),
    (x.inverseHyperbolicCosine = x.acosh =
        function () {
            var e,
                t,
                n = this,
                r = n.constructor;
            return n.lte(1)
                ? new r(n.eq(1) ? 0 : 0 / 0)
                : n.isFinite()
                  ? ((e = r.precision),
                    (t = r.rounding),
                    (r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4),
                    (r.rounding = 1),
                    (l = !1),
                    (n = n.times(n).minus(1).sqrt().plus(n)),
                    (l = !0),
                    (r.precision = e),
                    (r.rounding = t),
                    n.ln())
                  : new r(n);
        }),
    (x.inverseHyperbolicSine = x.asinh =
        function () {
            var e,
                t,
                n = this,
                r = n.constructor;
            return !n.isFinite() || n.isZero()
                ? new r(n)
                : ((e = r.precision),
                  (t = r.rounding),
                  (r.precision = e + 2 * Math.max(Math.abs(n.e), n.sd()) + 6),
                  (r.rounding = 1),
                  (l = !1),
                  (n = n.times(n).plus(1).sqrt().plus(n)),
                  (l = !0),
                  (r.precision = e),
                  (r.rounding = t),
                  n.ln());
        }),
    (x.inverseHyperbolicTangent = x.atanh =
        function () {
            var e,
                t,
                n,
                r,
                i = this,
                a = i.constructor;
            return i.isFinite()
                ? i.e >= 0
                    ? new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : 0 / 0)
                    : ((e = a.precision), (t = a.rounding), Math.max((r = i.sd()), e) < -(2 * i.e) - 1)
                      ? P(new a(i), e, t, !0)
                      : ((a.precision = n = r - i.e),
                        (i = A(i.plus(1), new a(1).minus(i), n + e, 1)),
                        (a.precision = e + 4),
                        (a.rounding = 1),
                        (i = i.ln()),
                        (a.precision = e),
                        (a.rounding = t),
                        i.times(0.5))
                : new a(0 / 0);
        }),
    (x.inverseSine = x.asin =
        function () {
            var e,
                t,
                n,
                r,
                i = this,
                a = i.constructor;
            return i.isZero()
                ? new a(i)
                : ((t = i.abs().cmp(1)), (n = a.precision), (r = a.rounding), -1 !== t)
                  ? 0 === t
                      ? (((e = D(a, n + 4, r).times(0.5)).s = i.s), e)
                      : new a(0 / 0)
                  : ((a.precision = n + 6),
                    (a.rounding = 1),
                    (i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan()),
                    (a.precision = n),
                    (a.rounding = r),
                    i.times(2));
        }),
    (x.inverseTangent = x.atan =
        function () {
            var e,
                t,
                n,
                r,
                i,
                a,
                o,
                u,
                s,
                c = this,
                f = c.constructor,
                d = f.precision,
                h = f.rounding;
            if (c.isFinite()) {
                if (c.isZero()) return new f(c);
                else if (c.abs().eq(1) && d + 4 <= k) return (((o = D(f, d + 4, h).times(0.25)).s = c.s), o);
            } else {
                if (!c.s) return new f(0 / 0);
                if (d + 4 <= k) return (((o = D(f, d + 4, h).times(0.5)).s = c.s), o);
            }
            for (f.precision = u = d + 10, f.rounding = 1, e = n = Math.min(28, (u / 7 + 2) | 0); e; --e)
                c = c.div(c.times(c).plus(1).sqrt().plus(1));
            for (l = !1, t = Math.ceil(u / 7), r = 1, s = c.times(c), o = new f(c), i = c; -1 !== e;)
                if (
                    ((i = i.times(s)),
                    (a = o.minus(i.div((r += 2)))),
                    (i = i.times(s)),
                    void 0 !== (o = a.plus(i.div((r += 2)))).d[t])
                )
                    for (e = t; o.d[e] === a.d[e] && e--;);
            return (n && (o = o.times(2 << (n - 1))), (l = !0), P(o, (f.precision = d), (f.rounding = h), !0));
        }),
    (x.isFinite = function () {
        return !!this.d;
    }),
    (x.isInteger = x.isInt =
        function () {
            return !!this.d && m(this.e / 7) > this.d.length - 2;
        }),
    (x.isNaN = function () {
        return !this.s;
    }),
    (x.isNegative = x.isNeg =
        function () {
            return this.s < 0;
        }),
    (x.isPositive = x.isPos =
        function () {
            return this.s > 0;
        }),
    (x.isZero = function () {
        return !!this.d && 0 === this.d[0];
    }),
    (x.lessThan = x.lt =
        function (e) {
            return 0 > this.cmp(e);
        }),
    (x.lessThanOrEqualTo = x.lte =
        function (e) {
            return 1 > this.cmp(e);
        }),
    (x.logarithm = x.log =
        function (e) {
            var t,
                n,
                r,
                i,
                a,
                o,
                u,
                s = this.constructor,
                c = s.precision,
                f = s.rounding;
            if (null == e) ((e = new s(10)), (t = !0));
            else {
                if (((n = (e = new s(e)).d), e.s < 0 || !n || !n[0] || e.eq(1))) return new s(0 / 0);
                t = e.eq(10);
            }
            if (((n = this.d), this.s < 0 || !n || !n[0] || this.eq(1)))
                return new s(n && !n[0] ? -1 / 0 : 1 != this.s ? 0 / 0 : n ? 0 : 1 / 0);
            if (t)
                if (n.length > 1) i = !0;
                else {
                    for (r = n[0]; r % 10 == 0;) r /= 10;
                    i = 1 !== r;
                }
            if (((l = !1), E((u = A((a = F(this, (o = c + 5))), t ? j(s, o + 10) : F(e, o), o, 1)).d, (r = c), f)))
                do
                    if (((o += 10), (u = A((a = F(this, o)), t ? j(s, o + 10) : F(e, o), o, 1)), !i)) {
                        +S(u.d).slice(r + 1, r + 15) + 1 == 1e14 && (u = P(u, c + 1, 0));
                        break;
                    }
                while (E(u.d, (r += 10), f));
            return ((l = !0), P(u, c, f));
        }),
    (x.minus = x.sub =
        function (e) {
            var t,
                n,
                r,
                i,
                a,
                o,
                u,
                s,
                c,
                f,
                d,
                h,
                p = this.constructor;
            if (((e = new p(e)), !this.d || !e.d))
                return (
                    this.s && e.s
                        ? this.d
                            ? (e.s = -e.s)
                            : (e = new p(e.d || this.s !== e.s ? this : 0 / 0))
                        : (e = new p(0 / 0)),
                    e
                );
            if (this.s != e.s) return ((e.s = -e.s), this.plus(e));
            if (((c = this.d), (h = e.d), (u = p.precision), (s = p.rounding), !c[0] || !h[0])) {
                if (h[0]) e.s = -e.s;
                else {
                    if (!c[0]) return new p(3 === s ? -0 : 0);
                    e = new p(this);
                }
                return l ? P(e, u, s) : e;
            }
            if (((n = m(e.e / 7)), (f = m(this.e / 7)), (c = c.slice()), (a = f - n))) {
                for (
                    (d = a < 0) ? ((t = c), (a = -a), (o = h.length)) : ((t = h), (n = f), (o = c.length)),
                        a > (r = Math.max(Math.ceil(u / 7), o) + 2) && ((a = r), (t.length = 1)),
                        t.reverse(),
                        r = a;
                    r--;
                )
                    t.push(0);
                t.reverse();
            } else {
                for ((d = (r = c.length) < (o = h.length)) && (o = r), r = 0; r < o; r++)
                    if (c[r] != h[r]) {
                        d = c[r] < h[r];
                        break;
                    }
                a = 0;
            }
            for (d && ((t = c), (c = h), (h = t), (e.s = -e.s)), o = c.length, r = h.length - o; r > 0; --r) c[o++] = 0;
            for (r = h.length; r > a;) {
                if (c[--r] < h[r]) {
                    for (i = r; i && 0 === c[--i];) c[i] = 1e7 - 1;
                    (--c[i], (c[r] += 1e7));
                }
                c[r] -= h[r];
            }
            for (; 0 === c[--o];) c.pop();
            for (; 0 === c[0]; c.shift()) --n;
            return c[0] ? ((e.d = c), (e.e = R(c, n)), l ? P(e, u, s) : e) : new p(3 === s ? -0 : 0);
        }),
    (x.modulo = x.mod =
        function (e) {
            var t,
                n = this.constructor;
            return ((e = new n(e)), this.d && e.s && (!e.d || e.d[0]))
                ? e.d && (!this.d || this.d[0])
                    ? ((l = !1),
                      9 == n.modulo
                          ? ((t = A(this, e.abs(), 0, 3, 1)), (t.s *= e.s))
                          : (t = A(this, e, 0, n.modulo, 1)),
                      (t = t.times(e)),
                      (l = !0),
                      this.minus(t))
                    : P(new n(this), n.precision, n.rounding)
                : new n(0 / 0);
        }),
    (x.naturalExponential = x.exp =
        function () {
            return U(this);
        }),
    (x.naturalLogarithm = x.ln =
        function () {
            return F(this);
        }),
    (x.negated = x.neg =
        function () {
            var e = new this.constructor(this);
            return ((e.s = -e.s), P(e));
        }),
    (x.plus = x.add =
        function (e) {
            var t,
                n,
                r,
                i,
                a,
                o,
                u,
                s,
                c,
                f,
                d = this.constructor;
            if (((e = new d(e)), !this.d || !e.d))
                return (
                    this.s && e.s ? this.d || (e = new d(e.d || this.s === e.s ? this : 0 / 0)) : (e = new d(0 / 0)), e
                );
            if (this.s != e.s) return ((e.s = -e.s), this.minus(e));
            if (((c = this.d), (f = e.d), (u = d.precision), (s = d.rounding), !c[0] || !f[0]))
                return (f[0] || (e = new d(this)), l ? P(e, u, s) : e);
            if (((a = m(this.e / 7)), (r = m(e.e / 7)), (c = c.slice()), (i = a - r))) {
                for (
                    i < 0 ? ((n = c), (i = -i), (o = f.length)) : ((n = f), (r = a), (o = c.length)),
                        i > (o = (a = Math.ceil(u / 7)) > o ? a + 1 : o + 1) && ((i = o), (n.length = 1)),
                        n.reverse();
                    i--;
                )
                    n.push(0);
                n.reverse();
            }
            for ((o = c.length) - (i = f.length) < 0 && ((i = o), (n = f), (f = c), (c = n)), t = 0; i;)
                ((t = ((c[--i] = c[i] + f[i] + t) / 1e7) | 0), (c[i] %= 1e7));
            for (t && (c.unshift(t), ++r), o = c.length; 0 == c[--o];) c.pop();
            return ((e.d = c), (e.e = R(c, r)), l ? P(e, u, s) : e);
        }),
    (x.precision = x.sd =
        function (e) {
            var t;
            if (void 0 !== e && !!e !== e && 1 !== e && 0 !== e) throw Error(f + e);
            return (this.d ? ((t = M(this.d)), e && this.e + 1 > t && (t = this.e + 1)) : (t = 0 / 0), t);
        }),
    (x.round = function () {
        var e = this.constructor;
        return P(new e(this), this.e + 1, e.rounding);
    }),
    (x.sine = x.sin =
        function () {
            var e,
                t,
                n = this,
                r = n.constructor;
            return n.isFinite()
                ? n.isZero()
                    ? new r(n)
                    : ((e = r.precision),
                      (t = r.rounding),
                      (r.precision = e + Math.max(n.e, n.sd()) + 7),
                      (r.rounding = 1),
                      (n = (function (e, t) {
                          var n,
                              r = t.d.length;
                          if (r < 3) return t.isZero() ? t : Z(e, 2, t, t);
                          ((n = (n = 1.4 * Math.sqrt(r)) > 16 ? 16 : 0 | n),
                              (t = Z(e, 2, (t = t.times(1 / W(5, n))), t)));
                          for (var i, a = new e(5), o = new e(16), u = new e(20); n--;)
                              ((i = t.times(t)), (t = t.times(a.plus(i.times(o.times(i).minus(u))))));
                          return t;
                      })(r, B(r, n))),
                      (r.precision = e),
                      (r.rounding = t),
                      P(i > 2 ? n.neg() : n, e, t, !0))
                : new r(0 / 0);
        }),
    (x.squareRoot = x.sqrt =
        function () {
            var e,
                t,
                n,
                r,
                i,
                a,
                o = this.d,
                u = this.e,
                s = this.s,
                c = this.constructor;
            if (1 !== s || !o || !o[0]) return new c(!s || (s < 0 && (!o || o[0])) ? 0 / 0 : o ? this : 1 / 0);
            for (
                l = !1,
                    0 == (s = Math.sqrt(+this)) || 1 / 0 == s
                        ? (((t = S(o)).length + u) % 2 == 0 && (t += "0"),
                          (s = Math.sqrt(t)),
                          (u = m((u + 1) / 2) - (u < 0 || u % 2)),
                          (r = new c(
                              (t = 1 / 0 == s ? "5e" + u : (t = s.toExponential()).slice(0, t.indexOf("e") + 1) + u),
                          )))
                        : (r = new c(s.toString())),
                    n = (u = c.precision) + 3;
                ;
            )
                if (
                    ((r = (a = r).plus(A(this, a, n + 2, 1)).times(0.5)),
                    S(a.d).slice(0, n) === (t = S(r.d)).slice(0, n))
                ) {
                    if ("9999" != (t = t.slice(n - 3, n + 1)) && (i || "4999" != t)) {
                        (+t && (+t.slice(1) || "5" != t.charAt(0))) || (P(r, u + 1, 1), (e = !r.times(r).eq(this)));
                        break;
                    }
                    if (!i && (P(a, u + 1, 0), a.times(a).eq(this))) {
                        r = a;
                        break;
                    }
                    ((n += 4), (i = 1));
                }
            return ((l = !0), P(r, u, c.rounding, e));
        }),
    (x.tangent = x.tan =
        function () {
            var e,
                t,
                n = this,
                r = n.constructor;
            return n.isFinite()
                ? n.isZero()
                    ? new r(n)
                    : ((e = r.precision),
                      (t = r.rounding),
                      (r.precision = e + 10),
                      (r.rounding = 1),
                      ((n = n.sin()).s = 1),
                      (n = A(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0)),
                      (r.precision = e),
                      (r.rounding = t),
                      P(2 == i || 4 == i ? n.neg() : n, e, t, !0))
                : new r(0 / 0);
        }),
    (x.times = x.mul =
        function (e) {
            var t,
                n,
                r,
                i,
                a,
                o,
                u,
                s,
                c,
                f = this.constructor,
                d = this.d,
                h = (e = new f(e)).d;
            if (((e.s *= this.s), !d || !d[0] || !h || !h[0]))
                return new f(!e.s || (d && !d[0] && !h) || (h && !h[0] && !d) ? 0 / 0 : !d || !h ? e.s / 0 : 0 * e.s);
            for (
                n = m(this.e / 7) + m(e.e / 7),
                    (s = d.length) < (c = h.length) && ((a = d), (d = h), (h = a), (o = s), (s = c), (c = o)),
                    a = [],
                    r = o = s + c;
                r--;
            )
                a.push(0);
            for (r = c; --r >= 0;) {
                for (t = 0, i = s + r; i > r;)
                    ((u = a[i] + h[r] * d[i - r - 1] + t), (a[i--] = (u % 1e7) | 0), (t = (u / 1e7) | 0));
                a[i] = ((a[i] + t) % 1e7) | 0;
            }
            for (; !a[--o];) a.pop();
            return (t ? ++n : a.shift(), (e.d = a), (e.e = R(a, n)), l ? P(e, f.precision, f.rounding) : e);
        }),
    (x.toBinary = function (e, t) {
        return H(this, 2, e, t);
    }),
    (x.toDecimalPlaces = x.toDP =
        function (e, t) {
            var n = this,
                r = n.constructor;
            return ((n = new r(n)), void 0 === e)
                ? n
                : (O(e, 0, 1e9), void 0 === t ? (t = r.rounding) : O(t, 0, 8), P(n, e + n.e + 1, t));
        }),
    (x.toExponential = function (e, t) {
        var n,
            r = this,
            i = r.constructor;
        return (
            void 0 === e
                ? (n = C(r, !0))
                : (O(e, 0, 1e9),
                  void 0 === t ? (t = i.rounding) : O(t, 0, 8),
                  (n = C((r = P(new i(r), e + 1, t)), !0, e + 1))),
            r.isNeg() && !r.isZero() ? "-" + n : n
        );
    }),
    (x.toFixed = function (e, t) {
        var n,
            r,
            i = this.constructor;
        return (
            void 0 === e
                ? (n = C(this))
                : (O(e, 0, 1e9),
                  void 0 === t ? (t = i.rounding) : O(t, 0, 8),
                  (n = C((r = P(new i(this), e + this.e + 1, t)), !1, e + r.e + 1))),
            this.isNeg() && !this.isZero() ? "-" + n : n
        );
    }),
    (x.toFraction = function (e) {
        var t,
            n,
            r,
            i,
            a,
            o,
            u,
            s,
            c,
            d,
            h,
            p,
            m = this.d,
            v = this.constructor;
        if (!m) return new v(this);
        if (
            ((c = n = new v(1)),
            (r = s = new v(0)),
            (o = (a = (t = new v(r)).e = M(m) - this.e - 1) % 7),
            (t.d[0] = y(10, o < 0 ? 7 + o : o)),
            null == e)
        )
            e = a > 0 ? t : c;
        else {
            if (!(u = new v(e)).isInt() || u.lt(c)) throw Error(f + u);
            e = u.gt(t) ? (a > 0 ? t : c) : u;
        }
        for (
            l = !1, u = new v(S(m)), d = v.precision, v.precision = a = 7 * m.length * 2;
            (h = A(u, t, 0, 1, 1)), 1 != (i = n.plus(h.times(r))).cmp(e);
        )
            ((n = r), (r = i), (i = c), (c = s.plus(h.times(i))), (s = i), (i = t), (t = u.minus(h.times(i))), (u = i));
        return (
            (i = A(e.minus(n), r, 0, 1, 1)),
            (s = s.plus(i.times(c))),
            (n = n.plus(i.times(r))),
            (s.s = c.s = this.s),
            (p =
                1 >
                A(c, r, a, 1)
                    .minus(this)
                    .abs()
                    .cmp(A(s, n, a, 1).minus(this).abs())
                    ? [c, r]
                    : [s, n]),
            (v.precision = d),
            (l = !0),
            p
        );
    }),
    (x.toHexadecimal = x.toHex =
        function (e, t) {
            return H(this, 16, e, t);
        }),
    (x.toNearest = function (e, t) {
        var n = this,
            r = n.constructor;
        if (((n = new r(n)), null == e)) {
            if (!n.d) return n;
            ((e = new r(1)), (t = r.rounding));
        } else {
            if (((e = new r(e)), void 0 === t ? (t = r.rounding) : O(t, 0, 8), !n.d)) return e.s ? n : e;
            if (!e.d) return (e.s && (e.s = n.s), e);
        }
        return (e.d[0] ? ((l = !1), (n = A(n, e, 0, t, 1).times(e)), (l = !0), P(n)) : ((e.s = n.s), (n = e)), n);
    }),
    (x.toNumber = function () {
        return +this;
    }),
    (x.toOctal = function (e, t) {
        return H(this, 8, e, t);
    }),
    (x.toPower = x.pow =
        function (e) {
            var t,
                n,
                r,
                i,
                a,
                o,
                u = this,
                s = u.constructor,
                c = +(e = new s(e));
            if (!u.d || !e.d || !u.d[0] || !e.d[0]) return new s(y(+u, c));
            if ((u = new s(u)).eq(1)) return u;
            if (((r = s.precision), (a = s.rounding), e.eq(1))) return P(u, r, a);
            if ((t = m(e.e / 7)) >= e.d.length - 1 && (n = c < 0 ? -c : c) <= 0x1fffffffffffff)
                return ((i = N(s, u, n, r)), e.s < 0 ? new s(1).div(i) : P(i, r, a));
            if ((o = u.s) < 0) {
                if (t < e.d.length - 1) return new s(0 / 0);
                if (((1 & e.d[t]) == 0 && (o = 1), 0 == u.e && 1 == u.d[0] && 1 == u.d.length)) return ((u.s = o), u);
            }
            return (t =
                0 != (n = y(+u, c)) && isFinite(n)
                    ? new s(n + "").e
                    : m(c * (Math.log("0." + S(u.d)) / Math.LN10 + u.e + 1))) >
                s.maxE + 1 || t < s.minE - 1
                ? new s(t > 0 ? o / 0 : 0)
                : ((l = !1),
                  (s.rounding = u.s = 1),
                  (n = Math.min(12, (t + "").length)),
                  (i = U(e.times(F(u, r + n)), r)).d &&
                      E((i = P(i, r + 5, 1)).d, r, a) &&
                      ((t = r + 10),
                      +S((i = P(U(e.times(F(u, t + n)), t), t + 5, 1)).d).slice(r + 1, r + 15) + 1 == 1e14 &&
                          (i = P(i, r + 1, 0))),
                  (i.s = o),
                  (l = !0),
                  (s.rounding = a),
                  P(i, r, a));
        }),
    (x.toPrecision = function (e, t) {
        var n,
            r = this,
            i = r.constructor;
        return (
            void 0 === e
                ? (n = C(r, r.e <= i.toExpNeg || r.e >= i.toExpPos))
                : (O(e, 1, 1e9),
                  void 0 === t ? (t = i.rounding) : O(t, 0, 8),
                  (n = C((r = P(new i(r), e, t)), e <= r.e || r.e <= i.toExpNeg, e))),
            r.isNeg() && !r.isZero() ? "-" + n : n
        );
    }),
    (x.toSignificantDigits = x.toSD =
        function (e, t) {
            var n = this.constructor;
            return (
                void 0 === e
                    ? ((e = n.precision), (t = n.rounding))
                    : (O(e, 1, 1e9), void 0 === t ? (t = n.rounding) : O(t, 0, 8)),
                P(new n(this), e, t)
            );
        }),
    (x.toString = function () {
        var e = this.constructor,
            t = C(this, this.e <= e.toExpNeg || this.e >= e.toExpPos);
        return this.isNeg() && !this.isZero() ? "-" + t : t;
    }),
    (x.truncated = x.trunc =
        function () {
            return P(new this.constructor(this), this.e + 1, 1);
        }),
    (x.valueOf = x.toJSON =
        function () {
            var e = this.constructor,
                t = C(this, this.e <= e.toExpNeg || this.e >= e.toExpPos);
            return this.isNeg() ? "-" + t : t;
        }));
var A = (function () {
    function e(e, t, n) {
        var r,
            i = 0,
            a = e.length;
        for (e = e.slice(); a--;) ((r = e[a] * t + i), (e[a] = (r % n) | 0), (i = (r / n) | 0));
        return (i && e.unshift(i), e);
    }
    function t(e, t, n, r) {
        var i, a;
        if (n != r) a = n > r ? 1 : -1;
        else
            for (i = a = 0; i < n; i++)
                if (e[i] != t[i]) {
                    a = e[i] > t[i] ? 1 : -1;
                    break;
                }
        return a;
    }
    function n(e, t, n, r) {
        for (var i = 0; n--;) ((e[n] -= i), (i = +(e[n] < t[n])), (e[n] = i * r + e[n] - t[n]));
        for (; !e[0] && e.length > 1;) e.shift();
    }
    return function (i, a, o, u, s, l) {
        var c,
            f,
            d,
            h,
            p,
            y,
            v,
            g,
            b,
            _,
            w,
            k,
            x,
            S,
            O,
            E,
            T,
            A,
            C,
            R,
            j = i.constructor,
            D = i.s == a.s ? 1 : -1,
            M = i.d,
            z = a.d;
        if (!M || !M[0] || !z || !z[0])
            return new j(!i.s || !a.s || (M ? z && M[0] == z[0] : !z) ? 0 / 0 : (M && 0 == M[0]) || !z ? 0 * D : D / 0);
        for (
            l ? ((p = 1), (f = i.e - a.e)) : ((l = 1e7), (p = 7), (f = m(i.e / p) - m(a.e / p))),
                C = z.length,
                T = M.length,
                _ = (b = new j(D)).d = [],
                d = 0;
            z[d] == (M[d] || 0);
            d++
        );
        if (
            (z[d] > (M[d] || 0) && f--,
            null == o ? ((S = o = j.precision), (u = j.rounding)) : (S = s ? o + (i.e - a.e) + 1 : o),
            S < 0)
        )
            (_.push(1), (y = !0));
        else {
            if (((S = (S / p + 2) | 0), (d = 0), 1 == C)) {
                for (h = 0, z = z[0], S++; (d < T || h) && S--; d++)
                    ((O = h * l + (M[d] || 0)), (_[d] = (O / z) | 0), (h = (O % z) | 0));
                y = h || d < T;
            } else {
                for (
                    (h = (l / (z[0] + 1)) | 0) > 1 &&
                        ((z = e(z, h, l)), (M = e(M, h, l)), (C = z.length), (T = M.length)),
                        E = C,
                        k = (w = M.slice(0, C)).length;
                    k < C;
                )
                    w[k++] = 0;
                ((R = z.slice()).unshift(0), (A = z[0]), z[1] >= l / 2 && ++A);
                do
                    ((h = 0),
                        (c = t(z, w, C, k)) < 0
                            ? ((x = w[0]),
                              C != k && (x = x * l + (w[1] || 0)),
                              (h = (x / A) | 0) > 1
                                  ? (h >= l && (h = l - 1),
                                    (g = (v = e(z, h, l)).length),
                                    (k = w.length),
                                    1 == (c = t(v, w, g, k)) && (h--, n(v, C < g ? R : z, g, l)))
                                  : (0 == h && (c = h = 1), (v = z.slice())),
                              (g = v.length) < k && v.unshift(0),
                              n(w, v, k, l),
                              -1 == c && ((k = w.length), (c = t(z, w, C, k)) < 1 && (h++, n(w, C < k ? R : z, k, l))),
                              (k = w.length))
                            : 0 === c && (h++, (w = [0])),
                        (_[d++] = h),
                        c && w[0] ? (w[k++] = M[E] || 0) : ((w = [M[E]]), (k = 1)));
                while ((E++ < T || void 0 !== w[0]) && S--);
                y = void 0 !== w[0];
            }
            _[0] || _.shift();
        }
        if (1 == p) ((b.e = f), (r = y));
        else {
            for (d = 1, h = _[0]; h >= 10; h /= 10) d++;
            ((b.e = d + f * p - 1), P(b, s ? o + b.e + 1 : o, u, y));
        }
        return b;
    };
})();
function P(e, t, n, r) {
    var i,
        a,
        o,
        u,
        s,
        c,
        f,
        d,
        h,
        p = e.constructor;
    a: if (null != t) {
        if (!(d = e.d)) return e;
        for (i = 1, u = d[0]; u >= 10; u /= 10) i++;
        if ((a = t - i) < 0) ((a += 7), (o = t), (s = (((f = d[(h = 0)]) / y(10, i - o - 1)) % 10) | 0));
        else if ((h = Math.ceil((a + 1) / 7)) >= (u = d.length))
            if (r) {
                for (; u++ <= h;) d.push(0);
                ((f = s = 0), (i = 1), (a %= 7), (o = a - 7 + 1));
            } else break a;
        else {
            for (f = u = d[h], i = 1; u >= 10; u /= 10) i++;
            ((a %= 7), (s = (o = a - 7 + i) < 0 ? 0 : ((f / y(10, i - o - 1)) % 10) | 0));
        }
        if (
            ((r = r || t < 0 || void 0 !== d[h + 1] || (o < 0 ? f : f % y(10, i - o - 1))),
            (c =
                n < 4
                    ? (s || r) && (0 == n || n == (e.s < 0 ? 3 : 2))
                    : s > 5 ||
                      (5 == s &&
                          (4 == n ||
                              r ||
                              (6 == n && ((a > 0 ? (o > 0 ? f / y(10, i - o) : 0) : d[h - 1]) % 10) & 1) ||
                              n == (e.s < 0 ? 8 : 7)))),
            t < 1 || !d[0])
        )
            return (
                (d.length = 0),
                c ? ((t -= e.e + 1), (d[0] = y(10, (7 - (t % 7)) % 7)), (e.e = -t || 0)) : (d[0] = e.e = 0),
                e
            );
        if (
            (0 == a
                ? ((d.length = h), (u = 1), h--)
                : ((d.length = h + 1),
                  (u = y(10, 7 - a)),
                  (d[h] = o > 0 ? (((f / y(10, i - o)) % y(10, o)) | 0) * u : 0)),
            c)
        )
            for (;;)
                if (0 == h) {
                    for (a = 1, o = d[0]; o >= 10; o /= 10) a++;
                    for (o = d[0] += u, u = 1; o >= 10; o /= 10) u++;
                    a != u && (e.e++, 1e7 == d[0] && (d[0] = 1));
                    break;
                } else {
                    if (((d[h] += u), 1e7 != d[h])) break;
                    ((d[h--] = 0), (u = 1));
                }
        for (a = d.length; 0 === d[--a];) d.pop();
    }
    return (l && (e.e > p.maxE ? ((e.d = null), (e.e = 0 / 0)) : e.e < p.minE && ((e.e = 0), (e.d = [0]))), e);
}
function C(e, t, n) {
    if (!e.isFinite()) return Y(e);
    var r,
        i = e.e,
        a = S(e.d),
        o = a.length;
    return (
        t
            ? (n && (r = n - o) > 0
                  ? (a = a.charAt(0) + "." + a.slice(1) + z(r))
                  : o > 1 && (a = a.charAt(0) + "." + a.slice(1)),
              (a = a + (e.e < 0 ? "e" : "e+") + e.e))
            : i < 0
              ? ((a = "0." + z(-i - 1) + a), n && (r = n - o) > 0 && (a += z(r)))
              : i >= o
                ? ((a += z(i + 1 - o)), n && (r = n - i - 1) > 0 && (a = a + "." + z(r)))
                : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)),
                  n && (r = n - o) > 0 && (i + 1 === o && (a += "."), (a += z(r)))),
        a
    );
}
function R(e, t) {
    var n = e[0];
    for (t *= 7; n >= 10; n /= 10) t++;
    return t;
}
function j(e, t, n) {
    if (t > w) throw ((l = !0), n && (e.precision = n), Error(d));
    return P(new e(o), t, 1, !0);
}
function D(e, t, n) {
    if (t > k) throw Error(d);
    return P(new e(u), t, n, !0);
}
function M(e) {
    var t = e.length - 1,
        n = 7 * t + 1;
    if ((t = e[t])) {
        for (; t % 10 == 0; t /= 10) n--;
        for (t = e[0]; t >= 10; t /= 10) n++;
    }
    return n;
}
function z(e) {
    for (var t = ""; e--;) t += "0";
    return t;
}
function N(e, t, n, r) {
    var i,
        a = new e(1),
        o = Math.ceil(r / 7 + 4);
    for (l = !1; ;) {
        if ((n % 2 && q((a = a.times(t)).d, o) && (i = !0), 0 === (n = m(n / 2)))) {
            ((n = a.d.length - 1), i && 0 === a.d[n] && ++a.d[n]);
            break;
        }
        q((t = t.times(t)).d, o);
    }
    return ((l = !0), a);
}
function L(e) {
    return 1 & e.d[e.d.length - 1];
}
function I(e, t, n) {
    for (var r, i, a = new e(t[0]), o = 0; ++o < t.length;) {
        if (!(i = new e(t[o])).s) {
            a = i;
            break;
        }
        ((r = a.cmp(i)) === n || (0 === r && a.s === n)) && (a = i);
    }
    return a;
}
function U(e, t) {
    var n,
        r,
        i,
        a,
        o,
        u,
        s,
        c = 0,
        f = 0,
        d = 0,
        h = e.constructor,
        p = h.rounding,
        m = h.precision;
    if (!e.d || !e.d[0] || e.e > 17)
        return new h(e.d ? (!e.d[0] ? 1 : e.s < 0 ? 0 : 1 / 0) : e.s ? (e.s < 0 ? 0 : e) : 0 / 0);
    for (null == t ? ((l = !1), (s = m)) : (s = t), u = new h(0.03125); e.e > -2;) ((e = e.times(u)), (d += 5));
    for (s += r = ((Math.log(y(2, d)) / Math.LN10) * 2 + 5) | 0, n = a = o = new h(1), h.precision = s; ;) {
        if (
            ((a = P(a.times(e), s, 1)),
            (n = n.times(++f)),
            S((u = o.plus(A(a, n, s, 1))).d).slice(0, s) === S(o.d).slice(0, s))
        ) {
            for (i = d; i--;) o = P(o.times(o), s, 1);
            if (null != t) return ((h.precision = m), o);
            if (!(c < 3 && E(o.d, s - r, p, c))) return P(o, (h.precision = m), p, (l = !0));
            ((h.precision = s += 10), (n = a = u = new h(1)), (f = 0), c++);
        }
        o = u;
    }
}
function F(e, t) {
    var n,
        r,
        i,
        a,
        o,
        u,
        s,
        c,
        f,
        d,
        h,
        p = 1,
        m = e,
        y = m.d,
        v = m.constructor,
        g = v.rounding,
        b = v.precision;
    if (m.s < 0 || !y || !y[0] || (!m.e && 1 == y[0] && 1 == y.length))
        return new v(y && !y[0] ? -1 / 0 : 1 != m.s ? 0 / 0 : y ? 0 : m);
    if (
        (null == t ? ((l = !1), (f = b)) : (f = t),
        (v.precision = f += 10),
        (r = (n = S(y)).charAt(0)),
        !(15e14 > Math.abs((a = m.e))))
    )
        return (
            (c = j(v, f + 2, b).times(a + "")),
            (m = F(new v(r + "." + n.slice(1)), f - 10).plus(c)),
            (v.precision = b),
            null == t ? P(m, b, g, (l = !0)) : m
        );
    for (; (r < 7 && 1 != r) || (1 == r && n.charAt(1) > 3);) ((r = (n = S((m = m.times(e)).d)).charAt(0)), p++);
    for (
        a = m.e,
            r > 1 ? ((m = new v("0." + n)), a++) : (m = new v(r + "." + n.slice(1))),
            d = m,
            s = o = m = A(m.minus(1), m.plus(1), f, 1),
            h = P(m.times(m), f, 1),
            i = 3;
        ;
    ) {
        if (((o = P(o.times(h), f, 1)), S((c = s.plus(A(o, new v(i), f, 1))).d).slice(0, f) === S(s.d).slice(0, f))) {
            if (
                ((s = s.times(2)),
                0 !== a && (s = s.plus(j(v, f + 2, b).times(a + ""))),
                (s = A(s, new v(p), f, 1)),
                null != t)
            )
                return ((v.precision = b), s);
            if (!E(s.d, f - 10, g, u)) return P(s, (v.precision = b), g, (l = !0));
            ((v.precision = f += 10),
                (c = o = m = A(d.minus(1), d.plus(1), f, 1)),
                (h = P(m.times(m), f, 1)),
                (i = u = 1));
        }
        ((s = c), (i += 2));
    }
}
function Y(e) {
    return String((e.s * e.s) / 0);
}
function $(e, t) {
    var n, r, i;
    for (
        (n = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
            (r = t.search(/e/i)) > 0
                ? (n < 0 && (n = r), (n += +t.slice(r + 1)), (t = t.substring(0, r)))
                : n < 0 && (n = t.length),
            r = 0;
        48 === t.charCodeAt(r);
        r++
    );
    for (i = t.length; 48 === t.charCodeAt(i - 1); --i);
    if ((t = t.slice(r, i))) {
        if (((i -= r), (e.e = n = n - r - 1), (e.d = []), (r = (n + 1) % 7), n < 0 && (r += 7), r < i)) {
            for (r && e.d.push(+t.slice(0, r)), i -= 7; r < i;) e.d.push(+t.slice(r, (r += 7)));
            r = 7 - (t = t.slice(r)).length;
        } else r -= i;
        for (; r--;) t += "0";
        (e.d.push(+t),
            l &&
                (e.e > e.constructor.maxE
                    ? ((e.d = null), (e.e = 0 / 0))
                    : e.e < e.constructor.minE && ((e.e = 0), (e.d = [0]))));
    } else ((e.e = 0), (e.d = [0]));
    return e;
}
function Z(e, t, n, r, i) {
    var a,
        o,
        u,
        s,
        c = e.precision,
        f = Math.ceil(c / 7);
    for (l = !1, s = n.times(n), u = new e(r); ;) {
        if (
            ((o = A(u.times(s), new e(t++ * t++), c, 1)),
            (u = i ? r.plus(o) : r.minus(o)),
            (r = A(o.times(s), new e(t++ * t++), c, 1)),
            void 0 !== (o = u.plus(r)).d[f])
        ) {
            for (a = f; o.d[a] === u.d[a] && a--;);
            if (-1 == a) break;
        }
        ((a = u), (u = r), (r = o), (o = a));
    }
    return ((l = !0), (o.d.length = f + 1), o);
}
function W(e, t) {
    for (var n = e; --t;) n *= e;
    return n;
}
function B(e, t) {
    var n,
        r = t.s < 0,
        a = D(e, e.precision, 1),
        o = a.times(0.5);
    if ((t = t.abs()).lte(o)) return ((i = r ? 4 : 1), t);
    if ((n = t.divToInt(a)).isZero()) i = r ? 3 : 2;
    else {
        if ((t = t.minus(n.times(a))).lte(o)) return ((i = L(n) ? (r ? 2 : 3) : r ? 4 : 1), t);
        i = L(n) ? (r ? 1 : 4) : r ? 3 : 2;
    }
    return t.minus(a).abs();
}
function H(e, t, n, i) {
    var o,
        u,
        s,
        l,
        c,
        f,
        d,
        h,
        p,
        m = e.constructor,
        y = void 0 !== n;
    if (
        (y ? (O(n, 1, 1e9), void 0 === i ? (i = m.rounding) : O(i, 0, 8)) : ((n = m.precision), (i = m.rounding)),
        e.isFinite())
    ) {
        for (
            s = (d = C(e)).indexOf("."),
                y ? ((o = 2), 16 == t ? (n = 4 * n - 3) : 8 == t && (n = 3 * n - 2)) : (o = t),
                s >= 0 &&
                    ((d = d.replace(".", "")),
                    ((p = new m(1)).e = d.length - s),
                    (p.d = T(C(p), 10, o)),
                    (p.e = p.d.length)),
                u = c = (h = T(d, 10, o)).length;
            0 == h[--c];
        )
            h.pop();
        if (h[0]) {
            if (
                (s < 0
                    ? u--
                    : (((e = new m(e)).d = h), (e.e = u), (h = (e = A(e, p, n, i, 0, o)).d), (u = e.e), (f = r)),
                (s = h[n]),
                (l = o / 2),
                (f = f || void 0 !== h[n + 1]),
                (f =
                    i < 4
                        ? (void 0 !== s || f) && (0 === i || i === (e.s < 0 ? 3 : 2))
                        : s > l || (s === l && (4 === i || f || (6 === i && 1 & h[n - 1]) || i === (e.s < 0 ? 8 : 7)))),
                (h.length = n),
                f)
            )
                for (; ++h[--n] > o - 1;) ((h[n] = 0), n || (++u, h.unshift(1)));
            for (c = h.length; !h[c - 1]; --c);
            for (s = 0, d = ""; s < c; s++) d += a.charAt(h[s]);
            if (y) {
                if (c > 1)
                    if (16 == t || 8 == t) {
                        for (s = 16 == t ? 4 : 3, --c; c % s; c++) d += "0";
                        for (c = (h = T(d, o, t)).length; !h[c - 1]; --c);
                        for (s = 1, d = "1."; s < c; s++) d += a.charAt(h[s]);
                    } else d = d.charAt(0) + "." + d.slice(1);
                d = d + (u < 0 ? "p" : "p+") + u;
            } else if (u < 0) {
                for (; ++u;) d = "0" + d;
                d = "0." + d;
            } else if (++u > c) for (u -= c; u--;) d += "0";
            else u < c && (d = d.slice(0, u) + "." + d.slice(u));
        } else d = y ? "0p+0" : "0";
        d = (16 == t ? "0x" : 2 == t ? "0b" : 8 == t ? "0o" : "") + d;
    } else d = Y(e);
    return e.s < 0 ? "-" + d : d;
}
function q(e, t) {
    if (e.length > t) return ((e.length = t), !0);
}
function V(e) {
    return new this(e).abs();
}
function G(e) {
    return new this(e).acos();
}
function X(e) {
    return new this(e).acosh();
}
function K(e, t) {
    return new this(e).plus(t);
}
function Q(e) {
    return new this(e).asin();
}
function J(e) {
    return new this(e).asinh();
}
function ee(e) {
    return new this(e).atan();
}
function et(e) {
    return new this(e).atanh();
}
function en(e, t) {
    ((e = new this(e)), (t = new this(t)));
    var n,
        r = this.precision,
        i = this.rounding,
        a = r + 4;
    return (
        e.s && t.s
            ? e.d || t.d
                ? !t.d || e.isZero()
                    ? ((n = t.s < 0 ? D(this, r, i) : new this(0)).s = e.s)
                    : !e.d || t.isZero()
                      ? ((n = D(this, a, 1).times(0.5)).s = e.s)
                      : t.s < 0
                        ? ((this.precision = a),
                          (this.rounding = 1),
                          (n = this.atan(A(e, t, a, 1))),
                          (t = D(this, a, 1)),
                          (this.precision = r),
                          (this.rounding = i),
                          (n = e.s < 0 ? n.minus(t) : n.plus(t)))
                        : (n = this.atan(A(e, t, a, 1)))
                : ((n = D(this, a, 1).times(t.s > 0 ? 0.25 : 0.75)).s = e.s)
            : (n = new this(0 / 0)),
        n
    );
}
function er(e) {
    return new this(e).cbrt();
}
function ei(e) {
    return P((e = new this(e)), e.e + 1, 2);
}
function ea(e, t, n) {
    return new this(e).clamp(t, n);
}
function eo(e) {
    if (!e || "object" != typeof e) throw Error(c + "Object expected");
    var t,
        n,
        r,
        i = !0 === e.defaults,
        a = [
            "precision",
            1,
            1e9,
            "rounding",
            0,
            8,
            "toExpNeg",
            -9e15,
            0,
            "toExpPos",
            0,
            9e15,
            "maxE",
            0,
            9e15,
            "minE",
            -9e15,
            0,
            "modulo",
            0,
            9,
        ];
    for (t = 0; t < a.length; t += 3)
        if (((n = a[t]), i && (this[n] = s[n]), void 0 !== (r = e[n])))
            if (m(r) === r && r >= a[t + 1] && r <= a[t + 2]) this[n] = r;
            else throw Error(f + n + ": " + r);
    if (((n = "crypto"), i && (this[n] = s[n]), void 0 !== (r = e[n])))
        if (!0 === r || !1 === r || 0 === r || 1 === r)
            if (r)
                if ("u" > typeof crypto && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[n] = !0;
                else throw Error(h);
            else this[n] = !1;
        else throw Error(f + n + ": " + r);
    return this;
}
function eu(e) {
    return new this(e).cos();
}
function es(e) {
    return new this(e).cosh();
}
function el(e, t) {
    return new this(e).div(t);
}
function ec(e) {
    return new this(e).exp();
}
function ef(e) {
    return P((e = new this(e)), e.e + 1, 3);
}
function ed() {
    var e,
        t,
        n = new this(0);
    for (e = 0, l = !1; e < arguments.length;)
        if (((t = new this(arguments[e++])), t.d)) n.d && (n = n.plus(t.times(t)));
        else {
            if (t.s) return ((l = !0), new this(1 / 0));
            n = t;
        }
    return ((l = !0), n.sqrt());
}
function eh(e) {
    return e instanceof eM || (e && e.toStringTag === p) || !1;
}
function ep(e) {
    return new this(e).ln();
}
function em(e, t) {
    return new this(e).log(t);
}
function ey(e) {
    return new this(e).log(2);
}
function ev(e) {
    return new this(e).log(10);
}
function eg() {
    return I(this, arguments, -1);
}
function eb() {
    return I(this, arguments, 1);
}
function e_(e, t) {
    return new this(e).mod(t);
}
function ew(e, t) {
    return new this(e).mul(t);
}
function ek(e, t) {
    return new this(e).pow(t);
}
function ex(e) {
    var t,
        n,
        r,
        i,
        a = 0,
        o = new this(1),
        u = [];
    if ((void 0 === e ? (e = this.precision) : O(e, 1, 1e9), (r = Math.ceil(e / 7)), this.crypto))
        if (crypto.getRandomValues)
            for (t = crypto.getRandomValues(new Uint32Array(r)); a < r;)
                (i = t[a]) >= 429e7 ? (t[a] = crypto.getRandomValues(new Uint32Array(1))[0]) : (u[a++] = i % 1e7);
        else if (crypto.randomBytes) {
            for (t = crypto.randomBytes((r *= 4)); a < r;)
                (i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((127 & t[a + 3]) << 24)) >= 214e7
                    ? crypto.randomBytes(4).copy(t, a)
                    : (u.push(i % 1e7), (a += 4));
            a = r / 4;
        } else throw Error(h);
    else for (; a < r;) u[a++] = (1e7 * Math.random()) | 0;
    for (r = u[--a], e %= 7, r && e && ((i = y(10, 7 - e)), (u[a] = ((r / i) | 0) * i)); 0 === u[a]; a--) u.pop();
    if (a < 0) ((n = 0), (u = [0]));
    else {
        for (n = -1; 0 === u[0]; n -= 7) u.shift();
        for (r = 1, i = u[0]; i >= 10; i /= 10) r++;
        r < 7 && (n -= 7 - r);
    }
    return ((o.e = n), (o.d = u), o);
}
function eS(e) {
    return P((e = new this(e)), e.e + 1, this.rounding);
}
function eO(e) {
    return (e = new this(e)).d ? (e.d[0] ? e.s : 0 * e.s) : e.s || 0 / 0;
}
function eE(e) {
    return new this(e).sin();
}
function eT(e) {
    return new this(e).sinh();
}
function eA(e) {
    return new this(e).sqrt();
}
function eP(e, t) {
    return new this(e).sub(t);
}
function eC() {
    var e = 0,
        t = arguments,
        n = new this(t[0]);
    for (l = !1; n.s && ++e < t.length;) n = n.plus(t[e]);
    return ((l = !0), P(n, this.precision, this.rounding));
}
function eR(e) {
    return new this(e).tan();
}
function ej(e) {
    return new this(e).tanh();
}
function eD(e) {
    return P((e = new this(e)), e.e + 1, 1);
}
((x[Symbol.for("nodejs.util.inspect.custom")] = x.toString), (x[Symbol.toStringTag] = "Decimal"));
var eM = (x.constructor = (function e(t) {
    var n, r, i;
    function a(e) {
        var t, n, r;
        if (!(this instanceof a)) return new a(e);
        if (((this.constructor = a), eh(e))) {
            ((this.s = e.s),
                l
                    ? !e.d || e.e > a.maxE
                        ? ((this.e = 0 / 0), (this.d = null))
                        : e.e < a.minE
                          ? ((this.e = 0), (this.d = [0]))
                          : ((this.e = e.e), (this.d = e.d.slice()))
                    : ((this.e = e.e), (this.d = e.d ? e.d.slice() : e.d)));
            return;
        }
        if ("number" == (r = typeof e)) {
            if (0 === e) {
                ((this.s = 1 / e < 0 ? -1 : 1), (this.e = 0), (this.d = [0]));
                return;
            }
            if ((e < 0 ? ((e = -e), (this.s = -1)) : (this.s = 1), e === ~~e && e < 1e7)) {
                for (t = 0, n = e; n >= 10; n /= 10) t++;
                l
                    ? t > a.maxE
                        ? ((this.e = 0 / 0), (this.d = null))
                        : t < a.minE
                          ? ((this.e = 0), (this.d = [0]))
                          : ((this.e = t), (this.d = [e]))
                    : ((this.e = t), (this.d = [e]));
                return;
            }
            if (0 * e != 0) {
                (e || (this.s = 0 / 0), (this.e = 0 / 0), (this.d = null));
                return;
            }
            return $(this, e.toString());
        }
        if ("string" === r)
            return (
                45 === (n = e.charCodeAt(0))
                    ? ((e = e.slice(1)), (this.s = -1))
                    : (43 === n && (e = e.slice(1)), (this.s = 1)),
                _.test(e)
                    ? $(this, e)
                    : (function (e, t) {
                          var n, r, i, a, o, u, s, c, d;
                          if (t.indexOf("_") > -1) {
                              if (((t = t.replace(/(\d)_(?=\d)/g, "$1")), _.test(t))) return $(e, t);
                          } else if ("Infinity" === t || "NaN" === t)
                              return (+t || (e.s = 0 / 0), (e.e = 0 / 0), (e.d = null), e);
                          if (g.test(t)) ((n = 16), (t = t.toLowerCase()));
                          else if (v.test(t)) n = 2;
                          else if (b.test(t)) n = 8;
                          else throw Error(f + t);
                          for (
                              (a = t.search(/p/i)) > 0
                                  ? ((s = +t.slice(a + 1)), (t = t.substring(2, a)))
                                  : (t = t.slice(2)),
                                  o = (a = t.indexOf(".")) >= 0,
                                  r = e.constructor,
                                  o &&
                                      ((a = (u = (t = t.replace(".", "")).length) - a), (i = N(r, new r(n), a, 2 * a))),
                                  a = d = (c = T(t, n, 1e7)).length - 1;
                              0 === c[a];
                              --a
                          )
                              c.pop();
                          return a < 0
                              ? new r(0 * e.s)
                              : ((e.e = R(c, d)),
                                (e.d = c),
                                (l = !1),
                                o && (e = A(e, i, 4 * u)),
                                s && (e = e.times(54 > Math.abs(s) ? y(2, s) : eM.pow(2, s))),
                                (l = !0),
                                e);
                      })(this, e)
            );
        if ("bigint" === r) return (e < 0 ? ((e = -e), (this.s = -1)) : (this.s = 1), $(this, e.toString()));
        throw Error(f + e);
    }
    if (
        ((a.prototype = x),
        (a.ROUND_UP = 0),
        (a.ROUND_DOWN = 1),
        (a.ROUND_CEIL = 2),
        (a.ROUND_FLOOR = 3),
        (a.ROUND_HALF_UP = 4),
        (a.ROUND_HALF_DOWN = 5),
        (a.ROUND_HALF_EVEN = 6),
        (a.ROUND_HALF_CEIL = 7),
        (a.ROUND_HALF_FLOOR = 8),
        (a.EUCLID = 9),
        (a.config = a.set = eo),
        (a.clone = e),
        (a.isDecimal = eh),
        (a.abs = V),
        (a.acos = G),
        (a.acosh = X),
        (a.add = K),
        (a.asin = Q),
        (a.asinh = J),
        (a.atan = ee),
        (a.atanh = et),
        (a.atan2 = en),
        (a.cbrt = er),
        (a.ceil = ei),
        (a.clamp = ea),
        (a.cos = eu),
        (a.cosh = es),
        (a.div = el),
        (a.exp = ec),
        (a.floor = ef),
        (a.hypot = ed),
        (a.ln = ep),
        (a.log = em),
        (a.log10 = ev),
        (a.log2 = ey),
        (a.max = eg),
        (a.min = eb),
        (a.mod = e_),
        (a.mul = ew),
        (a.pow = ek),
        (a.random = ex),
        (a.round = eS),
        (a.sign = eO),
        (a.sin = eE),
        (a.sinh = eT),
        (a.sqrt = eA),
        (a.sub = eP),
        (a.sum = eC),
        (a.tan = eR),
        (a.tanh = ej),
        (a.trunc = eD),
        void 0 === t && (t = {}),
        t && !0 !== t.defaults)
    )
        for (
            n = 0, i = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"];
            n < i.length;
        )
            t.hasOwnProperty((r = i[n++])) || (t[r] = this[r]);
    return (a.config(t), a);
})(s));
((o = new eM(o)), (u = new eM(u)), n.d(t, {}, { W: eM }));
