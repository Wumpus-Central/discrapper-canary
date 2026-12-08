n.d(t, {
    P7: () => O,
    WF: () => g,
    ik: () => T,
    qC: () => y,
    Rl: () => R,
    oq: () => L,
    xI: () => C,
    Eg: () => N,
    p7: () => b,
});
var i = n(517846),
    r = n(620632),
    a = n(73153),
    s = n(138399),
    l = n(669700),
    o = n(181041),
    d = n(828488),
    c = n(461207),
    u = n(727011),
    _ = n(120570),
    E = n(855986);
let A = 0;
class f extends E.Ay.DeviceSettingsStore {
    static displayName = "TopicalNavigationSurveyStore";
    static persistKey = "TopicalNavigationSurveyStore";
    initialize(e) {
        A = e?.channelsExposedCount ?? 0;
    }
    shouldTriggerOnNextExposure() {
        return A >= 2;
    }
    getState() {
        return { channelsExposedCount: A };
    }
    getUserAgnosticState() {
        return { channelsExposedCount: A };
    }
}
let h = new f(a.h, {
    TOPICAL_NAVIGATION_ENTRYPOINT_IMPRESSION: function () {
        A++;
    },
});
n(575279);
var I = n(652215);
let p = 0,
    m = new Map();
async function g(e) {
    let {
        channelId: t,
        guildId: n,
        direction: i,
        anchor: s,
        limit: l = 25,
        isJump: c,
        throwOnError: u = !1,
        hydrateMessages: _,
    } = e;
    if (!(0, d.Lc)(n, "fetch_channel_conversations")) return;
    let E = `${i}:${s}:${l}:${!0 === c}:${_?.limit ?? null}:${null != _}`;
    if (o.A.isListFetchPending(t, E)) return;
    let A = ++p;
    a.h.dispatch({
        type: "CHANNEL_CONVERSATIONS_FETCH_START",
        guildId: n,
        requestId: A,
        channelId: t,
        direction: i,
        requestKey: E,
        isJump: c ?? !1,
    });
    let f = { limit: l };
    (null != s && ("before" === i ? (f.before = s) : "after" === i ? (f.after = s) : (f.around = s)),
        null != _ && ((f.include_messages = !0), (f.message_limit = _.limit ?? void 0)));
    try {
        let e = await r.Bo.get({
            url: I.Rsh.CHANNEL_CONVERSATIONS(t),
            query: f,
            oldFormErrors: !0,
            rejectWithError: !0,
        });
        if (!o.A.isListFetchPending(t, E, A)) return;
        let n = e.body.conversations;
        return (
            a.h.dispatch({
                type: "CHANNEL_CONVERSATIONS_FETCH_SUCCESS",
                requestId: A,
                channelId: t,
                rawConversations: n,
                direction: i,
                requestKey: E,
                anchor: s,
                isJump: c ?? !1,
                fullyHydrated: !1,
            }),
            n
        );
    } catch {
        if (!o.A.isListFetchPending(t, E, A)) return;
        if (
            (a.h.dispatch({ type: "CHANNEL_CONVERSATIONS_FETCH_FAILURE", requestId: A, channelId: t, requestKey: E }),
            u)
        )
            throw Error("Failed to fetch conversations");
    }
}
function T(e, t) {
    return (a.h.dispatch({ type: "CONVERSATION_PREVIEW_OPEN", conversationId: t }), S(e, t));
}
function S(e, t) {
    if (null != c.A.getConversation(t)) return Promise.resolve();
    let n = m.get(t);
    if (null != n && c.A.getRecordRequestId(t) === n.requestId) return n.promise;
    let i = ++p;
    a.h.dispatch({ type: "CONVERSATION_FETCH_START", channelId: e, conversationId: t, requestId: i });
    let s = (async () => {
        try {
            let n = await r.Bo.get({ url: I.Rsh.CHANNEL_CONVERSATION(e, t), oldFormErrors: !0, rejectWithError: !0 });
            if (c.A.getRecordRequestId(t) !== i) return;
            a.h.dispatch({ type: "CONVERSATION_FETCH_SUCCESS", channelId: e, rawConversation: n.body, requestId: i });
        } catch {
            if (c.A.getRecordRequestId(t) !== i) return;
            a.h.dispatch({ type: "CONVERSATION_FETCH_FAILURE", conversationId: t, requestId: i });
        } finally {
            m.get(t)?.requestId === i && m.delete(t);
        }
    })();
    return (m.set(t, { requestId: i, promise: s }), s);
}
function N() {
    a.h.dispatch({ type: "CONVERSATIONS_TOGGLE_HIGHLIGHTING" });
}
function C(e, t, n) {
    let { cacheType: i, shouldJump: r = !0 } = n;
    if (
        null == t ||
        (a.h.dispatch({ type: "SET_SELECTED_CONVERSATION", channelId: e, conversationId: t }),
        (async function (e, t, n) {
            (await ("preview" === n ? T(e, t) : S(e, t)), _.A.getSelectedConversationId(e) === t && y(e, t, {}));
        })(e, t, i),
        !r)
    )
        return;
    let l = c.A.getConversation(t)?.startMessageId;
    null != l && s.A.jumpToMessage({ channelId: e, messageId: l, flash: !1 });
}
function O(e, t) {
    a.h.dispatch({ type: "CLEAR_CONVERSATION_SELECTION", channelId: e, conversationId: t });
}
function R(e) {
    a.h.dispatch({ type: "CONVERSATION_FOCUS_REQUEST", messageId: e });
}
function L(e, t, n) {
    a.h.dispatch({ type: "SET_CONVERSATION_FEEDBACK_RATING", channelId: e, conversationId: t, rating: n });
}
async function y(e, t, n) {
    let { previewLimit: i, includeMessageReferences: s, includeReactions: l } = n,
        o = null == i;
    if (
        null == c.A.getConversation(t) ||
        (o ? c.A.isFullyHydrated(t) : null != c.A.getHydratedMessages(t)) ||
        c.A.isConversationFetchPending(t, o)
    )
        return;
    let d = ++p;
    a.h.dispatch({ type: "CONVERSATION_MESSAGES_FETCH_START", requestId: d, channelId: e, conversationId: t, full: o });
    try {
        let n = await r.Bo.get({
            url: I.Rsh.CHANNEL_CONVERSATION_MESSAGES(e, t),
            query: { limit: i, include_message_references: o || s, include_reactions: o || l },
            oldFormErrors: !0,
            rejectWithError: !0,
        });
        if (c.A.getHydrationRequestId(t, o) !== d) return;
        a.h.dispatch({
            type: "CONVERSATION_MESSAGES_FETCH_SUCCESS",
            requestId: d,
            channelId: e,
            conversationId: t,
            messages: n.body.messages,
            messageReferences: n.body.reference_messages,
            fullyHydrated: o,
        });
    } catch {
        if (c.A.getHydrationRequestId(t, o) !== d) return;
        a.h.dispatch({
            type: "CONVERSATION_MESSAGES_FETCH_FAILURE",
            requestId: d,
            channelId: e,
            conversationId: t,
            full: o,
        });
    }
}
function b(e, t) {
    (u.X.trackEntrypointImpression({ channelId: e, conversationCount: t }),
        h.shouldTriggerOnNextExposure() && l.Ay.fireSurveyAction(i.w.TOPICAL_NAVIGATION_MULTIPLE_IMPRESSIONS),
        a.h.dispatch({ type: "TOPICAL_NAVIGATION_ENTRYPOINT_IMPRESSION" }));
}
