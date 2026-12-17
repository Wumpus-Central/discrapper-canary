var r = u(582128),
    s = u(855986),
    n = u(448388),
    c = u(793322),
    l = u(683973),
    i = u(46653),
    a = u(205761),
    o = u(223863),
    d = u(146793),
    f = u(507696);
function h(e) {
    let { query: t, queryMode: u } = (0, c.LV)(e),
        r = f.D,
        s = null;
    return (null != u && f.D.includes(u) && ((r = [u]), (s = u)), { query: t, queryMode: s, resultTypes: r });
}
u.d(
    t,
    {},
    {
        R: function (e) {
            let {
                    targetDestination: t,
                    selectedDestinations: u,
                    originDestination: c,
                    channelFilter: f,
                    includeMissingDMs: p = !1,
                    includeFrecency: b = !0,
                } = e,
                k = (0, s.bG)([i.default], () => i.default.getId()),
                y = r.useMemo(
                    () => ({
                        searchOptions: { blacklist: new Set([`user:${k}`]), frecencyBoosters: !0, userFilters: null },
                    }),
                    [k],
                ),
                { search: A, query: C, results: F, isSearching: g } = (0, d.A)(y),
                [w, G] = r.useState(h("")),
                L = r.useCallback((e) => G(h(e)), [G]),
                { queryMode: M } = w,
                R = r.useRef(null),
                m = r.useRef(u),
                q = C !== R.current ? u : m.current;
            (r.useEffect(() => {
                (C !== R.current && (m.current = u), (R.current = C));
            }, [C, u]),
                r.useLayoutEffect(() => {
                    let { query: e, resultTypes: t } = w;
                    A({ query: e, resultTypes: t });
                }, [A, w]),
                (0, l.k)(b));
            let D = (0, s.bG)([a.A], () => a.A.getFrequentlyWithoutFetchingLatest()),
                E = (0, s.bG)([n.A], () => n.A.isConnected()),
                S = "" !== C;
            return {
                results: r.useMemo(
                    () =>
                        (0, o.Ay)({
                            results: F,
                            hasQuery: S,
                            queryMode: M,
                            targetDestination: t,
                            frequentChannels: D,
                            selectedDestinations: u,
                            pinnedDestinations: q,
                            originDestination: c,
                            channelFilter: f,
                            includeMissingDMs: p,
                            isConnected: E,
                        }),
                    [F, S, M, t, D, u, q, c, f, p, E],
                ),
                isSearching: g,
                updateSearchText: L,
            };
        },
    },
);
