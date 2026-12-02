var r = t(158390),
    l = t(731738),
    i = t(913379),
    u = t(1145);
let o = new Map(),
    a = new Set(),
    s = Promise.resolve(null),
    c = null,
    f = 0;
function h(e, n) {
    return n && (null == c || c.has(e)) ? "v2" : "v1";
}
function m() {
    (f++, o.clear());
}
function g(e, n) {
    if ("v1" === h(e, n)) return (0, u.W9)(e);
    if ("" === e) return s;
    let l = o.get(e);
    return (
        null == l && ((l = { promise: s, highlighter: null, backoff: new r.A(1e3, 6e4), retryAt: 0 }), o.set(e, l)),
        null == l.highlighter &&
            performance.now() >= l.retryAt &&
            ((l.retryAt = 1 / 0),
            (l.promise = (async function (e, n) {
                let r = f,
                    l = null;
                try {
                    let { loadGrammarInventory: n, loadHighlighter: r } = await Promise.all([
                        t.e(992093),
                        t.e(752007),
                    ]).then(t.bind(t, 466874));
                    (c = await n()).has(e) && (l = await r(e, m));
                } catch (t) {
                    return (
                        r === f
                            ? (n.retryAt = performance.now() + n.backoff.fail())
                            : t instanceof WebAssembly.RuntimeError &&
                              !o.has(e) &&
                              ((n.retryAt = performance.now() + n.backoff.fail()), o.set(e, n)),
                        null
                    );
                }
                if (r !== f) return null;
                if (null == l) return (o.delete(e), (0, u.W9)(e));
                for (let t of (n.backoff.succeed(), (n.highlighter = l), a)) t(e);
                return l;
            })(e, l))),
        l.promise
    );
}
t.d(
    n,
    {},
    {
        Ct: g,
        F0: h,
        Hv: function (e, n) {
            return "v1" === h(e, n) ? (0, u.F)(e) : (o.get(e)?.highlighter ?? null);
        },
        cP: function (e) {
            a.add(e);
            let n = (0, u.Q4)(e);
            return () => {
                (a.delete(e), n());
            };
        },
        jL: function (e, n, t) {
            let r,
                u = [`engine:${e}`, `surface:${n}`],
                o = performance.now();
            try {
                return (r = t());
            } finally {
                (i.A.distribution(
                    { name: l.K.SYNTAX_HIGHLIGHTING_DURATION, tags: u },
                    Math.round((performance.now() - o) * 1e3),
                ),
                    null == r && i.A.increment({ name: l.K.SYNTAX_HIGHLIGHTING_PLAINTEXT, tags: u }));
            }
        },
        jr: function (e, n) {
            return "v1" === n
                ? (0, u.$z)(e)
                : Promise.all(Array.from(e, (e) => g(e, !0))).then((e) => e.some((e) => null != e));
        },
    },
);
