var a = t(740391),
    n = t(626970),
    o = t(9980),
    s = Math.max,
    c = Math.min;
e.exports = function (e, r, t) {
    var i,
        u,
        f,
        l,
        p,
        y,
        h = 0,
        d = !1,
        v = !1,
        b = !0;
    if ("function" != typeof e) throw TypeError("Expected a function");
    function w(r) {
        var t = i,
            a = u;
        return ((i = u = void 0), (h = r), (l = e.apply(a, t)));
    }
    function g(e) {
        var t = e - y,
            a = e - h;
        return void 0 === y || t >= r || t < 0 || (v && a >= f);
    }
    function m() {
        var e,
            t,
            a,
            o = n();
        if (g(o)) return x(o);
        p = setTimeout(m, ((e = o - y), (t = o - h), (a = r - e), v ? c(a, f - t) : a));
    }
    function x(e) {
        return ((p = void 0), b && i) ? w(e) : ((i = u = void 0), l);
    }
    function k() {
        var e,
            t = n(),
            a = g(t);
        if (((i = arguments), (u = this), (y = t), a)) {
            if (void 0 === p) return ((h = e = y), (p = setTimeout(m, r)), d ? w(e) : l);
            if (v) return (clearTimeout(p), (p = setTimeout(m, r)), w(y));
        }
        return (void 0 === p && (p = setTimeout(m, r)), l);
    }
    return (
        (r = o(r) || 0),
        a(t) &&
            ((d = !!t.leading),
            (f = (v = "maxWait" in t) ? s(o(t.maxWait) || 0, r) : f),
            (b = "trailing" in t ? !!t.trailing : b)),
        (k.cancel = function () {
            (void 0 !== p && clearTimeout(p), (h = 0), (i = y = u = p = void 0));
        }),
        (k.flush = function () {
            return void 0 === p ? l : x(n());
        }),
        k
    );
};
