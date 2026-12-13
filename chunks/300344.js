var n = t(582128),
    a = t(855986),
    i = t(47167),
    r = t(713654),
    s = t(808728),
    u = t(994500),
    o = t(287809),
    d = t(246338);
t.d(
    l,
    {},
    {
        A: function (e, l) {
            let t = (0, a.bG)([s.A], () => (null == e ? null : s.A.getChannels(e)), [e]);
            return n.useMemo(
                () =>
                    null == t
                        ? null
                        : (0, d.Lp)(t, l).map((e) => ({
                              id: e.id,
                              value: e.id,
                              label: (0, i.m1)(e, o.default, u.A),
                              leading: (0, r.gU)(e),
                          })),
                [t, l],
            );
        },
    },
);
