var r = s(477900),
    a = s(192308),
    i = s(221355),
    n = s(624018),
    l = s(138298),
    c = s(734057),
    u = s(203982),
    d = s(256796),
    h = s(822382),
    o = s(23667),
    _ = s(956467),
    S = s(844902),
    A = s(616252),
    E = s(65600),
    g = s(369013),
    p = s(768570),
    y = s(921242),
    R = s(652215);
function f(e) {
    let t = (0, h.bS)(e);
    (A.A.clearSearchQueryText(e), d.A.clearSearchMessages(t), o.A.cleanUp(t), _.A.cleanUp(t));
}
function T(e) {
    let { searchContext: t, searchQueryString: s, searchQuery: r, offset: a, includeSmartSearch: i } = e,
        n = (0, h.bS)(t);
    (d.A.clearSearchMessages(n),
        A.A.setShowNoResultsAlt(t),
        A.A.setShowBlockedResults(t, !1),
        A.A.updateSearchResultsQuery({
            searchContext: t,
            queryString: s,
            query: r,
            queryId: S.A.getQueryId(t),
            offset: a,
            isNewSearch: i,
        }),
        A.A.addSearchHistoryItem(t, s));
}
function w(e) {
    let { searchContext: t, searchQueryString: s, searchEverywhere: r, offset: a, includeSmartSearch: l = !1 } = e,
        c = (0, h.bS)(t),
        u = E.A.getSearchMode(c) ?? y.z,
        o = { offset: a };
    (t.type === R.I4_.DMS
        ? d.A.fetchTabMessages({
              searchContext: t,
              searchTabs: [p.$H.MESSAGES],
              searchQueryString: s,
              searchMode: u,
              getId: () => c,
              getLimit: () => 25,
              pagination: o,
              trackExactTotalHits: !0,
              onFetchStart: (e) => {
                  let { searchQueryString: s, searchQuery: r } = e;
                  T({ searchContext: t, searchQueryString: s, searchQuery: r, offset: a, includeSmartSearch: l });
              },
          })
        : d.A.fetchMessages({
              searchContext: t,
              searchQueryString: s,
              pagination: o,
              searchMode: u,
              searchEverywhere: r,
              searchAnalyticsIds: (0, h.VI)(t, S.A),
              onFetchStart: (e) => {
                  let { searchQueryString: s, searchQuery: r } = e;
                  T({ searchContext: t, searchQueryString: s, searchQuery: r, offset: a, includeSmartSearch: l });
              },
          }),
        l &&
            null != (0, n.W)(t, s) &&
            i.$({ searchContext: t, searchQueryString: s, SearchSessionAnalyticsManager: S.A }));
}
function I(e) {
    let t = (0, h.bS)(e);
    return E.A.getQueryText(t) ?? null;
}
function m(e, t) {
    A.A.updateSearchQueryText(e, t.slice(0, 512));
}
function C(e) {
    u._.dispatch(R.jej.SET_SEARCH_QUERY, e);
}
s.d(
    t,
    {},
    {
        A: {
            cleanUpSearchState: f,
            fetchMessages: w,
            setSearchInputText: m,
            appendToSearchInputText: function (e, t) {
                let s = I(e);
                null == s ||
                    C({
                        query: s.endsWith(" ") ? s + t : s + " " + t,
                        replace: !0,
                        performSearch: !0,
                        searchQuerySource: p.Q_.SEARCH_RESULTS_HINT,
                    });
            },
            getSearchInputText: I,
            setSearchQuery: function (e) {
                let { query: t, performSearch: s, replace: r, resultsState: a, searchQuerySource: i } = e,
                    { mode: n, cursorScope: l } = a,
                    c = 0;
                null != n.token ? (c = n.token.start) : l?.currentToken != null && (c = l.currentToken.end);
                let u = null != n.token ? n.token.end : c;
                C({ query: t, anchor: c, focus: u, performSearch: s, replace: r, searchQuerySource: i });
            },
            dispatchSetSearchQuery: C,
            transitionStateToSearchContext: function (e, t, s) {
                let r = (0, h.bS)(e),
                    a = E.A.getQueryText(r);
                if (null == a) return;
                let i = t.type === R.I4_.CHANNEL ? (0, h.EH)(a) : a;
                m(t, (i = i.trim()));
                let n = E.A.getSearchMode(r);
                (A.A.updateSearchMode(t, n ?? y.z), S.A.transferSession(e, t));
                let c = (0, h._o)(i),
                    u = (0, h.Zf)(c);
                (S.A.refreshQueryId(t),
                    (0, g.fd)({
                        searchContext: t,
                        query: u,
                        queryString: i,
                        searchQuerySource: p.Q_.SEARCH_XDM_SETTINGS,
                    }),
                    w({ searchContext: t, searchQueryString: i, offset: 0 }));
                let o = (0, h.bS)(t);
                (l.A.setSelectedSearchContext(o), A.A.clearSearchQueryText(e), d.A.clearSearchMessages(r), s?.());
            },
            cleanUpPrivateChannelSearchState: function () {
                E.A.getSearchStateIds().forEach((e) => {
                    let t = c.A.getChannel(e);
                    null != t && t.isPrivate() && f({ type: R.I4_.CHANNEL, channelId: t.id });
                });
            },
            openSearchFiltersModal: function (e) {
                ((0, g.TJ)({ searchContext: e }),
                    (0, a.mM)(
                        async () => {
                            let { default: t } = await Promise.all([
                                s.e(855151),
                                s.e(67316),
                                s.e(966016),
                                s.e(671367),
                                s.e(79171),
                                s.e(147230),
                            ]).then(s.bind(s, 561965));
                            return (s) => (0, r.jsx)(t, { ...s, searchContext: e });
                        },
                        { modalKey: y.b },
                    ));
            },
        },
    },
);
