var l = n(659813),
    r = n(667931);
function i(e, t) {
    let n = (0, r.W7)(e),
        l = new Map();
    for (let i of e.spans) {
        let { service: e } = (0, r.N5)(i),
            a = t.categorize(i, e),
            s = n.get(i.id) ?? 0;
        l.set(a, (l.get(a) ?? 0) + s);
    }
    return t.categories.map((e) => {
        let { id: t } = e;
        return { category: t, ms: l.get(t) ?? 0 };
    });
}
function a(e) {
    return e.reduce((e, t) => e + t.ms, 0);
}
n.d(
    t,
    {},
    {
        J: function (e, t) {
            let n = t.map((t) => i(t, e)),
                l = e.categories.map((e, t) => {
                    let { id: l } = e;
                    return { category: l, ms: n.reduce((e, n) => e + n[t].ms, 0) };
                }),
                r = n.reduce((e, t) => e + a(t), 0),
                s = null;
            return (null != e.summary && (s = e.summary(t)), { categorySet: e, categories: l, busyMs: r, summary: s });
        },
        k: function (e) {
            let t = (0, l.p)(e),
                n = i(e, t),
                r = null;
            return (
                null != t.summary && (r = t.summary([e])), { categorySet: t, categories: n, busyMs: a(n), summary: r }
            );
        },
    },
);
