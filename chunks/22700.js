e.exports = function (e, t, n, r) {
    for (var a = 65535 & e, o = (e >>> 16) & 65535, i = 0; 0 !== n;) {
        ((i = n > 2e3 ? 2e3 : n), (n -= i));
        do o = (o + (a = (a + t[r++]) | 0)) | 0;
        while (--i);
        ((a %= 65521), (o %= 65521));
    }
    return a | (o << 16);
};
