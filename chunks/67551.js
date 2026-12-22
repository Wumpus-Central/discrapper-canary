function n(e) {
    if ("u" < typeof window || null == window.navigator) return !1;
    let t = window.navigator.userAgentData?.brands;
    return (Array.isArray(t) && t.some((t) => e.test(t.brand))) || e.test(window.navigator.userAgent);
}
function i(e) {
    return (
        "u" > typeof window &&
        null != window.navigator &&
        e.test(window.navigator.userAgentData?.platform || window.navigator.platform)
    );
}
function a(e) {
    let t = null;
    return () => (null == t && (t = e()), t);
}
let o = a(function () {
        return i(/^Mac/i);
    }),
    s = a(function () {
        return i(/^iPhone/i);
    }),
    l = a(function () {
        return i(/^iPad/i) || (o() && navigator.maxTouchPoints > 1);
    }),
    u = a(function () {
        return s() || l();
    }),
    c = a(function () {
        return o() || u();
    }),
    d = a(function () {
        return n(/AppleWebKit/i) && (u() || !f());
    });
a(function () {
    return d() && !f() && !h();
});
let f = a(function () {
        return n(/Chrome|CriOS|CrMo/i);
    }),
    p = a(function () {
        return n(/Android/i);
    }),
    h = a(function () {
        return n(/(Firefox|FxiOS)/i);
    });
r.d(t, {}, { H8: f, Tc: d, bh: l, cX: o, gm: h, lg: c, m0: p, un: u });
