var n = r(582128),
    i = r(435558),
    l = r.n(i),
    o = r(683973),
    a = r(771177);
let s = {},
    u = [];
function c() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        t = (0, o.k)(e);
    return t.favoriteGifs?.gifs ?? s;
}
function f() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
        t = (0, o.k)(e),
        r = t.favoriteGifs?.categories ?? u;
    return n.useMemo(() => (0, a.Hz)(r), [r]);
}
r.d(
    t,
    {},
    {
        IE: function (e) {
            let t = c();
            return n.useMemo(
                () =>
                    l()(t)
                        .map((t, r) => ({ ...t, url: r, src: e?.(t.src, r) ?? t.src }))
                        .sortBy("order")
                        .reverse()
                        .value(),
                [t, e],
            );
        },
        Kb: f,
        Tk: function (e) {
            let t = c(),
                r = f(),
                i = n.useMemo(() => (r.length > 0 ? (0, a.aY)(e, t, r) : null), [e, t, r]),
                [o, s] = n.useState({}),
                u = n.useMemo(
                    () =>
                        Object.fromEntries(
                            (i?.tiles ?? []).map((e) => {
                                let { categoryId: t, items: r } = e;
                                return [t, (0, a.Lr)(r, o[t]?.src)];
                            }),
                        ),
                    [i, o],
                );
            return (
                l().isEqual(u, o) || s(u),
                n.useMemo(
                    () =>
                        null == i
                            ? null
                            : {
                                  tiles: i.tiles.map((e) => {
                                      let { categoryId: t, name: r } = e;
                                      return { categoryId: t, name: r, ...u[t] };
                                  }),
                                  uncategorized: i.uncategorized,
                              },
                    [i, u],
                )
            );
        },
        km: function (e) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
            return null != c(t)[e];
        },
        rM: c,
    },
);
