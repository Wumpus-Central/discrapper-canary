var r = s(435558),
    n = s.n(r),
    a = s(73153),
    i = s(736130),
    c = s(594061),
    l = s(822382),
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
                        pagination: c,
                        trackExactTotalHits: u,
                        getId: _,
                        getLimit: o,
                        onFetchStart: h,
                        onFetchSuccess: S,
                        searchMode: E,
                        searchAnalyticsIds: A,
                    } = e,
                    g = (0, l._o)(r),
                    p = (0, l.Zf)(g);
                !(function (e) {
                    if (!Array.isArray(e.pinned)) return;
                    let t = e.pinned.some((e) => !0 === e);
                    e.pinned = t;
                })(p);
                let y = (0, l.nm)(E),
                    R = { ...p, ...y, ...A },
                    T = (0, l.mt)(t);
                null != T && (0, l.L5)(R, T);
                let f = d.A.create({
                    id: (0, l.bS)(t),
                    searchContext: t,
                    searchQuery: R,
                    searchTabs: s,
                    getLimit: o,
                    pagination: c,
                    trackExactTotalHits: u,
                });
                h?.({ searchContext: t, searchQueryString: r, searchQuery: R });
                let I = s.map((e) => _(e));
                return (
                    a.h.dispatch({ type: "SEARCH_MESSAGES_START", ids: I }),
                    f.fetch(
                        (e) => {
                            let { body: s } = e,
                                r = Object.entries(s.tabs);
                            (a.h.dispatch({
                                type: "SEARCH_MESSAGES_SUCCESS",
                                guildId: T,
                                data: r.map((e) => {
                                    let [t, r] = e,
                                        a = _(t),
                                        c = r.cursor;
                                    return {
                                        id: a,
                                        analyticsId: s.analytics_id,
                                        totalResults: r.total_results,
                                        cursor: null != c && n().isEmpty(c) ? null : c,
                                        messages: r.messages,
                                        channels: r.channels ?? [],
                                        threads: r.threads ?? [],
                                        members: (r.members ?? []).map((e) => (0, i.A)(e)),
                                        doingHistoricalIndex: s.doing_deep_historical_index,
                                        documentsIndexed: s.documents_indexed,
                                    };
                                }),
                            }),
                                S?.({ searchContext: t, tabEntries: r }));
                        },
                        () => {
                            a.h.dispatch({ type: "SEARCH_MESSAGES_INDEXING", ids: I });
                        },
                        (e) => {
                            a.h.dispatch({ type: "SEARCH_MESSAGES_FAILURE", ids: I, error: e });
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
                        searchMode: n,
                        searchEverywhere: c,
                        onFetchStart: d,
                        searchAnalyticsIds: _,
                    } = e,
                    o = (0, l._o)(s),
                    h = (0, l.Zf)(o),
                    S = (0, l.nm)(n),
                    E = { ...h, ...S, ..._, offset: r.offset },
                    A = (0, l.mt)(t);
                (null != A && (0, l.L5)(E, A), c && (E.search_everywhere = !0));
                let g = (0, l.bS)(t),
                    p = u.A.create({ id: g, searchType: t.type, searchQuery: E });
                (d?.({ searchContext: t, searchQueryString: s, searchQuery: E }),
                    a.h.dispatch({ type: "SEARCH_MESSAGES_START", ids: [g] }),
                    p.fetch(
                        (e) => {
                            a.h.dispatch({
                                type: "SEARCH_MESSAGES_SUCCESS",
                                guildId: A,
                                data: [
                                    {
                                        id: g,
                                        analyticsId: e.body.analytics_id,
                                        totalResults: e.body.total_results,
                                        messages: e.body.messages,
                                        threads: e.body.threads ?? [],
                                        members: (e.body.members ?? []).map((e) => (0, i.A)(e)),
                                        doingHistoricalIndex: e.body.doing_deep_historical_index,
                                        documentsIndexed: e.body.documents_indexed,
                                        channels: e.body.channels ?? [],
                                        cursor: null,
                                    },
                                ],
                            });
                        },
                        () => {
                            a.h.dispatch({ type: "SEARCH_MESSAGES_INDEXING", ids: [g] });
                        },
                        (e) => {
                            a.h.dispatch({ type: "SEARCH_MESSAGES_FAILURE", ids: [g], error: e });
                        },
                    ));
            },
            clearSearchRecentMessages: function () {
                a.h.dispatch({ type: "SEARCH_RECENT_MESSAGES_CLEAR" });
            },
            clearAllSearchMesssages: function () {
                a.h.dispatch({ type: "SEARCH_MESSAGES_CLEAR_ALL" });
            },
            clearSearchMessages: function (e) {
                a.h.dispatch({ type: "SEARCH_MESSAGES_CLEAR", id: e });
            },
            initializeAutocomplete: function (e) {
                a.h.dispatch({ type: "SEARCH_AUTOCOMPLETE_INITIALIZE", searchContext: e });
            },
            updateAutocompleteQuery: function (e) {
                let { searchContext: t, tokens: s, queryString: r, cursorScope: n } = e;
                (r.trim().length > 0 && c.bW.loadIfNecessary(),
                    a.h.dispatch({
                        type: "SEARCH_AUTOCOMPLETE_QUERY_UPDATE",
                        searchContext: t,
                        tokens: s,
                        cursorScope: n,
                    }));
            },
        },
    },
);
