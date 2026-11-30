e.exports = function (e, t) {
    var n, r, a, o, i, u, l, s, c, f, d, h, p, y, m, v, g, b, w, _, k, x, S, O, E;
    ((n = e.state),
        (r = e.next_in),
        (O = e.input),
        (a = r + (e.avail_in - 5)),
        (o = e.next_out),
        (E = e.output),
        (i = o - (t - e.avail_out)),
        (u = o + (e.avail_out - 257)),
        (l = n.dmax),
        (s = n.wsize),
        (c = n.whave),
        (f = n.wnext),
        (d = n.window),
        (h = n.hold),
        (p = n.bits),
        (y = n.lencode),
        (m = n.distcode),
        (v = (1 << n.lenbits) - 1),
        (g = (1 << n.distbits) - 1));
    t: do
        for (p < 15 && ((h += O[r++] << p), (p += 8), (h += O[r++] << p), (p += 8)), b = y[h & v]; ;) {
            if (((h >>>= w = b >>> 24), (p -= w), 0 == (w = (b >>> 16) & 255))) E[o++] = 65535 & b;
            else if (16 & w)
                for (
                    _ = 65535 & b,
                        (w &= 15) &&
                            (p < w && ((h += O[r++] << p), (p += 8)), (_ += h & ((1 << w) - 1)), (h >>>= w), (p -= w)),
                        p < 15 && ((h += O[r++] << p), (p += 8), (h += O[r++] << p), (p += 8)),
                        b = m[h & g];
                    ;
                ) {
                    if (((h >>>= w = b >>> 24), (p -= w), 16 & (w = (b >>> 16) & 255))) {
                        if (
                            ((k = 65535 & b),
                            p < (w &= 15) && ((h += O[r++] << p), (p += 8) < w && ((h += O[r++] << p), (p += 8))),
                            (k += h & ((1 << w) - 1)) > l)
                        ) {
                            ((e.msg = "invalid distance too far back"), (n.mode = 30));
                            break t;
                        }
                        if (((h >>>= w), (p -= w), k > (w = o - i))) {
                            if ((w = k - w) > c && n.sane) {
                                ((e.msg = "invalid distance too far back"), (n.mode = 30));
                                break t;
                            }
                            if (((x = 0), (S = d), 0 === f)) {
                                if (((x += s - w), w < _)) {
                                    _ -= w;
                                    do E[o++] = d[x++];
                                    while (--w);
                                    ((x = o - k), (S = E));
                                }
                            } else if (f < w) {
                                if (((x += s + f - w), (w -= f) < _)) {
                                    _ -= w;
                                    do E[o++] = d[x++];
                                    while (--w);
                                    if (((x = 0), f < _)) {
                                        _ -= w = f;
                                        do E[o++] = d[x++];
                                        while (--w);
                                        ((x = o - k), (S = E));
                                    }
                                }
                            } else if (((x += f - w), w < _)) {
                                _ -= w;
                                do E[o++] = d[x++];
                                while (--w);
                                ((x = o - k), (S = E));
                            }
                            for (; _ > 2;) ((E[o++] = S[x++]), (E[o++] = S[x++]), (E[o++] = S[x++]), (_ -= 3));
                            _ && ((E[o++] = S[x++]), _ > 1 && (E[o++] = S[x++]));
                        } else {
                            x = o - k;
                            do ((E[o++] = E[x++]), (E[o++] = E[x++]), (E[o++] = E[x++]), (_ -= 3));
                            while (_ > 2);
                            _ && ((E[o++] = E[x++]), _ > 1 && (E[o++] = E[x++]));
                        }
                    } else if ((64 & w) == 0) {
                        b = m[(65535 & b) + (h & ((1 << w) - 1))];
                        continue;
                    } else {
                        ((e.msg = "invalid distance code"), (n.mode = 30));
                        break t;
                    }
                    break;
                }
            else if ((64 & w) == 0) {
                b = y[(65535 & b) + (h & ((1 << w) - 1))];
                continue;
            } else if (32 & w) {
                n.mode = 12;
                break t;
            } else {
                ((e.msg = "invalid literal/length code"), (n.mode = 30));
                break t;
            }
            break;
        }
    while (r < a && o < u);
    ((r -= _ = p >> 3),
        (p -= _ << 3),
        (h &= (1 << p) - 1),
        (e.next_in = r),
        (e.next_out = o),
        (e.avail_in = r < a ? 5 + (a - r) : 5 - (r - a)),
        (e.avail_out = o < u ? 257 + (u - o) : 257 - (o - u)),
        (n.hold = h),
        (n.bits = p));
};
