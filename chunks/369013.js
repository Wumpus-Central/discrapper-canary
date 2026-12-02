s.d(t, {
    vy: () => b,
    _k: () => L,
    TJ: () => N,
    oR: () => C,
    iK: () => T,
    Tf: () => I,
    rE: () => M,
    kc: () => H,
    oK: () => R,
    kq: () => y,
    i4: () => g,
    L6: () => p,
    H9: () => E,
    fd: () => f,
});
var r,
    n = s(149468),
    a = s(626584),
    i = s(5180),
    c = s(967198),
    l = s(129230),
    u = s(822382),
    _ = s(617713),
    o = s(652215),
    d = s(988665),
    h = s(963144);
function S(e) {
    return e?.trim()?.length ?? 0;
}
function A(e) {
    return (0, u.dX)(e)?.trim()?.length ?? 0;
}
function E(e) {
    let {
        searchContext: t,
        searchRequestAnalyticsId: s,
        prevSearchRequestAnalyticsId: r,
        isError: a,
        limit: i,
        offset: c,
        page: l,
        totalResults: u,
        pageResults: d,
        isIndexing: h,
        pageNumMessages: E,
        pageNumLinks: g,
        pageNumEmbeds: p,
        pageNumAttachments: y,
        searchQueryString: R,
        searchQuery: T,
    } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_VIEWED, {
        search_type: t.type,
        search_id: s,
        prev_search_id: r,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        is_error: a,
        limit: i,
        offset: c,
        page: l,
        total_results: u,
        page_results: d,
        is_indexing: h,
        page_num_messages: E,
        page_num_links: g,
        page_num_embeds: p,
        page_num_attach: y,
        search_query_length: S(R),
        search_query_content_length: A(T),
    });
}
function g(e) {
    let {
        searchContext: t,
        searchRequestAnalyticsId: s,
        messageId: r,
        guildId: n,
        channelId: a,
        pageResults: i,
        totalResults: c,
        page: u,
        limit: d,
        offset: h,
        index: E,
        searchQueryString: g,
        searchQuery: p,
    } = e;
    l.default.track(o.HAw.SEARCH_RESULT_SELECTED, {
        search_type: t.type,
        search_id: s,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        message_id: r,
        guild_id: n,
        channel_id: a,
        page_results: i,
        total_results: c,
        page: u,
        limit: d,
        offset: h,
        index_num: E,
        search_query_length: S(g),
        search_query_content_length: A(p),
    });
}
function p(e) {
    let { searchContext: t, searchRequestAnalyticsId: s, mode: r } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_SORT_CHANGED, {
        search_id: s,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        search_type: t.type,
        new_sort_type: r,
    });
}
function y(e) {
    let { searchContext: t, searchRequestAnalyticsId: s, newPageIndex: r } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_PAGE_CHANGED, {
        search_id: s,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        search_type: t.type,
        new_page_index: r,
    });
}
function R(e) {
    let { searchContext: t, searchRequestAnalyticsId: s, searchQueryString: r, searchQuery: a } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_RESULT_EMPTY, {
        search_id: s,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        search_type: t.type,
        search_query_length: S(r),
        search_query_content_length: A(a),
    });
}
function T(e) {
    let { searchContext: t } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_INPUT_CLEARED, {
        search_id: (0, h.l)(t),
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        search_type: t.type,
    });
}
function f(e) {
    let t,
        s,
        r,
        a,
        l,
        E,
        g,
        p,
        y,
        R,
        { searchContext: T, query: f, queryString: I, searchQuerySource: w } = e,
        m = null != I ? (0, u._o)(I) : [],
        C = _.A.getQueryId(T);
    n.Ay.trackWithMetadata(o.HAw.MESSAGES_SEARCH_STARTED, {
        is_favorites_server: (0, i.ai)(c.A.getGuildId()),
        search_id: (0, h.l)(T),
        search_session_id: _.A.getSessionId(T),
        search_query_id: C,
        search_type: T.type,
        search_query_length: S(I),
        search_query_content_length: A(f),
        ...{
            search_query_content_char_count: (t = m
                .filter((e) => e.type === d.dL)
                .map((e) => e.getFullMatch())
                .join(" ")
                .trim()
                .split(/\s+/)
                .filter((e) => e.length > 0)).reduce((e, t) => e + Array.from(t).length, 0),
            search_query_content_word_count: t.length,
        },
        sort_type: (0, u.XC)(f),
        ...((s = 0),
        (r = 0),
        (a = 0),
        (l = 0),
        (E = 0),
        (g = 0),
        (p = 0),
        (y = 0),
        (R = 0),
        m.forEach((e) => {
            e.type === o.LWr.ANSWER_IN
                ? s++
                : e.type === o.LWr.ANSWER_USERNAME_FROM
                  ? r++
                  : e.type === o.LWr.ANSWER_USERNAME_MENTIONS
                    ? a++
                    : e.type === o.LWr.ANSWER_HAS
                      ? l++
                      : e.type === o.LWr.ANSWER_BEFORE
                        ? E++
                        : e.type === o.LWr.ANSWER_ON
                          ? g++
                          : e.type === o.LWr.ANSWER_AFTER
                            ? p++
                            : e.type === o.LWr.ANSWER_PINNED
                              ? y++
                              : e.type === o.LWr.ANSWER_AUTHOR_TYPE && R++;
        }),
        {
            filter_in_count: s,
            filter_from_count: r,
            filter_mentions_count: a,
            filter_has_count: l,
            filter_before_count: E,
            filter_during_count: g,
            filter_after_count: p,
            filter_pinned_count: y,
            filter_author_type_count: R,
        }),
        search_query_source: w,
    });
}
function I(e) {
    let { searchContext: t } = e;
    _.A.enqueueEvent(t, () => {
        n.Ay.trackWithMetadata(o.HAw.SEARCH_MESSAGES_CHANNEL_PREFILL, {
            search_type: t.type,
            search_id: (0, h.l)(t),
            search_session_id: _.A.getSessionId(t),
        });
    });
}
new a.A("SearchTracking");
let w = new Map([
        [o.LWr.ANSWER_IN, "in"],
        [o.LWr.FILTER_IN, "in"],
        [o.LWr.ANSWER_USERNAME_FROM, "from"],
        [o.LWr.FILTER_FROM, "from"],
        [o.LWr.ANSWER_USERNAME_MENTIONS, "mentions"],
        [o.LWr.FILTER_MENTIONS, "mentions"],
        [o.LWr.ANSWER_HAS, "has"],
        [o.LWr.FILTER_HAS, "has"],
        [o.LWr.ANSWER_BEFORE, "before"],
        [o.LWr.FILTER_BEFORE, "before"],
        [o.LWr.ANSWER_ON, "during"],
        [o.LWr.FILTER_ON, "during"],
        [o.LWr.ANSWER_AFTER, "after"],
        [o.LWr.FILTER_AFTER, "after"],
        [o.LWr.ANSWER_PINNED, "pinned"],
        [o.LWr.FILTER_PINNED, "pinned"],
    ]),
    m = new Map([
        [o.x2k.HISTORY, "history"],
        [o.x2k.DATES, "dates"],
    ]);
