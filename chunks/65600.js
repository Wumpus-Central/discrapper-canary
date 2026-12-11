var r = s(855986),
    a = s(73153),
    i = s(921242);
let n = new Map(),
    l = !1,
    c = 0;
function u(e) {
    let t = n.get(e) ?? {
        searchSubmissionId: 0,
        queryText: null,
        showBlockedResults: !1,
        showNoResultsAlt: !1,
        searchResultsQueryString: null,
        searchResultsQuery: null,
        searchResultsQueryId: null,
        searchResultsOffset: null,
        searchMode: i.z,
    };
    return (n.set(e, t), t);
}
function d(e, t) {
    let s = n.get(e);
    return null == s ? null : t(s);
}
class h extends r.Ay.Store {
    static displayName = "SearchQueryStore";
    getQueryText(e) {
        return d(e, (e) => e.queryText);
    }
    shouldShowBlockedResults(e) {
        return d(e, (e) => e.showBlockedResults) ?? !1;
    }
    shouldShowNoResultsAlt(e) {
        return d(e, (e) => e.showNoResultsAlt) ?? !1;
    }
    getSearchSubmissionId(e) {
        return d(e, (e) => e.searchSubmissionId) ?? 0;
    }
    getSearchResultsQueryString(e) {
        return d(e, (e) => e.searchResultsQueryString);
    }
    getSearchResultsQuery(e) {
        return d(e, (e) => e.searchResultsQuery);
    }
    getSearchResultsQueryId(e) {
        return d(e, (e) => e.searchResultsQueryId) ?? null;
    }
    getSearchMode(e) {
        return d(e, (e) => e.searchMode);
    }
    getSearchResultsOffset(e) {
        return d(e, (e) => e.searchResultsOffset);
    }
    getIsSearchTokensInitialized() {
        return l;
    }
    getSearchStateIds() {
        return Array.from(n.keys());
    }
}
let o = new h(a.h, {
    SEARCH_RESULTS_QUERY_UPDATE: function (e) {
        let { id: t, queryString: s, query: r, queryId: a, offset: i, isNewSearch: n } = e,
            l = u(t);
        (!0 === n && (l.searchSubmissionId = ++c),
            (l.searchResultsQueryString = s),
            (l.searchResultsQuery = r),
            (l.searchResultsQueryId = a),
            (l.searchResultsOffset = i ?? 0));
    },
    SEARCH_QUERY_TEXT_CLEAR: function (e) {
        let { id: t } = e;
        return n.delete(t);
    },
    SEARCH_ENSURE_SEARCH_STATE: function (e) {
        let { id: t } = e;
        u(t);
    },
    SEARCH_QUERY_TEXT_CHANGE: function (e) {
        let { id: t, queryText: s } = e;
        u(t).queryText = s;
    },
    SEARCH_SET_SHOW_BLOCKED_RESULTS: function (e) {
        let { id: t, showBlocked: s } = e;
        u(t).showBlockedResults = s;
    },
    SEARCH_SET_SHOW_NO_RESULTS_ALT: function (e) {
        let { id: t } = e;
        u(t).showNoResultsAlt = 0.05 > Math.random();
    },
    SEARCH_SEARCH_MODE_UPDATE: function (e) {
        let { id: t, searchMode: s } = e;
        u(t).searchMode = s;
    },
    SEARCH_TOKENS_REFRESHED: function () {
        l = !0;
    },
});
s.d(t, {}, { A: o });
