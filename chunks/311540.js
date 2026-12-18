var r = n(659813),
    s = n(667931);
function a(e, t) {
    let n = (0, s.W7)(e, t.sharedTime),
        r = new Map();
    for (let a of e.spans) {
        let { service: e } = (0, s.N5)(a),
            l = t.categorize(a, e),
            i = n.get(a.id) ?? 0;
        r.set(l, (r.get(l) ?? 0) + i);
    }
    return t.categories.map((e) => {
        let { id: t } = e;
        return { category: t, ms: r.get(t) ?? 0 };
    });
}
function l(e) {
    return e.reduce((e, t) => e + t.ms, 0);
}
n.d(
    t,
    {},
    {
        J: function (e, t) {
            let n = t.map((t) => a(t, e)),
                r = e.categories.map((e, t) => {
                    let { id: r } = e;
                    return { category: r, ms: n.reduce((e, n) => e + n[t].ms, 0) };
                }),
                s = n.reduce((e, t) => e + l(t), 0),
                i = null;
            return (null != e.summary && (i = e.summary(t)), { categorySet: e, categories: r, busyMs: s, summary: i });
        },
        k: function (e) {
            let t = (0, r.p)(e),
                n = a(e, t),
                s = null;
            return (
                null != t.summary && (s = t.summary([e])), { categorySet: t, categories: n, busyMs: l(n), summary: s }
            );
        },
    },
);
