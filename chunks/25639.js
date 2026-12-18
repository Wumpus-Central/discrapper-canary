var l,
    u = n(855986),
    o = n(73153),
    T = n(967198),
    r = n(977997),
    i =
        (((l = {}).GENTLE_AMBIENT = "GENTLE_AMBIENT"),
        (l.GENTLE_AMBIENT_WITH_INTRO = "GENTLE_AMBIENT_WITH_INTRO"),
        (l.HIGH_CONTRAST = "HIGH_CONTRAST"),
        l);
let E = {},
    a = {},
    s = null;
function I(e) {
    null != a[e] && (clearTimeout(a[e]), delete a[e]);
}
function N(e) {
    (I(e),
        (a[e] = setTimeout(() => {
            let t = E[e];
            (null != t && ((E[e] = { ...t, style: "GENTLE_AMBIENT" }), A.emitChange()), delete a[e]);
        }, 2e3)));
}
function c() {
    for (let e of Object.keys(a)) clearTimeout(a[e]);
    ((a = {}), (E = {}));
}
function d() {
    return (c(), !0);
}
class _ extends u.Ay.Store {
    static displayName = "VoiceChannelAnimationStateStore";
    initialize() {
        this.waitFor(r.A, T.A);
    }
    getAnimationStyle(e) {
        return E[e]?.style ?? "GENTLE_AMBIENT";
    }
    getUserCount(e) {
        return E[e]?.userCount ?? 0;
    }
}
let A = new _(o.h, {
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e,
            n = T.A.getGuildId();
        n !== s && null != n && (s = n);
        let l = {};
        for (let e of t)
            e.guildId === n &&
                (null != e.oldChannelId && (l[e.oldChannelId] = (l[e.oldChannelId] ?? 0) - 1),
                null != e.channelId && (l[e.channelId] = (l[e.channelId] ?? 0) + 1));
        let u = !1;
        for (let [e, t] of Object.entries(l))
            (function (e, t) {
                let n = E[e],
                    l = n?.userCount ?? 0,
                    u = Math.max(0, l + t);
                return 0 === l && u > 0
                    ? ((E[e] = { style: "GENTLE_AMBIENT_WITH_INTRO", userCount: u }), N(e), !0)
                    : l > 0 && u > l
                      ? ((E[e] = { style: "HIGH_CONTRAST", userCount: u }), N(e), !0)
                      : 0 === u
                        ? (I(e), delete E[e], !0)
                        : null != n && u !== l && ((E[e] = { ...n, userCount: u }), !0);
            })(e, t) && (u = !0);
        return u;
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t } = e;
        if (t === s || null == t) return !1;
        ((s = t), c());
        let n = r.A.getVoiceStates(t),
            l = {};
        for (let e of Object.values(n)) null != e.channelId && (l[e.channelId] = (l[e.channelId] ?? 0) + 1);
        for (let [e, t] of Object.entries(l)) t > 0 && (E[e] = { style: "GENTLE_AMBIENT", userCount: t });
        return !0;
    },
    CONNECTION_OPEN: d,
    LOGOUT: d,
});
n.d(t, {}, { A: A, s: i });
