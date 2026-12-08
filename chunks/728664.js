n.d(t, { A: () => p });
var i = n(439372),
    r = n(181041),
    a = n(635377),
    s = n.n(a),
    l = n(73153),
    o = n(501503),
    d = n(461207);
n(575279);
let c = new (s())({ max: 10 });
function u() {
    let e = !1;
    for (let t of c.keys()) null == d.A.getConversation(t) && null == d.A.getRecordRequestId(t) && (c.del(t), (e = !0));
    return e;
}
class _ extends o.A {
    static displayName = "ConversationPreviewStore";
    initialize() {
        this.waitFor(d.A);
    }
    hasConversation(e) {
        return c.has(e);
    }
    getRetainedConversationIds() {
        return c.keys();
    }
}
let E = new _(l.h, {
    CONVERSATION_PREVIEW_OPEN: function (e) {
        let { conversationId: t } = e;
        if (!0 === c.get(t)) return !1;
        c.set(t, !0);
    },
    CONVERSATION_FETCH_FAILURE: u,
    CHANNEL_DELETE: u,
    GUILD_DELETE: u,
    LOGOUT: function () {
        c.reset();
    },
});
var A = n(120570);
let f = [r.A, E, A.A];
function h() {
    let e = new Set();
    for (let t of f) for (let n of t.getRetainedConversationIds()) e.add(n);
    d.A.retainWhere((t) => e.has(t));
}
class I extends i.A {
    actions = {
        CHANNEL_CONVERSATIONS_FETCH_SUCCESS: h,
        CONVERSATION_PREVIEW_OPEN: h,
        CONVERSATION_FETCH_SUCCESS: h,
        CONVERSATION_FETCH_FAILURE: h,
        CONVERSATION_MESSAGES_FETCH_SUCCESS: h,
        SET_SELECTED_CONVERSATION: h,
        CLEAR_CONVERSATION_SELECTION: h,
        CHANNEL_SELECT: h,
        CHANNEL_DELETE: h,
        GUILD_DELETE: h,
        LOGOUT: h,
    };
}
let p = new I();
