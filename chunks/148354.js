n.d(t, { A: () => p });
var i = n(855986),
    r = n(73153),
    a = n(994500),
    s = n(977997),
    l = n(734057),
    o = n(495867),
    d = n(549022),
    u = n(227724);
let c = {},
    _ = {},
    E = new Set();
function f() {
    ((c = {}), (_ = {}));
}
function A(e) {
    let { relationship: t } = e,
        n = s.A.getVoiceStateForUser(t.id);
    return null != n && null != n.channelId && h(n.channelId, t.id);
}
function h(e, t) {
    let n,
        i = !1,
        r = !1,
        s = new Set(c[e]),
        E = a.A.isBlocked(t);
    (E && !s.has(t) ? (s.add(t), (r = !0), (i = !0)) : E || (i = s.delete(t)),
        0 === s.size && i ? delete c[e] : i && (c[e] = s));
    let f = !1,
        A = new Set(_[e]),
        h = a.A.isIgnored(t);
    return (
        h && !A.has(t) ? (A.add(t), (r = !0), (f = !0)) : h || (f = A.delete(t)),
        0 === A.size && f ? delete _[e] : f && (_[e] = A),
        r && (e !== (n = o.A.getChannelId()) || (null != l.A.getChannel(e) && ((0, d.a0)(t) || (0, u.k)(n, t)))),
        i || f
    );
}
class I extends i.Ay.Store {
    initialize() {
        this.waitFor(a.A, s.A);
    }
    getBlockedUsersForVoiceChannel(e) {
        return c[e] ?? E;
    }
    getIgnoredUsersForVoiceChannel(e) {
        return _[e] ?? E;
    }
}
let p = new I(r.h, {
    CONNECTION_OPEN: f,
    LOGOUT: f,
    OVERLAY_INITIALIZE: function () {
        f();
        let e = s.A.getAllVoiceStates(),
            t = !1;
        for (let n of Object.values(e))
            for (let e of Object.values(n)) null != e.channelId && (t = h(e.channelId, e.userId) || t);
        return t;
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e,
            n = !1;
        return (
            t.forEach((e) => {
                (null != e.oldChannelId &&
                    (null != c[e.oldChannelId] && (c[e.oldChannelId]?.delete(e.userId), (n = !0)),
                    null != _[e.oldChannelId] && (_[e.oldChannelId]?.delete(e.userId), (n = !0))),
                    null != e.channelId && (n = h(e.channelId, e.userId) || n));
            }),
            n
        );
    },
    RELATIONSHIP_ADD: A,
    RELATIONSHIP_REMOVE: A,
    RELATIONSHIP_UPDATE: A,
});
