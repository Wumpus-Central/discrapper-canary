var l = a(477900),
    n = a(582128),
    r = a(164636),
    i = a(448388),
    s = a(579908),
    o = a(636194);
let u = n.createContext(void 0);
a.d(
    t,
    {},
    {
        H: function (e) {
            let {
                    guildId: t,
                    children: a,
                    refetchOnMount: c,
                    includeSoftDeleted: h,
                    countryCode: d,
                    dontFetchWhileTrue: p,
                } = e,
                m = (0, r.bG)([i.A], () => i.A.isConnected()),
                C = (0, r.bG)([o.A], () =>
                    null != t ? o.A.getSubscriptionGroupListingsForGuildFetchState(t) : o.e.FETCHED,
                ),
                [A, E] = n.useState(!0 === c),
                y = n.useCallback(() => {
                    if (null == t || !m || !0 === p) return;
                    let e = o.A.getSubscriptionGroupListingsForGuildFetchState(t);
                    (A || e === o.e.NOT_FETCHED) && (E(!1), s.WA(t, { includeSoftDeleted: h, countryCode: d }));
                }, [m, t, h, d, p, A]),
                f = C === o.e.FETCHED && !A,
                g = n.useMemo(() => ({ listingsLoaded: f, fetchGroupListingsForGuild: y }), [f, y]);
            return (0, l.jsx)(u.Provider, { value: g, children: a });
        },
        X: function (e) {
            let t = n.useContext(u);
            if (null == t)
                throw Error(
                    `${e ?? "useGroupListingsFetchContext"} must be used within a GroupListingsFetchContextProvider`,
                );
            let { listingsLoaded: a, fetchGroupListingsForGuild: l } = t;
            return (
                n.useEffect(() => {
                    l();
                }, [l]),
                a
            );
        },
    },
);
