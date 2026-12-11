var i = n(158390),
    r = n(873119);
let a = new Map(),
    s = new Set(),
    l = Promise.resolve(null),
    o = null,
    d = 0;
function c(e, t) {
    return t && (null == o || o.has(e)) ? "v2" : "v1";
}
function u() {
    (d++, a.clear());
}
function _(e, t) {
    if ("v1" === c(e, t)) return (0, r.W9)(e);
    if ("" === e) return l;
    let _ = a.get(e);
    return (
        null == _ && ((_ = { promise: l, highlighter: null, backoff: new i.A(1e3, 6e4), retryAt: 0 }), a.set(e, _)),
        null == _.highlighter &&
            performance.now() >= _.retryAt &&
            ((_.retryAt = 1 / 0),
            (_.promise = (async function (e, t) {
                let i = d,
                    l = null;
                try {
                    let { loadGrammarInventory: t, loadHighlighter: i } = await Promise.all([
                        n.e(992093),
                        n.e(752007),
                    ]).then(n.bind(n, 466874));
                    (o = await t()).has(e) && (l = await i(e, u));
                } catch (n) {
                    return (
                        i === d
                            ? (t.retryAt = performance.now() + t.backoff.fail())
                            : n instanceof WebAssembly.RuntimeError &&
                              !a.has(e) &&
                              ((t.retryAt = performance.now() + t.backoff.fail()), a.set(e, t)),
                        null
                    );
                }
                if (i !== d) return null;
                if (null == l) return (a.delete(e), (0, r.W9)(e));
                for (let n of (t.backoff.succeed(), (t.highlighter = l), s)) n(e);
                return l;
            })(e, _))),
        _.promise
    );
}
n.d(
    t,
    {},
    {
        Ct: _,
        F0: c,
        Hv: function (e, t) {
            return "v1" === c(e, t) ? (0, r.F)(e) : (a.get(e)?.highlighter ?? null);
        },
        cP: function (e) {
            s.add(e);
            let t = (0, r.Q4)(e);
            return () => {
                (s.delete(e), t());
            };
        },
        jr: function (e, t) {
            return "v1" === t
                ? (0, r.$z)(e)
                : Promise.all(Array.from(e, (e) => _(e, !0))).then((e) => e.some((e) => null != e));
        },
    },
);
