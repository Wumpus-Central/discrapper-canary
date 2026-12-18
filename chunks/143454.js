var i = n(627363),
    r = n(587895),
    a = n(982844),
    s = n(182025);
let l = {
    [a.jv.SKIPPED]: s.xo.SKIPPED,
    [a.jv.CACHED]: s.xo.CACHED,
    [a.jv.IN_FLIGHT]: s.xo.IN_FLIGHT,
    [a.jv.FETCHED]: s.xo.OK,
    [a.jv.HOVER_PREFETCHED]: s.xo.HOVER_PREFETCHED,
    [a.jv.HOVER_IN_FLIGHT]: s.xo.HOVER_IN_FLIGHT,
};
function o(e, t, n) {
    return e.span(s.aY.CSP, async (e) => {
        let i = await (0, a.Ay)(t, n);
        e.setStatus(l[i]);
    });
}
n.d(
    t,
    {},
    {
        U: o,
        _: function (e, t, n) {
            Promise.allSettled([
                o(t, e, n),
                t.span(s.aY.APPLICATION, async (t) => {
                    (r.A.isHydrated(e) && t.setStatus(s.xo.CACHED), await i.YY.fetchMany([e]));
                }),
            ]);
        },
    },
);
