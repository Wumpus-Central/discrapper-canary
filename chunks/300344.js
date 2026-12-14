var n = l(582128),
    i = l(855986),
    a = l(47167),
    r = l(713654),
    u = l(808728),
    s = l(994500),
    o = l(287809),
    d = l(246338);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, i.bG)([u.A], () => (null == e ? null : u.A.getChannels(e)), [e]);
            return n.useMemo(
                () =>
                    null == l
                        ? null
                        : (0, d.Lp)(l, t).map((e) => ({
                              id: e.id,
                              value: e.id,
                              label: (0, a.m1)(e, o.default, s.A),
                              leading: (0, r.gU)(e),
                          })),
                [l, t],
            );
        },
    },
);
