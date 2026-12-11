var i = n(731738),
    r = n(945810),
    a = n(913379);
let s = (0, r.mj)({
    name: "2026-12-syntax-highlighting-2",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
n.d(
    t,
    {},
    {
        jL: function (e, t, n) {
            let r,
                s = [`engine:${e}`, `surface:${t}`],
                l = performance.now();
            try {
                return (r = n());
            } finally {
                (a.A.distribution(
                    { name: i.K.SYNTAX_HIGHLIGHTING_DURATION, tags: s },
                    Math.round((performance.now() - l) * 1e3),
                ),
                    null == r && a.A.increment({ name: i.K.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: s }));
            }
        },
        js: function (e, t) {
            let { enabled: n } = t;
            return n && null != e && "" !== e && "ansi" !== e;
        },
        mC: s,
    },
);
