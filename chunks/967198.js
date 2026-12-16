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
let A = null,
    f = null,
    h = {};
function I(e) {
    return e === E.qxG || e === E.GAA;
}
function p() {
    (null == A || I(A) || (0, s.s8)(A) || null != _.A.getGuild(A) || null != a.A.getRequest(A) || (A = null),
        null == f || I(f) || (0, s.s8)(f) || null != _.A.getGuild(f) || null != a.A.getRequest(f) || (f = null),
        m(A));
}
function m(e) {
    null != e && (h[e] = Date.now());
}
function g(e) {
    let t = !1;
    return (delete h[e], f === e && ((f = null), (t = !0)), A === e && ((A = null), (0, d.bG)(E.BVt.ME), (t = !0)), t);
}
class T extends i.Ay.PersistedStore {
    static displayName = "SelectedGuildStore";
    static persistKey = "SelectedGuildStore";
    initialize(e) {
        (this.mustEmitChanges((e) => "CONNECTION_OPEN" !== e.type),
            this.waitFor(c.default, u.A, _.A, a.A),
            (h = e?.selectedGuildTimestampMillis ?? {}),
            (A = e?.selectedGuildId ?? null),
            (f = e?.lastSelectedGuildId ?? null),
            (0, s.yU)(f)?.navigation.remembersSelection === !1 && (f = null));
        let t = u.A.lastNonVoiceRoute,
            n = (0, o.B)(t, { path: E.BVt.CHANNEL(l.pv.guildId()) });
        (n?.params?.guildId, E.ME);
    }
    getState() {
        return { selectedGuildTimestampMillis: h, selectedGuildId: A, lastSelectedGuildId: f };
    }
    getGuildId() {
        return A;
    }
    getLastSelectedGuildId() {
        return f;
    }
    getLastSelectedTimestamp(e) {
        return A === e ? -1 : h[e];
    }
}
let S = new T(r.h, {
    CONNECTION_OPEN: p,
    OVERLAY_INITIALIZE: function (e) {
        ((A = e.selectedGuildId), (f = void 0), p());
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t } = e;
        if (A === t) return !1;
        (m(A), m(t), null != t && (0, s.yU)(t)?.navigation.remembersSelection !== !1 && (f = t), (A = t));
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
        ((A = null), (f = null));
    },
});
n.d(t, {}, { A: S });
