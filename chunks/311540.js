var n = r(659813),
    a = r(667931);
function s(e, t) {
    let r = (0, a.W7)(e, t.sharedTime),
        n = new Map();
    for (let s of e.spans) {
        let { service: e } = (0, a.N5)(s),
            l = t.categorize(s, e),
            u = r.get(s.id) ?? 0;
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
            let r = t.map((t) => s(t, e)),
                n = e.categories.map((e, t) => {
                    let { id: n } = e;
                    return { category: n, ms: r.reduce((e, r) => e + r[t].ms, 0) };
                }),
                a = r.reduce((e, t) => e + l(t), 0),
                u = null;
            return (null != e.summary && (u = e.summary(t)), { categorySet: e, categories: n, busyMs: a, summary: u });
        },
        k: function (e) {
            let t = (0, n.p)(e),
                r = s(e, t),
                a = null;
            return (
                null != t.summary && (a = t.summary([e])), { categorySet: t, categories: r, busyMs: l(r), summary: a }
            );
        },
    },
);
