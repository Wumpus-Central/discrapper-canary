var r,
    n = s(149468),
    a = s(626584),
    i = s(129230),
    c = s(822382),
    l = s(617713),
    u = s(963144),
    d = s(652215);
function _(e) {
    return e?.trim()?.length ?? 0;
}
function o(e) {
    return (0, c.dX)(e)?.trim()?.length ?? 0;
}
new a.A("SearchTracking");
let h = new Map([
        [d.LWr.ANSWER_IN, "in"],
        [d.LWr.FILTER_IN, "in"],
        [d.LWr.ANSWER_USERNAME_FROM, "from"],
        [d.LWr.FILTER_FROM, "from"],
        [d.LWr.ANSWER_USERNAME_MENTIONS, "mentions"],
        [d.LWr.FILTER_MENTIONS, "mentions"],
        [d.LWr.ANSWER_HAS, "has"],
        [d.LWr.FILTER_HAS, "has"],
        [d.LWr.ANSWER_BEFORE, "before"],
        [d.LWr.FILTER_BEFORE, "before"],
        [d.LWr.ANSWER_ON, "during"],
        [d.LWr.FILTER_ON, "during"],
        [d.LWr.ANSWER_AFTER, "after"],
        [d.LWr.FILTER_AFTER, "after"],
        [d.LWr.ANSWER_PINNED, "pinned"],
        [d.LWr.FILTER_PINNED, "pinned"],
    ]),
    S = new Map([
        [d.x2k.HISTORY, "history"],
        [d.x2k.DATES, "dates"],
    ]);
