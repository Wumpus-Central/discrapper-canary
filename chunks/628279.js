n.d(t, { A: () => p });
var i = n(855986),
    r = n(73153),
    a = n(652896),
    s = n(432005),
    l = n(46653),
    o = n(495867);
let d = (0, n(400845).Ay)({
    kind: "user",
    name: "2026-09-request-to-stream-new-entry-point",
    defaultConfig: { showReminderPanel: !1 },
    variations: { 1: { showReminderPanel: !0 } },
});
var c = n(652215);
let u = {},
    _ = {},
    E = null,
    f = new Set(),
    A = null;
function h() {
    ((_ = {}), (u = {}), (A = null));
}
class I extends i.Ay.Store {
    initialize() {
        this.waitFor(l.default, o.A);
    }
    getPendingRequestForUser(e) {
        return _[e];
    }
    isRequestOnCooldown(e) {
        return f.has(e);
    }
    getMostRecentInboundRequest() {
        return A;
    }
}
let p = new I(r.h, {
    STREAM_WATCH: function (e) {
        let { streamKey: t } = e,
            { ownerId: n } = a.Iy(t);
        if (null == _[n]) return !1;
        delete _[n];
    },
    STREAM_REQUEST_COOLDOWN_START: function (e) {
        let { userId: t } = e;
        if (f.has(t)) return !1;
        f.add(t);
    },
    STREAM_REQUEST_COOLDOWN_END: function (e) {
        let { userId: t } = e;
        if (!f.has(t)) return !1;
        f.delete(t);
    },
    STREAM_REQUEST_REMINDER_DISMISS: function (e) {
        let { messageId: t } = e;
        if (A?.id !== t) return !1;
        A = null;
    },
    STREAM_START: function () {
        if (null == A) return !1;
        A = null;
    },
    MESSAGE_CREATE: function (e) {
        let { channelId: t, sendMessageOptions: n, message: i, optimistic: r } = e;
        if (t !== o.A.getChannelId()) return !1;
        if (r) {
            let e = n?.activityAction?.targetUserId;
            return null != e && ((u[i.id] = e), !1);
        }
        if (i.activity?.type !== c.xL.STREAM_REQUEST) return !1;
        let a = l.default.getId();
        if (i.author?.id !== a)
            return (
                !!i.mentions?.some((e) => {
                    let { id: t } = e;
                    return t === a;
                }) &&
                !!d.getConfig({ location: "RequestToStreamStore" }).showReminderPanel &&
                void (A = (0, s.rh)(i))
            );
        if (null == i.nonce) return !1;
        let E = u[i.nonce];
        if (null == E) return !1;
        (delete u[i.nonce], (_ = { ..._, [E]: i.id }));
    },
    MESSAGE_DELETE: function (e) {
        let { id: t } = e;
        for (let [e, n] of (delete u[t], A?.id === t && (A = null), Object.entries(_))) t === n && delete _[e];
    },
    VOICE_CHANNEL_SELECT: function (e) {
        let { channelId: t, currentVoiceChannelId: n } = e;
        if (t === n) return !1;
        h();
    },
    VOICE_STATE_UPDATES: function () {
        if (o.A.getWasMoved()) {
            if (o.A.getChannelId() === E) return !1;
            ((E = o.A.getChannelId()), h());
        } else {
            if (null == E) return !1;
            E = null;
        }
    },
    LOGOUT: function () {
        (h(), f.clear());
    },
});
