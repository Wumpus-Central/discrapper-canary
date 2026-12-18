var i = n(855986),
    r = n(73153),
    a = n(432005),
    s = n(734057),
    l = n(287809),
    o = n(403362),
    d = n(661191);
let u = {};
function c(e) {
    let t = s.A.getChannel(e?.channel_id);
    if (null == t || !t.isForumPost()) return !1;
    let n = u[t.id];
    return d.default.compare(e?.id, n?.message?.id) > -1;
}
function _(e, t) {
    let n = null == t ? null : (0, a.rh)(t);
    return ((u[e] = { loaded: !0, message: n }), !0);
}
function E(e) {
    return u[e]?.message;
}
function f(e) {
    let { threads: t, mostRecentMessages: n } = e;
    (t.forEach((e) => _(e.id, null)),
        n?.filter(o.Vq).forEach((e) => {
            _(e.channel_id, e);
        }));
}
class A extends i.Ay.Store {
    static displayName = "ForumPostRecentMessageStore";
    initialize() {
        this.waitFor(s.A, l.default);
    }
    getMessageState(e) {
        return (e in u || (u[e] = { loaded: !1, message: null }), u[e]);
    }
}
new A(r.h, {
    CONNECTION_OPEN: function () {
        u = {};
    },
    MESSAGE_CREATE: function (e) {
        if (e.isPushNotification || !c(e.message)) return !1;
        e.message.channel_id === d.default.castMessageIdAsChannelId(e.message.id)
            ? _(e.message.channel_id, null)
            : _(e.message.channel_id, e.message);
    },
    MESSAGE_UPDATE: function (e) {
        var t, n;
        let i, r;
        if (!c(e.message) || e.message.channel_id === e.message.id) return !1;
        ((t = e.message.channel_id),
            (n = e.message),
            (i = u[t]),
            (r = E(t)),
            null == i || null == r || (u[t] = { ...i, message: (0, a.IU)(r, n) }));
    },
    MESSAGE_DELETE: function (e) {
        var t, n;
        let i;
        return ((t = e.channelId), (n = e.id), (i = E(t)), i?.id === n && (delete u[t], !0));
    },
    LOAD_FORUM_POSTS: function (e) {
        let { threads: t } = e;
        for (let e in t) _(e, t[e].most_recent_message);
    },
    LOAD_ARCHIVED_THREADS_SUCCESS: f,
    LOAD_THREADS_SUCCESS: f,
});
