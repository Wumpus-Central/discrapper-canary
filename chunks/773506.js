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
        Ez: function (e, t, n, a) {
            let { getId: o, getName: c, getUsageKey: u } = a;
            switch (t) {
                case l.h.DEFAULT:
                    return [...e];
                case l.h.NEWEST:
                    return [...e].sort((e, t) => i.default.compare(o(t), o(e)));
                case l.h.FREQUENT:
                    return r(e, (e) => n[u(e)]?.totalUses ?? 0, -1);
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
            return e === l.h.FREQUENT || e === l.h.RECENT;
        },
    },
);
