var i = n(582128),
    l = n(855986),
    a = n(503406),
    r = n(212534),
    o = n(327891);
n.d(
    t,
    {},
    {
        b: function (e) {
            let { id: t, isDiscoverable: n } = e,
                [s, c, d] = (0, l.yK)(
                    [r.A],
                    () => [r.A.getApplication(t), r.A.isInvalidApplication(t), r.A.getApplicationFetchState(t)],
                    [t],
                );
            return (
                i.useEffect(() => {
                    !1 === n || c || d === r.e.FETCHED || d === r.e.FETCHING || (0, a.eP)(t);
                }, [t, d, n, c]),
                i.useMemo(() => (null != s ? e.mergeFromApplicationUpdate(o.Ay.createFromServer(s)) : e), [e, s])
            );
        },
    },
);
