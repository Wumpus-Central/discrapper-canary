var l = n(659813),
    r = n(667931);
function a(e, t) {
    let n = (0, r.W7)(e),
        l = new Map();
    for (let a of e.spans) {
        let { service: e } = (0, r.N5)(a),
            i = t.categorize(a, e),
            s = n.get(a.id) ?? 0;
        l.set(i, (l.get(i) ?? 0) + s);
    }
    return t.categories.map((e) => {
        let { id: t } = e;
        return { category: t, ms: l.get(t) ?? 0 };
    });
}
function i(e) {
    return e.reduce((e, t) => e + t.ms, 0);
}
n.d(
    t,
    {},
    {
        J: function (e, t) {
            let n = t.map((t) => a(t, e)),
                l = e.categories.map((e, t) => {
                    let { id: l } = e;
                    return { category: l, ms: n.reduce((e, n) => e + n[t].ms, 0) };
                }),
                r = n.reduce((e, t) => e + i(t), 0),
                s = null;
            return (null != e.summary && (s = e.summary(t)), { categorySet: e, categories: l, busyMs: r, summary: s });
        },
        k: function (e) {
            let t = (0, l.p)(e),
                n = a(e, t),
                r = null;
            return (
                null != t.summary && (r = t.summary([e])), { categorySet: t, categories: n, busyMs: i(n), summary: r }
            );
        },
    },
);
