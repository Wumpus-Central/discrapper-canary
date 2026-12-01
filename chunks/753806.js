var r = s(477900),
    n = s(192308),
    a = s(221355),
    i = s(624018),
    c = s(138298),
    l = s(734057),
    u = s(188567),
    d = s(256796),
    _ = s(822382),
    o = s(23667),
    h = s(956467),
    S = s(617713),
    E = s(616252),
    A = s(65600),
    g = s(145331),
    p = s(768570),
    y = s(921242),
    R = s(652215);
function T(e) {
    let t = (0, _.bS)(e);
    (E.A.clearSearchQueryText(e), d.A.clearSearchMessages(t), o.A.cleanUp(t), h.A.cleanUp(t));
}
function f(e) {
    let { searchContext: t, searchQueryString: s, searchQuery: r, offset: n, includeSmartSearch: a } = e,
        i = (0, _.bS)(t);
    (d.A.clearSearchMessages(i),
        E.A.setShowNoResultsAlt(t),
        E.A.setShowBlockedResults(t, !1),
        E.A.updateSearchResultsQuery(t, s, r, n, a),
        E.A.addSearchHistoryItem(t, s));
}
function I(e) {
    let { searchContext: t, searchQueryString: s, searchEverywhere: r, offset: n, includeSmartSearch: c = !1 } = e,
        l = (0, _.bS)(t),
        u = A.A.getSearchMode(l) ?? y.z,
        o = { offset: n };
    (t.type === R.I4_.DMS
        ? d.A.fetchTabMessages({
              searchContext: t,
              searchTabs: [p.$H.MESSAGES],
              searchQueryString: s,
              searchMode: u,
              getId: () => l,
              getLimit: () => 25,
              pagination: o,
              trackExactTotalHits: !0,
              onFetchStart: (e) => {
                  let { searchQueryString: s, searchQuery: r } = e;
                  f({ searchContext: t, searchQueryString: s, searchQuery: r, offset: n, includeSmartSearch: c });
              },
          })
        : d.A.fetchMessages({
              searchContext: t,
              searchQueryString: s,
              pagination: o,
              searchMode: u,
              searchEverywhere: r,
              searchAnalyticsIds: (0, _.VI)(t, S.A),
              onFetchStart: (e) => {
                  let { searchQueryString: s, searchQuery: r } = e;
                  f({ searchContext: t, searchQueryString: s, searchQuery: r, offset: n, includeSmartSearch: c });
              },
          }),
        c &&
            null != (0, i.W)(t, s) &&
            a.$({ searchContext: t, searchQueryString: s, SearchSessionAnalyticsManager: S.A }));
}
function w(e) {
    let t = (0, _.bS)(e);
    return A.A.getQueryText(t) ?? null;
}
function C(e, t) {
    E.A.updateSearchQueryText(e, t.slice(0, 512));
}
function m(e) {
    u._.dispatch(R.jej.SET_SEARCH_QUERY, e);
}
s.d(
    t,
    {},
    {
        A: {
            cleanUpSearchState: T,
            fetchMessages: I,
            setSearchInputText: C,
            appendToSearchInputText: function (e, t) {
                let s = w(e);
                null == s ||
                    m({
                        query: s.endsWith(" ") ? s + t : s + " " + t,
                        replace: !0,
                        performSearch: !0,
                        searchQuerySource: p.Q_.SEARCH_RESULTS_HINT,
                    });
            },
            getSearchInputText: w,
            setSearchQuery: function (e) {
                let { query: t, performSearch: s, replace: r, resultsState: n, searchQuerySource: a } = e,
                    { mode: i, cursorScope: c } = n,
                    l = 0;
                null != i.token ? (l = i.token.start) : c?.currentToken != null && (l = c.currentToken.end);
                let u = null != i.token ? i.token.end : l;
                m({ query: t, anchor: l, focus: u, performSearch: s, replace: r, searchQuerySource: a });
            },
            dispatchSetSearchQuery: m,
            transitionStateToSearchContext: function (e, t, s) {
                let r = (0, _.bS)(e),
                    n = A.A.getQueryText(r);
                if (null == n) return;
                let a = t.type === R.I4_.CHANNEL ? (0, _.EH)(n) : n;
                C(t, (a = a.trim()));
                let i = A.A.getSearchMode(r);
                (E.A.updateSearchMode(t, i ?? y.z), S.A.transferSession(e, t));
                let l = (0, _._o)(a),
                    u = (0, _.Zf)(l);
                (S.A.refreshQueryId(t),
                    (0, g.fd)({
                        searchContext: t,
                        query: u,
                        queryString: a,
                        searchQuerySource: p.Q_.SEARCH_XDM_SETTINGS,
                    }),
                    I({ searchContext: t, searchQueryString: a, offset: 0 }));
                let o = (0, _.bS)(t);
                (c.A.setSelectedSearchContext(o), E.A.clearSearchQueryText(e), d.A.clearSearchMessages(r), s?.());
            },
            cleanUpPrivateChannelSearchState: function () {
                A.A.getSearchStateIds().forEach((e) => {
                    let t = l.A.getChannel(e);
                    null != t && t.isPrivate() && T({ type: R.I4_.CHANNEL, channelId: t.id });
                });
            },
            openSearchFiltersModal: function (e) {
                ((0, g.TJ)({ searchContext: e }),
                    (0, n.mM)(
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
