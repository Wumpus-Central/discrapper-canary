var i = n(635377),
    r = n.n(i),
    a = n(73153),
    s = n(734057),
    l = n(309010),
    o = n(403362),
    d = n(661191),
    c = n(501503),
    u = n(461207),
    _ = n(120570),
    E = n(575279);
let A = new (r())({ max: 10, dispose: I }),
    f = new Map();
function h(e) {
    let { channelId: t, requestKey: n, requestId: i } = e,
        r = f.get(t);
    return r?.requests.get(n) === i && (r.requests.delete(n), 0 === r.requests.size && f.delete(t), !0);
}
function I(e) {
    return f.delete(e);
}
function p(e) {
    let t = A.has(e);
    A.del(e);
    let n = I(e);
    return t || n;
}
class m extends c.A {
    static displayName = "ChannelConversationsStore";
    initialize() {
        this.waitFor(s.A, l.Ay, u.A, _.A);
    }
    hasChannelData(e) {
        return A.has(e);
    }
    getConversationIds(e) {
        return A.peek(e)?.conversationIds ?? null;
    }
    getRetainedConversationIds() {
        return A.values().flatMap((e) => e.conversationIds);
    }
    hasConversation(e, t) {
        return A.peek(e)?.conversationIds.includes(t) === !0;
    }
    getEdgeMarker(e, t) {
        let n = A.peek(e);
        return null == n ? null : "before" === t ? n.reachedOldest : n.reachedNewest;
    }
    isPendingFetch(e) {
        return f.has(e);
    }
    isListFetchPending(e, t, n) {
        let i = f.get(e)?.requests.get(t);
        return null != i && (null == n || i === n);
    }
    getConversationColor(e, t) {
        let n = A.peek(e);
        if (null == n) return null;
        let i = n.conversationIds.indexOf(t);
        return -1 === i ? null : E.J9[i % E.J9.length];
    }
    getConversationFeedbackRating(e, t) {
        return A.peek(e)?.recentFeedbackRatingsByConversationId.get(t) ?? null;
    }
}
let g = new m(a.h, {
    CHANNEL_CONVERSATIONS_FETCH_START: function (e) {
        let { channelId: t, guildId: n, requestKey: i, requestId: r, isJump: a } = e;
        a && f.delete(t);
        let s = f.get(t);
        (null == s && ((s = { guildId: n, requests: new Map() }), f.set(t, s)), s.requests.set(i, r));
    },
    CHANNEL_CONVERSATIONS_FETCH_SUCCESS: function (e) {
        var t;
        let { channelId: n, rawConversations: i, requestId: a, direction: l, anchor: c, isJump: E, requestKey: f } = e;
        if (!h({ type: "CHANNEL_CONVERSATIONS_FETCH_FAILURE", channelId: n, requestKey: f, requestId: a })) return !1;
        let I = i.map((e) => u.A.getConversation(e.id)).filter(o.Vq),
            p = A.peek(n),
            m = ((t = n), (A.peek(t)?.conversationIds ?? []).map((e) => u.A.getConversation(e)).filter(o.Vq)),
            g = _.A.getSelectedConversationId(n),
            T = E ? m.filter((e) => e.id === g) : m,
            S = E ? null : (p?.reachedOldest ?? null),
            N = E ? null : (p?.reachedNewest ?? null),
            C = new Set(T.map((e) => e.id));
        if (
            (I.some((e) => !C.has(e.id)) ||
                null == c ||
                ("before" === l ? (S = Date.now()) : "after" === l && (N = Date.now())),
            "before" === l && null == c && (N = Date.now()),
            (I = (function (e, t) {
                let n = new Map();
                for (let t of e) n.set(t.id, t);
                for (let e of t) n.set(e.id, e);
                let i = Array.from(n.values());
                return (i.sort((e, t) => d.default.compare(e.startMessageId, t.startMessageId)), i);
            })(T, I)).length > 50)
        )
            if ("after" === l) ((I = I.slice(I.length - 50)), (S = null));
            else if ("before" === l) ((I = I.slice(0, 50)), (N = null));
            else {
                let e = (function (e, t) {
                    if (null == t) return 0;
                    let n = e.findIndex((e) => d.default.compare(e.startMessageId, t) >= 0);
                    return (-1 === n && (n = e.length), Math.max(0, Math.min(n - 25, e.length - 50)));
                })(I, c);
                (e > 0 && (S = null), e + 50 < I.length && (N = null), (I = I.slice(e, e + 50)));
            }
        let O = {
            guildId: p?.guildId ?? I[0]?.guildId ?? s.A.getChannel(n)?.guild_id ?? null,
            conversationIds: I.map((e) => e.id),
            recentFeedbackRatingsByConversationId: p?.recentFeedbackRatingsByConversationId ?? new (r())({ max: 10 }),
            reachedOldest: S,
            reachedNewest: N,
        };
        return (null != p ? Object.assign(p, O) : A.set(n, O), !0);
    },
    CHANNEL_CONVERSATIONS_FETCH_FAILURE: function (e) {
        return h(e);
    },
    CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        return (null != t && A.has(t) && A.get(t), !1);
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e;
        return p(t.id);
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        if ("unavailable" in t && !0 === t.unavailable) return !1;
        let n = !1;
        for (let e of A.keys()) A.peek(e)?.guildId === t.id && p(e) && (n = !0);
        for (let [e, i] of f) i.guildId === t.id && p(e) && (n = !0);
        return n;
    },
    LOAD_MESSAGES_SUCCESS: function (e) {
        let { channelId: t, jump: n } = e;
        if (null == n || l.Ay.getChannelId() !== t) return !1;
        let i = A.peek(t);
        return null != i && ((i.reachedOldest = null), (i.reachedNewest = null), !0);
    },
    SET_CONVERSATION_FEEDBACK_RATING: function (e) {
        let { channelId: t, conversationId: n, rating: i } = e,
            r = A.peek(t);
        return null != r && (r.recentFeedbackRatingsByConversationId.set(n, i), !0);
    },
    LOGOUT: function () {
        (A.reset(), f.clear());
    },
});
n.d(t, {}, { A: g });
