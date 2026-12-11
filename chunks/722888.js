var r = i(582128),
    u = i(855986),
    c = i(599941),
    d = i(58503),
    n = i(697627);
i.d(
    t,
    {},
    {
        G: function (e) {
            let { fetchSubscriptionsSettings: t, loading: i, error: u } = (0, c.XE)();
            r.useEffect(() => {
                t(e);
            }, [t, e]);
            let d = (0, c.Tq)(e);
            return { loaded: null != d && !i, subscriptionsSettings: d, loading: i, error: u };
        },
        _: function (e, t) {
            let i = (0, u.bG)([n.A], () => n.A.getPriceTiersForGuildAndType(e, t)),
                c = (0, u.bG)([n.A], () => n.A.getPriceTiersFetchStateForGuildAndType(e, t));
            return (
                r.useEffect(() => {
                    c === n.e.NOT_FETCHED && (0, d.F)(e, t);
                }, [e, c, t]),
                { loading: c === n.e.FETCHING, priceTiers: i }
            );
        },
    },
);
