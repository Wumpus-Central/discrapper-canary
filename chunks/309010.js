let i, r, a, s, l, o, d;
n.d(t, { Ay: () => z, cX: () => F });
var c = n(435558),
    u = n.n(c),
    _ = n(136722),
    E = n(855986),
    A = n(506774),
    f = n(73153),
    h = n(717125),
    I = n(891897),
    p = n(976860),
    m = n(95701),
    g = n(403362),
    T = n(46653),
    S = n(734057),
    N = n(808728),
    C = n(71393),
    O = n(988468),
    R = n(576705),
    L = n(967198),
    y = n(652215),
    D = n(746080);
let b = "SelectedChannelStore",
    v = {},
    P = {},
    M = {},
    U = new Set();
function w(e) {
    return String(e);
}
function G() {
    __OVERLAY__ ||
        A.w.set(b, {
            selectedChannelId: a,
            selectedVoiceChannelId: l,
            lastChannelFollowingDestination: s,
            lastConnectedTime: o,
            selectedChannelIds: v,
            mostRecentSelectedTextChannelIds: M,
            knownThreadIds: u()(v)
                .values()
                .concat(u().values(M))
                .filter(g.Vq)
                .uniq()
                .filter((e) => {
                    let t = S.A.getBasicChannel(e);
                    return U.has(e) || (null != t && m.Le.has(t.type));
                })
                .value(),
        });
}
function x(e) {
    if (null != e) {
        let t = N.A.getDefaultChannel(e);
        if (null != t) return t.id;
    }
}
function k(e, t) {
    if (null == e || null == t || M[e] === t) return !1;
    let n = S.A.getChannel(t),
        i = null != n && (0, m.ke)(n.type),
        r = n?.getGuildId() === e;
    return !!i && !!r && ((M[e] = t), !0);
}
function F(e) {
    let t = S.A.getMutableBasicGuildChannelsForGuild(e),
        n = u().find(t, (e) => e.type === y.rbe.GUILD_VOICE);
    return n?.id;
}
function B() {
    let e = !1,
        t = C.A.getGuildsArray();
    return (
        u().each(v, (t, n) => {
            (null != t && (S.A.hasChannel(t) || t === a || U.has(t) || (0, D.mP)(t))) ||
                (delete v[n], delete P[n], (e = !0));
        }),
        u().each(M, (t, n) => {
            (null != t && (S.A.hasChannel(t) || U.has(t))) || (delete M[n], (e = !0));
        }),
        t.forEach((e) => {
            let t = v[e.id];
            null == M[e.id] && k(e.id, t);
        }),
        null != o && Date.now() - o >= 3e5 && ((l = null), (e = !0)),
        e
    );
}
function V(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
        r = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
    if ((U.delete(e), null == t)) {
        let n = L.A.getGuildId();
        v[w(n)] === e && (t = n);
    }
    let a = null != C.A.getGuild(t) ? t : null,
        s = !1;
    r && l === e && ((l = null), (s = !0));
    let o = w(a),
        d = i && null != n ? n : x(o),
        c = v[o] === e;
    (c && ((v[o] = d), (s = !0)),
        null != a && M[a] === e && (delete M[a], (s = !0)),
        L.A.getGuildId() === a && c && (0, p.bG)(y.BVt.CHANNEL(t, d)),
        s && G());
}
function H(e) {
    let { type: t, channel: n } = e;
    V(n.id, n.guild_id, n.parent_id, "THREAD_DELETE" === t);
}
function j(e) {
    return e.isScheduledForDeletion() || !(0, I.A)(e);
}
function W(e) {
    if (!j(e)) return !1;
    let t = m.Le.has(e.type),
        n = t ? S.A.getChannel(e.parent_id) : null,
        i = null == n || j(n) ? null : n.id;
    return (V(e.id, e.guild_id, i, t, !1), !0);
}
function Y(e) {
    let t = S.A.getChannel(v[w(e)]);
    return null != t && W(t);
}
function K(e) {
    let { guildId: t } = e;
    return Y(t);
}
class $ extends E.Ay.Store {
    static displayName = "SelectedChannelStore";
    initialize() {
        if (!__OVERLAY__) {
            let e = A.w.get(b) ?? {
                selectedChannelId: a,
                selectedVoiceChannelId: l,
                lastChannelFollowingDestination: s,
                lastConnectedTime: o,
                selectedChannelIds: v,
                mostRecentSelectedTextChannelIds: M,
            };
            (null != e.knownThreadIds && (U = new Set(e.knownThreadIds)),
                (l = e.selectedVoiceChannelId),
                (s = e.lastChannelFollowingDestination),
                (o = e.lastConnectedTime),
                (M = e.mostRecentSelectedTextChannelIds ?? {}),
                null != e.selectedChannelIds && (v = { ...e.selectedChannelIds, null: null }));
        }
        (this.mustEmitChanges((e) => "CONNECTION_OPEN" !== e.type && "VOICE_STATE_UPDATES" !== e.type),
            this.waitFor(T.default, S.A, h.A, N.A, C.A, O.Ay, R.A, L.A));
    }
    getChannelId(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = w(e === y.ME ? null : (e ?? L.A.getGuildId() ?? null));
        return t ? (v[n] ?? x(n)) : v[n];
    }
    getVoiceChannelId() {
        return O.Ay.isSupported() ? l : null;
    }
    getMostRecentSelectedTextChannelId(e) {
        return null == e ? null : (M[e] ?? null);
    }
    getCurrentlySelectedChannelId(e) {
        return null != e ? v[e] : a;
    }
    getLastSelectedChannelId(e) {
        return null != e ? P[e] : r;
    }
    getLastSelectedChannels(e) {
        return P[e];
    }
    getLastChannelFollowingDestination() {
        return s;
    }
}
let z = new $(f.h, {
    CONNECTION_OPEN: function (e) {
        if (((i = e.sessionId), null != l)) {
            let e = S.A.getChannel(l);
            (null != e && (e.isPrivate() || R.A.can(_.kg(y.xBc.VIEW_CHANNEL, y.xBc.CONNECT), e))) || (l = null);
        }
        B() && G();
    },
    OVERLAY_INITIALIZE: function (e) {
        ((i = e.sessionId),
            (l = e.selectedVoiceChannelId),
            (v = {}),
            (P = {}),
            (a = e.selectedChannelId),
            (v[e.selectedGuildId] = e.selectedChannelId),
            k(e.selectedGuildId, a),
            B());
    },
    CONNECTION_CLOSED: function () {
        i = null;
    },
    CHANNEL_SELECT: function (e) {
        let { guildId: t, channelId: n } = e;
        if (void 0 === t) return !1;
        (null == n && (n = x(t)),
            null != a && n !== a && (r = a),
            (a = n),
            k(t, n),
            v[w(t)] !== n && ((P[w(t)] = v[w(t)]), (v[w(t)] = a)),
            G());
    },
    CHANNEL_CREATE: function (e) {
        let { channel: t } = e;
        switch (t.type) {
            case y.rbe.GUILD_ANNOUNCEMENT:
            case y.rbe.GUILD_TEXT:
                let n = t.guild_id;
                if ((null != n && null == M[n] && (M[n] = t.id), null != n && null == v[n])) return ((v[n] = x(n)), !0);
        }
        return !1;
    },
    CHANNEL_DELETE: H,
    CHANNEL_UPDATES: function (e) {
        let { channels: t } = e,
            n = new Set(),
            i = !1;
        for (let e of t) ((i = W(e) || i), n.add(e.guild_id));
        for (let e of n) i = Y(e) || i;
        return i;
    },
    THREAD_DELETE: H,
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        if (null == v[t.id]) {
            let e = x(t.id);
            ((v[t.id] = e), k(t.id, e), G());
        }
    },
    GUILD_DELETE: function (e) {
        let {
            guild: { id: t, unavailable: n },
        } = e;
        if ((l === v[t] && (l = null), n)) return !1;
        (delete M[t], delete v[t], G());
    },
    GUILD_ROLE_UPDATE: K,
    GUILD_ROLE_DELETE: K,
    GUILD_MEMBER_UPDATE: function (e) {
        let { guildId: t, user: n } = e;
        return n.id === T.default.getId() && Y(t);
    },
    VOICE_CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        if (null == t) {
            let e = S.A.getChannel(l),
                t = e?.guild_id;
            null != t && t !== L.A.getGuildId() && v[t] === l && (v[t] = x(t));
        }
        ((l = t), G());
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e;
        return t.reduce((e, t) => {
            if (t.sessionId === i) {
                clearInterval(d);
                let e = S.A.getChannel(l)?.getGuildId();
                ((t.guildId !== e && null == t.channelId) || (l = t.channelId),
                    (o = Date.now()),
                    null != l &&
                        (d = setInterval(() => {
                            ((o = Date.now()), G());
                        }, 6e4)),
                    G());
            } else {
                if (t.userId !== T.default.getId()) return e;
                (clearInterval(d), (d = void 0), (o = 0));
                let n = S.A.getChannel(l)?.getGuildId(),
                    i = S.A.getChannel(t.channelId)?.getGuildId();
                (((null != n && i === n) || l === t.channelId) && (l = null), G());
            }
            return !0;
        }, !1);
    },
    CHANNEL_FOLLOWER_CREATED: function (e) {
        let { channelId: t, guildId: n } = e;
        (null == s || t !== s.channelId) && ((s = { channelId: t, guildId: n }), G());
    },
    AUTO_UPDATER_QUIT_AND_INSTALL: function () {
        return null != l && null != d && ((o = Date.now()), G(), !1);
    },
    LOGOUT: function () {
        ((v = {}), (a = null), (r = void 0), (M = {}), (s = {}), (l = null), A.w.remove(b));
    },
});
