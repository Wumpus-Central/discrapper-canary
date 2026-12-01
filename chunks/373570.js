(n(323874), n(14289), n(35956));
let i = /\.gif($|\?|#)/i,
    r = /\.webp($|\?|#)/i,
    a = /\.avif($|\?|#)/i;
function s(e, t) {
    return (t ?? !1) && !i.test(e);
}
function l(e) {
    return !i.test(e) && !r.test(e);
}
n.d(
    t,
    {},
    {
        Go: s,
        T6: function (e, t, n, i) {
            let r = i && a.test(t),
                o = s(t, n);
            if (!o && !r) return e;
            let d = new URL(e);
            return (
                (r || (o && l(t))) && d.searchParams.set("format", "webp"),
                o && d.searchParams.set("animated", "true"),
                d.toString()
            );
        },
        mp: l,
        p4: a,
        yt: function (e, t) {
            return t || i.test(e);
        },
    },
);
