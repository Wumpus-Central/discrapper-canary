var i = n(855986),
    r = n(73153),
    a = n(212455),
    s = n(648787),
    l = n(463347),
    o = n(334465),
    d = n(976860),
    c = n(46653),
    u = n(650048),
    _ = n(71393),
    E = n(652215);
let f = null,
    A = null,
    h = {};
function I(e) {
    return e === E.qxG || e === E.GAA;
}
function p() {
    (null == f || I(f) || (0, s.s8)(f) || null != _.A.getGuild(f) || null != a.A.getRequest(f) || (f = null),
        null == A || I(A) || (0, s.s8)(A) || null != _.A.getGuild(A) || null != a.A.getRequest(A) || (A = null),
        m(f));
}
function m(e) {
    null != e && (h[e] = Date.now());
}
function g(e) {
    let t = !1;
    return (delete h[e], A === e && ((A = null), (t = !0)), f === e && ((f = null), (0, d.bG)(E.BVt.ME), (t = !0)), t);
}
class T extends i.Ay.PersistedStore {
    static displayName = "SelectedGuildStore";
    static persistKey = "SelectedGuildStore";
    initialize(e) {
        (this.mustEmitChanges((e) => "CONNECTION_OPEN" !== e.type),
            this.waitFor(c.default, u.A, _.A, a.A),
            (h = e?.selectedGuildTimestampMillis ?? {}),
            (f = e?.selectedGuildId ?? null),
            (A = e?.lastSelectedGuildId ?? null),
            (0, s.yU)(A)?.navigation.remembersSelection === !1 && (A = null));
        let t = u.A.lastNonVoiceRoute,
            n = (0, o.B)(t, { path: E.BVt.CHANNEL(l.pv.guildId()) });
        (n?.params?.guildId, E.ME);
    }
    getState() {
        return { selectedGuildTimestampMillis: h, selectedGuildId: f, lastSelectedGuildId: A };
    }
    getGuildId() {
        return f;
    }
    getLastSelectedGuildId() {
        return A;
    }
    getLastSelectedTimestamp(e) {
        return f === e ? -1 : h[e];
    }
}
let S = new T(r.h, {
    CONNECTION_OPEN: p,
    OVERLAY_INITIALIZE: function (e) {
        ((f = e.selectedGuildId), (A = void 0), p());
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t } = e;
        if (f === t) return !1;
        (m(f), m(t), null != t && (0, s.yU)(t)?.navigation.remembersSelection !== !1 && (A = t), (f = t));
    },
    GUILD_MEMBER_REMOVE: function (e) {
        let { guildId: t, user: n } = e;
        return n.id === c.default.getId() && g(t);
    },
    GUILD_DELETE: function (e) {
        let {
            guild: { id: t, unavailable: n },
        } = e;
        return !0 !== n && g(t);
    },
    LOGOUT: function () {
        ((f = null), (A = null));
    },
});
n.d(t, {}, { A: S });
