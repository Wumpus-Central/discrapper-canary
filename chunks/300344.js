var n = t(582128),
    r = t(855986),
    a = t(47167),
    i = t(713654),
    s = t(808728),
    u = t(576705),
    o = t(994500),
    d = t(287809),
    c = t(246338);
t.d(
    l,
    {},
    {
        A: function (e, l) {
            let t = (0, r.bG)([s.A], () => (null == e ? null : s.A.getChannels(e)), [e]),
                f = (0, r.bG)([u.A], () => (null != e && "category" === l ? u.A.getGuildVersion(e) : 0), [l, e]);
            return n.useMemo(
                () =>
                    null == t || f < 0
                        ? null
                        : (0, c.Lp)(t, l).map((e) => ({
                              id: e.id,
                              value: e.id,
                              label: (0, a.m1)(e, d.default, o.A),
                              leading: (0, i.gU)(e),
                          })),
                [t, l, f],
            );
        },
    },
);
