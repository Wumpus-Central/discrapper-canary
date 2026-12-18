var i = n(51906),
    r = n(730602),
    a = n(197184),
    s = n(91242),
    l = n(731640),
    o = n(182025),
    d = n(143454),
    c = n(700224),
    u = n(165610);
n.d(
    t,
    {},
    {
        a: function (e, t, n) {
            let _ = (0, u.VA)(t, n),
                E = null != s.A.getFrame(_) ? c.m : (0, l.U)(e, _, t, n),
                f = E.span(o.aY.PROXY_TICKET, async (e) => {
                    let i = (0, a.A)(n),
                        { alreadyPrefetched: s } = await (0, r.M)(t, i, n.type);
                    s && e.setStatus(o.xo.PREFETCHED);
                });
            ((0, i.yO)(f), (0, d._)(t, E, { autoTrackExposure: !0 }));
        },
    },
);
