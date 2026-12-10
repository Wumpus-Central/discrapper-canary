var r = n(855986),
    l = n(73153);
let s = new Map();
function i(e, t) {
    var n;
    return (
        (n = s.get(e)),
        (n?.status !== t.status || ("pinned" === n.status && "pinned" === t.status && n.channelId !== t.channelId)) &&
            (s.set(e, t), !0)
    );
}
class a extends r.Ay.Store {
    getOutcome(e) {
        return s.get(e) ?? null;
    }
}
let o = new a(l.h, {
    LOGOUT: function () {
        if (0 === s.size) return !1;
        s.clear();
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: t, voiceChannelPin: n } = e;
        return null != n && i(t, n);
    },
    CONJURE_VOICE_CHANNEL_PIN_RESOLVED: function (e) {
        let { projectId: t, outcome: n } = e;
        return i(t, n);
    },
});
n.d(t, {}, { A: o });
