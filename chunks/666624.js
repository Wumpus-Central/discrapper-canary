var r,
    a,
    o,
    i = n(549412);
function u(e) {
    for (var t = e.length; --t >= 0;) e[t] = 0;
}
var l = 573,
    s = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
    c = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
    f = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
    d = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
    h = Array(576);
u(h);
var p = Array(60);
u(p);
var y = Array(512);
u(y);
var m = Array(256);
u(m);
var v = Array(29);
u(v);
var g = Array(30);
function b(e, t, n, r, a) {
    ((this.static_tree = e),
        (this.extra_bits = t),
        (this.extra_base = n),
        (this.elems = r),
        (this.max_length = a),
        (this.has_stree = e && e.length));
}
function w(e, t) {
    ((this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = t));
}
function _(e) {
    return e < 256 ? y[e] : y[256 + (e >>> 7)];
}
function k(e, t) {
    ((e.pending_buf[e.pending++] = 255 & t), (e.pending_buf[e.pending++] = (t >>> 8) & 255));
}
function x(e, t, n) {
    e.bi_valid > 16 - n
        ? ((e.bi_buf |= (t << e.bi_valid) & 65535),
          k(e, e.bi_buf),
          (e.bi_buf = t >> (16 - e.bi_valid)),
          (e.bi_valid += n - 16))
        : ((e.bi_buf |= (t << e.bi_valid) & 65535), (e.bi_valid += n));
}
function S(e, t, n) {
    x(e, n[2 * t], n[2 * t + 1]);
}
function O(e, t) {
    var n = 0;
    do ((n |= 1 & e), (e >>>= 1), (n <<= 1));
    while (--t > 0);
    return n >>> 1;
}
function E(e, t, n) {
    var r,
        a,
        o = Array(16),
        i = 0;
    for (r = 1; r <= 15; r++) o[r] = i = (i + n[r - 1]) << 1;
    for (a = 0; a <= t; a++) {
        var u = e[2 * a + 1];
        0 !== u && (e[2 * a] = O(o[u]++, u));
    }
}
function T(e) {
    var t;
    for (t = 0; t < 286; t++) e.dyn_ltree[2 * t] = 0;
    for (t = 0; t < 30; t++) e.dyn_dtree[2 * t] = 0;
    for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
    ((e.dyn_ltree[512] = 1), (e.opt_len = e.static_len = 0), (e.last_lit = e.matches = 0));
}
function C(e) {
    (e.bi_valid > 8 ? k(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
        (e.bi_buf = 0),
        (e.bi_valid = 0));
}
function R(e, t, n, r) {
    var a = 2 * t,
        o = 2 * n;
    return e[a] < e[o] || (e[a] === e[o] && r[t] <= r[n]);
}
function A(e, t, n) {
    for (
        var r = e.heap[n], a = n << 1;
        a <= e.heap_len &&
        (a < e.heap_len && R(t, e.heap[a + 1], e.heap[a], e.depth) && a++, !R(t, r, e.heap[a], e.depth));
    )
        ((e.heap[n] = e.heap[a]), (n = a), (a <<= 1));
    e.heap[n] = r;
}
function M(e, t, n) {
    var r,
        a,
        o,
        i,
        u = 0;
    if (0 !== e.last_lit)
        do
            ((r = (e.pending_buf[e.d_buf + 2 * u] << 8) | e.pending_buf[e.d_buf + 2 * u + 1]),
                (a = e.pending_buf[e.l_buf + u]),
                u++,
                0 === r
                    ? S(e, a, t)
                    : (S(e, (o = m[a]) + 256 + 1, t),
                      0 !== (i = s[o]) && x(e, (a -= v[o]), i),
                      S(e, (o = _(--r)), n),
                      0 !== (i = c[o]) && x(e, (r -= g[o]), i)));
        while (u < e.last_lit);
    S(e, 256, t);
}
function P(e, t) {
    var n,
        r,
        a,
        o = t.dyn_tree,
        i = t.stat_desc.static_tree,
        u = t.stat_desc.has_stree,
        s = t.stat_desc.elems,
        c = -1;
    for (e.heap_len = 0, e.heap_max = l, n = 0; n < s; n++)
        0 !== o[2 * n] ? ((e.heap[++e.heap_len] = c = n), (e.depth[n] = 0)) : (o[2 * n + 1] = 0);
    for (; e.heap_len < 2;)
        ((o[2 * (a = e.heap[++e.heap_len] = c < 2 ? ++c : 0)] = 1),
            (e.depth[a] = 0),
            e.opt_len--,
            u && (e.static_len -= i[2 * a + 1]));
    for (t.max_code = c, n = e.heap_len >> 1; n >= 1; n--) A(e, o, n);
    a = s;
    do
        ((n = e.heap[1]),
            (e.heap[1] = e.heap[e.heap_len--]),
            A(e, o, 1),
            (r = e.heap[1]),
            (e.heap[--e.heap_max] = n),
            (e.heap[--e.heap_max] = r),
            (o[2 * a] = o[2 * n] + o[2 * r]),
            (e.depth[a] = (e.depth[n] >= e.depth[r] ? e.depth[n] : e.depth[r]) + 1),
            (o[2 * n + 1] = o[2 * r + 1] = a),
            (e.heap[1] = a++),
            A(e, o, 1));
    while (e.heap_len >= 2);
    ((e.heap[--e.heap_max] = e.heap[1]),
        (function (e, t) {
            var n,
                r,
                a,
                o,
                i,
                u,
                s = t.dyn_tree,
                c = t.max_code,
                f = t.stat_desc.static_tree,
                d = t.stat_desc.has_stree,
                h = t.stat_desc.extra_bits,
                p = t.stat_desc.extra_base,
                y = t.stat_desc.max_length,
                m = 0;
            for (o = 0; o <= 15; o++) e.bl_count[o] = 0;
            for (s[2 * e.heap[e.heap_max] + 1] = 0, n = e.heap_max + 1; n < l; n++)
                ((o = s[2 * s[2 * (r = e.heap[n]) + 1] + 1] + 1) > y && ((o = y), m++),
                    (s[2 * r + 1] = o),
                    !(r > c) &&
                        (e.bl_count[o]++,
                        (i = 0),
                        r >= p && (i = h[r - p]),
                        (u = s[2 * r]),
                        (e.opt_len += u * (o + i)),
                        d && (e.static_len += u * (f[2 * r + 1] + i))));
            if (0 !== m) {
                do {
                    for (o = y - 1; 0 === e.bl_count[o];) o--;
                    (e.bl_count[o]--, (e.bl_count[o + 1] += 2), e.bl_count[y]--, (m -= 2));
                } while (m > 0);
                for (o = y; 0 !== o; o--)
                    for (r = e.bl_count[o]; 0 !== r;)
                        !((a = e.heap[--n]) > c) &&
                            (s[2 * a + 1] !== o && ((e.opt_len += (o - s[2 * a + 1]) * s[2 * a]), (s[2 * a + 1] = o)),
                            r--);
            }
        })(e, t),
        E(o, c, e.bl_count));
}
function D(e, t, n) {
    var r,
        a,
        o = -1,
        i = t[1],
        u = 0,
        l = 7,
        s = 4;
    for (0 === i && ((l = 138), (s = 3)), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++)
        ((a = i),
            (i = t[(r + 1) * 2 + 1]),
            (++u < l && a === i) ||
                (u < s
                    ? (e.bl_tree[2 * a] += u)
                    : 0 !== a
                      ? (a !== o && e.bl_tree[2 * a]++, e.bl_tree[32]++)
                      : u <= 10
                        ? e.bl_tree[34]++
                        : e.bl_tree[36]++,
                (u = 0),
                (o = a),
                0 === i ? ((l = 138), (s = 3)) : a === i ? ((l = 6), (s = 3)) : ((l = 7), (s = 4))));
}
function j(e, t, n) {
    var r,
        a,
        o = -1,
        i = t[1],
        u = 0,
        l = 7,
        s = 4;
    for (0 === i && ((l = 138), (s = 3)), r = 0; r <= n; r++)
        if (((a = i), (i = t[(r + 1) * 2 + 1]), !(++u < l) || a !== i)) {
            if (u < s)
                do S(e, a, e.bl_tree);
                while (0 != --u);
            else
                0 !== a
                    ? (a !== o && (S(e, a, e.bl_tree), u--), S(e, 16, e.bl_tree), x(e, u - 3, 2))
                    : u <= 10
                      ? (S(e, 17, e.bl_tree), x(e, u - 3, 3))
                      : (S(e, 18, e.bl_tree), x(e, u - 11, 7));
            ((u = 0), (o = a), 0 === i ? ((l = 138), (s = 3)) : a === i ? ((l = 6), (s = 3)) : ((l = 7), (s = 4)));
        }
}
u(g);
var N = !1;
function L(e, t, n, r) {
    (x(e, 0 + +!!r, 3),
        C(e),
        k(e, n),
        k(e, ~n),
        i.arraySet(e.pending_buf, e.window, t, n, e.pending),
        (e.pending += n));
}
((t._tr_init = function (e) {
    (N ||
        (!(function () {
            var e,
                t,
                n,
                i,
                u,
                l = Array(16);
            for (i = 0, n = 0; i < 28; i++) for (v[i] = n, e = 0; e < 1 << s[i]; e++) m[n++] = i;
            for (m[n - 1] = i, u = 0, i = 0; i < 16; i++) for (g[i] = u, e = 0; e < 1 << c[i]; e++) y[u++] = i;
            for (u >>= 7; i < 30; i++) for (g[i] = u << 7, e = 0; e < 1 << (c[i] - 7); e++) y[256 + u++] = i;
            for (t = 0; t <= 15; t++) l[t] = 0;
            for (e = 0; e <= 143;) ((h[2 * e + 1] = 8), e++, l[8]++);
            for (; e <= 255;) ((h[2 * e + 1] = 9), e++, l[9]++);
            for (; e <= 279;) ((h[2 * e + 1] = 7), e++, l[7]++);
            for (; e <= 287;) ((h[2 * e + 1] = 8), e++, l[8]++);
            for (E(h, 287, l), e = 0; e < 30; e++) ((p[2 * e + 1] = 5), (p[2 * e] = O(e, 5)));
            ((r = new b(h, s, 257, 286, 15)), (a = new b(p, c, 0, 30, 15)), (o = new b([], f, 0, 19, 7)));
        })(),
        (N = !0)),
        (e.l_desc = new w(e.dyn_ltree, r)),
        (e.d_desc = new w(e.dyn_dtree, a)),
        (e.bl_desc = new w(e.bl_tree, o)),
        (e.bi_buf = 0),
        (e.bi_valid = 0),
        T(e));
}),
    (t._tr_stored_block = L),
    (t._tr_flush_block = function (e, t, n, r) {
        var a,
            o,
            i = 0;
        (e.level > 0
            ? (2 === e.strm.data_type &&
                  (e.strm.data_type = (function (e) {
                      var t,
                          n = 0xf3ffc07f;
                      for (t = 0; t <= 31; t++, n >>>= 1) if (1 & n && 0 !== e.dyn_ltree[2 * t]) return 0;
                      if (0 !== e.dyn_ltree[18] || 0 !== e.dyn_ltree[20] || 0 !== e.dyn_ltree[26]) return 1;
                      for (t = 32; t < 256; t++) if (0 !== e.dyn_ltree[2 * t]) return 1;
                      return 0;
                  })(e)),
              P(e, e.l_desc),
              P(e, e.d_desc),
              (i = (function (e) {
                  var t;
                  for (
                      D(e, e.dyn_ltree, e.l_desc.max_code),
                          D(e, e.dyn_dtree, e.d_desc.max_code),
                          P(e, e.bl_desc),
                          t = 18;
                      t >= 3 && 0 === e.bl_tree[2 * d[t] + 1];
                      t--
                  );
                  return ((e.opt_len += 3 * (t + 1) + 5 + 5 + 4), t);
              })(e)),
              (a = (e.opt_len + 3 + 7) >>> 3),
              (o = (e.static_len + 3 + 7) >>> 3) <= a && (a = o))
            : (a = o = n + 5),
            n + 4 <= a && -1 !== t
                ? L(e, t, n, r)
                : 4 === e.strategy || o === a
                  ? (x(e, 2 + +!!r, 3), M(e, h, p))
                  : (x(e, 4 + +!!r, 3),
                    (function (e, t, n, r) {
                        var a;
                        for (x(e, t - 257, 5), x(e, n - 1, 5), x(e, r - 4, 4), a = 0; a < r; a++)
                            x(e, e.bl_tree[2 * d[a] + 1], 3);
                        (j(e, e.dyn_ltree, t - 1), j(e, e.dyn_dtree, n - 1));
                    })(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, i + 1),
                    M(e, e.dyn_ltree, e.dyn_dtree)),
            T(e),
            r && C(e));
    }),
    (t._tr_tally = function (e, t, n) {
        return (
            (e.pending_buf[e.d_buf + 2 * e.last_lit] = (t >>> 8) & 255),
            (e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t),
            (e.pending_buf[e.l_buf + e.last_lit] = 255 & n),
            e.last_lit++,
            0 === t
                ? e.dyn_ltree[2 * n]++
                : (e.matches++, t--, e.dyn_ltree[(m[n] + 256 + 1) * 2]++, e.dyn_dtree[2 * _(t)]++),
            e.last_lit === e.lit_bufsize - 1
        );
    }),
    (t._tr_align = function (e) {
        (x(e, 2, 3),
            S(e, 256, h),
            16 === e.bi_valid
                ? (k(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
                : e.bi_valid >= 8 &&
                  ((e.pending_buf[e.pending++] = 255 & e.bi_buf), (e.bi_buf >>= 8), (e.bi_valid -= 8)));
    }));