function C(e) {
    let { searchContext: t, searchHistoryIndex: s, searchHistoryTotalResults: r } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_HISTORY_CLICKED, {
        search_id: (0, h.l)(t),
        search_type: t.type,
        search_session_id: _.A.getSessionId(t),
        search_history_index: s,
        search_history_total_results: r,
    });
}
function H(e) {
    let {
        searchContext: t,
        searchQuery: s,
        searchQueryString: r,
        searchAutocompleteResultIndex: a,
        searchAutocompleteTotalResults: i,
        searchTokenType: c,
        searchAutocompleteGroup: l,
        isSearchFilterPrefix: u,
        isSearchFilterAnswer: d,
        isSearchFilterComplete: E,
        isInFilterForSelectedChannel: g,
        searchAutocompleteSelectAction: p,
    } = e;
    o.x2k.HISTORY;
    let y = w.get(l) ?? m.get(l),
        R = null != c ? w.get(c) : null;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_MESSAGES_AUTOCOMPLETE_CLICKED, {
        search_id: (0, h.l)(t),
        search_type: t.type,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        search_query_length: S(r),
        search_query_content_length: A(s),
        search_autocomplete_result_index: a,
        search_autocomplete_total_results: i,
        search_autocomplete_group: y,
        search_autocomplete_filter_type: R,
        is_search_filter_prefix: u,
        is_search_filter_answer: d,
        is_search_filter_complete: E,
        is_in_filter_for_selected_channel: g,
        search_autocomplete_select_action: p,
    });
}
function M(e) {
    let { searchContext: t, searchAutocompleteSelectAction: s } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_MESSAGES_SELECTED_CHANNEL_FILTER_CLICKED, {
        search_id: (0, h.l)(t),
        search_type: t.type,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
        search_autocomplete_select_action: s,
    });
}
var b = (((r = {}).SEARCH_HEADER = "search_header"), (r.USER_SETTINGS = "user_settings"), r);
function L(e) {
    let { searchContext: t, prevIsCrossDMSettingEnabled: s, isCrossDMSettingEnabled: r, location: a } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_CROSS_DM_SETTING_UPDATE, {
        search_id: null != t ? (0, h.l)(t) : null,
        search_type: t?.type,
        search_session_id: null != t ? _.A.getSessionId(t) : null,
        search_query_id: null != t ? _.A.getQueryId(t) : null,
        prev_is_cross_dm_setting_enabled: s,
        is_cross_dm_setting_enabled: r,
        setting_location: a,
    });
}
function N(e) {
    let { searchContext: t } = e;
    n.Ay.trackWithMetadata(o.HAw.SEARCH_FILTERS_MODAL_OPENED, {
        search_id: (0, h.l)(t),
        search_type: t.type,
        search_session_id: _.A.getSessionId(t),
        search_query_id: _.A.getQueryId(t),
    });
}
