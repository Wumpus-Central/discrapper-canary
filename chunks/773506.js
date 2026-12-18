var l = n(661191),
    i = n(627167);
let s = new Intl.Collator(void 0, { sensitivity: "base" });
function r(e, t, n) {
    let l = new Map(e.map((e) => [e, t(e)]));
    return [...e].sort((e, t) => n * ((l.get(e) ?? 0) - (l.get(t) ?? 0)));
}
n.d(
    t,
    {},
    {
        Bi: {},
        Ez: function (e, t, n, o) {
            let { getId: a, getName: c, getUsageKey: u } = o;
            switch (t) {
                case i.h.DEFAULT:
                    return [...e];
                case i.h.NEWEST:
                    return [...e].sort((e, t) => l.default.compare(a(t), a(e)));
                case i.h.FREQUENT:
                    return r(e, (e) => n[u(e)]?.totalUses ?? 0, -1);
                case i.h.RECENT:
                    return r(
                        e,
                        (e) => {
                            let t = n[u(e)]?.recentUses;
                            return null != t && t.length > 0 ? Math.max(...t) : 0;
                        },
                        -1,
                    );
                case i.h.ALPHABETICAL:
                    return [...e].sort((e, t) => s.compare(c(e), c(t)));
            }
        },
        P5: function (e) {
            return e === i.h.FREQUENT || e === i.h.RECENT;
        },
    },
);
