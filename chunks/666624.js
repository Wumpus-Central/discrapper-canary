var r,
    i,
    a,
    o = n(549412);
function u(e) {
    for (var t = e.length; --t >= 0;) e[t] = 0;
}
var s = 573,
    l = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
    c = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13],
    f = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7],
    d = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
    h = Array(576);
u(h);
var p = Array(60);
u(p);
var m = Array(512);
u(m);
var y = Array(256);
u(y);
var v = Array(29);
u(v);
var g = Array(30);
function b(e, t, n, r, i) {
    ((this.static_tree = e),
        (this.extra_bits = t),
        (this.extra_base = n),
        (this.elems = r),
        (this.max_length = i),
        (this.has_stree = e && e.length));
}
function _(e, t) {
    ((this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = t));
}
function w(e) {
    return e < 256 ? m[e] : m[256 + (e >>> 7)];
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
        i,
        a = Array(16),
        o = 0;
    for (r = 1; r <= 15; r++) a[r] = o = (o + n[r - 1]) << 1;
    for (i = 0; i <= t; i++) {
        var u = e[2 * i + 1];
        0 !== u && (e[2 * i] = O(a[u]++, u));
    }
}
function T(e) {
    var t;
    for (t = 0; t < 286; t++) e.dyn_ltree[2 * t] = 0;
    for (t = 0; t < 30; t++) e.dyn_dtree[2 * t] = 0;
    for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
    ((e.dyn_ltree[512] = 1), (e.opt_len = e.static_len = 0), (e.last_lit = e.matches = 0));
}
function A(e) {
    (e.bi_valid > 8 ? k(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
        (e.bi_buf = 0),
        (e.bi_valid = 0));
}
function P(e, t, n, r) {
    var i = 2 * t,
        a = 2 * n;
    return e[i] < e[a] || (e[i] === e[a] && r[t] <= r[n]);
}
function C(e, t, n) {
    for (
        var r = e.heap[n], i = n << 1;
        i <= e.heap_len &&
        (i < e.heap_len && P(t, e.heap[i + 1], e.heap[i], e.depth) && i++, !P(t, r, e.heap[i], e.depth));
    )
        ((e.heap[n] = e.heap[i]), (n = i), (i <<= 1));
    e.heap[n] = r;
}
function R(e, t, n) {
    var r,
        i,
        a,
        o,
        u = 0;
    if (0 !== e.last_lit)
        do
            ((r = (e.pending_buf[e.d_buf + 2 * u] << 8) | e.pending_buf[e.d_buf + 2 * u + 1]),
                (i = e.pending_buf[e.l_buf + u]),
                u++,
                0 === r
                    ? S(e, i, t)
                    : (S(e, (a = y[i]) + 256 + 1, t),
                      0 !== (o = l[a]) && x(e, (i -= v[a]), o),
                      S(e, (a = w(--r)), n),
                      0 !== (o = c[a]) && x(e, (r -= g[a]), o)));
        while (u < e.last_lit);
    S(e, 256, t);
}
function j(e, t) {
    var n,
        r,
        i,
        a = t.dyn_tree,
        o = t.stat_desc.static_tree,
        u = t.stat_desc.has_stree,
        l = t.stat_desc.elems,
        c = -1;
    for (e.heap_len = 0, e.heap_max = s, n = 0; n < l; n++)
        0 !== a[2 * n] ? ((e.heap[++e.heap_len] = c = n), (e.depth[n] = 0)) : (a[2 * n + 1] = 0);
    for (; e.heap_len < 2;)
        ((a[2 * (i = e.heap[++e.heap_len] = c < 2 ? ++c : 0)] = 1),
            (e.depth[i] = 0),
            e.opt_len--,
            u && (e.static_len -= o[2 * i + 1]));
    for (t.max_code = c, n = e.heap_len >> 1; n >= 1; n--) C(e, a, n);
    i = l;
    do
        ((n = e.heap[1]),
            (e.heap[1] = e.heap[e.heap_len--]),
            C(e, a, 1),
            (r = e.heap[1]),
            (e.heap[--e.heap_max] = n),
            (e.heap[--e.heap_max] = r),
            (a[2 * i] = a[2 * n] + a[2 * r]),
            (e.depth[i] = (e.depth[n] >= e.depth[r] ? e.depth[n] : e.depth[r]) + 1),
            (a[2 * n + 1] = a[2 * r + 1] = i),
            (e.heap[1] = i++),
            C(e, a, 1));
    while (e.heap_len >= 2);
    ((e.heap[--e.heap_max] = e.heap[1]),
        (function (e, t) {
            var n,
                r,
                i,
                a,
                o,
                u,
                l = t.dyn_tree,
                c = t.max_code,
                f = t.stat_desc.static_tree,
                d = t.stat_desc.has_stree,
                h = t.stat_desc.extra_bits,
                p = t.stat_desc.extra_base,
                m = t.stat_desc.max_length,
                y = 0;
            for (a = 0; a <= 15; a++) e.bl_count[a] = 0;
            for (l[2 * e.heap[e.heap_max] + 1] = 0, n = e.heap_max + 1; n < s; n++)
                ((a = l[2 * l[2 * (r = e.heap[n]) + 1] + 1] + 1) > m && ((a = m), y++),
                    (l[2 * r + 1] = a),
                    !(r > c) &&
                        (e.bl_count[a]++,
                        (o = 0),
                        r >= p && (o = h[r - p]),
                        (u = l[2 * r]),
                        (e.opt_len += u * (a + o)),
                        d && (e.static_len += u * (f[2 * r + 1] + o))));
            if (0 !== y) {
                do {
                    for (a = m - 1; 0 === e.bl_count[a];) a--;
                    (e.bl_count[a]--, (e.bl_count[a + 1] += 2), e.bl_count[m]--, (y -= 2));
                } while (y > 0);
                for (a = m; 0 !== a; a--)
                    for (r = e.bl_count[a]; 0 !== r;)
                        !((i = e.heap[--n]) > c) &&
                            (l[2 * i + 1] !== a && ((e.opt_len += (a - l[2 * i + 1]) * l[2 * i]), (l[2 * i + 1] = a)),
                            r--);
            }
        })(e, t),
        E(a, c, e.bl_count));
}
function D(e, t, n) {
    var r,
        i,
        a = -1,
        o = t[1],
        u = 0,
        s = 7,
        l = 4;
    for (0 === o && ((s = 138), (l = 3)), t[(n + 1) * 2 + 1] = 65535, r = 0; r <= n; r++)
        ((i = o),
            (o = t[(r + 1) * 2 + 1]),
            (++u < s && i === o) ||
                (u < l
                    ? (e.bl_tree[2 * i] += u)
                    : 0 !== i
                      ? (i !== a && e.bl_tree[2 * i]++, e.bl_tree[32]++)
                      : u <= 10
                        ? e.bl_tree[34]++
                        : e.bl_tree[36]++,
                (u = 0),
                (a = i),
                0 === o ? ((s = 138), (l = 3)) : i === o ? ((s = 6), (l = 3)) : ((s = 7), (l = 4))));
}
function M(e, t, n) {
    var r,
        i,
        a = -1,
        o = t[1],
        u = 0,
        s = 7,
        l = 4;
    for (0 === o && ((s = 138), (l = 3)), r = 0; r <= n; r++)
        if (((i = o), (o = t[(r + 1) * 2 + 1]), !(++u < s) || i !== o)) {
            if (u < l)
                do S(e, i, e.bl_tree);
                while (0 != --u);
            else
                0 !== i
                    ? (i !== a && (S(e, i, e.bl_tree), u--), S(e, 16, e.bl_tree), x(e, u - 3, 2))
                    : u <= 10
                      ? (S(e, 17, e.bl_tree), x(e, u - 3, 3))
                      : (S(e, 18, e.bl_tree), x(e, u - 11, 7));
            ((u = 0), (a = i), 0 === o ? ((s = 138), (l = 3)) : i === o ? ((s = 6), (l = 3)) : ((s = 7), (l = 4)));
        }
}
u(g);
var z = !1;
function N(e, t, n, r) {
    (x(e, 0 + +!!r, 3),
        A(e),
        k(e, n),
        k(e, ~n),
        o.arraySet(e.pending_buf, e.window, t, n, e.pending),
        (e.pending += n));
}
((t._tr_init = function (e) {
    (z ||
        (!(function () {
            var e,
                t,
                n,
                o,
                u,
                s = Array(16);
            for (o = 0, n = 0; o < 28; o++) for (v[o] = n, e = 0; e < 1 << l[o]; e++) y[n++] = o;
            for (y[n - 1] = o, u = 0, o = 0; o < 16; o++) for (g[o] = u, e = 0; e < 1 << c[o]; e++) m[u++] = o;
            for (u >>= 7; o < 30; o++) for (g[o] = u << 7, e = 0; e < 1 << (c[o] - 7); e++) m[256 + u++] = o;
            for (t = 0; t <= 15; t++) s[t] = 0;
            for (e = 0; e <= 143;) ((h[2 * e + 1] = 8), e++, s[8]++);
            for (; e <= 255;) ((h[2 * e + 1] = 9), e++, s[9]++);
            for (; e <= 279;) ((h[2 * e + 1] = 7), e++, s[7]++);
            for (; e <= 287;) ((h[2 * e + 1] = 8), e++, s[8]++);
            for (E(h, 287, s), e = 0; e < 30; e++) ((p[2 * e + 1] = 5), (p[2 * e] = O(e, 5)));
            ((r = new b(h, l, 257, 286, 15)), (i = new b(p, c, 0, 30, 15)), (a = new b([], f, 0, 19, 7)));
        })(),
        (z = !0)),
        (e.l_desc = new _(e.dyn_ltree, r)),
        (e.d_desc = new _(e.dyn_dtree, i)),
        (e.bl_desc = new _(e.bl_tree, a)),
        (e.bi_buf = 0),
        (e.bi_valid = 0),
        T(e));
}),
    (t._tr_stored_block = N),
    (t._tr_flush_block = function (e, t, n, r) {
        var i,
            a,
            o = 0;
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
              j(e, e.l_desc),
              j(e, e.d_desc),
              (o = (function (e) {
                  var t;
                  for (
                      D(e, e.dyn_ltree, e.l_desc.max_code),
                          D(e, e.dyn_dtree, e.d_desc.max_code),
                          j(e, e.bl_desc),
                          t = 18;
                      t >= 3 && 0 === e.bl_tree[2 * d[t] + 1];
                      t--
                  );
                  return ((e.opt_len += 3 * (t + 1) + 5 + 5 + 4), t);
              })(e)),
              (i = (e.opt_len + 3 + 7) >>> 3),
              (a = (e.static_len + 3 + 7) >>> 3) <= i && (i = a))
            : (i = a = n + 5),
            n + 4 <= i && -1 !== t
                ? N(e, t, n, r)
                : 4 === e.strategy || a === i
                  ? (x(e, 2 + +!!r, 3), R(e, h, p))
                  : (x(e, 4 + +!!r, 3),
                    (function (e, t, n, r) {
                        var i;
                        for (x(e, t - 257, 5), x(e, n - 1, 5), x(e, r - 4, 4), i = 0; i < r; i++)
                            x(e, e.bl_tree[2 * d[i] + 1], 3);
                        (M(e, e.dyn_ltree, t - 1), M(e, e.dyn_dtree, n - 1));
                    })(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1),
                    R(e, e.dyn_ltree, e.dyn_dtree)),
            T(e),
            r && A(e));
    }),
    (t._tr_tally = function (e, t, n) {
        return (
            (e.pending_buf[e.d_buf + 2 * e.last_lit] = (t >>> 8) & 255),
            (e.pending_buf[e.d_buf + 2 * e.last_lit + 1] = 255 & t),
            (e.pending_buf[e.l_buf + e.last_lit] = 255 & n),
            e.last_lit++,
            0 === t
                ? e.dyn_ltree[2 * n]++
                : (e.matches++, t--, e.dyn_ltree[(y[n] + 256 + 1) * 2]++, e.dyn_dtree[2 * w(t)]++),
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
