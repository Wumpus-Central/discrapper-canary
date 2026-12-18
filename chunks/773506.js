var i = n(661191),
    l = n(627167);
let s = new Intl.Collator(void 0, { sensitivity: "base" });
function r(e, t, n) {
    let i = new Map(e.map((e) => [e, t(e)]));
    return [...e].sort((e, t) => n * ((i.get(e) ?? 0) - (i.get(t) ?? 0)));
}
n.d(
    t,
    {},
    {
        Bi: {},
        Ez: function (e, t, n, o) {
            let { getId: a, getName: c, getUsageKey: u, getPopularity: d } = o;
            switch (t) {
                case l.h.DEFAULT:
                    return [...e];
                case l.h.NEWEST:
                    return [...e].sort((e, t) => i.default.compare(a(t), a(e)));
                case l.h.POPULAR:
                    return null == d ? [...e] : r(e, (e) => d(e) ?? -1, -1);
                case l.h.RECENT:
                    return r(
                        e,
                        (e) => {
                            let t = n[u(e)]?.recentUses;
                            return null != t && t.length > 0 ? Math.max(...t) : 0;
                        },
                        -1,
                    );
                case l.h.ALPHABETICAL:
                    return [...e].sort((e, t) => s.compare(c(e), c(t)));
            }
        },
        P5: function (e) {
            return e === l.h.RECENT;
        },
    },
);