var E = (((r = {}).SEARCH_HEADER = "search_header"), (r.USER_SETTINGS = "user_settings"), r);
s.d(
    t,
    {},
    {
        H9: function (e) {
            let {
                searchContext: t,
                searchRequestAnalyticsId: s,
                prevSearchRequestAnalyticsId: r,
                isError: a,
                limit: i,
                offset: c,
                page: u,
                totalResults: h,
                pageResults: S,
                isIndexing: E,
                pageNumMessages: A,
                pageNumLinks: g,
                pageNumEmbeds: p,
                pageNumAttachments: y,
                searchQueryString: R,
                searchQuery: T,
            } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_RESULT_VIEWED, {
                search_type: t.type,
                search_id: s,
                prev_search_id: r,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                is_error: a,
                limit: i,
                offset: c,
                page: u,
                total_results: h,
                page_results: S,
                is_indexing: E,
                page_num_messages: A,
                page_num_links: g,
                page_num_embeds: p,
                page_num_attach: y,
                search_query_length: _(R),
                search_query_content_length: o(T),
            });
        },
        L6: function (e) {
            let { searchContext: t, searchRequestAnalyticsId: s, mode: r } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_RESULT_SORT_CHANGED, {
                search_id: s,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                search_type: t.type,
                new_sort_type: r,
            });
        },
        TJ: function (e) {
            let { searchContext: t } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_FILTERS_MODAL_OPENED, {
                search_id: (0, u.l)(t),
                search_type: t.type,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
            });
        },
        Tf: function (e) {
            let { searchContext: t } = e;
            l.A.enqueueEvent(t, () => {
                n.Ay.trackWithMetadata(d.HAw.SEARCH_MESSAGES_CHANNEL_PREFILL, {
                    search_type: t.type,
                    search_id: (0, u.l)(t),
                    search_session_id: l.A.getSessionId(t),
                });
            });
        },
        _k: function (e) {
            let { searchContext: t, prevIsCrossDMSettingEnabled: s, isCrossDMSettingEnabled: r, location: a } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_CROSS_DM_SETTING_UPDATE, {
                search_id: null != t ? (0, u.l)(t) : null,
                search_type: t?.type,
                search_session_id: null != t ? l.A.getSessionId(t) : null,
                search_query_id: null != t ? l.A.getQueryId(t) : null,
                prev_is_cross_dm_setting_enabled: s,
                is_cross_dm_setting_enabled: r,
                setting_location: a,
            });
        },
        fd: function (e) {
            let { searchContext: t, query: s, queryString: r, searchQuerySource: a } = e,
                i = null != r ? (0, c._o)(r) : [],
                h = 0,
                S = 0,
                E = 0,
                A = 0,
                g = 0,
                p = 0,
                y = 0,
                R = 0,
                T = 0;
            i.forEach((e) => {
                e.type === d.LWr.ANSWER_IN
                    ? h++
                    : e.type === d.LWr.ANSWER_USERNAME_FROM
                      ? S++
                      : e.type === d.LWr.ANSWER_USERNAME_MENTIONS
                        ? E++
                        : e.type === d.LWr.ANSWER_HAS
                          ? A++
                          : e.type === d.LWr.ANSWER_BEFORE
                            ? g++
                            : e.type === d.LWr.ANSWER_ON
                              ? p++
                              : e.type === d.LWr.ANSWER_AFTER
                                ? y++
                                : e.type === d.LWr.ANSWER_PINNED
                                  ? R++
                                  : e.type === d.LWr.ANSWER_AUTHOR_TYPE && T++;
            });
            let f = l.A.getQueryId(t);
            n.Ay.trackWithMetadata(d.HAw.MESSAGES_SEARCH_STARTED, {
                search_id: (0, u.l)(t),
                search_session_id: l.A.getSessionId(t),
                search_query_id: f,
                search_type: t.type,
                search_query_length: _(r),
                search_query_content_length: o(s),
                sort_type: (0, c.XC)(s),
                filter_in_count: h,
                filter_from_count: S,
                filter_mentions_count: E,
                filter_has_count: A,
                filter_before_count: g,
                filter_during_count: p,
                filter_after_count: y,
                filter_pinned_count: R,
                filter_author_type_count: T,
                search_query_source: a,
            });
        },
        i4: function (e) {
            let {
                searchContext: t,
                searchRequestAnalyticsId: s,
                messageId: r,
                guildId: n,
                channelId: a,
                pageResults: c,
                totalResults: u,
                page: h,
                limit: S,
                offset: E,
                index: A,
                searchQueryString: g,
                searchQuery: p,
            } = e;
            i.default.track(d.HAw.SEARCH_RESULT_SELECTED, {
                search_type: t.type,
                search_id: s,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                message_id: r,
                guild_id: n,
                channel_id: a,
                page_results: c,
                total_results: u,
                page: h,
                limit: S,
                offset: E,
                index_num: A,
                search_query_length: _(g),
                search_query_content_length: o(p),
            });
        },
        iK: function (e) {
            let { searchContext: t } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_INPUT_CLEARED, {
                search_id: (0, u.l)(t),
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                search_type: t.type,
            });
        },
        kc: function (e) {
            let {
                searchContext: t,
                searchQuery: s,
                searchQueryString: r,
                searchAutocompleteResultIndex: a,
                searchAutocompleteTotalResults: i,
                searchTokenType: c,
                searchAutocompleteGroup: E,
                isSearchFilterPrefix: A,
                isSearchFilterAnswer: g,
                isSearchFilterComplete: p,
                isInFilterForSelectedChannel: y,
                searchAutocompleteSelectAction: R,
            } = e;
            d.x2k.HISTORY;
            let T = h.get(E) ?? S.get(E),
                f = null != c ? h.get(c) : null;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_MESSAGES_AUTOCOMPLETE_CLICKED, {
                search_id: (0, u.l)(t),
                search_type: t.type,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                search_query_length: _(r),
                search_query_content_length: o(s),
                search_autocomplete_result_index: a,
                search_autocomplete_total_results: i,
                search_autocomplete_group: T,
                search_autocomplete_filter_type: f,
                is_search_filter_prefix: A,
                is_search_filter_answer: g,
                is_search_filter_complete: p,
                is_in_filter_for_selected_channel: y,
                search_autocomplete_select_action: R,
            });
        },
        kq: function (e) {
            let { searchContext: t, searchRequestAnalyticsId: s, newPageIndex: r } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_RESULT_PAGE_CHANGED, {
                search_id: s,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                search_type: t.type,
                new_page_index: r,
            });
        },
        oK: function (e) {
            let { searchContext: t, searchRequestAnalyticsId: s, searchQueryString: r, searchQuery: a } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_RESULT_EMPTY, {
                search_id: s,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                search_type: t.type,
                search_query_length: _(r),
                search_query_content_length: o(a),
            });
        },
        oR: function (e) {
            let { searchContext: t, searchHistoryIndex: s, searchHistoryTotalResults: r } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_HISTORY_CLICKED, {
                search_id: (0, u.l)(t),
                search_type: t.type,
                search_session_id: l.A.getSessionId(t),
                search_history_index: s,
                search_history_total_results: r,
            });
        },
        rE: function (e) {
            let { searchContext: t, searchAutocompleteSelectAction: s } = e;
            n.Ay.trackWithMetadata(d.HAw.SEARCH_MESSAGES_SELECTED_CHANNEL_FILTER_CLICKED, {
                search_id: (0, u.l)(t),
                search_type: t.type,
                search_session_id: l.A.getSessionId(t),
                search_query_id: l.A.getQueryId(t),
                search_autocomplete_select_action: s,
            });
        },
        vy: E,
    },
);
