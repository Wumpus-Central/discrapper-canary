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
            var p = o << 2;
            if (8 == d)
                for (var h = 0; h < p; h += 4)
                    ((l[h] = t[h]), (l[h + 1] = t[h + 1]), (l[h + 2] = t[h + 2]), (l[h + 3] = t[h + 3]));
            if (16 == d) for (var h = 0; h < p; h++) l[h] = t[h << 1];
        } else if (2 == c) {
            var m = i.tabs.tRNS;
            if (null == m) {
                if (8 == d)
                    for (var h = 0; h < o; h++) {
                        var g = 3 * h;
                        u[h] = -0x1000000 | (t[g + 2] << 16) | (t[g + 1] << 8) | t[g];
                    }
                if (16 == d)
                    for (var h = 0; h < o; h++) {
                        var g = 6 * h;
                        u[h] = -0x1000000 | (t[g + 4] << 16) | (t[g + 2] << 8) | t[g];
                    }
            } else {
                var y = m[0],
                    v = m[1],
                    b = m[2];
                if (8 == d)
                    for (var h = 0; h < o; h++) {
                        var w = h << 2,
                            g = 3 * h;
                        ((u[h] = -0x1000000 | (t[g + 2] << 16) | (t[g + 1] << 8) | t[g]),
                            t[g] == y && t[g + 1] == v && t[g + 2] == b && (l[w + 3] = 0));
                    }
                if (16 == d)
                    for (var h = 0; h < o; h++) {
                        var w = h << 2,
                            g = 6 * h;
                        ((u[h] = -0x1000000 | (t[g + 4] << 16) | (t[g + 2] << 8) | t[g]),
                            f(t, g) == y && f(t, g + 2) == v && f(t, g + 4) == b && (l[w + 3] = 0));
                    }
            }
        } else if (3 == c) {
            var _ = i.tabs.PLTE,
                E = i.tabs.tRNS,
                C = E ? E.length : 0;
            if (1 == d)
                for (var x = 0; x < n; x++)
                    for (var T = x * s, S = x * r, h = 0; h < r; h++) {
                        var w = (S + h) << 2,
                            P = (t[T + (h >> 3)] >> (7 - (7 & h))) & 1,
                            M = 3 * P;
                        ((l[w] = _[M]), (l[w + 1] = _[M + 1]), (l[w + 2] = _[M + 2]), (l[w + 3] = P < C ? E[P] : 255));
                    }
            if (2 == d)
                for (var x = 0; x < n; x++)
                    for (var T = x * s, S = x * r, h = 0; h < r; h++) {
                        var w = (S + h) << 2,
                            P = (t[T + (h >> 2)] >> (6 - ((3 & h) << 1))) & 3,
                            M = 3 * P;
                        ((l[w] = _[M]), (l[w + 1] = _[M + 1]), (l[w + 2] = _[M + 2]), (l[w + 3] = P < C ? E[P] : 255));
                    }
            if (4 == d)
                for (var x = 0; x < n; x++)
                    for (var T = x * s, S = x * r, h = 0; h < r; h++) {
                        var w = (S + h) << 2,
                            P = (t[T + (h >> 1)] >> (4 - ((1 & h) << 2))) & 15,
                            M = 3 * P;
                        ((l[w] = _[M]), (l[w + 1] = _[M + 1]), (l[w + 2] = _[M + 2]), (l[w + 3] = P < C ? E[P] : 255));
                    }
            if (8 == d)
                for (var h = 0; h < o; h++) {
                    var w = h << 2,
                        P = t[h],
                        M = 3 * P;
                    ((l[w] = _[M]), (l[w + 1] = _[M + 1]), (l[w + 2] = _[M + 2]), (l[w + 3] = P < C ? E[P] : 255));
                }
        } else if (4 == c) {
            if (8 == d)
                for (var h = 0; h < o; h++) {
                    var w = h << 2,
                        k = h << 1,
                        A = t[k];
                    ((l[w] = A), (l[w + 1] = A), (l[w + 2] = A), (l[w + 3] = t[k + 1]));
                }
            if (16 == d)
                for (var h = 0; h < o; h++) {
                    var w = h << 2,
                        k = h << 2,
                        A = t[k];
                    ((l[w] = A), (l[w + 1] = A), (l[w + 2] = A), (l[w + 3] = t[k + 2]));
                }
        } else if (0 == c)
            for (var y = i.tabs.tRNS ? i.tabs.tRNS : -1, x = 0; x < n; x++) {
                var R = x * s,
                    O = x * r;
                if (1 == d)
                    for (var I = 0; I < r; I++) {
                        var A = 255 * ((t[R + (I >>> 3)] >>> (7 - (7 & I))) & 1),
                            D = 255 * (A != 255 * y);
                        u[O + I] = (D << 24) | (A << 16) | (A << 8) | A;
                    }
                else if (2 == d)
                    for (var I = 0; I < r; I++) {
                        var A = 85 * ((t[R + (I >>> 2)] >>> (6 - ((3 & I) << 1))) & 3),
                            D = 255 * (A != 85 * y);
                        u[O + I] = (D << 24) | (A << 16) | (A << 8) | A;
                    }
                else if (4 == d)
                    for (var I = 0; I < r; I++) {
                        var A = 17 * ((t[R + (I >>> 1)] >>> (4 - ((1 & I) << 2))) & 15),
                            D = 255 * (A != 17 * y);
                        u[O + I] = (D << 24) | (A << 16) | (A << 8) | A;
                    }
                else if (8 == d)
                    for (var I = 0; I < r; I++) {
                        var A = t[R + I],
                            D = 255 * (A != y);
                        u[O + I] = (D << 24) | (A << 16) | (A << 8) | A;
                    }
                else if (16 == d)
                    for (var I = 0; I < r; I++) {
                        var A = t[R + (I << 1)],
                            D = 255 * (f(t, R + (I << 1)) != y);
                        u[O + I] = (D << 24) | (A << 16) | (A << 8) | A;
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
                              p = [8, 8, 8, 4, 4, 2, 2],
                              h = [8, 8, 4, 4, 2, 2, 1],
                              m = 0;
                          m < 7;
                      ) {
                          for (var g = p[m], y = h[m], v = 0, b = 0, w = d[m]; w < n;) ((w += g), b++);
                          for (var _ = f[m]; _ < r;) ((_ += y), v++);
                          var E = Math.ceil((v * i) / 8);
                          o(e, t, c, v, b);
                          for (var C = 0, x = d[m]; x < n;) {
                              for (var T = f[m], S = (c + C * E) << 3; T < r;) {
                                  if (1 == i) {
                                      var P = e[S >> 3];
                                      ((P = (P >> (7 - (7 & S))) & 1), (u[x * l + (T >> 3)] |= P << (7 - (7 & T))));
                                  }
                                  if (2 == i) {
                                      var P = e[S >> 3];
                                      ((P = (P >> (6 - (7 & S))) & 3),
                                          (u[x * l + (T >> 2)] |= P << (6 - ((3 & T) << 1))));
                                  }
                                  if (4 == i) {
                                      var P = e[S >> 3];
                                      ((P = (P >> (4 - (7 & S))) & 15),
                                          (u[x * l + (T >> 1)] |= P << (4 - ((1 & T) << 2))));
                                  }
                                  if (i >= 8) for (var M = x * l + T * s, k = 0; k < s; k++) u[M + k] = e[(S >> 3) + k];
                                  ((S += i), (T += y));
                              }
                              (C++, (x += g));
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
        function p(e, t, r, n) {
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
                    h = 0,
                    m = 0,
                    g = 0,
                    y = 0,
                    v = 0,
                    b = 0,
                    w = 0,
                    _ = 0;
                if (3 == e[0] && 0 == e[1]) return t || new s(0);
                var E = null == t;
                for (E && (t = new s((e.length >>> 2) << 3)); 0 == l;) {
                    if (((l = c(e, _, 1)), (h = c(e, _ + 1, 2)), (_ += 3), 0 == h)) {
                        (7 & _) != 0 && (_ += 8 - (7 & _));
                        var C = (_ >>> 3) + 4,
                            x = e[C - 4] | (e[C - 3] << 8);
                        (E && (t = f(t, w + x)),
                            t.set(new s(e.buffer, e.byteOffset + C, x), w),
                            (_ = (C + x) << 3),
                            (w += x));
                        continue;
                    }
                    if ((E && (t = f(t, w + 131072)), 1 == h && ((a = r.g), (o = r.A), (v = 511), (b = 31)), 2 == h)) {
                        ((m = u(e, _, 5) + 257), (g = u(e, _ + 5, 5) + 1), (y = u(e, _ + 10, 4) + 4), (_ += 14));
                        for (var T = 1, S = 0; S < 38; S += 2) ((r.b[S] = 0), (r.b[S + 1] = 0));
                        for (var S = 0; S < y; S++) {
                            var P = u(e, _ + 3 * S, 3);
                            ((r.b[(r.d[S] << 1) + 1] = P), P > T && (T = P));
                        }
                        ((_ += 3 * y),
                            n(r.b, T),
                            i(r.b, T, r.C),
                            (a = r.k),
                            (o = r.n),
                            (_ = (function (e, t, r, n, i, a) {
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
                                        for (var p = o + f; o < p;) ((a[o] = c), o++);
                                    }
                                }
                                return i;
                            })(r.C, (1 << T) - 1, m + g, e, _, r.a)));
                        var M = p(r.a, 0, m, r.c);
                        v = (1 << M) - 1;
                        var k = p(r.a, m, g, r.e);
                        ((b = (1 << k) - 1), n(r.c, M), i(r.c, M, a), n(r.e, k), i(r.e, k, o));
                    }
                    for (;;) {
                        var A = a[d(e, _) & v];
                        _ += 15 & A;
                        var R = A >>> 4;
                        if (R >>> 8 == 0) t[w++] = R;
                        else if (256 == R) break;
                        else {
                            var O = w + R - 254;
                            if (R > 264) {
                                var I = r.B[R - 257];
                                ((O = w + (I >>> 3) + u(e, _, 7 & I)), (_ += 7 & I));
                            }
                            var D = o[d(e, _) & b];
                            _ += 15 & D;
                            var N = D >>> 4,
                                L = r.h[N],
                                F = (L >>> 4) + c(e, _, 15 & L);
                            for (_ += 15 & L, E && (t = f(t, w + 131072)); w < O;)
                                ((t[w] = t[w++ - F]), (t[w] = t[w++ - F]), (t[w] = t[w++ - F]), (t[w] = t[w++ - F]));
                            w = O;
                        }
                    }
                }
                return t.length == w ? t : t.slice(0, w);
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
        for (var p = 0; p < i; p++)
            if (((d = e[(c = (u = r + p * l) + p + 1) - 1]), (f = 0), 0 == d)) for (; f < l; f++) e[u + f] = e[c + f];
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
        for (var u = Math.min(t, i), c = Math.min(r, a), d = 0, f = 0, p = 0; p < c; p++)
            for (var h = 0; h < u; h++)
                if (
                    (o >= 0 && s >= 0
                        ? ((d = (p * t + h) << 2), (f = ((s + p) * i + o + h) << 2))
                        : ((d = ((-s + p) * t - o + h) << 2), (f = (p * i + h) << 2)),
                    0 == l)
                )
                    ((n[f] = e[d]), (n[f + 1] = e[d + 1]), (n[f + 2] = e[d + 2]), (n[f + 3] = e[d + 3]));
                else if (1 == l) {
                    var m = e[d + 3] * (1 / 255),
                        g = e[d] * m,
                        y = e[d + 1] * m,
                        v = e[d + 2] * m,
                        b = n[f + 3] * (1 / 255),
                        w = n[f] * b,
                        _ = n[f + 1] * b,
                        E = n[f + 2] * b,
                        C = 1 - m,
                        x = m + b * C,
                        T = 0 == x ? 0 : 1 / x;
                    ((n[f + 3] = 255 * x),
                        (n[f + 0] = (g + w * C) * T),
                        (n[f + 1] = (y + _ * C) * T),
                        (n[f + 2] = (v + E * C) * T));
                } else if (2 == l) {
                    var m = e[d + 3],
                        g = e[d],
                        y = e[d + 1],
                        v = e[d + 2],
                        b = n[f + 3],
                        w = n[f],
                        _ = n[f + 1],
                        E = n[f + 2];
                    m == b && g == w && y == _ && v == E
                        ? ((n[f] = 0), (n[f + 1] = 0), (n[f + 2] = 0), (n[f + 3] = 0))
                        : ((n[f] = g), (n[f + 1] = y), (n[f + 2] = v), (n[f + 3] = m));
                } else if (3 == l) {
                    var m = e[d + 3],
                        g = e[d],
                        y = e[d + 1],
                        v = e[d + 2],
                        b = n[f + 3],
                        w = n[f],
                        _ = n[f + 1],
                        E = n[f + 2];
                    if (m == b && g == w && y == _ && v == E) continue;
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
                    p = 0,
                    h = [137, 80, 78, 71, 13, 10, 26, 10],
                    m = 0;
                m < 8;
                m++
            )
                if (o[m] != h[m]) throw "The input is not a PNG file!";
            for (; s < o.length;) {
                var g = e.readUint(o, s);
                s += 4;
                var y = e.readASCII(o, s, 4);
                if (((s += 4), "IHDR" == y)) {
                    ((T = o),
                        (S = s),
                        ((P = c).width = e.readUint(T, S)),
                        (S += 4),
                        (P.height = e.readUint(T, S)),
                        (P.depth = T[(S += 4)]),
                        (P.ctype = T[++S]),
                        (P.compress = T[++S]),
                        (P.filter = T[++S]),
                        (P.interlace = T[++S]),
                        S++);
                } else if ("iCCP" == y) {
                    for (var v = s; 0 != o[v];) v++;
                    (e.readASCII(o, s, v - s), o[v + 1]);
                    var b = o.slice(v + 2, s + g),
                        w = null;
                    try {
                        w = n(b);
                    } catch (e) {
                        w = i(b);
                    }
                    c.tabs[y] = w;
                } else if ("CgBI" == y) c.tabs[y] = o.slice(s, s + 4);
                else if ("IDAT" == y) {
                    for (var m = 0; m < g; m++) d[f + m] = o[s + m];
                    f += g;
                } else if ("acTL" == y)
                    ((c.tabs[y] = { num_frames: u(o, s), num_plays: u(o, s + 4) }), (a = new Uint8Array(o.length)));
                else if ("fcTL" == y) {
                    if (0 != p) {
                        var _ = c.frames[c.frames.length - 1];
                        ((_.data = r(c, a.slice(0, p), _.rect.width, _.rect.height)), (p = 0));
                    }
                    var E = { x: u(o, s + 12), y: u(o, s + 16), width: u(o, s + 4), height: u(o, s + 8) },
                        C = l(o, s + 22),
                        x = {
                            rect: E,
                            delay: 1e3 * (C = l(o, s + 20) / (0 == C ? 100 : C)),
                            dispose: o[s + 24],
                            blend: o[s + 25],
                        };
                    c.frames.push(x);
                } else if ("fdAT" == y) {
                    for (var m = 0; m < g - 4; m++) a[p + m] = o[s + m + 4];
                    p += g - 4;
                } else if ("pHYs" == y) c.tabs[y] = [e.readUint(o, s), e.readUint(o, s + 4), o[s + 8]];
                else if ("cHRM" == y) {
                    c.tabs[y] = [];
                    for (var m = 0; m < 8; m++) c.tabs[y].push(e.readUint(o, s + 4 * m));
                } else if ("tEXt" == y || "zTXt" == y) {
                    null == c.tabs[y] && (c.tabs[y] = {});
                    var T,
                        S,
                        P,
                        M,
                        k = e.nextZero(o, s),
                        A = e.readASCII(o, s, k - s),
                        R = s + g - k - 1;
                    if ("tEXt" == y) M = e.readASCII(o, k + 1, R);
                    else {
                        var O = n(o.slice(k + 2, k + 2 + R));
                        M = e.readUTF8(O, 0, O.length);
                    }
                    c.tabs[y][A] = M;
                } else if ("iTXt" == y) {
                    null == c.tabs[y] && (c.tabs[y] = {});
                    var k = 0,
                        v = s;
                    k = e.nextZero(o, v);
                    var A = e.readASCII(o, v, k - v),
                        I = o[(v = k + 1)];
                    (o[v + 1],
                        (v += 2),
                        (k = e.nextZero(o, v)),
                        e.readASCII(o, v, k - v),
                        (v = k + 1),
                        (k = e.nextZero(o, v)),
                        e.readUTF8(o, v, k - v));
                    var M,
                        R = g - ((v = k + 1) - s);
                    if (0 == I) M = e.readUTF8(o, v, R);
                    else {
                        var O = n(o.slice(v, v + R));
                        M = e.readUTF8(O, 0, O.length);
                    }
                    c.tabs[y][A] = M;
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
            if (0 != p) {
                var _ = c.frames[c.frames.length - 1];
                _.data = r(c, a.slice(0, p), _.rect.width, _.rect.height);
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
                    p = d.rect.y,
                    h = d.rect.width,
                    m = d.rect.height,
                    g = t(d.data, h, m, e);
                if (0 != c) for (var y = 0; y < a; y++) u[y] = o[y];
                if (
                    (0 == d.blend ? l(g, h, m, o, r, n, f, p, 0) : 1 == d.blend && l(g, h, m, o, r, n, f, p, 1),
                    i.push(o.buffer.slice(0)),
                    0 == d.dispose)
                );
                else if (1 == d.dispose) l(s, h, m, o, r, n, f, p, 0);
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
        for (var c = n.length, d = [], f = [], p = 0; p < c; p++) {
            var h = n[p];
            d.push([(h >>> 0) & 255, (h >>> 8) & 255, (h >>> 16) & 255, (h >>> 24) & 255]);
        }
        for (var p = 0; p < c; p++) {
            for (var m = 0xffffffff, g = 0, y = 0; y < c; y++) {
                var v = s(d[p], d[y]);
                y != p && v < m && ((m = v), (g = y));
            }
            var b = Math.sqrt(m) / 2;
            f[p] = ~~(b * b);
        }
        for (
            var w = new Uint32Array(i.buffer),
                _ = new Int16Array(t * r * 4),
                E = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5],
                p = 0;
            p < E.length;
            p++
        )
            E[p] = 255 * (-0.5 + (E[p] + 0.5) / 16);
        for (var C = 0; C < r; C++)
            for (var x = 0; x < t; x++) {
                var T,
                    p = (C * t + x) * 4;
                if (2 != u)
                    T = [o(e[p] + _[p]), o(e[p + 1] + _[p + 1]), o(e[p + 2] + _[p + 2]), o(e[p + 3] + _[p + 3])];
                else {
                    var v = E[(3 & C) * 4 + (3 & x)];
                    T = [o(e[p] + v), o(e[p + 1] + v), o(e[p + 2] + v), o(e[p + 3] + v)];
                }
                for (var g = 0, S = 0xffffff, y = 0; y < c; y++) {
                    var P = s(T, d[y]);
                    P < S && ((S = P), (g = y));
                }
                var M = d[g],
                    k = [T[0] - M[0], T[1] - M[1], T[2] - M[2], T[3] - M[3]];
                (1 == u &&
                    (x != t - 1 && a(k, _, p + 4, 7),
                    C != r - 1 &&
                        (0 != x && a(k, _, p + 4 * t - 4, 3),
                        a(k, _, p + 4 * t, 5),
                        x != t - 1 && a(k, _, p + 4 * t + 4, 1))),
                    (l[p >> 2] = g),
                    (w[p >> 2] = n[g]));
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
            p = e.frames.length > 1,
            h = !1,
            m = 33 + 20 * !!p;
        if (
            (null != o.sRGB && (m += 13),
            null != o.pHYs && (m += 21),
            null != o.iCCP && (m += 21 + (s = pako.deflate(o.iCCP)).length + 4),
            3 == e.ctype)
        ) {
            for (var g = e.plte.length, y = 0; y < g; y++) e.plte[y] >>> 24 != 255 && (h = !0);
            m += 8 + 3 * g + 4 + (h ? 8 + +g + 4 : 0);
        }
        for (var v = 0; v < e.frames.length; v++) {
            var b = e.frames[v];
            (p && (m += 38), (m += b.cimg.length + 12), 0 != v && (m += 4));
        }
        for (var w = new Uint8Array((m += 12)), _ = [137, 80, 78, 71, 13, 10, 26, 10], y = 0; y < 8; y++) w[y] = _[y];
        if (
            (u(w, f, 13),
            d(w, (f += 4), "IHDR"),
            u(w, (f += 4), t),
            u(w, (f += 4), n),
            (w[(f += 4)] = e.depth),
            (w[++f] = e.ctype),
            (w[++f] = 0),
            (w[++f] = 0),
            (w[++f] = 0),
            u(w, ++f, l(w, f - 17, 17)),
            (f += 4),
            null != o.sRGB &&
                (u(w, f, 1), d(w, (f += 4), "sRGB"), (w[(f += 4)] = o.sRGB), u(w, ++f, l(w, f - 5, 5)), (f += 4)),
            null != o.iCCP)
        ) {
            var E = 13 + s.length;
            (u(w, f, E),
                d(w, (f += 4), "iCCP"),
                d(w, (f += 4), "ICC profile"),
                (f += 11),
                (f += 2),
                w.set(s, f),
                u(w, (f += s.length), l(w, f - (E + 4), E + 4)),
                (f += 4));
        }
        if (
            (null != o.pHYs &&
                (u(w, f, 9),
                d(w, (f += 4), "pHYs"),
                u(w, (f += 4), o.pHYs[0]),
                u(w, (f += 4), o.pHYs[1]),
                (w[(f += 4)] = o.pHYs[2]),
                u(w, ++f, l(w, f - 13, 13)),
                (f += 4)),
            p &&
                (u(w, f, 8),
                d(w, (f += 4), "acTL"),
                u(w, (f += 4), e.frames.length),
                u(w, (f += 4), null != o.loop ? o.loop : 0),
                u(w, (f += 4), l(w, f - 12, 12)),
                (f += 4)),
            3 == e.ctype)
        ) {
            var g = e.plte.length;
            (u(w, f, 3 * g), d(w, (f += 4), "PLTE"), (f += 4));
            for (var y = 0; y < g; y++) {
                var C = 3 * y,
                    x = e.plte[y],
                    T = 255 & x,
                    S = (x >>> 8) & 255,
                    P = (x >>> 16) & 255;
                ((w[f + C + 0] = T), (w[f + C + 1] = S), (w[f + C + 2] = P));
            }
            if ((u(w, (f += 3 * g), l(w, f - 3 * g - 4, 3 * g + 4)), (f += 4), h)) {
                (u(w, f, g), d(w, (f += 4), "tRNS"), (f += 4));
                for (var y = 0; y < g; y++) w[f + y] = (e.plte[y] >>> 24) & 255;
                (u(w, (f += g), l(w, f - g - 4, g + 4)), (f += 4));
            }
        }
        for (var M = 0, v = 0; v < e.frames.length; v++) {
            var b = e.frames[v];
            p &&
                (u(w, f, 26),
                d(w, (f += 4), "fcTL"),
                u(w, (f += 4), M++),
                u(w, (f += 4), b.rect.width),
                u(w, (f += 4), b.rect.height),
                u(w, (f += 4), b.rect.x),
                u(w, (f += 4), b.rect.y),
                c(w, (f += 4), a[v]),
                c(w, (f += 2), 1e3),
                (w[(f += 2)] = b.dispose),
                (w[++f] = b.blend),
                u(w, ++f, l(w, f - 30, 30)),
                (f += 4));
            var k = b.cimg,
                g = k.length;
            u(w, f, g + 4 * (0 != v));
            var A = (f += 4);
            (d(w, f, 0 == v ? "IDAT" : "fdAT"),
                (f += 4),
                0 != v && (u(w, f, M++), (f += 4)),
                w.set(k, f),
                u(w, (f += g), l(w, A, f - A)),
                (f += 4));
        }
        return (u(w, f, 0), d(w, (f += 4), "IEND"), u(w, (f += 4), l(w, f - 4, 4)), (f += 4), w.buffer);
    }
    function c(e, t, r) {
        for (var i = 0; i < e.frames.length; i++) {
            var a = e.frames[i],
                o = (a.rect.width, a.rect.height),
                s = new Uint8Array(o * a.bpl + o);
            a.cimg = (function (e, t, r, i, a, o, s) {
                var l = [],
                    u = [0, 1, 2, 3, 4];
                (-1 != o ? (u = [o]) : (t * i > 5e5 || 1 == r) && (u = [0]), s && (p = { level: 0 }));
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
                    l.push(c.deflate(a, p));
                }
                for (var p, h, m = 1e9, d = 0; d < l.length; d++) l[d].length < m && ((h = d), (m = l[d].length));
                return l[h];
            })(a.img, o, a.bpp, a.bpl, s, t, r);
        }
    }
    function d(t, r, n, i, a) {
        for (
            var o = a[0], s = a[1], u = a[2], c = a[3], d = a[4], m = a[5], g = 6, y = 8, v = 255, b = 0;
            b < t.length;
            b++
        )
            for (var w = new Uint8Array(t[b]), _ = w.length, E = 0; E < _; E += 4) v &= w[E + 3];
        var C = 255 != v,
            x = (function (t, r, n, i, a, o) {
                for (var s = [], l = 0; l < t.length; l++) {
                    var u,
                        c = new Uint8Array(t[l]),
                        d = new Uint32Array(c.buffer),
                        h = 0,
                        m = 0,
                        g = r,
                        y = n,
                        v = +!!i;
                    if (0 != l) {
                        for (
                            var b = o || i || 1 == l || 0 != s[l - 2].dispose ? 1 : 2, w = 0, _ = 1e9, E = 0;
                            E < b;
                            E++
                        ) {
                            for (
                                var C = new Uint8Array(t[l - 1 - E]),
                                    x = new Uint32Array(t[l - 1 - E]),
                                    T = r,
                                    S = n,
                                    P = -1,
                                    M = -1,
                                    k = 0;
                                k < n;
                                k++
                            )
                                for (var A = 0; A < r; A++) {
                                    var R = k * r + A;
                                    d[R] != x[R] &&
                                        (A < T && (T = A), A > P && (P = A), k < S && (S = k), k > M && (M = k));
                                }
                            (-1 == P && (T = S = P = M = 0), a && ((1 & T) == 1 && T--, (1 & S) == 1 && S--));
                            var O = (P - T + 1) * (M - S + 1);
                            O < _ && ((_ = O), (w = E), (h = T), (m = S), (g = P - T + 1), (y = M - S + 1));
                        }
                        var C = new Uint8Array(t[l - 1 - w]);
                        (1 == w && (s[l - 1].dispose = 2),
                            e(C, r, n, (u = new Uint8Array(g * y * 4)), g, y, -h, -m, 0),
                            1 == (v = +!!e(c, r, n, u, g, y, -h, -m, 3))
                                ? p(c, r, n, u, { x: h, y: m, width: g, height: y })
                                : e(c, r, n, u, g, y, -h, -m, 0));
                    } else u = c.slice(0);
                    s.push({ rect: { x: h, y: m, width: g, height: y }, img: u, blend: v, dispose: 0 });
                }
                if (i)
                    for (var l = 0; l < s.length; l++) {
                        var I = s[l];
                        if (1 != I.blend) {
                            var D = I.rect,
                                N = s[l - 1].rect,
                                L = Math.min(D.x, N.x),
                                F = Math.min(D.y, N.y),
                                j = {
                                    x: L,
                                    y: F,
                                    width: Math.max(D.x + D.width, N.x + N.width) - L,
                                    height: Math.max(D.y + D.height, N.y + N.height) - F,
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
            T = {},
            S = [],
            P = [];
        if (0 != i) {
            for (var M = [], E = 0; E < x.length; E++) M.push(x[E].img.buffer);
            for (
                var k = h(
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
                        })(M),
                        i,
                    ),
                    E = 0;
                E < k.plte.length;
                E++
            )
                S.push(k.plte[E].est.rgba);
            for (var A = 0, E = 0; E < x.length; E++) {
                var R = x[E],
                    O = R.img.length,
                    I = new Uint8Array(k.inds.buffer, A >> 2, O >> 2);
                P.push(I);
                var D = new Uint8Array(k.abuf, A, O);
                (m && l(R.img, R.rect.width, R.rect.height, S, D, I), R.img.set(D), (A += O));
            }
        } else
            for (var b = 0; b < x.length; b++) {
                var R = x[b],
                    N = new Uint32Array(R.img.buffer),
                    L = R.rect.width,
                    _ = N.length,
                    I = new Uint8Array(_);
                P.push(I);
                for (var E = 0; E < _; E++) {
                    var F = N[E];
                    if (0 != E && F == N[E - 1]) I[E] = I[E - 1];
                    else if (E > L && F == N[E - L]) I[E] = I[E - L];
                    else {
                        var j = T[F];
                        if (null == j && ((T[F] = j = S.length), S.push(F), S.length >= 300)) break;
                        I[E] = j;
                    }
                }
            }
        var B = S.length;
        B <= 256 && !1 == d && (y = Math.max((y = B <= 2 ? 1 : B <= 4 ? 2 : B <= 16 ? 4 : 8), c));
        for (var b = 0; b < x.length; b++) {
            var R = x[b],
                L = (R.rect.x, R.rect.y, R.rect.width),
                $ = R.rect.height,
                U = R.img;
            new Uint32Array(U.buffer);
            var W = 4 * L,
                V = 4;
            if (B <= 256 && !1 == d) {
                for (var H = new Uint8Array((W = Math.ceil((y * L) / 8)) * $), z = P[b], K = 0; K < $; K++) {
                    var E = K * W,
                        Y = K * L;
                    if (8 == y) for (var G = 0; G < L; G++) H[E + G] = z[Y + G];
                    else if (4 == y) for (var G = 0; G < L; G++) H[E + (G >> 1)] |= z[Y + G] << (4 - (1 & G) * 4);
                    else if (2 == y) for (var G = 0; G < L; G++) H[E + (G >> 2)] |= z[Y + G] << (6 - (3 & G) * 2);
                    else if (1 == y) for (var G = 0; G < L; G++) H[E + (G >> 3)] |= z[Y + G] << (7 - (7 & G) * 1);
                }
                ((U = H), (g = 3), (V = 1));
            } else if (!1 == C && 1 == x.length) {
                for (var H = new Uint8Array(L * $ * 3), q = L * $, E = 0; E < q; E++) {
                    var X = 3 * E,
                        J = 4 * E;
                    ((H[X] = U[J]), (H[X + 1] = U[J + 1]), (H[X + 2] = U[J + 2]));
                }
                ((U = H), (g = 2), (V = 3), (W = 3 * L));
            }
            ((R.img = U), (R.bpl = W), (R.bpp = V));
        }
        return { ctype: g, depth: y, plte: S, frames: x };
    }
    function f(t, r, n, i, a, o, s) {
        for (
            var l = Uint8Array,
                u = Uint32Array,
                c = new l(t[a - 1]),
                d = new u(t[a - 1]),
                f = a + 1 < t.length ? new l(t[a + 1]) : null,
                h = new l(t[a]),
                m = new u(h.buffer),
                g = r,
                y = n,
                v = -1,
                b = -1,
                w = 0;
            w < o.height;
            w++
        )
            for (var _ = 0; _ < o.width; _++) {
                var E = o.x + _,
                    C = o.y + w,
                    x = C * r + E,
                    T = m[x];
                0 == T ||
                    (0 == i[a - 1].dispose && d[x] == T && (null == f || 0 != f[4 * x + 3])) ||
                    (E < g && (g = E), E > v && (v = E), C < y && (y = C), C > b && (b = C));
            }
        (-1 == v && (g = y = v = b = 0),
            s && ((1 & g) == 1 && g--, (1 & y) == 1 && y--),
            (o = { x: g, y: y, width: v - g + 1, height: b - y + 1 }));
        var S = i[a];
        ((S.rect = o),
            (S.blend = 1),
            (S.img = new Uint8Array(o.width * o.height * 4)),
            0 == i[a - 1].dispose
                ? (e(c, r, n, S.img, o.width, o.height, -o.x, -o.y, 0), p(h, r, n, S.img, o))
                : e(h, r, n, S.img, o.width, o.height, -o.x, -o.y, 0));
    }
    function p(t, r, n, i, a) {
        e(t, r, n, i, a.width, a.height, -a.x, -a.y, 2);
    }
    function h(e, t, r) {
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
        var p,
            h = n.length,
            w = new Uint8Array(h >> 2);
        if (u <= 60) (g(n, w, d), m(w, a, c));
        else if (n.length < 32e6)
            for (var f = 0; f < h; f += 4) {
                var _ = n[f] * (1 / 255),
                    E = n[f + 1] * (1 / 255),
                    C = n[f + 2] * (1 / 255),
                    x = n[f + 3] * (1 / 255);
                ((p = v(s, _, E, C, x)), (w[f >> 2] = p.ind), (a[f >> 2] = p.est.rgba));
            }
        else
            for (var f = 0; f < h; f += 4) {
                var _ = n[f] * (1 / 255),
                    E = n[f + 1] * (1 / 255),
                    C = n[f + 2] * (1 / 255),
                    x = n[f + 3] * (1 / 255);
                for (p = s; p.left;) p = 0 >= b(p.est, _, E, C, x) ? p.left : p.right;
                ((w[f >> 2] = p.ind), (a[f >> 2] = p.est.rgba));
            }
        if (r || n.length * u < 4e7) {
            for (var T = 1e9, f = 0; f < 10; f++) {
                var S,
                    P,
                    M,
                    k =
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
                        })((S = n), (P = w), (M = d)),
                        g(S, P, M));
                if (k / T > 0.997) break;
                T = k;
            }
            for (var f = 0; f < u; f++) l[f].est.rgba = c[f];
            m(w, a, c);
        }
        return { abuf: i.buffer, inds: w, plte: l };
    }
    function m(e, t, r) {
        for (var n = 0; n < e.length; n++) t[n] = r[e[n]];
    }
    function g(e, t, r) {
        for (var n = 0, i = r.length >>> 2, a = [], o = 0; o < i; o++) {
            for (var s = 4 * o, l = r[s], u = r[s + 1], c = r[s + 2], d = r[s + 3], f = 0, p = 1e9, h = 0; h < i; h++)
                if (o != h) {
                    var m = 4 * h,
                        g = l - r[m],
                        y = u - r[m + 1],
                        v = c - r[m + 2],
                        b = d - r[m + 3],
                        w = g * g + y * y + v * v + b * b;
                    w < p && ((p = w), (f = h));
                }
            ((a[o] = 0.5 * Math.sqrt(p)), (a[o] = a[o] * a[o]));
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
                p = g * g + y * y + v * v + b * b;
            if (p > a[f])
                for (var h = 0; h < i; h++) {
                    ((g = l - r[(s = 4 * h)]), (y = u - r[s + 1]));
                    var w = g * g + y * y + (v = c - r[s + 2]) * v + (b = d - r[s + 3]) * b;
                    if (w < p && ((p = w), (f = h), p < a[h])) break;
                }
            ((t[o >>> 2] = f), (n += p));
        }
        return n / (e.length >>> 2);
    }
    function y(e, t, r) {
        null == r && (r = 1e-4);
        var n = new Uint32Array(e.buffer),
            i = { i0: 0, i1: e.length, bst: null, est: null, tdst: 0, left: null, right: null };
        ((i.bst = _(e, i.i0, i.i1)), (i.est = E(i.bst)));
        for (var a = [i]; a.length < t;) {
            for (var o = 0, s = 0, l = 0; l < a.length; l++) a[l].est.L > o && ((o = a[l].est.L), (s = l));
            if (o < r) break;
            var u = a[s],
                c = (function (e, t, r, n, i, a) {
                    for (n -= 4; r < n;) {
                        for (; w(e, r, i) <= a;) r += 4;
                        for (; w(e, n, i) > a;) n -= 4;
                        if (r >= n) break;
                        var o = t[r >> 2];
                        ((t[r >> 2] = t[n >> 2]), (t[n >> 2] = o), (r += 4), (n -= 4));
                    }
                    for (; w(e, r, i) > a;) r -= 4;
                    return r + 4;
                })(e, n, u.i0, u.i1, u.est.e, u.est.eMq255);
            if (u.i0 >= c || u.i1 <= c) {
                u.est.L = 0;
                continue;
            }
            var d = { i0: u.i0, i1: c, bst: null, est: null, tdst: 0, left: null, right: null };
            ((d.bst = _(e, d.i0, d.i1)), (d.est = E(d.bst)));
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
            var a, o, s, l, u, c, d, f, p;
            return (
                (a = e.est.q),
                (o = t),
                (s = r),
                (l = n),
                (u = i),
                (c = o - a[0]),
                (d = s - a[1]),
                (e.tdst = c * c + d * d + (f = l - a[2]) * f + (p = u - a[3]) * p),
                e
            );
        }
        var h = b(e.est, t, r, n, i),
            m = e.left,
            g = e.right;
        h > 0 && ((m = e.right), (g = e.left));
        var y = v(m, t, r, n, i);
        if (y.tdst <= h * h) return y;
        var w = v(g, t, r, n, i);
        return w.tdst < y.tdst ? w : y;
    }
    function b(e, t, r, n, i) {
        var a = e.e;
        return a[0] * t + a[1] * r + a[2] * n + a[3] * i - e.eMq;
    }
    function w(e, t, r) {
        return e[t] * r[0] + e[t + 1] * r[1] + e[t + 2] * r[2] + e[t + 3] * r[3];
    }
    function _(e, t, r) {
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
                var p = 0;
                p < 16 &&
                ((c = C.multVec(u, c)),
                (f = Math.sqrt(C.dot(c, c))),
                (c = C.sml(1 / f, c)),
                !(0 != p && 1e-9 > Math.abs(f - d)));
                p++
            )
                d = f;
        var h = [i * l, a * l, o * l, s * l],
            m = C.dot(C.sml(255, h), c);
        return {
            Cov: u,
            q: h,
            e: c,
            L: d,
            eMq255: m,
            eMq: C.dot(c, h),
            rgba:
                ((Math.round(255 * h[3]) << 24) |
                    (Math.round(255 * h[2]) << 16) |
                    (Math.round(255 * h[1]) << 8) |
                    (0 | Math.round(255 * h[0]))) >>>
                0,
        };
    }
    var C = {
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
            for (var d = (n + i) * a, f = d * t, p = 0; p < e.length; p++)
                l.frames.push({
                    rect: { x: 0, y: 0, width: t, height: r },
                    img: new Uint8Array(e[p]),
                    blend: 0,
                    dispose: 1,
                    bpp: Math.ceil(d / 8),
                    bpl: Math.ceil(f / 8),
                });
            return (c(l, 0, !0), u(l, t, r, o, s));
        }),
        (t.encode.compress = d),
        (t.encode.dither = l),
        (t.quantize = h),
        (t.quantize.findNearest = g),
        (t.quantize.getKDtree = y),
        (t.quantize.getNearest = v));
})(),
    (e.exports = t));
