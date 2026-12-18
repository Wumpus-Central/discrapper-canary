n(321073);
var i = n(855986),
    r = n(73153),
    a = n(627784),
    s = n(432005),
    l = n(815807),
    o = n(46653),
    d = n(734057),
    c = n(994500),
    u = n(652215);
class _ {
    isIndexing = !1;
    isHistoricalIndexing = !1;
    isFetching = !1;
    analyticsId = null;
    contextualProperties = null;
    error = null;
    messages = null;
    documentsIndexed = 0;
    totalResults = null;
    messageIds = new Set();
    isInitialFetchComplete = !1;
    cursor = null;
    handleSearchStart() {
        ((this.isFetching = !0), (this.isIndexing = !1), (this.analyticsId = null), (this.error = null));
    }
    handleSearchIndexing() {
        ((this.isInitialFetchComplete = !0),
            (this.isIndexing = !0),
            (this.isHistoricalIndexing = !0),
            (this.isFetching = !1),
            (this.error = null));
    }
    handleSearchFailure(e) {
        ((this.isFetching = !1),
            (this.isIndexing = !1),
            (this.isInitialFetchComplete = !0),
            (this.isHistoricalIndexing = !1),
            (this.error = new a.LG(e)),
            (this.analyticsId = null),
            (this.documentsIndexed = 0));
    }
    handleSearchSuccess(e, t) {
        let {
            analyticsId: n,
            contextualProperties: i,
            cursor: r,
            totalResults: a,
            doingHistoricalIndex: s,
            documentsIndexed: l,
        } = e;
        ((this.analyticsId = n),
            (this.contextualProperties = i ?? null),
            (this.isFetching = !1),
            (this.isIndexing = !1),
            (this.isInitialFetchComplete = !0),
            (this.isHistoricalIndexing = s),
            (this.error = null),
            (this.documentsIndexed = l),
            (this.cursor = r));
        let o = [...(this.messages ?? [])],
            d = [];
        return (
            t.forEach((e) => {
                this.messageIds.has(e.id) || (this.messageIds.add(e.id), o.push(e), d.push(e));
            }),
            (this.messages = o),
            (this.totalResults = a),
            d
        );
    }
}
let E = new Map(),
    f = new Map(),
    A = new Map();
function h(e) {
    return E.get(e) ?? new _();
}
function I(e) {
    let t = h(e);
    return (E.set(e, t), t);
}
function p(e, t) {
    let n = f.get(e);
    if (null == n) return !1;
    let i = t(n);
    return (f.set(e, i), !0);
}
function m(e) {
    let { type: t, messageId: n, userId: i, emoji: r, channelId: a } = e;
    if (!(0, l.vp)(e)) return !1;
    let s = o.default.getId() === i,
        c = d.A.getBasicChannel(a)?.type === u.rbe.DM;
    return p(n, (n) => {
        let { reactionType: i } = e;
        return "MESSAGE_REACTION_ADD" === t
            ? n.addReaction(r, s, { colors: e.colors, reactionType: i, isDMChannel: c })
            : n.removeReaction(r, s, i);
    });
}
class g extends i.Ay.Store {
    static displayName = "SearchMessageStore";
    initialize() {
        this.waitFor(o.default, d.A, c.A);
    }
    getMessage(e) {
        return f.get(e);
    }
    getTotalCount(e) {
        return h(e).totalResults;
    }
    getContextualProperties(e) {
        return h(e).contextualProperties;
    }
    getIsInitialFetchComplete(e) {
        return h(e).isInitialFetchComplete;
    }
    getIsIndexing(e) {
        return h(e).isIndexing;
    }
    getIsHistoricalIndexing(e) {
        return h(e).isHistoricalIndexing;
    }
    getDocumentsIndexed(e) {
        return h(e).documentsIndexed;
    }
    getIsFetching(e) {
        return h(e).isFetching;
    }
    getError(e) {
        return h(e).error;
    }
    getMessages(e) {
        return h(e).messages;
    }
    getCursor(e) {
        return h(e).cursor;
    }
    getAnalyticsId(e) {
        return h(e).analyticsId;
    }
    hasSearchState(e) {
        return E.has(e);
    }
}
let T = new g(r.h, {
    SEARCH_MESSAGES_START: function (e) {
        e.ids.forEach((e) => {
            I(e).handleSearchStart();
        });
    },
    SEARCH_MESSAGES_SUCCESS: function (e) {
        e.data.forEach((e) => {
            let t = I(e.id),
                n = e.messages.map((e) => {
                    let [t] = e;
                    return (0, s.rh)(t);
                });
            t.handleSearchSuccess(e, n).forEach((e) => {
                f.set(e.id, e);
                let t = A.get(e.id) ?? 0;
                A.set(e.id, t + 1);
            });
        });
    },
    SEARCH_MESSAGES_INDEXING: function (e) {
        e.ids.forEach((e) => {
            I(e).handleSearchIndexing();
        });
    },
    SEARCH_MESSAGES_FAILURE: function (e) {
        e.ids.forEach((t) => {
            I(t).handleSearchFailure(e.error);
        });
    },
    SEARCH_MESSAGES_CLEAR: function (e) {
        let t = E.get(e.id);
        if (null == t) return !1;
        (t.messageIds.forEach((e) => {
            let t = A.get(e) ?? 0;
            t <= 1 ? (f.delete(e), A.delete(e)) : A.set(e, t - 1);
        }),
            E.delete(e.id));
    },
    SEARCH_MESSAGES_CLEAR_ALL: function (e) {
        ((E = new Map()), (f = new Map()), (A = new Map()));
    },
    MESSAGE_UPDATE: function (e) {
        let t = e.message.id;
        if (null == t) return !1;
        let n = f.get(t);
        if (null == n) return !1;
        let i = (0, s.IU)(n, e.message);
        f.set(t, i);
    },
    MESSAGE_REACTION_ADD: m,
    MESSAGE_REACTION_ADD_MANY: function (e) {
        let { messageId: t, reactions: n } = e,
            i = o.default.getId();
        return p(t, (e) => e.addReactionBatch(n, i));
    },
    MESSAGE_REACTION_REMOVE: m,
    MESSAGE_REACTION_REMOVE_ALL: function (e) {
        let { messageId: t } = e;
        return p(t, (e) => e.set("reactions", []));
    },
    MESSAGE_REACTION_REMOVE_EMOJI: function (e) {
        let { messageId: t, emoji: n } = e;
        return p(t, (e) => e.removeReactionsForEmoji(n));
    },
    CONNECTION_OPEN: function () {
        ((E = new Map()), (f = new Map()), (A = new Map()));
    },
});
n.d(t, {}, { A: T });
