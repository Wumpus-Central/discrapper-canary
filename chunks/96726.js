var t = (function () {
    for (var e, t = [], n = 0; n < 256; n++) {
        e = n;
        for (var r = 0; r < 8; r++) e = 1 & e ? 0xedb88320 ^ (e >>> 1) : e >>> 1;
        t[n] = e;
    }
    return t;
})();
e.exports = function (e, n, r, a) {
    var o = a + r;
    e ^= -1;
    for (var i = a; i < o; i++) e = (e >>> 8) ^ t[(e ^ n[i]) & 255];
    return -1 ^ e;
};
