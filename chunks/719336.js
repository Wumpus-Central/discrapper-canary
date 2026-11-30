var r = n(515304),
    a = n(614795),
    o = n(212785),
    i = parseFloat,
    u = Math.min,
    l = Math.random;
e.exports = function (e, t, n) {
    if (
        (n && "boolean" != typeof n && a(e, t, n) && (t = n = void 0),
        void 0 === n &&
            ("boolean" == typeof t ? ((n = t), (t = void 0)) : "boolean" == typeof e && ((n = e), (e = void 0))),
        void 0 === e && void 0 === t
            ? ((e = 0), (t = 1))
            : ((e = o(e)), void 0 === t ? ((t = e), (e = 0)) : (t = o(t))),
        e > t)
    ) {
        var s = e;
        ((e = t), (t = s));
    }
    if (n || e % 1 || t % 1) {
        var c = l();
        return u(e + c * (t - e + i("1e-" + ((c + "").length - 1))), t);
    }
    return r(e, t);
};
