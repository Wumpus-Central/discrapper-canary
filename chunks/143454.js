var i = n(51906),
    r = n(730602),
    a = n(627363),
    s = n(587895),
    l = n(982844),
    o = n(197184),
    d = n(182025);
let u = {
    [l.jv.SKIPPED]: d.xo.SKIPPED,
    [l.jv.CACHED]: d.xo.CACHED,
    [l.jv.IN_FLIGHT]: d.xo.IN_FLIGHT,
    [l.jv.FETCHED]: d.xo.OK,
    [l.jv.HOVER_PREFETCHED]: d.xo.HOVER_PREFETCHED,
    [l.jv.HOVER_IN_FLIGHT]: d.xo.HOVER_IN_FLIGHT,
};
function c(e, t, n) {
    return e.span(d.aY.CSP, async (e) => {
        let i = await (0, l.Ay)(t, n);
        e.setStatus(u[i]);
    });
}
n.d(
    t,
    {},
    {
        HX: function (e, t, n) {
            let a = e.span(d.aY.PROXY_TICKET, async (e) => {
                let i = (0, o.A)(n),
                    { alreadyPrefetched: a } = await (0, r.M)(t, i, n.type);
                a && e.setStatus(d.xo.PREFETCHED);
            });
            (0, i.yO)(a);
        },
        UR: c,
        _: function (e, t, n) {
            Promise.allSettled([
                c(t, e, n),
                t.span(d.aY.APPLICATION, async (t) => {
                    (s.A.isHydrated(e) && t.setStatus(d.xo.CACHED), await a.YY.fetchMany([e]));
                }),
            ]);
        },
    },
);
