var l = n(477900),
    r = n(582128),
    i = n(164636),
    o = n(448388),
    a = n(579908),
    s = n(636194);
let u = r.createContext(void 0);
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
                m = (0, i.bG)([o.A], () => o.A.isConnected()),
                E = (0, i.bG)([s.A], () =>
                    null != t ? s.A.getSubscriptionGroupListingsForGuildFetchState(t) : s.e.FETCHED,
                ),
                [p, f] = r.useState(!0 === c),
                _ = r.useCallback(() => {
                    if (null == t || !m || !0 === h) return;
                    let e = s.A.getSubscriptionGroupListingsForGuildFetchState(t);
                    (p || e === s.e.NOT_FETCHED) && (f(!1), a.WA(t, { includeSoftDeleted: d, countryCode: C }));
                }, [m, t, d, C, h, p]),
                A = E === s.e.FETCHED && !p,
                g = r.useMemo(() => ({ listingsLoaded: A, fetchGroupListingsForGuild: _ }), [A, _]);
            return (0, l.jsx)(u.Provider, { value: g, children: n });
        },
        X: function (e) {
            let t = r.useContext(u);
            if (null == t)
                throw Error(
                    `${e ?? "useGroupListingsFetchContext"} must be used within a GroupListingsFetchContextProvider`,
                );
            let { listingsLoaded: n, fetchGroupListingsForGuild: l } = t;
            return (
                r.useEffect(() => {
                    l();
                }, [l]),
                n
            );
        },
    },
);
