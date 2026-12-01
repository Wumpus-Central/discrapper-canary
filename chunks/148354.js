n.d(t, { A: () => p });
var i = n(855986),
    r = n(73153),
    a = n(994500),
    s = n(977997),
    l = n(734057),
    o = n(495867),
    d = n(549022),
    c = n(227724);
let u = {},
    _ = {},
    E = new Set();
function A() {
    ((u = {}), (_ = {}));
}
function f(e) {
    let { relationship: t } = e,
        n = s.A.getVoiceStateForUser(t.id);
    return null != n && null != n.channelId && h(n.channelId, t.id);
}
function h(e, t) {
    let n,
        i = !1,
        r = !1,
        s = new Set(u[e]),
        E = a.A.isBlocked(t);
    (E && !s.has(t) ? (s.add(t), (r = !0), (i = !0)) : E || (i = s.delete(t)),
        0 === s.size && i ? delete u[e] : i && (u[e] = s));
    let A = !1,
        f = new Set(_[e]),
        h = a.A.isIgnored(t);
    return (
        h && !f.has(t) ? (f.add(t), (r = !0), (A = !0)) : h || (A = f.delete(t)),
        0 === f.size && A ? delete _[e] : A && (_[e] = f),
        r && (e !== (n = o.A.getChannelId()) || (null != l.A.getChannel(e) && ((0, d.a0)(t) || (0, c.k)(n, t)))),
        i || A
    );
}
class I extends i.Ay.Store {
    initialize() {
        this.waitFor(a.A, s.A);
    }
    getBlockedUsersForVoiceChannel(e) {
        return u[e] ?? E;
    }
    getIgnoredUsersForVoiceChannel(e) {
        return _[e] ?? E;
    }
}
let p = new I(r.h, {
    CONNECTION_OPEN: A,
    LOGOUT: A,
    OVERLAY_INITIALIZE: function () {
        A();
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
                    (null != u[e.oldChannelId] && (u[e.oldChannelId]?.delete(e.userId), (n = !0)),
                    null != _[e.oldChannelId] && (_[e.oldChannelId]?.delete(e.userId), (n = !0))),
                    null != e.channelId && (n = h(e.channelId, e.userId) || n));
            }),
            n
        );
    },
    RELATIONSHIP_ADD: f,
    RELATIONSHIP_REMOVE: f,
    RELATIONSHIP_UPDATE: f,
});
