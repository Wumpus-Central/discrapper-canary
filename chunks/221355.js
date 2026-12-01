var r = s(620632),
    n = s(73153),
    a = s(432005),
    i = s(994500),
    c = s(809291),
    l = s(705912),
    u = s(743175),
    d = s(160963),
    _ = s(583231),
    o = s(911605),
    h = s(386649),
    S = s(163839),
    E = s(652215);
s.d(
    t,
    {},
    {
        $: async function (e) {
            let { searchContext: t, searchQueryString: s, SearchSessionAnalyticsManager: A } = e,
                g = (0, _.qi)(t, s);
            if (null == g || !(0, l.Qc)(g.guildId, "fetch_answer")) return;
            let { queryText: p, guildId: y, channelIds: R, requestKey: T } = g;
            if (0 === p.length) return;
            h.A.hasSuggestions(g) || (0, o.E)(g, A);
            let f = u.A.getStatus(y, T);
            if (null != f && f !== d.o.ERROR) return;
            let I = performance.now(),
                w = c.A.getContextualProperties(g, A);
            n.h.dispatch({ type: "SMART_SEARCH_FETCH_START", smartSearchQuery: g });
            try {
                let e = await r.Bo.post({
                        url: E.Rsh.SMART_SEARCH(y),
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
                            message: (0, a.rh)(e.message),
                        }))
                        .filter((e) => !i.A.isBlockedOrIgnoredForMessage(e.message)),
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
                (n.h.dispatch({
                    type: "SMART_SEARCH_FETCH_SUCCESS",
                    smartSearchQuery: g,
                    smartSearchStatus: s,
                    answerText: e.body.answer_text,
                    citations: t,
                    messages: e.body.message_citations.map((e) => e.message),
                }),
                    c.A.trackSmartSearchAnswerReturned({
                        smartSearchQuery: g,
                        requestId: e.body.request_id,
                        durationMs: performance.now() - I,
                        responseStatus: e.body.search_status,
                        smartSearchStatus: s,
                        answerText: e.body.answer_text,
                        citations: t,
                        contextualProperties: w,
                    }));
            } catch (r) {
                let e = r?.status,
                    t = 404 === e ? d.o.EMPTY : d.o.ERROR,
                    s = u.A.getStatus(y, T);
                (s !== d.o.LOADED &&
                    s !== d.o.EMPTY &&
                    s !== d.o.NOT_QUALIFIED &&
                    n.h.dispatch({ type: "SMART_SEARCH_FETCH_FAILURE", smartSearchQuery: g, status: t }),
                    c.A.trackSmartSearchAnswerReturned({
                        smartSearchQuery: g,
                        requestId: null,
                        durationMs: performance.now() - I,
                        responseStatus: 404 === e ? "no_results" : "error",
                        smartSearchStatus: t,
                        answerText: "",
                        citations: [],
                        contextualProperties: w,
                    }));
            }
        },
        X: function (e) {
            let { smartSearchQuery: t, hasPositiveFeedback: s, SearchSessionAnalyticsManager: r } = e;
            (n.h.dispatch({ type: "SMART_SEARCH_SET_RESULT_FEEDBACK", smartSearchQuery: t, hasPositiveFeedback: s }),
                c.A.trackSmartSearchFeedbackGiven({ smartSearchQuery: t, hasPositiveFeedback: s }, r));
        },
    },
);
