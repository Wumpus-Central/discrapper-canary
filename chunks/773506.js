var i = n(661191),
    s = n(627167);
let l = new Intl.Collator(void 0, { sensitivity: "base" });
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
            let { getId: a, getName: c, getUsageKey: u } = o;
            switch (t) {
                case s.h.DEFAULT:
                    return [...e];
                case s.h.NEWEST:
                    return [...e].sort((e, t) => i.default.compare(a(t), a(e)));
                case s.h.FREQUENT:
                    return r(e, (e) => n[u(e)]?.totalUses ?? 0, -1);
                case s.h.RECENT:
                    return r(
                        e,
                        (e) => {
                            let t = n[u(e)]?.recentUses;
                            return null != t && t.length > 0 ? Math.max(...t) : 0;
                        },
                        -1,
                    );
                case s.h.ALPHABETICAL:
                    return [...e].sort((e, t) => l.compare(c(e), c(t)));
            }
        },
        P5: function (e) {
            return e === s.h.FREQUENT || e === s.h.RECENT;
        },
    },
);
