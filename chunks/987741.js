var i = n(635377),
    r = n.n(i),
    a = n(73153),
    s = n(501503),
    l = n(461207);
n(575279);
let o = new (r())({ max: 10 });
function d() {
    let e = !1;
    for (let t of o.keys()) null == l.A.getConversation(t) && null == l.A.getRecordRequestId(t) && (o.del(t), (e = !0));
    return e;
}
function u() {
    o.reset();
}
class c extends s.A {
    static displayName = "ConversationPreviewStore";
    initialize() {
        this.waitFor(l.A);
    }
    hasConversation(e) {
        return o.has(e);
    }
    getRetainedConversationIds() {
        return o.keys();
    }
}
let _ = new c(a.h, {
    CONVERSATION_PREVIEW_OPEN: function (e) {
        let { conversationId: t } = e;
        if (!0 === o.get(t)) return !1;
        o.set(t, !0);
    },
    CONVERSATION_FETCH_FAILURE: d,
    CHANNEL_DELETE: d,
    GUILD_DELETE: d,
    CONNECTION_OPEN: u,
    LOGOUT: u,
});
n.d(t, {}, { A: _ });
