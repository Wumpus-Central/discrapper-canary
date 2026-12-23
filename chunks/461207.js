n.d(t, { A: () => v });
var i = n(855986),
    r = n(73153),
    a = n(432005),
    s = n(46653),
    l = n(734057),
    o = n(994500),
    d = n(287809);
n(321073);
var u = n(815807);
function c(e) {
    let t = o.A.isBlockedForMessage(e),
        n = o.A.isIgnoredForMessage(e);
    return e.blocked === t && e.ignored === n ? null : e.set("blocked", t).set("ignored", n);
}
var _ = n(435558);
let E = new Map(),
    f = new Map(),
    A = new Map(),
    h = new Map();
function I(e, t) {
    for (let n of new Set([...t.conversation.messageIds, ...t.messageByMessageId.keys()])) {
        let t = f.get(n);
        (t?.delete(e), t?.size === 0 && f.delete(n));
    }
}
function p(e, t) {
    for (let n of new Set([...t.conversation.messageIds, ...t.messageByMessageId.keys()])) {
        let t = f.get(n);
        (null == t && ((t = new Set()), f.set(n, t)), t.add(e));
    }
}
function m(e) {
    for (let t of f.get(e) ?? []) {
        let n = E.get(t)?.messageByMessageId.get(e);
        if (null != n) return n;
    }
    return null;
}
function g(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [];
    if (!n && e.fullyHydrated) return !1;
    let r = e.conversation.id;
    return (
        I(r, e),
        e.messageByMessageId.clear(),
        !(function (e) {
            let {
                meta: t,
                messages: n,
                fullyHydrated: i,
                messageReferences: r = [],
                upsertMessage: s,
                upsertReference: l,
            } = e;
            if (!i && t.fullyHydrated) return;
            let o = [];
            for (let e of n) o.push(s((0, a.rh)(e)));
            for (let e of ((t.hydratedMessages = o), (t.fullyHydrated = i), r)) l((0, a.rh)(e));
        })({
            meta: e,
            messages: t,
            fullyHydrated: n,
            messageReferences: i,
            upsertMessage: (t) => {
                let i = n ? t : (m(t.id) ?? t);
                return (n && N(t.id, () => t), e.messageByMessageId.set(t.id, i), i);
            },
            upsertReference: (t) => {
                e.messageByMessageId.has(t.id) || e.messageByMessageId.set(t.id, m(t.id) ?? t);
            },
        }),
        p(r, e),
        !0
    );
}
function T(e) {
    let t,
        n,
        i = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        r =
            ((n =
                null != (t = e.summary_map?.entries.find((e) => "TOPIC_EXTRACTION_SUMMARY" === e.summary_type))
                    ? (function (e) {
                          try {
                              let t = JSON.parse(e);
                              if ("string" == typeof t?.title && "string" == typeof t?.brief_summary)
                                  return {
                                      title: (0, _.upperFirst)(t.title),
                                      brief_summary: t.brief_summary,
                                      key_points: Array.isArray(t.key_points)
                                          ? t.key_points.map((e) => e?.text).filter((e) => "string" == typeof e)
                                          : [],
                                  };
                              return null;
                          } catch {
                              return null;
                          }
                      })(t.content_json)
                    : null),
            n?.title == null || "" === n.title
                ? null
                : {
                      id: e.id,
                      title: n.title,
                      briefSummary: n.brief_summary ?? null,
                      keyPoints: n.key_points,
                      channelId: e.channel_id,
                      guildId: e.guild_id,
                      messageIds: e.message_ids,
                      userIds: e.user_ids,
                      startMessageId: e.start_message_id,
                      endMessageId: e.end_message_id,
                      messageCount: e.message_count,
                      userCount: e.user_count,
                      keywords: e.keywords ?? [],
                      summaryMap:
                          null != e.summary_map
                              ? {
                                    entries: e.summary_map.entries.map((e) => ({
                                        summaryType: e.summary_type,
                                        contentJson: e.content_json,
                                    })),
                                }
                              : null,
                      engagement: e.engagement,
                      substance: e.substance,
                      dynamics: e.dynamics,
                  });
    if (null == r) return !1;
    let a = E.get(r.id);
    return (
        null != a
            ? (I(r.id, a), (a.conversation = r))
            : ((a = { conversation: r, hydratedMessages: null, fullyHydrated: !1, messageByMessageId: new Map() }),
              E.set(r.id, a)),
        p(r.id, a),
        null != e.messages && g(a, e.messages, i),
        !0
    );
}
function S(e, t, n) {
    let i = h.get(e);
    return i?.get(t) === n && (i.delete(t), 0 === i.size && h.delete(e), !0);
}
function N(e, t) {
    let n = m(e);
    if (null == n) return !1;
    let i = t(n);
    if (null == i) return !1;
    for (let t of f.get(e) ?? []) {
        let n = E.get(t);
        null != n &&
            n.messageByMessageId.has(e) &&
            (n.messageByMessageId.set(e, i),
            (function (e, t, n) {
                if (e?.hydratedMessages == null) return;
                let i = e.hydratedMessages.findIndex((e) => e.id === t);
                if (-1 === i) return;
                let r = e.hydratedMessages.slice();
                ((r[i] = n), (e.hydratedMessages = r));
            })(n, e, i));
    }
    return !0;
}
function C(e) {
    return N(e.messageId, (t) =>
        (function (e, t) {
            if (!(0, u.vp)(e)) return null;
            let n = s.default.getId() === e.userId;
            return "MESSAGE_REACTION_ADD" === e.type
                ? t.addReaction(e.emoji, n, { colors: e.colors, reactionType: e.reactionType })
                : t.removeReaction(e.emoji, n, e.reactionType);
        })(e, t),
    );
}
function O() {
    let e = !1;
    for (let t of f.keys()) N(t, c) && (e = !0);
    return e;
}
function R(e) {
    let t = f.get(e);
    if (null == t) return !1;
    for (let n of t) {
        let t = E.get(n);
        null != t &&
            (!(function (e, t) {
                e?.hydratedMessages != null && (e.hydratedMessages = e.hydratedMessages.filter((e) => e.id !== t));
            })(t, e),
            t.messageByMessageId.delete(e));
    }
    return f.delete(e);
}
function y(e) {
    let t = E.get(e);
    null != t && I(e, t);
    let n = E.delete(e),
        i = A.delete(e),
        r = h.delete(e);
    return n || i || r;
}
function L(e) {
    let t = !1;
    for (let [n, { conversation: i }] of E) e(i.channelId, i.guildId) && y(n) && (t = !0);
    for (let [n, i] of A) e(i.channelId, i.guildId) && y(n) && (t = !0);
    return t;
}
function b() {
    (E.clear(), f.clear(), A.clear(), h.clear());
}
class D extends i.Ay.Store {
    static displayName = "ConversationStore";
    initialize() {
        this.waitFor(s.default, l.A, o.A, d.default);
    }
    getConversation(e) {
        return null != e ? (E.get(e)?.conversation ?? null) : null;
    }
    getHydratedMessages(e) {
        return null != e ? (E.get(e)?.hydratedMessages ?? null) : null;
    }
    getMessage(e) {
        return m(e);
    }
    getConversationForMessage(e, t) {
        for (let n of f.get(t) ?? []) {
            let i = E.get(n)?.conversation;
            if (i?.channelId === e && i.messageIds.includes(t)) return n;
        }
        return null;
    }
    isFullyHydrated(e) {
        return null != e && E.get(e)?.fullyHydrated === !0;
    }
    getRecordRequestId(e) {
        return A.get(e)?.requestId ?? null;
    }
    getHydrationRequestId(e, t) {
        return h.get(e)?.get(t ? "full" : "preview") ?? null;
    }
    isConversationFetchPending(e, t) {
        if (null == e) return !1;
        let n = h.get(e);
        return !0 === t ? n?.has("full") === !0 : null != n;
    }
    retainWhere(e) {
        let t = !1;
        for (let n of new Set([...E.keys(), ...A.keys()])) !e(n) && y(n) && (t = !0);
        t && this.emitChange();
    }
}
let v = new D(r.h, {
    CHANNEL_CONVERSATIONS_FETCH_SUCCESS: function (e) {
        let { rawConversations: t, fullyHydrated: n } = e,
            i = !1;
        for (let e of t) T(e, n) && (i = !0);
        return i;
    },
    CONVERSATION_FETCH_START: function (e) {
        let { conversationId: t, channelId: n, requestId: i } = e;
        A.set(t, { requestId: i, channelId: n, guildId: l.A.getChannel(n)?.guild_id ?? null });
    },
    CONVERSATION_FETCH_SUCCESS: function (e) {
        let { rawConversation: t, requestId: n } = e;
        if (A.get(t.id)?.requestId !== n) return !1;
        (A.delete(t.id), T(t));
    },
    CONVERSATION_FETCH_FAILURE: function (e) {
        let { conversationId: t, requestId: n } = e;
        return A.get(t)?.requestId === n && A.delete(t);
    },
    CONVERSATION_MESSAGES_FETCH_START: function (e) {
        let { conversationId: t, full: n, requestId: i } = e;
        if (!E.has(t)) return !1;
        let r = h.get(t);
        (null == r && ((r = new Map()), h.set(t, r)), r.set(n ? "full" : "preview", i));
    },
    CONVERSATION_MESSAGES_FETCH_SUCCESS: function (e) {
        let { conversationId: t, messages: n, messageReferences: i, fullyHydrated: r, requestId: a } = e;
        if (!S(t, r ? "full" : "preview", a)) return !1;
        let s = E.get(t);
        null != s && g(s, n, r, i);
    },
    CONVERSATION_MESSAGES_FETCH_FAILURE: function (e) {
        let { conversationId: t, full: n, requestId: i } = e;
        return S(t, n ? "full" : "preview", i);
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e;
        return L((e) => e === t.id);
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        return (!("unavailable" in t) || !0 !== t.unavailable) && L((e, n) => n === t.id);
    },
    MESSAGE_UPDATE: function (e) {
        let { message: t } = e;
        return null != t.id && N(t.id, (e) => (0, a.IU)(e, t));
    },
    MESSAGE_REACTION_ADD: C,
    MESSAGE_REACTION_REMOVE: C,
    MESSAGE_REACTION_ADD_MANY: function (e) {
        let { messageId: t, reactions: n } = e;
        return N(t, (e) => e.addReactionBatch(n, s.default.getId()));
    },
    MESSAGE_REACTION_REMOVE_ALL: function (e) {
        let { messageId: t } = e;
        return N(t, (e) => e.set("reactions", []));
    },
    MESSAGE_REACTION_REMOVE_EMOJI: function (e) {
        let { messageId: t, emoji: n } = e;
        return N(t, (e) => e.removeReactionsForEmoji(n));
    },
    MESSAGE_DELETE: function (e) {
        let { id: t } = e;
        return R(t);
    },
    MESSAGE_DELETE_BULK: function (e) {
        let { ids: t } = e,
            n = !1;
        for (let e of t) R(e) && (n = !0);
        return n;
    },
    RELATIONSHIP_ADD: O,
    RELATIONSHIP_UPDATE: O,
    RELATIONSHIP_REMOVE: O,
    CONNECTION_OPEN: b,
    LOGOUT: b,
});
