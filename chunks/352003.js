var l = n(582128),
    s = n(855986),
    a = n(253932),
    i = n(403362),
    r = n(382483),
    o = n(385113);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = a.Q_.useSetting(),
                n = (0, s.bG)([o.A], () => o.A.getFeaturedFetchState()),
                u = (0, s.bG)([o.A], () => o.A.getDeveloperFetchState()),
                c = (0, s.yK)([o.A], () => e.filter((e) => o.A.getFetchState(e) === o.e.NOT_FETCHED)),
                d = (0, s.yK)([o.A], () => e.map((e) => o.A.getConfig(e)).filter(i.Vq));
            return (
                l.useEffect(() => {
                    (0, r.Wq)().catch(() => {});
                }, []),
                l.useEffect(() => {
                    t && (0, r.i$)().catch(() => {});
                }, [t]),
                l.useEffect(() => {
                    if (
                        n !== o.e.NOT_FETCHED &&
                        n !== o.e.FETCHING &&
                        (!t || (u !== o.e.NOT_FETCHED && u !== o.e.FETCHING))
                    )
                        for (let e of c) (0, r.un)(e).catch(() => {});
                }, [u, n, c, t]),
                d
            );
        },
    },
);
