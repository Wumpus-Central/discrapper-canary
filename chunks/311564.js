e.exports = function (e, t) {
    var n, r, i, a, o, u, s, l, c, f, d, h, p, m, y, v, g, b, _, w, k, x, S, O, E;
    ((n = e.state),
        (r = e.next_in),
        (O = e.input),
        (i = r + (e.avail_in - 5)),
        (a = e.next_out),
        (E = e.output),
        (o = a - (t - e.avail_out)),
        (u = a + (e.avail_out - 257)),
        (s = n.dmax),
        (l = n.wsize),
        (c = n.whave),
        (f = n.wnext),
        (d = n.window),
        (h = n.hold),
        (p = n.bits),
        (m = n.lencode),
        (y = n.distcode),
        (v = (1 << n.lenbits) - 1),
        (g = (1 << n.distbits) - 1));
    t: do
        for (p < 15 && ((h += O[r++] << p), (p += 8), (h += O[r++] << p), (p += 8)), b = m[h & v]; ;) {
            if (((h >>>= _ = b >>> 24), (p -= _), 0 == (_ = (b >>> 16) & 255))) E[a++] = 65535 & b;
            else if (16 & _)
                for (
                    w = 65535 & b,
                        (_ &= 15) &&
                            (p < _ && ((h += O[r++] << p), (p += 8)), (w += h & ((1 << _) - 1)), (h >>>= _), (p -= _)),
                        p < 15 && ((h += O[r++] << p), (p += 8), (h += O[r++] << p), (p += 8)),
                        b = y[h & g];
                    ;
                ) {
                    if (((h >>>= _ = b >>> 24), (p -= _), 16 & (_ = (b >>> 16) & 255))) {
                        if (
                            ((k = 65535 & b),
                            p < (_ &= 15) && ((h += O[r++] << p), (p += 8) < _ && ((h += O[r++] << p), (p += 8))),
                            (k += h & ((1 << _) - 1)) > s)
                        ) {
                            ((e.msg = "invalid distance too far back"), (n.mode = 30));
                            break t;
                        }
                        if (((h >>>= _), (p -= _), k > (_ = a - o))) {
                            if ((_ = k - _) > c && n.sane) {
                                ((e.msg = "invalid distance too far back"), (n.mode = 30));
                                break t;
                            }
                            if (((x = 0), (S = d), 0 === f)) {
                                if (((x += l - _), _ < w)) {
                                    w -= _;
                                    do E[a++] = d[x++];
                                    while (--_);
                                    ((x = a - k), (S = E));
                                }
                            } else if (f < _) {
                                if (((x += l + f - _), (_ -= f) < w)) {
                                    w -= _;
                                    do E[a++] = d[x++];
                                    while (--_);
                                    if (((x = 0), f < w)) {
                                        w -= _ = f;
                                        do E[a++] = d[x++];
                                        while (--_);
                                        ((x = a - k), (S = E));
                                    }
                                }
                            } else if (((x += f - _), _ < w)) {
                                w -= _;
                                do E[a++] = d[x++];
                                while (--_);
                                ((x = a - k), (S = E));
                            }
                            for (; w > 2;) ((E[a++] = S[x++]), (E[a++] = S[x++]), (E[a++] = S[x++]), (w -= 3));
                            w && ((E[a++] = S[x++]), w > 1 && (E[a++] = S[x++]));
                        } else {
                            x = a - k;
                            do ((E[a++] = E[x++]), (E[a++] = E[x++]), (E[a++] = E[x++]), (w -= 3));
                            while (w > 2);
                            w && ((E[a++] = E[x++]), w > 1 && (E[a++] = E[x++]));
                        }
                    } else if ((64 & _) == 0) {
                        b = y[(65535 & b) + (h & ((1 << _) - 1))];
                        continue;
                    } else {
                        ((e.msg = "invalid distance code"), (n.mode = 30));
                        break t;
                    }
                    break;
                }
            else if ((64 & _) == 0) {
                b = m[(65535 & b) + (h & ((1 << _) - 1))];
                continue;
            } else if (32 & _) {
                n.mode = 12;
                break t;
            } else {
                ((e.msg = "invalid literal/length code"), (n.mode = 30));
                break t;
            }
            break;
        }
    while (r < i && a < u);
    ((r -= w = p >> 3),
        (p -= w << 3),
        (h &= (1 << p) - 1),
        (e.next_in = r),
        (e.next_out = a),
        (e.avail_in = r < i ? 5 + (i - r) : 5 - (r - i)),
        (e.avail_out = a < u ? 257 + (u - a) : 257 - (a - u)),
        (n.hold = h),
        (n.bits = p));
};
