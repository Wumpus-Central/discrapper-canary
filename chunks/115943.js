var t = (function () {
    var e = {
        nextZero: function (e, t) {
            for (; 0 != e[t];) t++;
            return t;
        },
        readUshort: function (e, t) {
            return (e[t] << 8) | e[t + 1];
        },
        writeUshort: function (e, t, r) {
            ((e[t] = (r >> 8) & 255), (e[t + 1] = 255 & r));
        },
        readUint: function (e, t) {
            return 0x1000000 * e[t] + ((e[t + 1] << 16) | (e[t + 2] << 8) | e[t + 3]);
        },
        writeUint: function (e, t, r) {
            ((e[t] = (r >> 24) & 255), (e[t + 1] = (r >> 16) & 255), (e[t + 2] = (r >> 8) & 255), (e[t + 3] = 255 & r));
        },
        readASCII: function (e, t, r) {
            for (var n = "", i = 0; i < r; i++) n += String.fromCharCode(e[t + i]);
            return n;
        },
        writeASCII: function (e, t, r) {
            for (var n = 0; n < r.length; n++) e[t + n] = r.charCodeAt(n);
        },
        readBytes: function (e, t, r) {
            for (var n = [], i = 0; i < r; i++) n.push(e[t + i]);
            return n;
        },
        pad: function (e) {
            return e.length < 2 ? "0" + e : e;
        },
        readUTF8: function (t, r, n) {
            for (var i, a = "", o = 0; o < n; o++) a += "%" + e.pad(t[r + o].toString(16));
            try {
                i = decodeURIComponent(a);
            } catch (i) {
                return e.readASCII(t, r, n);
            }
            return i;
        },
    };
    function t(t, r, n, i) {
        var o = r * n,
            s = Math.ceil((r * a(i)) / 8),
            l = new Uint8Array(4 * o),
            u = new Uint32Array(l.buffer),
            c = i.ctype,
            d = i.depth,
            f = e.readUshort;
        if ((Date.now(), 6 == c)) {
            var h = o << 2;
            if (8 == d)
                for (var p = 0; p < h; p += 4)
                    ((l[p] = t[p]), (l[p + 1] = t[p + 1]), (l[p + 2] = t[p + 2]), (l[p + 3] = t[p + 3]));
            if (16 == d) for (var p = 0; p < h; p++) l[p] = t[p << 1];
        } else if (2 == c) {
            var m = i.tabs.tRNS;
            if (null == m) {
                if (8 == d)
                    for (var p = 0; p < o; p++) {
                        var g = 3 * p;
                        u[p] = -0x1000000 | (t[g + 2] << 16) | (t[g + 1] << 8) | t[g];
                    }
                if (16 == d)
                    for (var p = 0; p < o; p++) {
                        var g = 6 * p;
                        u[p] = -0x1000000 | (t[g + 4] << 16) | (t[g + 2] << 8) | t[g];
                    }
            } else {
                var y = m[0],
                    v = m[1],
                    b = m[2];
                if (8 == d)
                    for (var p = 0; p < o; p++) {
                        var _ = p << 2,
                            g = 3 * p;
                        ((u[p] = -0x1000000 | (t[g + 2] << 16) | (t[g + 1] << 8) | t[g]),
                            t[g] == y && t[g + 1] == v && t[g + 2] == b && (l[_ + 3] = 0));
                    }
                if (16 == d)
                    for (var p = 0; p < o; p++) {
                        var _ = p << 2,
                            g = 6 * p;
                        ((u[p] = -0x1000000 | (t[g + 4] << 16) | (t[g + 2] << 8) | t[g]),
                            f(t, g) == y && f(t, g + 2) == v && f(t, g + 4) == b && (l[_ + 3] = 0));
                    }
            }
        } else if (3 == c) {
            var w = i.tabs.PLTE,
                E = i.tabs.tRNS,
                x = E ? E.length : 0;
            if (1 == d)
                for (var T = 0; T < n; T++)
                    for (var C = T * s, P = T * r, p = 0; p < r; p++) {
                        var _ = (P + p) << 2,
                            S = (t[C + (p >> 3)] >> (7 - (7 & p))) & 1,
                            k = 3 * S;
                        ((l[_] = w[k]), (l[_ + 1] = w[k + 1]), (l[_ + 2] = w[k + 2]), (l[_ + 3] = S < x ? E[S] : 255));
                    }
            if (2 == d)
                for (var T = 0; T < n; T++)
                    for (var C = T * s, P = T * r, p = 0; p < r; p++) {
                        var _ = (P + p) << 2,
                            S = (t[C + (p >> 2)] >> (6 - ((3 & p) << 1))) & 3,
                            k = 3 * S;
                        ((l[_] = w[k]), (l[_ + 1] = w[k + 1]), (l[_ + 2] = w[k + 2]), (l[_ + 3] = S < x ? E[S] : 255));
                    }
            if (4 == d)
                for (var T = 0; T < n; T++)
                    for (var C = T * s, P = T * r, p = 0; p < r; p++) {
                        var _ = (P + p) << 2,
                            S = (t[C + (p >> 1)] >> (4 - ((1 & p) << 2))) & 15,
                            k = 3 * S;
                        ((l[_] = w[k]), (l[_ + 1] = w[k + 1]), (l[_ + 2] = w[k + 2]), (l[_ + 3] = S < x ? E[S] : 255));
                    }
            if (8 == d)
                for (var p = 0; p < o; p++) {
                    var _ = p << 2,
                        S = t[p],
                        k = 3 * S;
                    ((l[_] = w[k]), (l[_ + 1] = w[k + 1]), (l[_ + 2] = w[k + 2]), (l[_ + 3] = S < x ? E[S] : 255));
                }
        } else if (4 == c) {
            if (8 == d)
                for (var p = 0; p < o; p++) {
                    var _ = p << 2,
                        A = p << 1,
                        M = t[A];
                    ((l[_] = M), (l[_ + 1] = M), (l[_ + 2] = M), (l[_ + 3] = t[A + 1]));
                }
            if (16 == d)
                for (var p = 0; p < o; p++) {
                    var _ = p << 2,
                        A = p << 2,
                        M = t[A];
                    ((l[_] = M), (l[_ + 1] = M), (l[_ + 2] = M), (l[_ + 3] = t[A + 2]));
                }
        } else if (0 == c)
            for (var y = i.tabs.tRNS ? i.tabs.tRNS : -1, T = 0; T < n; T++) {
                var R = T * s,
                    O = T * r;
                if (1 == d)
                    for (var I = 0; I < r; I++) {
                        var M = 255 * ((t[R + (I >>> 3)] >>> (7 - (7 & I))) & 1),
                            D = 255 * (M != 255 * y);
                        u[O + I] = (D << 24) | (M << 16) | (M << 8) | M;
                    }
                else if (2 == d)
                    for (var I = 0; I < r; I++) {
                        var M = 85 * ((t[R + (I >>> 2)] >>> (6 - ((3 & I) << 1))) & 3),
                            D = 255 * (M != 85 * y);
                        u[O + I] = (D << 24) | (M << 16) | (M << 8) | M;
                    }
                else if (4 == d)
                    for (var I = 0; I < r; I++) {
                        var M = 17 * ((t[R + (I >>> 1)] >>> (4 - ((1 & I) << 2))) & 15),
                            D = 255 * (M != 17 * y);
                        u[O + I] = (D << 24) | (M << 16) | (M << 8) | M;
                    }
                else if (8 == d)
                    for (var I = 0; I < r; I++) {
                        var M = t[R + I],
                            D = 255 * (M != y);
                        u[O + I] = (D << 24) | (M << 16) | (M << 8) | M;
                    }
                else if (16 == d)
                    for (var I = 0; I < r; I++) {
                        var M = t[R + (I << 1)],
                            D = 255 * (f(t, R + (I << 1)) != y);
                        u[O + I] = (D << 24) | (M << 16) | (M << 8) | M;
                    }
            }
        return l;
    }
    function r(e, t, r, s) {
        Date.now();
        var l = new Uint8Array((Math.ceil((r * a(e)) / 8) + 1 + e.interlace) * s);
        return (
            (t = e.tabs.CgBI ? i(t, l) : n(t, l)),
            Date.now(),
            0 == e.interlace
                ? (t = o(t, e, 0, r, s))
                : 1 == e.interlace &&
                  (t = (function (e, t) {
                      for (
                          var r = t.width,
                              n = t.height,
                              i = a(t),
                              s = i >> 3,
                              l = Math.ceil((r * i) / 8),
                              u = new Uint8Array(n * l),
                              c = 0,
                              d = [0, 0, 4, 0, 2, 0, 1],
                              f = [0, 4, 0, 2, 0, 1, 0],
                              h = [8, 8, 8, 4, 4, 2, 2],
                              p = [8, 8, 4, 4, 2, 2, 1],
                              m = 0;
                          m < 7;
                      ) {
                          for (var g = h[m], y = p[m], v = 0, b = 0, _ = d[m]; _ < n;) ((_ += g), b++);
                          for (var w = f[m]; w < r;) ((w += y), v++);
                          var E = Math.ceil((v * i) / 8);
                          o(e, t, c, v, b);
                          for (var x = 0, T = d[m]; T < n;) {
                              for (var C = f[m], P = (c + x * E) << 3; C < r;) {
                                  if (1 == i) {
                                      var S = e[P >> 3];
                                      ((S = (S >> (7 - (7 & P))) & 1), (u[T * l + (C >> 3)] |= S << (7 - (7 & C))));
                                  }
                                  if (2 == i) {
                                      var S = e[P >> 3];
                                      ((S = (S >> (6 - (7 & P))) & 3),
                                          (u[T * l + (C >> 2)] |= S << (6 - ((3 & C) << 1))));
                                  }
                                  if (4 == i) {
                                      var S = e[P >> 3];
                                      ((S = (S >> (4 - (7 & P))) & 15),
                                          (u[T * l + (C >> 1)] |= S << (4 - ((1 & C) << 2))));
                                  }
                                  if (i >= 8) for (var k = T * l + C * s, A = 0; A < s; A++) u[k + A] = e[(P >> 3) + A];
                                  ((P += i), (C += y));
                              }
                              (x++, (T += g));
                          }
                          (v * b != 0 && (c += b * (1 + E)), (m += 1));
                      }
                      return u;
                  })(t, e)),
            t
        );
    }
    function n(e, t) {
        return i(new Uint8Array(e.buffer, 2, e.length - 6), t);
    }
    var i = (function () {
        var e,
            t,
            r =
                ((e = Uint16Array),
                (t = Uint32Array),
                {
                    m: new e(16),
                    v: new e(16),
                    d: [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
                    o: [
                        3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131,
                        163, 195, 227, 258, 999, 999, 999,
                    ],
                    z: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0],
                    B: new e(32),
                    p: [
                        1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049,
                        3073, 4097, 6145, 8193, 12289, 16385, 24577, 65535, 65535,
                    ],
                    w: [
                        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13,
                        13, 0, 0,
                    ],
                    h: new t(32),
                    g: new e(512),
                    s: [],
                    A: new e(32),
                    t: [],
                    k: new e(32768),
                    c: [],
                    a: [],
                    n: new e(32768),
                    e: [],
                    C: new e(512),
                    b: [],
                    i: new e(32768),
                    r: new t(286),
                    f: new t(30),
                    l: new t(19),
                    u: new t(15e3),
                    q: new e(65536),
                    j: new e(32768),
                });
        function n(e, t) {
            for (var n, i, a, o, s, l = e.length, u = r.v, o = 0; o <= t; o++) u[o] = 0;
            for (o = 1; o < l; o += 2) u[e[o]]++;
            var c = r.m;
            for (n = 0, u[0] = 0, i = 1; i <= t; i++) ((n = (n + u[i - 1]) << 1), (c[i] = n));
            for (a = 0; a < l; a += 2) 0 != (s = e[a + 1]) && ((e[a] = c[s]), c[s]++);
        }
        function i(e, t, n) {
            for (var i = e.length, a = r.i, o = 0; o < i; o += 2)
                if (0 != e[o + 1])
                    for (
                        var s = o >> 1, l = e[o + 1], u = (s << 4) | l, c = t - l, d = e[o] << c, f = d + (1 << c);
                        d != f;
                    )
                        ((n[a[d] >>> (15 - t)] = u), d++);
        }
        function a(e, t) {
            for (var n = r.i, i = 15 - t, a = 0; a < e.length; a += 2) {
                var o = e[a] << (t - e[a + 1]);
                e[a] = n[o] >>> i;
            }
        }
        for (var o = 0; o < 32768; o++) {
            var s = o;
            ((s =
                ((0xff00ff00 &
                    (s =
                        ((0xf0f0f0f0 &
                            (s =
                                ((0xcccccccc & (s = ((0xaaaaaaaa & s) >>> 1) | ((0x55555555 & s) << 1))) >>> 2) |
                                ((0x33333333 & s) << 2))) >>>
                            4) |
                        ((0xf0f0f0f & s) << 4))) >>>
                    8) |
                ((0xff00ff & s) << 8)),
                (r.i[o] = ((s >>> 16) | (s << 16)) >>> 17));
        }
        function l(e, t, r) {
            for (; 0 != t--;) e.push(0, r);
        }
        for (var o = 0; o < 32; o++) ((r.B[o] = (r.o[o] << 3) | r.z[o]), (r.h[o] = (r.p[o] << 4) | r.w[o]));
        function u(e, t, r) {
            return ((e[t >>> 3] | (e[(t >>> 3) + 1] << 8)) >>> (7 & t)) & ((1 << r) - 1);
        }
        function c(e, t, r) {
            return ((e[t >>> 3] | (e[(t >>> 3) + 1] << 8) | (e[(t >>> 3) + 2] << 16)) >>> (7 & t)) & ((1 << r) - 1);
        }
        function d(e, t) {
            return (e[t >>> 3] | (e[(t >>> 3) + 1] << 8) | (e[(t >>> 3) + 2] << 16)) >>> (7 & t);
        }
        function f(e, t) {
            var r = e.length;
            if (t <= r) return e;
            var n = new Uint8Array(Math.max(r << 1, t));
            return (n.set(e, 0), n);
        }
        function h(e, t, r, n) {
            for (var i = 0, a = 0, o = n.length >>> 1; a < r;) {
                var s = e[a + t];
                ((n[a << 1] = 0), (n[(a << 1) + 1] = s), s > i && (i = s), a++);
            }
            for (; a < o;) ((n[a << 1] = 0), (n[(a << 1) + 1] = 0), a++);
            return i;
        }
        return (
            l(r.s, 144, 8),
            l(r.s, 112, 9),
            l(r.s, 24, 7),
            l(r.s, 8, 8),
            n(r.s, 9),
            i(r.s, 9, r.g),
            a(r.s, 9),
            l(r.t, 32, 5),
            n(r.t, 5),
            i(r.t, 5, r.A),
            a(r.t, 5),
            l(r.b, 19, 0),
            l(r.c, 286, 0),
            l(r.e, 30, 0),
            l(r.a, 320, 0),
            function (e, t) {
                var a,
                    o,
                    s = Uint8Array,
                    l = 0,
                    p = 0,
                    m = 0,
                    g = 0,
                    y = 0,
                    v = 0,
                    b = 0,
                    _ = 0,
                    w = 0;
                if (3 == e[0] && 0 == e[1]) return t || new s(0);
                var E = null == t;
                for (E && (t = new s((e.length >>> 2) << 3)); 0 == l;) {
                    if (((l = c(e, w, 1)), (p = c(e, w + 1, 2)), (w += 3), 0 == p)) {
                        (7 & w) != 0 && (w += 8 - (7 & w));
                        var x = (w >>> 3) + 4,
                            T = e[x - 4] | (e[x - 3] << 8);
                        (E && (t = f(t, _ + T)),
                            t.set(new s(e.buffer, e.byteOffset + x, T), _),
                            (w = (x + T) << 3),
                            (_ += T));
                        continue;
                    }
                    if ((E && (t = f(t, _ + 131072)), 1 == p && ((a = r.g), (o = r.A), (v = 511), (b = 31)), 2 == p)) {
                        ((m = u(e, w, 5) + 257), (g = u(e, w + 5, 5) + 1), (y = u(e, w + 10, 4) + 4), (w += 14));
                        for (var C = 1, P = 0; P < 38; P += 2) ((r.b[P] = 0), (r.b[P + 1] = 0));
                        for (var P = 0; P < y; P++) {
                            var S = u(e, w + 3 * P, 3);
                            ((r.b[(r.d[P] << 1) + 1] = S), S > C && (C = S));
                        }
                        ((w += 3 * y),
                            n(r.b, C),
                            i(r.b, C, r.C),
                            (a = r.k),
                            (o = r.n),
                            (w = (function (e, t, r, n, i, a) {
                                for (var o = 0; o < r;) {
                                    var s = e[d(n, i) & t];
                                    i += 15 & s;
                                    var l = s >>> 4;
                                    if (l <= 15) ((a[o] = l), o++);
                                    else {
                                        var c = 0,
                                            f = 0;
                                        16 == l
                                            ? ((f = 3 + u(n, i, 2)), (i += 2), (c = a[o - 1]))
                                            : 17 == l
                                              ? ((f = 3 + u(n, i, 3)), (i += 3))
                                              : 18 == l && ((f = 11 + u(n, i, 7)), (i += 7));
                                        for (var h = o + f; o < h;) ((a[o] = c), o++);
                                    }
                                }
                                return i;
                            })(r.C, (1 << C) - 1, m + g, e, w, r.a)));
                        var k = h(r.a, 0, m, r.c);
                        v = (1 << k) - 1;
                        var A = h(r.a, m, g, r.e);
                        ((b = (1 << A) - 1), n(r.c, k), i(r.c, k, a), n(r.e, A), i(r.e, A, o));
                    }
                    for (;;) {
                        var M = a[d(e, w) & v];
                        w += 15 & M;
                        var R = M >>> 4;
                        if (R >>> 8 == 0) t[_++] = R;
                        else if (256 == R) break;
                        else {
                            var O = _ + R - 254;
                            if (R > 264) {
                                var I = r.B[R - 257];
                                ((O = _ + (I >>> 3) + u(e, w, 7 & I)), (w += 7 & I));
                            }
                            var D = o[d(e, w) & b];
                            w += 15 & D;
                            var L = D >>> 4,
                                N = r.h[L],
                                F = (N >>> 4) + c(e, w, 15 & N);
                            for (w += 15 & N, E && (t = f(t, _ + 131072)); _ < O;)
                                ((t[_] = t[_++ - F]), (t[_] = t[_++ - F]), (t[_] = t[_++ - F]), (t[_] = t[_++ - F]));
                            _ = O;
                        }
                    }
                }
                return t.length == _ ? t : t.slice(0, _);
            }
        );
    })();
    function a(e) {
        return [1, null, 3, 1, 2, null, 4][e.ctype] * e.depth;
    }
    function o(e, t, r, n, i) {
        var o = a(t),
            l = Math.ceil((n * o) / 8);
        o = Math.ceil(o / 8);
        var u,
            c,
            d = e[r],
            f = 0;
        if ((d > 1 && (e[r] = [0, 0, 1][d - 2]), 3 == d))
            for (f = o; f < l; f++) e[f + 1] = (e[f + 1] + (e[f + 1 - o] >>> 1)) & 255;
        for (var h = 0; h < i; h++)
            if (((d = e[(c = (u = r + h * l) + h + 1) - 1]), (f = 0), 0 == d)) for (; f < l; f++) e[u + f] = e[c + f];
            else if (1 == d) {
                for (; f < o; f++) e[u + f] = e[c + f];
                for (; f < l; f++) e[u + f] = e[c + f] + e[u + f - o];
            } else if (2 == d) for (; f < l; f++) e[u + f] = e[c + f] + e[u + f - l];
            else if (3 == d) {
                for (; f < o; f++) e[u + f] = e[c + f] + (e[u + f - l] >>> 1);
                for (; f < l; f++) e[u + f] = e[c + f] + ((e[u + f - l] + e[u + f - o]) >>> 1);
            } else {
                for (; f < o; f++) e[u + f] = e[c + f] + s(0, e[u + f - l], 0);
                for (; f < l; f++) e[u + f] = e[c + f] + s(e[u + f - o], e[u + f - l], e[u + f - o - l]);
            }
        return e;
    }
    function s(e, t, r) {
        var n = e + t - r,
            i = n - e,
            a = n - t,
            o = n - r;
        return i * i <= a * a && i * i <= o * o ? e : a * a <= o * o ? t : r;
    }
    function l(e, t, r, n, i, a, o, s, l) {
        for (var u = Math.min(t, i), c = Math.min(r, a), d = 0, f = 0, h = 0; h < c; h++)
            for (var p = 0; p < u; p++)
                if (
                    (o >= 0 && s >= 0
                        ? ((d = (h * t + p) << 2), (f = ((s + h) * i + o + p) << 2))
                        : ((d = ((-s + h) * t - o + p) << 2), (f = (h * i + p) << 2)),
                    0 == l)
                )
                    ((n[f] = e[d]), (n[f + 1] = e[d + 1]), (n[f + 2] = e[d + 2]), (n[f + 3] = e[d + 3]));
                else if (1 == l) {
                    var m = e[d + 3] * (1 / 255),
                        g = e[d] * m,
                        y = e[d + 1] * m,
                        v = e[d + 2] * m,
                        b = n[f + 3] * (1 / 255),
                        _ = n[f] * b,
                        w = n[f + 1] * b,
                        E = n[f + 2] * b,
                        x = 1 - m,
                        T = m + b * x,
                        C = 0 == T ? 0 : 1 / T;
                    ((n[f + 3] = 255 * T),
                        (n[f + 0] = (g + _ * x) * C),
                        (n[f + 1] = (y + w * x) * C),
                        (n[f + 2] = (v + E * x) * C));
                } else if (2 == l) {
                    var m = e[d + 3],
                        g = e[d],
                        y = e[d + 1],
                        v = e[d + 2],
                        b = n[f + 3],
                        _ = n[f],
                        w = n[f + 1],
                        E = n[f + 2];
                    m == b && g == _ && y == w && v == E
                        ? ((n[f] = 0), (n[f + 1] = 0), (n[f + 2] = 0), (n[f + 3] = 0))
                        : ((n[f] = g), (n[f + 1] = y), (n[f + 2] = v), (n[f + 3] = m));
                } else if (3 == l) {
                    var m = e[d + 3],
                        g = e[d],
                        y = e[d + 1],
                        v = e[d + 2],
                        b = n[f + 3],
                        _ = n[f],
                        w = n[f + 1],
                        E = n[f + 2];
                    if (m == b && g == _ && y == w && v == E) continue;
                    if (m < 220 && b > 20) return !1;
                }
        return !0;
    }
    return {
        decode: function (t) {
            for (
                var a,
                    o = new Uint8Array(t),
                    s = 8,
                    l = e.readUshort,
                    u = e.readUint,
                    c = { tabs: {}, frames: [] },
                    d = new Uint8Array(o.length),
                    f = 0,
                    h = 0,
                    p = [137, 80, 78, 71, 13, 10, 26, 10],
                    m = 0;
                m < 8;
                m++
            )
                if (o[m] != p[m]) throw "The input is not a PNG file!";
            for (; s < o.length;) {
                var g = e.readUint(o, s);
                s += 4;
                var y = e.readASCII(o, s, 4);
                if (((s += 4), "IHDR" == y)) {
                    ((C = o),
                        (P = s),
                        ((S = c).width = e.readUint(C, P)),
                        (P += 4),
                        (S.height = e.readUint(C, P)),
                        (S.depth = C[(P += 4)]),
                        (S.ctype = C[++P]),
                        (S.compress = C[++P]),
                        (S.filter = C[++P]),
                        (S.interlace = C[++P]),
                        P++);
                } else if ("iCCP" == y) {
                    for (var v = s; 0 != o[v];) v++;
                    (e.readASCII(o, s, v - s), o[v + 1]);
                    var b = o.slice(v + 2, s + g),
                        _ = null;
                    try {
                        _ = n(b);
                    } catch (e) {
                        _ = i(b);
                    }
                    c.tabs[y] = _;
                } else if ("CgBI" == y) c.tabs[y] = o.slice(s, s + 4);
                else if ("IDAT" == y) {
                    for (var m = 0; m < g; m++) d[f + m] = o[s + m];
                    f += g;
                } else if ("acTL" == y)
                    ((c.tabs[y] = { num_frames: u(o, s), num_plays: u(o, s + 4) }), (a = new Uint8Array(o.length)));
                else if ("fcTL" == y) {
                    if (0 != h) {
                        var w = c.frames[c.frames.length - 1];
                        ((w.data = r(c, a.slice(0, h), w.rect.width, w.rect.height)), (h = 0));
                    }
                    var E = { x: u(o, s + 12), y: u(o, s + 16), width: u(o, s + 4), height: u(o, s + 8) },
                        x = l(o, s + 22),
                        T = {
                            rect: E,
                            delay: 1e3 * (x = l(o, s + 20) / (0 == x ? 100 : x)),
                            dispose: o[s + 24],
                            blend: o[s + 25],
                        };
                    c.frames.push(T);
                } else if ("fdAT" == y) {
                    for (var m = 0; m < g - 4; m++) a[h + m] = o[s + m + 4];
                    h += g - 4;
                } else if ("pHYs" == y) c.tabs[y] = [e.readUint(o, s), e.readUint(o, s + 4), o[s + 8]];
                else if ("cHRM" == y) {
                    c.tabs[y] = [];
                    for (var m = 0; m < 8; m++) c.tabs[y].push(e.readUint(o, s + 4 * m));
                } else if ("tEXt" == y || "zTXt" == y) {
                    null == c.tabs[y] && (c.tabs[y] = {});
                    var C,
                        P,
                        S,
                        k,
                        A = e.nextZero(o, s),
                        M = e.readASCII(o, s, A - s),
                        R = s + g - A - 1;
                    if ("tEXt" == y) k = e.readASCII(o, A + 1, R);
                    else {
                        var O = n(o.slice(A + 2, A + 2 + R));
                        k = e.readUTF8(O, 0, O.length);
                    }
                    c.tabs[y][M] = k;
                } else if ("iTXt" == y) {
                    null == c.tabs[y] && (c.tabs[y] = {});
                    var A = 0,
                        v = s;
                    A = e.nextZero(o, v);
                    var M = e.readASCII(o, v, A - v),
                        I = o[(v = A + 1)];
                    (o[v + 1],
                        (v += 2),
                        (A = e.nextZero(o, v)),
                        e.readASCII(o, v, A - v),
                        (v = A + 1),
                        (A = e.nextZero(o, v)),
                        e.readUTF8(o, v, A - v));
                    var k,
                        R = g - ((v = A + 1) - s);
                    if (0 == I) k = e.readUTF8(o, v, R);
                    else {
                        var O = n(o.slice(v, v + R));
                        k = e.readUTF8(O, 0, O.length);
                    }
                    c.tabs[y][M] = k;
                } else if ("PLTE" == y) c.tabs[y] = e.readBytes(o, s, g);
                else if ("hIST" == y) {
                    var D = c.tabs.PLTE.length / 3;
                    c.tabs[y] = [];
                    for (var m = 0; m < D; m++) c.tabs[y].push(l(o, s + 2 * m));
                } else if ("tRNS" == y)
                    3 == c.ctype
                        ? (c.tabs[y] = e.readBytes(o, s, g))
                        : 0 == c.ctype
                          ? (c.tabs[y] = l(o, s))
                          : 2 == c.ctype && (c.tabs[y] = [l(o, s), l(o, s + 2), l(o, s + 4)]);
                else if ("gAMA" == y) c.tabs[y] = e.readUint(o, s) / 1e5;
                else if ("sRGB" == y) c.tabs[y] = o[s];
                else if ("bKGD" == y)
                    0 == c.ctype || 4 == c.ctype
                        ? (c.tabs[y] = [l(o, s)])
                        : 2 == c.ctype || 6 == c.ctype
                          ? (c.tabs[y] = [l(o, s), l(o, s + 2), l(o, s + 4)])
                          : 3 == c.ctype && (c.tabs[y] = o[s]);
                else if ("IEND" == y) break;
                ((s += g), e.readUint(o, s), (s += 4));
            }
            if (0 != h) {
                var w = c.frames[c.frames.length - 1];
                w.data = r(c, a.slice(0, h), w.rect.width, w.rect.height);
            }
            return ((c.data = r(c, d, c.width, c.height)), delete c.compress, delete c.interlace, delete c.filter, c);
        },
        toRGBA8: function (e) {
            var r = e.width,
                n = e.height;
            if (null == e.tabs.acTL) return [t(e.data, r, n, e).buffer];
            var i = [];
            null == e.frames[0].data && (e.frames[0].data = e.data);
            for (
                var a = r * n * 4, o = new Uint8Array(a), s = new Uint8Array(a), u = new Uint8Array(a), c = 0;
                c < e.frames.length;
                c++
            ) {
                var d = e.frames[c],
                    f = d.rect.x,
                    h = d.rect.y,
                    p = d.rect.width,
                    m = d.rect.height,
                    g = t(d.data, p, m, e);
                if (0 != c) for (var y = 0; y < a; y++) u[y] = o[y];
                if (
                    (0 == d.blend ? l(g, p, m, o, r, n, f, h, 0) : 1 == d.blend && l(g, p, m, o, r, n, f, h, 1),
                    i.push(o.buffer.slice(0)),
                    0 == d.dispose)
                );
                else if (1 == d.dispose) l(s, p, m, o, r, n, f, h, 0);
                else if (2 == d.dispose) for (var y = 0; y < a; y++) o[y] = u[y];
            }
            return i;
        },
        _paeth: s,
        _copyTile: l,
        _bin: e,
    };
})();
(!(function () {
    var e = t._copyTile,
        r = t._bin,
        n = t._paeth,
        i = {
            table: (function () {
                for (var e = new Uint32Array(256), t = 0; t < 256; t++) {
                    for (var r = t, n = 0; n < 8; n++) 1 & r ? (r = 0xedb88320 ^ (r >>> 1)) : (r >>>= 1);
                    e[t] = r;
                }
                return e;
            })(),
            update: function (e, t, r, n) {
                for (var a = 0; a < n; a++) e = i.table[(e ^ t[r + a]) & 255] ^ (e >>> 8);
                return e;
            },
            crc: function (e, t, r) {
                return 0xffffffff ^ i.update(0xffffffff, e, t, r);
            },
        };
    function a(e, t, r, n) {
        ((t[r] += (e[0] * n) >> 4),
            (t[r + 1] += (e[1] * n) >> 4),
            (t[r + 2] += (e[2] * n) >> 4),
            (t[r + 3] += (e[3] * n) >> 4));
    }
    function o(e) {
        return Math.max(0, Math.min(255, e));
    }
    function s(e, t) {
        var r = e[0] - t[0],
            n = e[1] - t[1],
            i = e[2] - t[2],
            a = e[3] - t[3];
        return r * r + n * n + i * i + a * a;
    }
    function l(e, t, r, n, i, l, u) {
        null == u && (u = 1);
        for (var c = n.length, d = [], f = [], h = 0; h < c; h++) {
            var p = n[h];
            d.push([(p >>> 0) & 255, (p >>> 8) & 255, (p >>> 16) & 255, (p >>> 24) & 255]);
        }
        for (var h = 0; h < c; h++) {
            for (var m = 0xffffffff, g = 0, y = 0; y < c; y++) {
                var v = s(d[h], d[y]);
                y != h && v < m && ((m = v), (g = y));
            }
            var b = Math.sqrt(m) / 2;
            f[h] = ~~(b * b);
        }
        for (
            var _ = new Uint32Array(i.buffer),
                w = new Int16Array(t * r * 4),
                E = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
                h = 0;
            h < E.length;
            h++
        )
            E[h] = 255 * (-0.5 + (E[h] + 0.5) / 16);
        for (var x = 0; x < r; x++)
            for (var T = 0; T < t; T++) {
                var C,
                    h = (x * t + T) * 4;
                if (2 != u)
                    C = [o(e[h] + w[h]), o(e[h + 1] + w[h + 1]), o(e[h + 2] + w[h + 2]), o(e[h + 3] + w[h + 3])];
                else {
                    var v = E[(3 & x) * 4 + (3 & T)];
                    C = [o(e[h] + v), o(e[h + 1] + v), o(e[h + 2] + v), o(e[h + 3] + v)];
                }
                for (var g = 0, P = 0xffffff, y = 0; y < c; y++) {
                    var S = s(C, d[y]);
                    S < P && ((P = S), (g = y));
                }
                var k = d[g],
                    A = [C[0] - k[0], C[1] - k[1], C[2] - k[2], C[3] - k[3]];
                (1 == u &&
                    (T != t - 1 && a(A, w, h + 4, 7),
                    x != r - 1 &&
                        (0 != T && a(A, w, h + 4 * t - 4, 3),
                        a(A, w, h + 4 * t, 5),
                        T != t - 1 && a(A, w, h + 4 * t + 4, 1))),
                    (l[h >> 2] = g),
                    (_[h >> 2] = n[g]));
            }
    }
    function u(e, t, n, a, o) {
        null == o && (o = {});
        var s,
            l = i.crc,
            u = r.writeUint,
            c = r.writeUshort,
            d = r.writeASCII,
            f = 8,
            h = e.frames.length > 1,
            p = !1,
            m = 33 + 20 * !!h;
        if (
            (null != o.sRGB && (m += 13),
            null != o.pHYs && (m += 21),
            null != o.iCCP && (m += 21 + (s = pako.deflate(o.iCCP)).length + 4),
            3 == e.ctype)
        ) {
            for (var g = e.plte.length, y = 0; y < g; y++) e.plte[y] >>> 24 != 255 && (p = !0);
            m += 8 + 3 * g + 4 + (p ? 8 + +g + 4 : 0);
        }
        for (var v = 0; v < e.frames.length; v++) {
            var b = e.frames[v];
            (h && (m += 38), (m += b.cimg.length + 12), 0 != v && (m += 4));
        }
        for (var _ = new Uint8Array((m += 12)), w = [137, 80, 78, 71, 13, 10, 26, 10], y = 0; y < 8; y++) _[y] = w[y];
        if (
            (u(_, f, 13),
            d(_, (f += 4), "IHDR"),
            u(_, (f += 4), t),
            u(_, (f += 4), n),
            (_[(f += 4)] = e.depth),
            (_[++f] = e.ctype),
            (_[++f] = 0),
            (_[++f] = 0),
            (_[++f] = 0),
            u(_, ++f, l(_, f - 17, 17)),
            (f += 4),
            null != o.sRGB &&
                (u(_, f, 1), d(_, (f += 4), "sRGB"), (_[(f += 4)] = o.sRGB), u(_, ++f, l(_, f - 5, 5)), (f += 4)),
            null != o.iCCP)
        ) {
            var E = 13 + s.length;
            (u(_, f, E),
                d(_, (f += 4), "iCCP"),
                d(_, (f += 4), "ICC profile"),
                (f += 11),
                (f += 2),
                _.set(s, f),
                u(_, (f += s.length), l(_, f - (E + 4), E + 4)),
                (f += 4));
        }
        if (
            (null != o.pHYs &&
                (u(_, f, 9),
                d(_, (f += 4), "pHYs"),
                u(_, (f += 4), o.pHYs[0]),
                u(_, (f += 4), o.pHYs[1]),
                (_[(f += 4)] = o.pHYs[2]),
                u(_, ++f, l(_, f - 13, 13)),
                (f += 4)),
            h &&
                (u(_, f, 8),
                d(_, (f += 4), "acTL"),
                u(_, (f += 4), e.frames.length),
                u(_, (f += 4), null != o.loop ? o.loop : 0),
                u(_, (f += 4), l(_, f - 12, 12)),
                (f += 4)),
            3 == e.ctype)
        ) {
            var g = e.plte.length;
            (u(_, f, 3 * g), d(_, (f += 4), "PLTE"), (f += 4));
            for (var y = 0; y < g; y++) {
                var x = 3 * y,
                    T = e.plte[y],
                    C = 255 & T,
                    P = (T >>> 8) & 255,
                    S = (T >>> 16) & 255;
                ((_[f + x + 0] = C), (_[f + x + 1] = P), (_[f + x + 2] = S));
            }
            if ((u(_, (f += 3 * g), l(_, f - 3 * g - 4, 3 * g + 4)), (f += 4), p)) {
                (u(_, f, g), d(_, (f += 4), "tRNS"), (f += 4));
                for (var y = 0; y < g; y++) _[f + y] = (e.plte[y] >>> 24) & 255;
                (u(_, (f += g), l(_, f - g - 4, g + 4)), (f += 4));
            }
        }
        for (var k = 0, v = 0; v < e.frames.length; v++) {
            var b = e.frames[v];
            h &&
                (u(_, f, 26),
                d(_, (f += 4), "fcTL"),
                u(_, (f += 4), k++),
                u(_, (f += 4), b.rect.width),
                u(_, (f += 4), b.rect.height),
                u(_, (f += 4), b.rect.x),
                u(_, (f += 4), b.rect.y),
                c(_, (f += 4), a[v]),
                c(_, (f += 2), 1e3),
                (_[(f += 2)] = b.dispose),
                (_[++f] = b.blend),
                u(_, ++f, l(_, f - 30, 30)),
                (f += 4));
            var A = b.cimg,
                g = A.length;
            u(_, f, g + 4 * (0 != v));
            var M = (f += 4);
            (d(_, f, 0 == v ? "IDAT" : "fdAT"),
                (f += 4),
                0 != v && (u(_, f, k++), (f += 4)),
                _.set(A, f),
                u(_, (f += g), l(_, M, f - M)),
                (f += 4));
        }
        return (u(_, f, 0), d(_, (f += 4), "IEND"), u(_, (f += 4), l(_, f - 4, 4)), (f += 4), _.buffer);
    }
    function c(e, t, r) {
        for (var i = 0; i < e.frames.length; i++) {
            var a = e.frames[i],
                o = (a.rect.width, a.rect.height),
                s = new Uint8Array(o * a.bpl + o);
            a.cimg = (function (e, t, r, i, a, o, s) {
                var l = [],
                    u = [0, 1, 2, 3, 4];
                (-1 != o ? (u = [o]) : (t * i > 5e5 || 1 == r) && (u = [0]), s && (h = { level: 0 }));
                var c = a.length > 1e7 && null != window.UZIP ? window.UZIP : pako;
                Date.now();
                for (var d = 0; d < u.length; d++) {
                    for (var f = 0; f < t; f++)
                        !(function (e, t, r, i, a, o) {
                            var s = r * i,
                                l = s + r;
                            if (((e[l] = o), l++, 0 == o))
                                if (i < 500) for (var u = 0; u < i; u++) e[l + u] = t[s + u];
                                else e.set(new Uint8Array(t.buffer, s, i), l);
                            else if (1 == o) {
                                for (var u = 0; u < a; u++) e[l + u] = t[s + u];
                                for (var u = a; u < i; u++) e[l + u] = (t[s + u] - t[s + u - a] + 256) & 255;
                            } else if (0 == r) {
                                for (var u = 0; u < a; u++) e[l + u] = t[s + u];
                                if (2 == o) for (var u = a; u < i; u++) e[l + u] = t[s + u];
                                if (3 == o)
                                    for (var u = a; u < i; u++) e[l + u] = (t[s + u] - (t[s + u - a] >> 1) + 256) & 255;
                                if (4 == o)
                                    for (var u = a; u < i; u++)
                                        e[l + u] = (t[s + u] - n(t[s + u - a], 0, 0) + 256) & 255;
                            } else {
                                if (2 == o)
                                    for (var u = 0; u < i; u++) e[l + u] = (t[s + u] + 256 - t[s + u - i]) & 255;
                                if (3 == o) {
                                    for (var u = 0; u < a; u++) e[l + u] = (t[s + u] + 256 - (t[s + u - i] >> 1)) & 255;
                                    for (var u = a; u < i; u++)
                                        e[l + u] = (t[s + u] + 256 - ((t[s + u - i] + t[s + u - a]) >> 1)) & 255;
                                }
                                if (4 == o) {
                                    for (var u = 0; u < a; u++)
                                        e[l + u] = (t[s + u] + 256 - n(0, t[s + u - i], 0)) & 255;
                                    for (var u = a; u < i; u++)
                                        e[l + u] =
                                            (t[s + u] + 256 - n(t[s + u - a], t[s + u - i], t[s + u - a - i])) & 255;
                                }
                            }
                        })(a, e, f, i, r, u[d]);
                    l.push(c.deflate(a, h));
                }
                for (var h, p, m = 1e9, d = 0; d < l.length; d++) l[d].length < m && ((p = d), (m = l[d].length));
                return l[p];
            })(a.img, o, a.bpp, a.bpl, s, t, r);
        }
    }
    function d(t, r, n, i, a) {
        for (
            var o = a[0], s = a[1], u = a[2], c = a[3], d = a[4], m = a[5], g = 6, y = 8, v = 255, b = 0;
            b < t.length;
            b++
        )
            for (var _ = new Uint8Array(t[b]), w = _.length, E = 0; E < w; E += 4) v &= _[E + 3];
        var x = 255 != v,
            T = (function (t, r, n, i, a, o) {
                for (var s = [], l = 0; l < t.length; l++) {
                    var u,
                        c = new Uint8Array(t[l]),
                        d = new Uint32Array(c.buffer),
                        p = 0,
                        m = 0,
                        g = r,
                        y = n,
                        v = +!!i;
                    if (0 != l) {
                        for (
                            var b = o || i || 1 == l || 0 != s[l - 2].dispose ? 1 : 2, _ = 0, w = 1e9, E = 0;
                            E < b;
                            E++
                        ) {
                            for (
                                var x = new Uint8Array(t[l - 1 - E]),
                                    T = new Uint32Array(t[l - 1 - E]),
                                    C = r,
                                    P = n,
                                    S = -1,
                                    k = -1,
                                    A = 0;
                                A < n;
                                A++
                            )
                                for (var M = 0; M < r; M++) {
                                    var R = A * r + M;
                                    d[R] != T[R] &&
                                        (M < C && (C = M), M > S && (S = M), A < P && (P = A), A > k && (k = A));
                                }
                            (-1 == S && (C = P = S = k = 0), a && ((1 & C) == 1 && C--, (1 & P) == 1 && P--));
                            var O = (S - C + 1) * (k - P + 1);
                            O < w && ((w = O), (_ = E), (p = C), (m = P), (g = S - C + 1), (y = k - P + 1));
                        }
                        var x = new Uint8Array(t[l - 1 - _]);
                        (1 == _ && (s[l - 1].dispose = 2),
                            e(x, r, n, (u = new Uint8Array(g * y * 4)), g, y, -p, -m, 0),
                            1 == (v = +!!e(c, r, n, u, g, y, -p, -m, 3))
                                ? h(c, r, n, u, { x: p, y: m, width: g, height: y })
                                : e(c, r, n, u, g, y, -p, -m, 0));
                    } else u = c.slice(0);
                    s.push({ rect: { x: p, y: m, width: g, height: y }, img: u, blend: v, dispose: 0 });
                }
                if (i)
                    for (var l = 0; l < s.length; l++) {
                        var I = s[l];
                        if (1 != I.blend) {
                            var D = I.rect,
                                L = s[l - 1].rect,
                                N = Math.min(D.x, L.x),
                                F = Math.min(D.y, L.y),
                                j = {
                                    x: N,
                                    y: F,
                                    width: Math.max(D.x + D.width, L.x + L.width) - N,
                                    height: Math.max(D.y + D.height, L.y + L.height) - F,
                                };
                            ((s[l - 1].dispose = 1), l - 1 != 0 && f(t, r, n, s, l - 1, j, a), f(t, r, n, s, l, j, a));
                        }
                    }
                if (1 != t.length)
                    for (var R = 0; R < s.length; R++) {
                        var I = s[R];
                        (I.rect.width, I.rect.height);
                    }
                return s;
            })(t, r, n, o, s, u),
            C = {},
            P = [],
            S = [];
        if (0 != i) {
            for (var k = [], E = 0; E < T.length; E++) k.push(T[E].img.buffer);
            for (
                var A = p(
                        (function (e) {
                            for (var t = 0, r = 0; r < e.length; r++) t += e[r].byteLength;
                            for (var n = new Uint8Array(t), i = 0, r = 0; r < e.length; r++) {
                                for (var a = new Uint8Array(e[r]), o = a.length, s = 0; s < o; s += 4) {
                                    var l = a[s],
                                        u = a[s + 1],
                                        c = a[s + 2],
                                        d = a[s + 3];
                                    (0 == d && (l = u = c = 0),
                                        (n[i + s] = l),
                                        (n[i + s + 1] = u),
                                        (n[i + s + 2] = c),
                                        (n[i + s + 3] = d));
                                }
                                i += o;
                            }
                            return n.buffer;
                        })(k),
                        i,
                    ),
                    E = 0;
                E < A.plte.length;
                E++
            )
                P.push(A.plte[E].est.rgba);
            for (var M = 0, E = 0; E < T.length; E++) {
                var R = T[E],
                    O = R.img.length,
                    I = new Uint8Array(A.inds.buffer, M >> 2, O >> 2);
                S.push(I);
                var D = new Uint8Array(A.abuf, M, O);
                (m && l(R.img, R.rect.width, R.rect.height, P, D, I), R.img.set(D), (M += O));
            }
        } else
            for (var b = 0; b < T.length; b++) {
                var R = T[b],
                    L = new Uint32Array(R.img.buffer),
                    N = R.rect.width,
                    w = L.length,
                    I = new Uint8Array(w);
                S.push(I);
                for (var E = 0; E < w; E++) {
                    var F = L[E];
                    if (0 != E && F == L[E - 1]) I[E] = I[E - 1];
                    else if (E > N && F == L[E - N]) I[E] = I[E - N];
                    else {
                        var j = C[F];
                        if (null == j && ((C[F] = j = P.length), P.push(F), P.length >= 300)) break;
                        I[E] = j;
                    }
                }
            }
        var V = P.length;
        V <= 256 && !1 == d && (y = Math.max((y = V <= 2 ? 1 : V <= 4 ? 2 : V <= 16 ? 4 : 8), c));
        for (var b = 0; b < T.length; b++) {
            var R = T[b],
                N = (R.rect.x, R.rect.y, R.rect.width),
                B = R.rect.height,
                U = R.img;
            new Uint32Array(U.buffer);
            var $ = 4 * N,
                W = 4;
            if (V <= 256 && !1 == d) {
                for (var H = new Uint8Array(($ = Math.ceil((y * N) / 8)) * B), z = S[b], K = 0; K < B; K++) {
                    var E = K * $,
                        G = K * N;
                    if (8 == y) for (var Y = 0; Y < N; Y++) H[E + Y] = z[G + Y];
                    else if (4 == y) for (var Y = 0; Y < N; Y++) H[E + (Y >> 1)] |= z[G + Y] << (4 - (1 & Y) * 4);
                    else if (2 == y) for (var Y = 0; Y < N; Y++) H[E + (Y >> 2)] |= z[G + Y] << (6 - (3 & Y) * 2);
                    else if (1 == y) for (var Y = 0; Y < N; Y++) H[E + (Y >> 3)] |= z[G + Y] << (7 - (7 & Y) * 1);
                }
                ((U = H), (g = 3), (W = 1));
            } else if (!1 == x && 1 == T.length) {
                for (var H = new Uint8Array(N * B * 3), q = N * B, E = 0; E < q; E++) {
                    var X = 3 * E,
                        J = 4 * E;
                    ((H[X] = U[J]), (H[X + 1] = U[J + 1]), (H[X + 2] = U[J + 2]));
                }
                ((U = H), (g = 2), (W = 3), ($ = 3 * N));
            }
            ((R.img = U), (R.bpl = $), (R.bpp = W));
        }
        return { ctype: g, depth: y, plte: P, frames: T };
    }
    function f(t, r, n, i, a, o, s) {
        for (
            var l = Uint8Array,
                u = Uint32Array,
                c = new l(t[a - 1]),
                d = new u(t[a - 1]),
                f = a + 1 < t.length ? new l(t[a + 1]) : null,
                p = new l(t[a]),
                m = new u(p.buffer),
                g = r,
                y = n,
                v = -1,
                b = -1,
                _ = 0;
            _ < o.height;
            _++
        )
            for (var w = 0; w < o.width; w++) {
                var E = o.x + w,
                    x = o.y + _,
                    T = x * r + E,
                    C = m[T];
                0 == C ||
                    (0 == i[a - 1].dispose && d[T] == C && (null == f || 0 != f[4 * T + 3])) ||
                    (E < g && (g = E), E > v && (v = E), x < y && (y = x), x > b && (b = x));
            }
        (-1 == v && (g = y = v = b = 0),
            s && ((1 & g) == 1 && g--, (1 & y) == 1 && y--),
            (o = { x: g, y: y, width: v - g + 1, height: b - y + 1 }));
        var P = i[a];
        ((P.rect = o),
            (P.blend = 1),
            (P.img = new Uint8Array(o.width * o.height * 4)),
            0 == i[a - 1].dispose
                ? (e(c, r, n, P.img, o.width, o.height, -o.x, -o.y, 0), h(p, r, n, P.img, o))
                : e(p, r, n, P.img, o.width, o.height, -o.x, -o.y, 0));
    }
    function h(t, r, n, i, a) {
        e(t, r, n, i, a.width, a.height, -a.x, -a.y, 2);
    }
    function p(e, t, r) {
        Date.now();
        for (
            var n = new Uint8Array(e),
                i = n.slice(0),
                a = new Uint32Array(i.buffer),
                o = y(i, t),
                s = o[0],
                l = o[1],
                u = l.length,
                c = new Uint32Array(u),
                d = new Uint8Array(c.buffer),
                f = 0;
            f < u;
            f++
        )
            c[f] = l[f].est.rgba;
        var h,
            p = n.length,
            _ = new Uint8Array(p >> 2);
        if (u <= 60) (g(n, _, d), m(_, a, c));
        else if (n.length < 32e6)
            for (var f = 0; f < p; f += 4) {
                var w = n[f] * (1 / 255),
                    E = n[f + 1] * (1 / 255),
                    x = n[f + 2] * (1 / 255),
                    T = n[f + 3] * (1 / 255);
                ((h = v(s, w, E, x, T)), (_[f >> 2] = h.ind), (a[f >> 2] = h.est.rgba));
            }
        else
            for (var f = 0; f < p; f += 4) {
                var w = n[f] * (1 / 255),
                    E = n[f + 1] * (1 / 255),
                    x = n[f + 2] * (1 / 255),
                    T = n[f + 3] * (1 / 255);
                for (h = s; h.left;) h = 0 >= b(h.est, w, E, x, T) ? h.left : h.right;
                ((_[f >> 2] = h.ind), (a[f >> 2] = h.est.rgba));
            }
        if (r || n.length * u < 4e7) {
            for (var C = 1e9, f = 0; f < 10; f++) {
                var P,
                    S,
                    k,
                    A =
                        ((function (e, t, r) {
                            for (
                                var n = r.length >>> 2, i = new Uint32Array(4 * n), a = new Uint32Array(n), o = 0;
                                o < e.length;
                                o += 4
                            ) {
                                var s = t[o >>> 2],
                                    l = 4 * s;
                                (a[s]++,
                                    (i[l] += e[o]),
                                    (i[l + 1] += e[o + 1]),
                                    (i[l + 2] += e[o + 2]),
                                    (i[l + 3] += e[o + 3]));
                            }
                            for (var o = 0; o < r.length; o++) r[o] = Math.round(i[o] / a[o >>> 2]);
                        })((P = n), (S = _), (k = d)),
                        g(P, S, k));
                if (A / C > 0.997) break;
                C = A;
            }
            for (var f = 0; f < u; f++) l[f].est.rgba = c[f];
            m(_, a, c);
        }
        return { abuf: i.buffer, inds: _, plte: l };
    }
    function m(e, t, r) {
        for (var n = 0; n < e.length; n++) t[n] = r[e[n]];
    }
    function g(e, t, r) {
        for (var n = 0, i = r.length >>> 2, a = [], o = 0; o < i; o++) {
            for (var s = 4 * o, l = r[s], u = r[s + 1], c = r[s + 2], d = r[s + 3], f = 0, h = 1e9, p = 0; p < i; p++)
                if (o != p) {
                    var m = 4 * p,
                        g = l - r[m],
                        y = u - r[m + 1],
                        v = c - r[m + 2],
                        b = d - r[m + 3],
                        _ = g * g + y * y + v * v + b * b;
                    _ < h && ((h = _), (f = p));
                }
            ((a[o] = 0.5 * Math.sqrt(h)), (a[o] = a[o] * a[o]));
        }
        for (var o = 0; o < e.length; o += 4) {
            var l = e[o],
                u = e[o + 1],
                c = e[o + 2],
                d = e[o + 3],
                f = t[o >>> 2],
                s = 4 * f,
                g = l - r[s],
                y = u - r[s + 1],
                v = c - r[s + 2],
                b = d - r[s + 3],
                h = g * g + y * y + v * v + b * b;
            if (h > a[f])
                for (var p = 0; p < i; p++) {
                    ((g = l - r[(s = 4 * p)]), (y = u - r[s + 1]));
                    var _ = g * g + y * y + (v = c - r[s + 2]) * v + (b = d - r[s + 3]) * b;
                    if (_ < h && ((h = _), (f = p), h < a[p])) break;
                }
            ((t[o >>> 2] = f), (n += h));
        }
        return n / (e.length >>> 2);
    }
    function y(e, t, r) {
        null == r && (r = 1e-4);
        var n = new Uint32Array(e.buffer),
            i = { i0: 0, i1: e.length, bst: null, est: null, tdst: 0, left: null, right: null };
        ((i.bst = w(e, i.i0, i.i1)), (i.est = E(i.bst)));
        for (var a = [i]; a.length < t;) {
            for (var o = 0, s = 0, l = 0; l < a.length; l++) a[l].est.L > o && ((o = a[l].est.L), (s = l));
            if (o < r) break;
            var u = a[s],
                c = (function (e, t, r, n, i, a) {
                    for (n -= 4; r < n;) {
                        for (; _(e, r, i) <= a;) r += 4;
                        for (; _(e, n, i) > a;) n -= 4;
                        if (r >= n) break;
                        var o = t[r >> 2];
                        ((t[r >> 2] = t[n >> 2]), (t[n >> 2] = o), (r += 4), (n -= 4));
                    }
                    for (; _(e, r, i) > a;) r -= 4;
                    return r + 4;
                })(e, n, u.i0, u.i1, u.est.e, u.est.eMq255);
            if (u.i0 >= c || u.i1 <= c) {
                u.est.L = 0;
                continue;
            }
            var d = { i0: u.i0, i1: c, bst: null, est: null, tdst: 0, left: null, right: null };
            ((d.bst = w(e, d.i0, d.i1)), (d.est = E(d.bst)));
            var f = { i0: c, i1: u.i1, bst: null, est: null, tdst: 0, left: null, right: null };
            f.bst = { R: [], m: [], N: u.bst.N - d.bst.N };
            for (var l = 0; l < 16; l++) f.bst.R[l] = u.bst.R[l] - d.bst.R[l];
            for (var l = 0; l < 4; l++) f.bst.m[l] = u.bst.m[l] - d.bst.m[l];
            ((f.est = E(f.bst)), (u.left = d), (u.right = f), (a[s] = d), a.push(f));
        }
        a.sort(function (e, t) {
            return t.bst.N - e.bst.N;
        });
        for (var l = 0; l < a.length; l++) a[l].ind = l;
        return [i, a];
    }
    function v(e, t, r, n, i) {
        if (null == e.left) {
            var a, o, s, l, u, c, d, f, h;
            return (
                (a = e.est.q),
                (o = t),
                (s = r),
                (l = n),
                (u = i),
                (c = o - a[0]),
                (d = s - a[1]),
                (e.tdst = c * c + d * d + (f = l - a[2]) * f + (h = u - a[3]) * h),
                e
            );
        }
        var p = b(e.est, t, r, n, i),
            m = e.left,
            g = e.right;
        p > 0 && ((m = e.right), (g = e.left));
        var y = v(m, t, r, n, i);
        if (y.tdst <= p * p) return y;
        var _ = v(g, t, r, n, i);
        return _.tdst < y.tdst ? _ : y;
    }
    function b(e, t, r, n, i) {
        var a = e.e;
        return a[0] * t + a[1] * r + a[2] * n + a[3] * i - e.eMq;
    }
    function _(e, t, r) {
        return e[t] * r[0] + e[t + 1] * r[1] + e[t + 2] * r[2] + e[t + 3] * r[3];
    }
    function w(e, t, r) {
        for (var n = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], i = [0, 0, 0, 0], a = t; a < r; a += 4) {
            var o = e[a] * (1 / 255),
                s = e[a + 1] * (1 / 255),
                l = e[a + 2] * (1 / 255),
                u = e[a + 3] * (1 / 255);
            ((i[0] += o),
                (i[1] += s),
                (i[2] += l),
                (i[3] += u),
                (n[0] += o * o),
                (n[1] += o * s),
                (n[2] += o * l),
                (n[3] += o * u),
                (n[5] += s * s),
                (n[6] += s * l),
                (n[7] += s * u),
                (n[10] += l * l),
                (n[11] += l * u),
                (n[15] += u * u));
        }
        return (
            (n[4] = n[1]),
            (n[8] = n[2]),
            (n[9] = n[6]),
            (n[12] = n[3]),
            (n[13] = n[7]),
            (n[14] = n[11]),
            { R: n, m: i, N: (r - t) >> 2 }
        );
    }
    function E(e) {
        var t = e.R,
            r = e.m,
            n = e.N,
            i = r[0],
            a = r[1],
            o = r[2],
            s = r[3],
            l = 0 == n ? 0 : 1 / n,
            u = [
                t[0] - i * i * l,
                t[1] - i * a * l,
                t[2] - i * o * l,
                t[3] - i * s * l,
                t[4] - a * i * l,
                t[5] - a * a * l,
                t[6] - a * o * l,
                t[7] - a * s * l,
                t[8] - o * i * l,
                t[9] - o * a * l,
                t[10] - o * o * l,
                t[11] - o * s * l,
                t[12] - s * i * l,
                t[13] - s * a * l,
                t[14] - s * o * l,
                t[15] - s * s * l,
            ],
            c = [Math.random(), Math.random(), Math.random(), Math.random()],
            d = 0,
            f = 0;
        if (0 != n)
            for (
                var h = 0;
                h < 16 &&
                ((c = x.multVec(u, c)),
                (f = Math.sqrt(x.dot(c, c))),
                (c = x.sml(1 / f, c)),
                !(0 != h && 1e-9 > Math.abs(f - d)));
                h++
            )
                d = f;
        var p = [i * l, a * l, o * l, s * l],
            m = x.dot(x.sml(255, p), c);
        return {
            Cov: u,
            q: p,
            e: c,
            L: d,
            eMq255: m,
            eMq: x.dot(c, p),
            rgba:
                ((Math.round(255 * p[3]) << 24) |
                    (Math.round(255 * p[2]) << 16) |
                    (Math.round(255 * p[1]) << 8) |
                    (0 | Math.round(255 * p[0]))) >>>
                0,
        };
    }
    var x = {
        multVec: function (e, t) {
            return [
                e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3],
                e[4] * t[0] + e[5] * t[1] + e[6] * t[2] + e[7] * t[3],
                e[8] * t[0] + e[9] * t[1] + e[10] * t[2] + e[11] * t[3],
                e[12] * t[0] + e[13] * t[1] + e[14] * t[2] + e[15] * t[3],
            ];
        },
        dot: function (e, t) {
            return e[0] * t[0] + e[1] * t[1] + e[2] * t[2] + e[3] * t[3];
        },
        sml: function (e, t) {
            return [e * t[0], e * t[1], e * t[2], e * t[3]];
        },
    };
    ((t.encode = function (e, t, r, n, i, a, o) {
        (null == n && (n = 0), null == o && (o = !1));
        var s = d(e, t, r, n, [!1, !1, !1, 0, o, !1]);
        return (c(s, -1), u(s, t, r, i, a));
    }),
        (t.encodeLL = function (e, t, r, n, i, a, o, s) {
            var l = { ctype: 0 + 2 * (1 != n) + 4 * (0 != i), depth: a, frames: [] };
            Date.now();
            for (var d = (n + i) * a, f = d * t, h = 0; h < e.length; h++)
                l.frames.push({
                    rect: { x: 0, y: 0, width: t, height: r },
                    img: new Uint8Array(e[h]),
                    blend: 0,
                    dispose: 1,
                    bpp: Math.ceil(d / 8),
                    bpl: Math.ceil(f / 8),
                });
            return (c(l, 0, !0), u(l, t, r, o, s));
        }),
        (t.encode.compress = d),
        (t.encode.dither = l),
        (t.quantize = p),
        (t.quantize.findNearest = g),
        (t.quantize.getKDtree = y),
        (t.quantize.getNearest = v));
})(),
    (e.exports = t));
