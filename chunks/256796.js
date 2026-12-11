var r = s(435558),
    a = s.n(r),
    i = s(73153),
    n = s(736130),
    l = s(594061),
    c = s(822382),
    u = s(23667),
    d = s(956467);
s.d(
    t,
    {},
    {
        A: {
            fetchTabMessages: function (e) {
                let {
                        searchContext: t,
                        searchTabs: s,
                        searchQueryString: r,
                        pagination: l,
                        trackExactTotalHits: u,
                        getId: h,
                        getLimit: o,
                        onFetchStart: _,
                        onFetchSuccess: S,
                        searchMode: A,
                        searchAnalyticsIds: E,
                    } = e,
                    g = (0, c._o)(r),
                    p = (0, c.Zf)(g);
                !(function (e) {
                    if (!Array.isArray(e.pinned)) return;
                    let t = e.pinned.some((e) => !0 === e);
                    e.pinned = t;
                })(p);
                let y = (0, c.nm)(A),
                    R = { ...p, ...y, ...E },
                    f = (0, c.mt)(t);
                null != f && (0, c.L5)(R, f);
                let T = d.A.create({
                    id: (0, c.bS)(t),
                    searchContext: t,
                    searchQuery: R,
                    searchTabs: s,
                    getLimit: o,
                    pagination: l,
                    trackExactTotalHits: u,
                });
                _?.({ searchContext: t, searchQueryString: r, searchQuery: R });
                let w = s.map((e) => h(e));
                return (
                    i.h.dispatch({ type: "SEARCH_MESSAGES_START", ids: w }),
                    T.fetch(
                        (e) => {
                            let { body: s } = e,
                                r = Object.entries(s.tabs);
                            (i.h.dispatch({
                                type: "SEARCH_MESSAGES_SUCCESS",
                                guildId: f,
                                data: r.map((e) => {
                                    let [t, r] = e,
                                        i = h(t),
                                        l = r.cursor;
                                    return {
                                        id: i,
                                        analyticsId: s.analytics_id,
                                        totalResults: r.total_results,
                                        cursor: null != l && a().isEmpty(l) ? null : l,
                                        messages: r.messages,
                                        channels: r.channels ?? [],
                                        threads: r.threads ?? [],
                                        members: (r.members ?? []).map((e) => (0, n.A)(e)),
                                        doingHistoricalIndex: s.doing_deep_historical_index,
                                        documentsIndexed: s.documents_indexed,
                                    };
                                }),
                            }),
                                S?.({ searchContext: t, tabEntries: r }));
                        },
                        () => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_INDEXING", ids: w });
                        },
                        (e) => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_FAILURE", ids: w, error: e });
                        },
                    ),
                    !0
                );
            },
            fetchMessages: function (e) {
                let {
                        searchContext: t,
                        searchQueryString: s,
                        pagination: r,
                        searchMode: a,
                        searchEverywhere: l,
                        onFetchStart: d,
                        searchAnalyticsIds: h,
                    } = e,
                    o = (0, c._o)(s),
                    _ = (0, c.Zf)(o),
                    S = (0, c.nm)(a),
                    A = { ..._, ...S, ...h, offset: r.offset },
                    E = (0, c.mt)(t);
                (null != E && (0, c.L5)(A, E), l && (A.search_everywhere = !0));
                let g = (0, c.bS)(t),
                    p = u.A.create({ id: g, searchType: t.type, searchQuery: A });
                (d?.({ searchContext: t, searchQueryString: s, searchQuery: A }),
                    i.h.dispatch({ type: "SEARCH_MESSAGES_START", ids: [g] }),
                    p.fetch(
                        (e) => {
                            i.h.dispatch({
                                type: "SEARCH_MESSAGES_SUCCESS",
                                guildId: E,
                                data: [
                                    {
                                        id: g,
                                        analyticsId: e.body.analytics_id,
                                        totalResults: e.body.total_results,
                                        messages: e.body.messages,
                                        threads: e.body.threads ?? [],
                                        members: (e.body.members ?? []).map((e) => (0, n.A)(e)),
                                        doingHistoricalIndex: e.body.doing_deep_historical_index,
                                        documentsIndexed: e.body.documents_indexed,
                                        channels: e.body.channels ?? [],
                                        cursor: null,
                                    },
                                ],
                            });
                        },
                        () => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_INDEXING", ids: [g] });
                        },
                        (e) => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_FAILURE", ids: [g], error: e });
                        },
                    ));
            },
            clearSearchRecentMessages: function () {
                i.h.dispatch({ type: "SEARCH_RECENT_MESSAGES_CLEAR" });
            },
            clearAllSearchMesssages: function () {
                i.h.dispatch({ type: "SEARCH_MESSAGES_CLEAR_ALL" });
            },
            clearSearchMessages: function (e) {
                i.h.dispatch({ type: "SEARCH_MESSAGES_CLEAR", id: e });
            },
            initializeAutocomplete: function (e) {
                i.h.dispatch({ type: "SEARCH_AUTOCOMPLETE_INITIALIZE", searchContext: e });
            },
            updateAutocompleteQuery: function (e) {
                let { searchContext: t, tokens: s, queryString: r, cursorScope: a } = e;
                (r.trim().length > 0 && l.bW.loadIfNecessary(),
                    i.h.dispatch({
                        type: "SEARCH_AUTOCOMPLETE_QUERY_UPDATE",
                        searchContext: t,
                        tokens: s,
                        cursorScope: a,
                    }));
            },
        },
    },
);
