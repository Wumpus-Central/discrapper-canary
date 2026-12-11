var l = n(477900),
    i = n(582128),
    o = n(164636),
    r = n(35425),
    a = n(579908),
    u = n(636194);
let s = i.createContext(void 0);
n.d(
    t,
    {},
    {
        H: function (e) {
            let {
                    guildId: t,
                    children: n,
                    refetchOnMount: c,
                    includeSoftDeleted: d,
                    countryCode: C,
                    dontFetchWhileTrue: h,
                } = e,
                p = (0, o.bG)([r.A], () => r.A.isConnected()),
                m = (0, o.bG)([u.A], () =>
                    null != t ? u.A.getSubscriptionGroupListingsForGuildFetchState(t) : u.e.FETCHED,
                ),
                [f, E] = i.useState(!0 === c),
                _ = i.useCallback(() => {
                    if (null == t || !p || !0 === h) return;
                    let e = u.A.getSubscriptionGroupListingsForGuildFetchState(t);
                    (f || e === u.e.NOT_FETCHED) && (E(!1), a.WA(t, { includeSoftDeleted: d, countryCode: C }));
                }, [p, t, d, C, h, f]),
                A = m === u.e.FETCHED && !f,
                g = i.useMemo(() => ({ listingsLoaded: A, fetchGroupListingsForGuild: _ }), [A, _]);
            return (0, l.jsx)(s.Provider, { value: g, children: n });
        },
        X: function (e) {
            let t = i.useContext(s);
            if (null == t)
                throw Error(
                    `${e ?? "useGroupListingsFetchContext"} must be used within a GroupListingsFetchContextProvider`,
                );
            let { listingsLoaded: n, fetchGroupListingsForGuild: l } = t;
            return (
                i.useEffect(() => {
                    l();
                }, [l]),
                n
            );
        },
    },
);
