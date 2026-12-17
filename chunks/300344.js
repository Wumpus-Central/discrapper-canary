var n = l(582128),
    i = l(855986),
    r = l(47167),
    a = l(713654),
    s = l(808728),
    u = l(576705),
    o = l(994500),
    d = l(287809),
    c = l(246338);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, i.bG)([s.A], () => (null == e ? null : s.A.getChannels(e)), [e]),
                f = (0, i.bG)([u.A], () => (null != e && "category" === t ? u.A.getGuildVersion(e) : 0), [t, e]);
            return n.useMemo(
                () =>
                    null == l || f < 0
                        ? null
                        : (0, c.Lp)(l, t).map((e) => ({
                              id: e.id,
                              value: e.id,
                              label: (0, r.m1)(e, d.default, o.A),
                              leading: (0, a.gU)(e),
                          })),
                [l, t, f],
            );
        },
    },
);
