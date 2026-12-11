var r = s(158390),
    a = s(620632),
    i = s(73153),
    n = s(809291),
    l = s(705912),
    c = s(386649),
    u = s(163839),
    d = s(652215);
let h = new r.A(u.mC, u.qz, !0);
function o(e) {
    return !(!(0, l.Qc)(e.guildId, "suggested_searches") || c.A.isLoadingSuggestedSearches(e)) && !h.pending;
}
async function _(e, t) {
    let s = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
        { guildId: r, channelIds: l } = e,
        c = n.A.getContextualProperties(e, t);
    i.h.dispatch({ type: "SUGGESTED_SEARCHES_FETCH_START", scope: e });
    let u = performance.now();
    try {
        let t = await a.Bo.post({
            url: d.Rsh.SUGGESTED_SEARCHES(r),
            body: { channel_ids: l, limit: 20 },
            oldFormErrors: !0,
            rejectWithError: !0,
        });
        h.succeed();
        let o = t.body.suggestions.map((e) => ({
            suggestionId: e.suggestion_id,
            suggestedSearchText: e.suggested_search_text,
        }));
        (i.h.dispatch({
            type: "SUGGESTED_SEARCHES_FETCH_SUCCESS",
            scope: e,
            requestId: t.body.request_id,
            suggestedSearches: o,
            windowSize: s,
        }),
            n.A.trackSuggestedSearchesReturned({
                requestId: t.body.request_id,
                durationMs: performance.now() - u,
                responseStatusCode: t.status,
                suggestedSearches: o,
                contextualProperties: c,
            }));
    } catch (t) {
        (h.fail(d.tEg),
            i.h.dispatch({ type: "SUGGESTED_SEARCHES_FETCH_FAILURE", scope: e, windowSize: s }),
            n.A.trackSuggestedSearchesReturned({
                requestId: null,
                durationMs: performance.now() - u,
                responseStatusCode: t?.status ?? null,
                suggestedSearches: [],
                contextualProperties: c,
            }));
    }
}
s.d(
    t,
    {},
    {
        A: function (e, t, s) {
            c.A.isLoadingSuggestedSearches(e) ||
                (c.A.willExhaustSuggestedSearches(e, s) && o(e)
                    ? _(e, t, s)
                    : i.h.dispatch({ type: "SUGGESTED_SEARCH_ADVANCE", scope: e, windowSize: s }));
        },
        E: async function (e, t) {
            c.A.hasSuggestions(e) || (o(e) && (await _(e, t)));
        },
    },
);
