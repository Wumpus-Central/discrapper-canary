var r = n(72408),
    i = n(154355);
e.exports = function (e, t, n, a) {
    var o = n.length,
        u = o,
        s = !a;
    if (null == e) return !u;
    for (e = Object(e); o--;) {
        var l = n[o];
        if (s && l[2] ? l[1] !== e[l[0]] : !(l[0] in e)) return !1;
    }
    for (; ++o < u;) {
        var c = (l = n[o])[0],
            f = e[c],
            d = l[1];
        if (s && l[2]) {
            if (void 0 === f && !(c in e)) return !1;
        } else {
            var h = new r();
            if (a) var p = a(f, d, c, e, t, h);
            if (!(void 0 === p ? i(d, f, 3, a, h) : p)) return !1;
        }
    }
    return !0;
};
