var i = n(73153),
    r = n(734057),
    a = n(501503);
let s = null,
    l = 0,
    o = 0,
    d = null;
function c() {
    ((s = null), (o = l));
}
class u extends a.A {
    static displayName = "SelectedConversationStore";
    initialize() {
        this.waitFor(r.A);
    }
    getSelectedConversationId(e) {
        return s?.channelId === e ? s.conversationId : null;
    }
    getRetainedConversationIds() {
        return null == s ? [] : [s.conversationId];
    }
    getFocusRequest() {
        return l === o ? null : d;
    }
    consumeFocusRequest() {
        let e = this.getFocusRequest();
        return ((o = l), e);
    }
}
let _ = new u(i.h, {
    SET_SELECTED_CONVERSATION: function (e) {
        let { channelId: t, conversationId: n } = e;
        s = { channelId: t, conversationId: n };
    },
    CLEAR_CONVERSATION_SELECTION: function (e) {
        let { channelId: t, conversationId: n } = e;
        if (s?.channelId !== t || (null != n && s.conversationId !== n)) return !1;
        c();
    },
    CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        if (null == s || s.channelId === t) return !1;
        c();
    },
    CHANNEL_DELETE: function (e) {
        let { channel: t } = e;
        if (s?.channelId !== t.id) return !1;
        c();
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        if (("unavailable" in t && !0 === t.unavailable) || null == s || null != r.A.getChannel(s.channelId)) return !1;
        c();
    },
    CONVERSATION_FOCUS_REQUEST: function (e) {
        let { messageId: t } = e;
        (l++, (d = { messageId: t ?? null }));
    },
    LOGOUT: function () {
        c();
    },
});
n.d(t, {}, { A: _ });
