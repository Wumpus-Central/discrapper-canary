var r = t(731738),
    l = t(945810),
    i = t(913379);
let u = (0, l.mj)({
    name: "2026-12-syntax-highlighting-2",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
t.d(
    n,
    {},
    {
        jL: function (e, n, t) {
            let l,
                u = [`engine:${e}`, `surface:${n}`],
                o = performance.now();
            try {
                return (l = t());
            } finally {
                (i.A.distribution(
                    { name: r.K.SYNTAX_HIGHLIGHTING_DURATION, tags: u },
                    Math.round((performance.now() - o) * 1e3),
                ),
                    null == l && i.A.increment({ name: r.K.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: u }));
            }
        },
        js: function (e, n) {
            let { enabled: t } = n;
            return t && null != e && "" !== e && "ansi" !== e;
        },
        mC: u,
    },
);
