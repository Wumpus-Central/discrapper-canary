s.d(t, {
    vy: () => b,
    _k: () => L,
    TJ: () => N,
    oR: () => C,
    iK: () => f,
    Tf: () => w,
    rE: () => M,
    kc: () => H,
    oK: () => R,
    kq: () => y,
    i4: () => g,
    L6: () => p,
    H9: () => E,
    fd: () => T,
});
var r,
    a = s(149468),
    i = s(626584),
    n = s(5180),
    l = s(967198),
    c = s(129230),
    u = s(822382),
    d = s(844902),
    h = s(652215),
    o = s(988665),
    _ = s(963144);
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
        isError: i,
        limit: n,
        offset: l,
        page: c,
        totalResults: u,
        pageResults: o,
        isIndexing: _,
        pageNumMessages: E,
        pageNumLinks: g,
        pageNumEmbeds: p,
        pageNumAttachments: y,
        searchQueryString: R,
        searchQuery: f,
    } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_RESULT_VIEWED, {
        search_type: t.type,
        search_id: s,
        prev_search_id: r,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        is_error: i,
        limit: n,
        offset: l,
        page: c,
        total_results: u,
        page_results: o,
        is_indexing: _,
        page_num_messages: E,
        page_num_links: g,
        page_num_embeds: p,
        page_num_attach: y,
        search_query_length: S(R),
        search_query_content_length: A(f),
    });
}
function g(e) {
    let {
        searchContext: t,
        searchRequestAnalyticsId: s,
        messageId: r,
        guildId: a,
        channelId: i,
        pageResults: n,
        totalResults: l,
        page: u,
        limit: o,
        offset: _,
        index: E,
        searchQueryString: g,
        searchQuery: p,
    } = e;
    c.default.track(h.HAw.SEARCH_RESULT_SELECTED, {
        search_type: t.type,
        search_id: s,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        message_id: r,
        guild_id: a,
        channel_id: i,
        page_results: n,
        total_results: l,
        page: u,
        limit: o,
        offset: _,
        index_num: E,
        search_query_length: S(g),
        search_query_content_length: A(p),
    });
}
function p(e) {
    let { searchContext: t, searchRequestAnalyticsId: s, mode: r } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_RESULT_SORT_CHANGED, {
        search_id: s,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        search_type: t.type,
        new_sort_type: r,
    });
}
function y(e) {
    let { searchContext: t, searchRequestAnalyticsId: s, newPageIndex: r } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_RESULT_PAGE_CHANGED, {
        search_id: s,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        search_type: t.type,
        new_page_index: r,
    });
}
function R(e) {
    let { searchContext: t, searchRequestAnalyticsId: s, searchQueryString: r, searchQuery: i } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_RESULT_EMPTY, {
        search_id: s,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        search_type: t.type,
        search_query_length: S(r),
        search_query_content_length: A(i),
    });
}
function f(e) {
    let { searchContext: t } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_INPUT_CLEARED, {
        search_id: (0, _.l)(t),
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        search_type: t.type,
    });
}
function T(e) {
    let t,
        s,
        r,
        i,
        c,
        E,
        g,
        p,
        y,
        R,
        { searchContext: f, query: T, queryString: w, searchQuerySource: I } = e,
        m = null != w ? (0, u._o)(w) : [],
        C = d.A.getQueryId(f);
    a.Ay.trackWithMetadata(h.HAw.MESSAGES_SEARCH_STARTED, {
        is_favorites_server: (0, n.ai)(l.A.getGuildId()),
        search_id: (0, _.l)(f),
        search_session_id: d.A.getSessionId(f),
        search_query_id: C,
        search_type: f.type,
        search_query_length: S(w),
        search_query_content_length: A(T),
        ...{
            search_query_content_char_count: (t = m
                .filter((e) => e.type === o.dL)
                .map((e) => e.getFullMatch())
                .join(" ")
                .trim()
                .split(/\s+/)
                .filter((e) => e.length > 0)).reduce((e, t) => e + Array.from(t).length, 0),
            search_query_content_word_count: t.length,
        },
        sort_type: (0, u.XC)(T),
        ...((s = 0),
        (r = 0),
        (i = 0),
        (c = 0),
        (E = 0),
        (g = 0),
        (p = 0),
        (y = 0),
        (R = 0),
        m.forEach((e) => {
            e.type === h.LWr.ANSWER_IN
                ? s++
                : e.type === h.LWr.ANSWER_USERNAME_FROM
                  ? r++
                  : e.type === h.LWr.ANSWER_USERNAME_MENTIONS
                    ? i++
                    : e.type === h.LWr.ANSWER_HAS
                      ? c++
                      : e.type === h.LWr.ANSWER_BEFORE
                        ? E++
                        : e.type === h.LWr.ANSWER_ON
                          ? g++
                          : e.type === h.LWr.ANSWER_AFTER
                            ? p++
                            : e.type === h.LWr.ANSWER_PINNED
                              ? y++
                              : e.type === h.LWr.ANSWER_AUTHOR_TYPE && R++;
        }),
        {
            filter_in_count: s,
            filter_from_count: r,
            filter_mentions_count: i,
            filter_has_count: c,
            filter_before_count: E,
            filter_during_count: g,
            filter_after_count: p,
            filter_pinned_count: y,
            filter_author_type_count: R,
        }),
        search_query_source: I,
    });
}
function w(e) {
    let { searchContext: t } = e;
    d.A.enqueueEvent(t, () => {
        a.Ay.trackWithMetadata(h.HAw.SEARCH_MESSAGES_CHANNEL_PREFILL, {
            search_type: t.type,
            search_id: (0, _.l)(t),
            search_session_id: d.A.getSessionId(t),
        });
    });
}
new i.A("SearchTracking");
let I = new Map([
        [h.LWr.ANSWER_IN, "in"],
        [h.LWr.FILTER_IN, "in"],
        [h.LWr.ANSWER_USERNAME_FROM, "from"],
        [h.LWr.FILTER_FROM, "from"],
        [h.LWr.ANSWER_USERNAME_MENTIONS, "mentions"],
        [h.LWr.FILTER_MENTIONS, "mentions"],
        [h.LWr.ANSWER_HAS, "has"],
        [h.LWr.FILTER_HAS, "has"],
        [h.LWr.ANSWER_BEFORE, "before"],
        [h.LWr.FILTER_BEFORE, "before"],
        [h.LWr.ANSWER_ON, "during"],
        [h.LWr.FILTER_ON, "during"],
        [h.LWr.ANSWER_AFTER, "after"],
        [h.LWr.FILTER_AFTER, "after"],
        [h.LWr.ANSWER_PINNED, "pinned"],
        [h.LWr.FILTER_PINNED, "pinned"],
    ]),
    m = new Map([
        [h.x2k.HISTORY, "history"],
        [h.x2k.DATES, "dates"],
    ]);
