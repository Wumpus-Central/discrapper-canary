var r = n(549412),
    i = !0,
    a = !0;
try {
    String.fromCharCode.apply(null, [0]);
} catch (e) {
    i = !1;
}
try {
    String.fromCharCode.apply(null, new Uint8Array(1));
} catch (e) {
    a = !1;
}
for (var o = new r.Buf8(256), u = 0; u < 256; u++)
    o[u] = u >= 252 ? 6 : u >= 248 ? 5 : u >= 240 ? 4 : u >= 224 ? 3 : u >= 192 ? 2 : 1;
function s(e, t) {
    if (t < 65534 && ((e.subarray && a) || (!e.subarray && i)))
        return String.fromCharCode.apply(null, r.shrinkBuf(e, t));
    for (var n = "", o = 0; o < t; o++) n += String.fromCharCode(e[o]);
    return n;
}
((o[254] = o[254] = 1),
    (t.string2buf = function (e) {
        var t,
            n,
            i,
            a,
            o,
            u = e.length,
            s = 0;
        for (a = 0; a < u; a++)
            ((64512 & (n = e.charCodeAt(a))) == 55296 &&
                a + 1 < u &&
                (64512 & (i = e.charCodeAt(a + 1))) == 56320 &&
                ((n = 65536 + ((n - 55296) << 10) + (i - 56320)), a++),
                (s += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4));
        for (t = new r.Buf8(s), o = 0, a = 0; o < s; a++)
            ((64512 & (n = e.charCodeAt(a))) == 55296 &&
                a + 1 < u &&
                (64512 & (i = e.charCodeAt(a + 1))) == 56320 &&
                ((n = 65536 + ((n - 55296) << 10) + (i - 56320)), a++),
                n < 128
                    ? (t[o++] = n)
                    : (n < 2048
                          ? (t[o++] = 192 | (n >>> 6))
                          : (n < 65536
                                ? (t[o++] = 224 | (n >>> 12))
                                : ((t[o++] = 240 | (n >>> 18)), (t[o++] = 128 | ((n >>> 12) & 63))),
                            (t[o++] = 128 | ((n >>> 6) & 63))),
                      (t[o++] = 128 | (63 & n))));
        return t;
    }),
    (t.buf2binstring = function (e) {
        return s(e, e.length);
    }),
    (t.binstring2buf = function (e) {
        for (var t = new r.Buf8(e.length), n = 0, i = t.length; n < i; n++) t[n] = e.charCodeAt(n);
        return t;
    }),
    (t.buf2string = function (e, t) {
        var n,
            r,
            i,
            a,
            u = t || e.length,
            l = Array(2 * u);
        for (r = 0, n = 0; n < u;) {
            if ((i = e[n++]) < 128) {
                l[r++] = i;
                continue;
            }
            if ((a = o[i]) > 4) {
                ((l[r++] = 65533), (n += a - 1));
                continue;
            }
            for (i &= 2 === a ? 31 : 3 === a ? 15 : 7; a > 1 && n < u;) ((i = (i << 6) | (63 & e[n++])), a--);
            if (a > 1) {
                l[r++] = 65533;
                continue;
            }
            i < 65536
                ? (l[r++] = i)
                : ((i -= 65536), (l[r++] = 55296 | ((i >> 10) & 1023)), (l[r++] = 56320 | (1023 & i)));
        }
        return s(l, r);
    }),
    (t.utf8border = function (e, t) {
        var n;
        for ((t = t || e.length) > e.length && (t = e.length), n = t - 1; n >= 0 && (192 & e[n]) == 128;) n--;
        return n < 0 || 0 === n ? t : n + o[e[n]] > t ? n : t;
    }));
