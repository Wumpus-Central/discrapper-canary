var n = r(659813),
    s = r(667931);
function a(e, t) {
    let r = (0, s.W7)(e, t.sharedTime),
        n = new Map();
    for (let a of e.spans) {
        let { service: e } = (0, s.N5)(a),
            l = t.categorize(a, e),
            u = r.get(a.id) ?? 0;
        n.set(l, (n.get(l) ?? 0) + u);
    }
    return t.categories.map((e) => {
        let { id: t } = e;
        return { category: t, ms: n.get(t) ?? 0 };
    });
}
function l(e) {
    return e.reduce((e, t) => e + t.ms, 0);
}
r.d(
    t,
    {},
    {
        J: function (e, t) {
            let r = t.map((t) => a(t, e)),
                n = e.categories.map((e, t) => {
                    let { id: n } = e;
                    return { category: n, ms: r.reduce((e, r) => e + r[t].ms, 0) };
                }),
                s = r.reduce((e, t) => e + l(t), 0),
                u = null;
            return (null != e.summary && (u = e.summary(t)), { categorySet: e, categories: n, busyMs: s, summary: u });
        },
        k: function (e) {
            let t = (0, n.p)(e),
                r = a(e, t),
                s = null;
            return (
                null != t.summary && (s = t.summary([e])), { categorySet: t, categories: r, busyMs: l(r), summary: s }
            );
        },
    },
);
