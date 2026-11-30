var r = n(72408),
    a = n(154355);
e.exports = function (e, t, n, o) {
    var i = n.length,
        u = i,
        l = !o;
    if (null == e) return !u;
    for (e = Object(e); i--;) {
        var s = n[i];
        if (l && s[2] ? s[1] !== e[s[0]] : !(s[0] in e)) return !1;
    }
    for (; ++i < u;) {
        var c = (s = n[i])[0],
            f = e[c],
            d = s[1];
        if (l && s[2]) {
            if (void 0 === f && !(c in e)) return !1;
        } else {
            var h = new r();
            if (o) var p = o(f, d, c, e, t, h);
            if (!(void 0 === p ? a(d, f, 3, o, h) : p)) return !1;
        }
    }
    return !0;
};
