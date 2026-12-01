e.exports = function (e, t) {
    var r = t.length,
        n = e.length;
    if (n > r) return !1;
    if (n === r) return e === t;
    r: for (var i = 0, a = 0; i < n; i++) {
        for (var o = e.charCodeAt(i); a < r;) if (t.charCodeAt(a++) === o) continue r;
        return !1;
    }
    return !0;
};
