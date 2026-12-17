var l = n(582128),
    r = n(575593),
    s = n(164636),
    a = n(4227),
    i = n(623373);
function o(e, t) {
    return e.type === r.R.BUNDLE && e.items.some((e) => t.includes(e.skuId))
        ? 1
        : (0, i.B1)(e)
          ? 2 * !!e.variants.every((e) => t.includes(e.skuId))
          : 2 * !!t.includes(e.skuId);
}
function u() {
    let e = (0, s.bG)([a.A], () => a.A.purchases);
    return (0, l.useMemo)(
        () =>
            [...e].map((e) => {
                let [t] = e;
                return t;
            }),
        [e],
    );
}
n.d(
    t,
    {},
    {
        X: function (e) {
            let t = u();
            return (0, l.useMemo)(() => [...e].sort((e, n) => o(e, t) - o(n, t)), [e, t]);
        },
        o: function (e, t) {
            let n = u();
            return (0, l.useMemo)(() => {
                function l(e) {
                    let l = t[e]?.product;
                    return null != l ? o(l, n) : 0;
                }
                return [...e].sort((e, t) => l(e) - l(t));
            }, [e, t, n]);
        },
    },
);
