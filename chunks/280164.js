var r = t(158390),
    l = t(1145);
let i = new Map(),
    u = new Set(),
    o = Promise.resolve(null),
    a = null,
    s = 0;
function f(e, n) {
    return n && (null == a || a.has(e)) ? "v2" : "v1";
}
function c() {
    (s++, i.clear());
}
function h(e, n) {
    if ("v1" === f(e, n)) return (0, l.W9)(e);
    if ("" === e) return o;
    let h = i.get(e);
    return (
        null == h && ((h = { promise: o, highlighter: null, backoff: new r.A(1e3, 6e4), retryAt: 0 }), i.set(e, h)),
        null == h.highlighter &&
            performance.now() >= h.retryAt &&
            ((h.retryAt = 1 / 0),
            (h.promise = (async function (e, n) {
                let r = s,
                    o = null;
                try {
                    let { loadGrammarInventory: n, loadHighlighter: r } = await Promise.all([
                        t.e(992093),
                        t.e(752007),
                    ]).then(t.bind(t, 466874));
                    (a = await n()).has(e) && (o = await r(e, c));
                } catch (t) {
                    return (
                        r === s
                            ? (n.retryAt = performance.now() + n.backoff.fail())
                            : t instanceof WebAssembly.RuntimeError &&
                              !i.has(e) &&
                              ((n.retryAt = performance.now() + n.backoff.fail()), i.set(e, n)),
                        null
                    );
                }
                if (r !== s) return null;
                if (null == o) return (i.delete(e), (0, l.W9)(e));
                for (let t of (n.backoff.succeed(), (n.highlighter = o), u)) t(e);
                return o;
            })(e, h))),
        h.promise
    );
}
t.d(
    n,
    {},
    {
        Ct: h,
        F0: f,
        Hv: function (e, n) {
            return "v1" === f(e, n) ? (0, l.F)(e) : (i.get(e)?.highlighter ?? null);
        },
        cP: function (e) {
            u.add(e);
            let n = (0, l.Q4)(e);
            return () => {
                (u.delete(e), n());
            };
        },
        jr: function (e, n) {
            return "v1" === n
                ? (0, l.$z)(e)
                : Promise.all(Array.from(e, (e) => h(e, !0))).then((e) => e.some((e) => null != e));
        },
    },
);
