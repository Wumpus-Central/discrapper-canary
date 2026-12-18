var r = n(740391),
    i = n(626970),
    a = n(9980),
    o = Math.max,
    u = Math.min;
e.exports = function (e, t, n) {
    var s,
        l,
        c,
        f,
        d,
        h,
        p = 0,
        m = !1,
        y = !1,
        v = !0;
    if ("function" != typeof e) throw TypeError("Expected a function");
    function g(t) {
        var n = s,
            r = l;
        return ((s = l = void 0), (p = t), (f = e.apply(r, n)));
    }
    function b(e) {
        var n = e - h,
            r = e - p;
        return void 0 === h || n >= t || n < 0 || (y && r >= c);
    }
    function _() {
        var e,
            n,
            r,
            a = i();
        if (b(a)) return w(a);
        d = setTimeout(_, ((e = a - h), (n = a - p), (r = t - e), y ? u(r, c - n) : r));
    }
    function w(e) {
        return ((d = void 0), v && s) ? g(e) : ((s = l = void 0), f);
    }
    function k() {
        var e,
            n = i(),
            r = b(n);
        if (((s = arguments), (l = this), (h = n), r)) {
            if (void 0 === d) return ((p = e = h), (d = setTimeout(_, t)), m ? g(e) : f);
            if (y) return (clearTimeout(d), (d = setTimeout(_, t)), g(h));
        }
        return (void 0 === d && (d = setTimeout(_, t)), f);
    }
    return (
        (t = a(t) || 0),
        r(n) &&
            ((m = !!n.leading),
            (c = (y = "maxWait" in n) ? o(a(n.maxWait) || 0, t) : c),
            (v = "trailing" in n ? !!n.trailing : v)),
        (k.cancel = function () {
            (void 0 !== d && clearTimeout(d), (p = 0), (s = h = l = d = void 0));
        }),
        (k.flush = function () {
            return void 0 === d ? f : w(i());
        }),
        k
    );
};
