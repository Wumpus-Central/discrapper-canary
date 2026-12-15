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
                        searchQueryOverrides: l,
                        fetcherId: u,
                        pagination: d,
                        trackExactTotalHits: o,
                        getId: _,
                        getLimit: S,
                        onFetchStart: A,
                        onFetchSuccess: E,
                        searchMode: g,
                        searchAnalyticsIds: p,
                        contextualProperties: y = null,
                    } = e,
                    R = (0, c._o)(r),
                    f = (0, c.Zf)(R);
                !(function (e) {
                    if (!Array.isArray(e.pinned)) return;
                    let t = e.pinned.some((e) => !0 === e);
                    e.pinned = t;
                })(f);
                let T = (0, c.nm)(g),
                    w = { ...f, ...T, ...p, ...l },
                    m = (0, c.mt)(t);
                null != m && (0, c.L5)(w, m);
                let C = h.A.create({
                    id: u ?? (0, c.bS)(t),
                    searchContext: t,
                    searchQuery: w,
                    searchTabs: s,
                    getLimit: S,
                    pagination: d,
                    trackExactTotalHits: o,
                });
                A?.({ searchContext: t, searchQueryString: r, searchQuery: w });
                let I = s.map((e) => _(e));
                return (
                    i.h.dispatch({ type: "SEARCH_MESSAGES_START", ids: I }),
                    C.fetch(
                        (e) => {
                            let { body: s } = e,
                                r = Object.entries(s.tabs);
                            (i.h.dispatch({
                                type: "SEARCH_MESSAGES_SUCCESS",
                                guildId: m,
                                data: r.map((e) => {
                                    let [t, r] = e,
                                        i = _(t),
                                        l = r.cursor;
                                    return {
                                        id: i,
                                        analyticsId: s.analytics_id,
                                        contextualProperties: y,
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
                                E?.({ searchContext: t, tabEntries: r, contextualProperties: y }));
                        },
                        () => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_INDEXING", ids: I });
                        },
                        (e) => {
                            i.h.dispatch({ type: "SEARCH_MESSAGES_FAILURE", ids: I, error: e });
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
