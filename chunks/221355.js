var r = s(620632),
    a = s(73153),
    i = s(432005),
    n = s(994500),
    l = s(809291),
    c = s(705912),
    u = s(743175),
    d = s(160963),
    h = s(583231),
    o = s(911605),
    _ = s(386649),
    S = s(163839),
    A = s(652215);
s.d(
    t,
    {},
    {
        $: async function (e) {
            let { searchContext: t, searchQueryString: s, SearchSessionAnalyticsManager: E } = e,
                g = (0, h.qi)(t, s);
            if (null == g || !(0, c.Qc)(g.guildId, "fetch_answer")) return;
            let { queryText: p, guildId: y, channelIds: R, requestKey: f } = g;
            if (0 === p.length) return;
            _.A.hasSuggestions(g) || (0, o.E)(g, E);
            let T = u.A.getStatus(y, f);
            if (null != T && T !== d.o.ERROR) return;
            let w = performance.now(),
                I = l.A.getContextualProperties(g, E);
            a.h.dispatch({ type: "SMART_SEARCH_FETCH_START", smartSearchQuery: g });
            try {
                let e = await r.Bo.post({
                        url: A.Rsh.SMART_SEARCH(y),
                        body: { query_text: p, channel_ids: R },
                        oldFormErrors: !0,
                        rejectWithError: !0,
                        failImmediatelyWhenRateLimited: !0,
                        timeout: S.I0,
                    }),
                    t = e.body.message_citations
                        .map((e) => ({
                            sourceId: e.source_id,
                            sourceType: e.source_type,
                            guildId: e.guild_id,
                            channelId: e.channel_id,
                            messageId: e.message_id,
                            message: (0, i.rh)(e.message),
                        }))
                        .filter((e) => !n.A.isBlockedOrIgnoredForMessage(e.message)),
                    s = (function (e, t) {
                        switch (e) {
                            case "not_qualified":
                                return d.o.NOT_QUALIFIED;
                            case "no_results":
                                return d.o.EMPTY;
                            case "success":
                                return t > 0 ? d.o.LOADED : d.o.EMPTY;
                            default:
                                return d.o.ERROR;
                        }
                    })(e.body.search_status, t.length);
                (a.h.dispatch({
                    type: "SMART_SEARCH_FETCH_SUCCESS",
                    smartSearchQuery: g,
                    smartSearchStatus: s,
                    answerText: e.body.answer_text,
                    citations: t,
                    messages: e.body.message_citations.map((e) => e.message),
                }),
                    l.A.trackSmartSearchAnswerReturned({
                        smartSearchQuery: g,
                        requestId: e.body.request_id,
                        durationMs: performance.now() - w,
                        responseStatus: e.body.search_status,
                        smartSearchStatus: s,
                        answerText: e.body.answer_text,
                        citations: t,
                        contextualProperties: I,
                    }));
            } catch (r) {
                let e = r?.status,
                    t = 404 === e ? d.o.EMPTY : d.o.ERROR,
                    s = u.A.getStatus(y, f);
                (s !== d.o.LOADED &&
                    s !== d.o.EMPTY &&
                    s !== d.o.NOT_QUALIFIED &&
                    a.h.dispatch({ type: "SMART_SEARCH_FETCH_FAILURE", smartSearchQuery: g, status: t }),
                    l.A.trackSmartSearchAnswerReturned({
                        smartSearchQuery: g,
                        requestId: null,
                        durationMs: performance.now() - w,
                        responseStatus: 404 === e ? "no_results" : "error",
                        smartSearchStatus: t,
                        answerText: "",
                        citations: [],
                        contextualProperties: I,
                    }));
            }
        },
        X: function (e) {
            let { smartSearchQuery: t, hasPositiveFeedback: s, SearchSessionAnalyticsManager: r } = e;
            (a.h.dispatch({ type: "SMART_SEARCH_SET_RESULT_FEEDBACK", smartSearchQuery: t, hasPositiveFeedback: s }),
                l.A.trackSmartSearchFeedbackGiven({ smartSearchQuery: t, hasPositiveFeedback: s }, r));
        },
    },
);
