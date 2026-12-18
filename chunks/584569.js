var n = i(855986),
    s = i(205693),
    o = i(73153),
    r = i(194862),
    l = i(259464),
    a = i(288737),
    c = i(562153),
    u = i(734057),
    p = i(495867),
    d = i(287809),
    f = i(977997),
    h = i(607567),
    g = i(652215),
    A = i(806931);
let I = new r.A(),
    C = new r.A(),
    m = new Set();
function T(t, e, i) {
    let n = new a.A({ userId: t.id, channelId: i }),
        s = (0, h.RQ)(n, e ?? g.ME, t.id);
    I.set(t.id, s);
    let o = {
        type: A.lp.USER,
        user: t,
        id: t.id,
        streamId: null,
        voiceState: n,
        voicePlatform: null,
        speaking: !1,
        playingSoundboard: !1,
        lastSpoke: 0,
        soundsharing: !1,
        ringing: !1,
        userNick: c.Ay.getName(e, i, t),
        userAvatarDecoration: (0, l.U)(t, e),
        localVideoDisabled: !1,
        isPoppedOut: !1,
    };
    C.set(t.id, o);
}
function S(t) {
    let e = I.delete(t),
        i = C.delete(t),
        n = m.delete(t);
    return e || i || n;
}
function y() {
    let t = p.A.getChannelId();
    if (null == t) return !1;
    let e = u.A.getChannel(t)?.getGuildId(),
        i = !1;
    return (
        m.forEach((n) => {
            if (null != f.A.getVoiceStateForChannel(t, n)) return void m.delete(n);
            let s = d.default.getUser(n);
            null != s && ((i = !0), m.delete(n), T(s, e, t));
        }),
        i
    );
}
function E() {
    (I.clear(), C.clear(), m.clear());
}
class N extends n.Ay.Store {
    static displayName = "RTCConnectionDesyncStore";
    initialize() {
        (this.waitFor(f.A, d.default, u.A, p.A), this.syncWith([d.default], y));
    }
    get desyncedVoiceStatesCount() {
        return I.size();
    }
    getDesyncedUserIds() {
        return I.keys();
    }
    getDesyncedVoiceStates() {
        return I.values();
    }
    getDesyncedParticipants() {
        return C.values();
    }
}
let O = new N(o.h, {
    CONNECTION_OPEN: function () {
        E();
    },
    VOICE_CHANNEL_SELECT: E,
    RTC_CONNECTION_STATE: function (t) {
        let { state: e, context: i } = t;
        if (i !== s.x.DEFAULT || e !== g.S7L.DISCONNECTED) return !1;
        E();
    },
    VOICE_STATE_UPDATES: function (t) {
        let { voiceStates: e } = t,
            i = p.A.getChannelId();
        return (
            null != i &&
            e.reduce((t, e) => {
                let { userId: n, channelId: s } = e;
                return (s === i && !!S(n)) || t;
            }, !1)
        );
    },
    RTC_CONNECTION_CLIENT_CONNECT: function (t) {
        let { userIds: e, guildId: i, channelId: n, context: o } = t;
        return (
            o === s.x.DEFAULT &&
            e.reduce((t, e) => {
                if (null != f.A.getVoiceStateForChannel(n, e)) return t;
                let s = d.default.getUser(e);
                return null == s ? (m.add(e), t) : (T(s, i, n), !0);
            }, !1)
        );
    },
    RTC_CONNECTION_CLIENT_DISCONNECT: function (t) {
        let { userId: e, context: i } = t;
        return i === s.x.DEFAULT && S(e);
    },
});
i.d(e, {}, { A: O });
