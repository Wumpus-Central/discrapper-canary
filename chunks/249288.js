var l = n(855986),
    s = n(73153);
let r = { toastsEnabledForChannel: {} },
    i = r;
class a extends l.Ay.PersistedStore {
    static displayName = "CallChatToastsStore";
    static persistKey = "CallChatToasts";
    initialize(e) {
        i = e ?? r;
    }
    getToastsEnabled(e) {
        return i.toastsEnabledForChannel[e] ?? !0;
    }
    getState() {
        return i;
    }
}
let o = new a(s.h, {
    CALL_CHAT_TOASTS_SET_ENABLED: function (e) {
        let { channelId: t, toastsEnabled: n } = e;
        i.toastsEnabledForChannel[t] = n;
    },
    LOGOUT: function () {
        i.toastsEnabledForChannel = {};
    },
});
n.d(t, {}, { A: o });
