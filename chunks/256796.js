var r = s(435558),
    a = s.n(r),
    i = s(73153),
    n = s(736130),
    l = s(594061),
    c = s(822382),
    u = s(23667),
    h = s(956467);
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
                        getId: d,
                        getLimit: o,
                        onFetchStart: _,
                        onFetchSuccess: S,
                        searchMode: A,
                        searchAnalyticsIds: E,
                        contextualProperties: g = null,
                    } = e,
                    p = (0, c._o)(r),
                    y = (0, c.Zf)(p);
                !(function (e) {
                    if (!Array.isArray(e.pinned)) return;
                    let t = e.pinned.some((e) => !0 === e);
                    e.pinned = t;
                })(y);
                let R = (0, c.nm)(A),
                    f = { ...y, ...R, ...E },
                    T = (0, c.mt)(t);
                null != T && (0, c.L5)(f, T);
                let w = h.A.create({
                    id: (0, c.bS)(t),
                    searchContext: t,
                    searchQuery: f,
                    searchTabs: s,
                    getLimit: o,
                    pagination: l,
                    trackExactTotalHits: u,
                });
                _?.({ searchContext: t, searchQueryString: r, searchQuery: f });
                let m = s.map((e) => d(e));
                return (
                    i.h.dispatch({ type: "SEARCH_MESSAGES_START", ids: m }),
                    w.fetch(
                        (e) => {
                            let { body: s } = e,
                                r = Object.entries(s.tabs);
                            (i.h.dispatch({
                                type: "SEARCH_MESSAGES_SUCCESS",
                                guildId: T,
                                data: r.map((e) => {
                                    let [t, r] = e,
                                        i = d(t),
                                        l = r.cursor;
                                    return {
                                        id: i,
                                        analyticsId: s.analytics_id,
                                        contextualProperties: g,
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
                                S?.({ searchContext: t, tabEntries: r, contextualProperties: g }));
                        },
                        () => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_INDEXING", ids: m });
                        },
                        (e) => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_FAILURE", ids: m, error: e });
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
                        onFetchStart: h,
                        searchAnalyticsIds: d,
                    } = e,
                    o = (0, c._o)(s),
                    _ = (0, c.Zf)(o),
                    S = (0, c.nm)(a),
                    A = { ..._, ...S, ...d, offset: r.offset },
                    E = (0, c.mt)(t);
                (null != E && (0, c.L5)(A, E), l && (A.search_everywhere = !0));
                let g = (0, c.bS)(t),
                    p = u.A.create({ id: g, searchType: t.type, searchQuery: A });
                (h?.({ searchContext: t, searchQueryString: s, searchQuery: A }),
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
