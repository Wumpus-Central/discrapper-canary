s(321073);
var r = s(52133),
    a = s(149468),
    i = s(822382),
    n = s(386649),
    l = s(652215);
let c = /\s+/;
function u(e) {
    let t = new Set(),
        s = [],
        r = [],
        a = [];
    for (let i of e) {
        let e = i.message.author?.id;
        (null != e && t.add(e), s.push(i.sourceType), r.push(i.channelId), a.push(i.messageId));
    }
    return { num_citation_authors: t.size, citation_source_types: s, citation_channel_ids: r, citation_message_ids: a };
}
function d(e) {
    let t = e.trim();
    return { length: t.length, wordCount: t.split(c).filter(Boolean).length };
}
let h = new (class {
    rowVisibilityState = {
        isRowViewable: !1,
        isTabActive: !1,
        isNavigationFocused: !1,
        isAppActive: !0,
        currentAnswer: null,
    };
    pendingDwell = null;
    lastShownAnswerKey = null;
    lastShownSuggestionKey = null;
    parentSuggestedSearch = null;
    setIsRowViewable(e, t) {
        this.updateVisibility({ isRowViewable: e }, t);
    }
    setIsTabActive(e, t) {
        this.updateVisibility({ isTabActive: e }, t);
    }
    setIsNavigationFocused(e, t) {
        this.updateVisibility({ isNavigationFocused: e }, t);
    }
    setIsAppActive(e, t) {
        this.updateVisibility({ isAppActive: e }, t);
    }
    setAnswer(e, t) {
        this.updateVisibility({ currentAnswer: e }, t);
    }
    resetSession(e) {
        (this.updateVisibility({ currentAnswer: null }, e),
            (this.pendingDwell = null),
            (this.lastShownAnswerKey = null),
            (this.lastShownSuggestionKey = null),
            (this.parentSuggestedSearch = null));
    }
    updateVisibility(e, t) {
        let s = this.rowVisibilityState,
            a = { ...s, ...e };
        if ((0, r.A)(a, s)) return;
        this.rowVisibilityState = a;
        let i = a.isRowViewable && a.isTabActive && a.isNavigationFocused && a.isAppActive && null != a.currentAnswer;
        if (
            null != this.pendingDwell &&
            (!i || a.currentAnswer?.smartSearchQuery.requestKey !== s.currentAnswer?.smartSearchQuery.requestKey)
        ) {
            let e = performance.now() - this.pendingDwell.startTime,
                { contextualProperties: t } = this.pendingDwell;
            ((this.pendingDwell = null),
                this.trackSmartSearchAnswerDwelled({ contextualProperties: t, dwellDurationMs: e }));
        }
        i &&
            null != a.currentAnswer &&
            null == this.pendingDwell &&
            ((this.pendingDwell = {
                startTime: performance.now(),
                contextualProperties: this.getContextualProperties(a.currentAnswer.smartSearchQuery, t),
            }),
            this.trackSmartSearchAnswerShownDeduped(a.currentAnswer, this.pendingDwell.contextualProperties));
    }
    getContextualProperties(e, t) {
        return {
            search_session_id: t.getSessionId(e.searchContext),
            search_query_id: t.getQueryId(e.searchContext),
            search_location: t.getLocation(e.searchContext),
            guild_id: e.guildId,
            channel_id: (0, i._b)(e.searchContext),
            filter_channel_ids: e.channelIds,
            num_filter_channels: e.channelIds.length,
            parent_suggested_search_id: this.getParentSuggestedSearchId(e.queryText),
        };
    }
    getParentSuggestedSearchId(e) {
        return e === this.parentSuggestedSearch?.suggestedSearchText ? this.parentSuggestedSearch.suggestionId : null;
    }
    trackSmartSearchAnswerReturned(e) {
        let {
                smartSearchQuery: t,
                requestId: s,
                durationMs: r,
                responseStatus: i,
                smartSearchStatus: n,
                answerText: c,
                citations: h,
                contextualProperties: o,
            } = e,
            _ = d(t.queryText),
            S = d(c);
        a.Ay.trackWithMetadata(l.HAw.SMART_SEARCH_ANSWER_RETURNED, {
            ...o,
            ...u(h),
            request_id: s,
            duration_ms: Math.round(r),
            response_status: i,
            smart_search_status: n,
            search_query_length: t.searchQueryString.trim().length,
            search_query_content_length: _.length,
            num_query_words: _.wordCount,
            answer_length: S.length,
            num_answer_words: S.wordCount,
            num_citations_returned: h.length,
        });
    }
    trackSuggestedSearchesReturned(e) {
        let { requestId: t, durationMs: s, responseStatusCode: r, suggestedSearches: i, contextualProperties: n } = e;
        a.Ay.trackWithMetadata(l.HAw.SUGGESTED_SEARCHES_RETURNED, {
            ...n,
            request_id: t,
            duration_ms: Math.round(s),
            response_status_code: r,
            suggested_search_ids: i.map((e) => e.suggestionId),
        });
    }
    trackSmartSearchAnswerToggled(e, t) {
        let { smartSearchQuery: s, isCollapsed: r } = e;
        a.Ay.trackWithMetadata(l.HAw.SMART_SEARCH_ANSWER_TOGGLED, {
            ...this.getContextualProperties(s, t),
            is_collapsed: r,
        });
    }
    trackSmartSearchCitationOpened(e, t) {
        let { smartSearchQuery: s, citation: r, index: i, numCitationsPresented: n } = e;
        a.Ay.trackWithMetadata(l.HAw.SMART_SEARCH_CITATION_OPENED, {
            ...this.getContextualProperties(s, t),
            citation_source_id: r.sourceId,
            citation_source_type: r.sourceType,
            citation_channel_id: r.channelId,
            citation_message_id: r.messageId,
            citation_index: i,
            num_citations_presented: n,
        });
    }
    trackSuggestedSearchStarted(e, t) {
        let { smartSearchQuery: s, suggestedSearch: r, suggestionSource: i, index: c, numSuggestedSearches: u } = e,
            d = n.A.getStateForScope(s),
            h = d?.suggestedSearches.findIndex((e) => e.suggestionId === r.suggestionId) ?? -1;
        (a.Ay.trackWithMetadata(l.HAw.SUGGESTED_SEARCH_STARTED, {
            ...this.getContextualProperties(s, t),
            suggested_search_id: r.suggestionId,
            shown_index: c,
            suggestion_source: i,
            num_suggested_searches: u,
            fetch_request_id: d?.requestId,
            global_index: h >= 0 ? h : null,
        }),
            (this.parentSuggestedSearch = r));
    }
    trackSuggestedSearchesShownDeduped(e, t) {
        let { smartSearchQuery: s, suggestedSearches: r, suggestionSource: i } = e,
            n = `${i}:${s.requestKey}`;
        this.lastShownSuggestionKey !== n &&
            ((this.lastShownSuggestionKey = n),
            a.Ay.trackWithMetadata(l.HAw.SUGGESTED_SEARCHES_SHOWN, {
                ...this.getContextualProperties(s, t),
                suggested_search_ids: r.map((e) => e.suggestionId),
                suggestion_source: i,
            }));
    }
    trackSmartSearchAnswerShownDeduped(e, t) {
        let { smartSearchQuery: s, answerText: r, presentedCitations: i, hasKeywordResults: n } = e;
        if (this.lastShownAnswerKey === s.requestKey) return;
        this.lastShownAnswerKey = s.requestKey;
        let c = d(r);
        a.Ay.trackWithMetadata(l.HAw.SMART_SEARCH_ANSWER_SHOWN, {
            ...t,
            ...u(i),
            num_citations_presented: i.length,
            answer_length: c.length,
            num_answer_words: c.wordCount,
            search_query_length: s.searchQueryString.trim().length,
            has_keyword_results: n,
        });
    }
    trackSmartSearchAnswerDwelled(e) {
        let { contextualProperties: t, dwellDurationMs: s } = e;
        s < 500 ||
            a.Ay.trackWithMetadata(l.HAw.SMART_SEARCH_ANSWER_DWELLED, { ...t, dwell_duration_ms: Math.round(s) });
    }
    trackSmartSearchFeedbackGiven(e, t) {
        let { smartSearchQuery: s, hasPositiveFeedback: r } = e;
        a.Ay.trackWithMetadata(l.HAw.SMART_SEARCH_FEEDBACK_GIVEN, {
            ...this.getContextualProperties(s, t),
            is_positive_feedback: r,
        });
    }
})();
s.d(t, {}, { A: h });