function C(e) {
    let { searchContext: t, searchHistoryIndex: s, searchHistoryTotalResults: r } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_HISTORY_CLICKED, {
        search_id: (0, _.l)(t),
        search_type: t.type,
        search_session_id: d.A.getSessionId(t),
        search_history_index: s,
        search_history_total_results: r,
    });
}
function H(e) {
    let {
        searchContext: t,
        searchQuery: s,
        searchQueryString: r,
        searchAutocompleteResultIndex: i,
        searchAutocompleteTotalResults: n,
        searchTokenType: l,
        searchAutocompleteGroup: c,
        isSearchFilterPrefix: u,
        isSearchFilterAnswer: o,
        isSearchFilterComplete: E,
        isInFilterForSelectedChannel: g,
        searchAutocompleteSelectAction: p,
    } = e;
    h.x2k.HISTORY;
    let y = I.get(c) ?? m.get(c),
        R = null != l ? I.get(l) : null;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_MESSAGES_AUTOCOMPLETE_CLICKED, {
        search_id: (0, _.l)(t),
        search_type: t.type,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        search_query_length: S(r),
        search_query_content_length: A(s),
        search_autocomplete_result_index: i,
        search_autocomplete_total_results: n,
        search_autocomplete_group: y,
        search_autocomplete_filter_type: R,
        is_search_filter_prefix: u,
        is_search_filter_answer: o,
        is_search_filter_complete: E,
        is_in_filter_for_selected_channel: g,
        search_autocomplete_select_action: p,
    });
}
function M(e) {
    let { searchContext: t, searchAutocompleteSelectAction: s } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_MESSAGES_SELECTED_CHANNEL_FILTER_CLICKED, {
        search_id: (0, _.l)(t),
        search_type: t.type,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
        search_autocomplete_select_action: s,
    });
}
var b = (((r = {}).SEARCH_HEADER = "search_header"), (r.USER_SETTINGS = "user_settings"), r);
function L(e) {
    let { searchContext: t, prevIsCrossDMSettingEnabled: s, isCrossDMSettingEnabled: r, location: i } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_CROSS_DM_SETTING_UPDATE, {
        search_id: null != t ? (0, _.l)(t) : null,
        search_type: t?.type,
        search_session_id: null != t ? d.A.getSessionId(t) : null,
        search_query_id: null != t ? d.A.getQueryId(t) : null,
        prev_is_cross_dm_setting_enabled: s,
        is_cross_dm_setting_enabled: r,
        setting_location: i,
    });
}
function N(e) {
    let { searchContext: t } = e;
    a.Ay.trackWithMetadata(h.HAw.SEARCH_FILTERS_MODAL_OPENED, {
        search_id: (0, _.l)(t),
        search_type: t.type,
        search_session_id: d.A.getSessionId(t),
        search_query_id: d.A.getQueryId(t),
    });
}
