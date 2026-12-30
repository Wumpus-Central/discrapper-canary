var i = t(855986),
    l = t(205693),
    r = t(73153),
    a = t(194862),
    s = t(259464),
    o = t(288737),
    c = t(562153),
    d = t(734057),
    u = t(495867),
    C = t(287809),
    h = t(977997),
    f = t(607567),
    A = t(652215),
    N = t(806931);
let g = new a.A(),
    E = new a.A(),
    S = new Set();
function T(e, n, t) {
    let i = new o.A({ userId: e.id, channelId: t }),
        l = (0, f.RQ)(i, n ?? A.ME, e.id);
    g.set(e.id, l);
    let r = {
        type: N.lp.USER,
        user: e,
        id: e.id,
        streamId: null,
        voiceState: i,
        voicePlatform: null,
        speaking: !1,
        playingSoundboard: !1,
        lastSpoke: 0,
        soundsharing: !1,
        ringing: !1,
        userNick: c.Ay.getName(n, t, e),
        userAvatarDecoration: (0, s.U)(e, n),
        localVideoDisabled: !1,
        isPoppedOut: !1,
    };
    E.set(e.id, r);
}
function p(e) {
    let n = g.delete(e),
        t = E.delete(e),
        i = S.delete(e);
    return n || t || i;
}
function I() {
    let e = u.A.getChannelId();
    if (null == e) return !1;
    let n = d.A.getChannel(e)?.getGuildId(),
        t = !1;
    return (
        S.forEach((i) => {
            if (null != h.A.getVoiceStateForChannel(e, i)) return void S.delete(i);
            let l = C.default.getUser(i);
            null != l && ((t = !0), S.delete(i), T(l, n, e));
        }),
        t
    );
}
function v() {
    (g.clear(), E.clear(), S.clear());
}
class w extends i.Ay.Store {
    static displayName = "RTCConnectionDesyncStore";
    initialize() {
        (this.waitFor(h.A, C.default, d.A, u.A), this.syncWith([C.default], I));
    }
    get desyncedVoiceStatesCount() {
        return g.size();
    }
    getDesyncedUserIds() {
        return g.keys();
    }
    getDesyncedVoiceStates() {
        return g.values();
    }
    getDesyncedParticipants() {
        return E.values();
    }
}
let y = new w(r.h, {
    CONNECTION_OPEN: function () {
        v();
    },
    VOICE_CHANNEL_SELECT: v,
    RTC_CONNECTION_STATE: function (e) {
        let { state: n, context: t } = e;
        if (t !== l.x.DEFAULT || n !== A.S7L.DISCONNECTED) return !1;
        v();
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: n } = e,
            t = u.A.getChannelId();
        return (
            null != t &&
            n.reduce((e, n) => {
                let { userId: i, channelId: l } = n;
                return (l === t && !!p(i)) || e;
            }, !1)
        );
    },
    RTC_CONNECTION_CLIENT_CONNECT: function (e) {
        let { userIds: n, guildId: t, channelId: i, context: r } = e;
        return (
            r === l.x.DEFAULT &&
            n.reduce((e, n) => {
                if (null != h.A.getVoiceStateForChannel(i, n)) return e;
                let l = C.default.getUser(n);
                return null == l ? (S.add(n), e) : (T(l, t, i), !0);
            }, !1)
        );
    },
    RTC_CONNECTION_CLIENT_DISCONNECT: function (e) {
        let { userId: n, context: t } = e;
        return t === l.x.DEFAULT && p(n);
    },
});
t.d(n, {}, { A: y });
