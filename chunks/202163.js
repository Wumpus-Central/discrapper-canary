var i = n(582128),
    r = n(855986),
    a = n(587895),
    s = n(429913),
    l = n(403362),
    o = n(311043),
    d = n(454908);
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let t = (0, s.h)(e),
                n = null != e && null == t,
                i = t?.getCanonicalGameId() ?? null,
                { data: r, isLoading: a } = (0, d.I)(i);
            return { gameId: i, gameRecord: r ?? null, isLoading: n || a };
        },
        iE: function (e) {
            let t = (0, s.A)(e),
                n = (0, r.yK)([a.A], () => e.map((e) => !a.A.isHydrated(e) && !a.A.didFetchingApplicationFail(e)), [e]),
                u = i.useMemo(() => t.map((e) => e?.getCanonicalGameId() ?? null), [t]),
                c = i.useMemo(() => u.filter(l.Vq), [u]);
            (0, d.x)(c);
            let _ = (0, r.yK)([o.A], () => u.map((e) => o.A.getGame(e) ?? null), [u]),
                E = (0, r.yK)(
                    [o.A],
                    () =>
                        u.map(
                            (e) => null != e && null == o.A.getGame(e) && !o.A.hasNoData(e) && !o.A.didFetchingFail(e),
                        ),
                    [u],
                );
            return i.useMemo(
                () => u.map((e, t) => ({ gameId: e, gameRecord: _[t], isLoading: n[t] || E[t] })),
                [u, _, n, E],
            );
        },
    },
);
