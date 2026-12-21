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
                c = i.useMemo(() => t.map((e) => e?.getCanonicalGameId() ?? null), [t]),
                u = i.useMemo(() => c.filter(l.Vq), [c]);
            (0, d.x)(u);
            let _ = (0, r.yK)([o.A], () => c.map((e) => o.A.getGame(e) ?? null), [c]),
                E = (0, r.yK)(
                    [o.A],
                    () =>
                        c.map(
                            (e) => null != e && null == o.A.getGame(e) && !o.A.hasNoData(e) && !o.A.didFetchingFail(e),
                        ),
                    [c],
                );
            return i.useMemo(
                () => c.map((e, t) => ({ gameId: e, gameRecord: _[t], isLoading: n[t] || E[t] })),
                [c, _, n, E],
            );
        },
    },
);
