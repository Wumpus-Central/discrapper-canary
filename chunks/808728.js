n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(136722),
    s = n(855986),
    l = n(73153),
    o = n(717125),
    d = n(47167),
    u = n(648787),
    c = n(95701),
    _ = n(488926),
    E = n(46653),
    f = n(734057),
    A = n(696451),
    h = n(71393),
    I = n(576705),
    p = n(994500),
    m = n(287809),
    g = n(652215);
let T = "SELECTABLE",
    S = "VOCAL",
    N = null,
    C = {},
    O = {},
    R = {},
    y = null,
    L = {},
    b = {
        comparator: -1,
        channel: (0, c.createChannelRecord)({ id: "null", type: g.rbe.GUILD_CATEGORY, name: "Uncategorized" }),
    },
    D = M("null"),
    v = [],
    P = {};
function M(e) {
    return { id: e, [T]: [], [S]: [], [g.rbe.GUILD_CATEGORY]: [b], count: 0 };
}
function U(e, t) {
    let { comparator: n } = e,
        { comparator: i } = t;
    return n - i;
}
function w() {
    ((C = {}), (L = {}), (O = {}), (R = {}), null != N && G(N));
}
function G(e) {
    var t, n;
    let i,
        a,
        s = M(e);
    return (
        (C[e] = s),
        (L[e] = []),
        !(function (e) {
            let { id: t } = e,
                n = (function (e) {
                    let t = (0, u.yU)(e);
                    if (null != t) {
                        let e = {};
                        if (!t.availability.isAvailable()) return e;
                        for (let n of t.channels.getChannelRecords((e) => f.A.getChannel(e)))
                            e[n.id] = { channel: n, comparator: n.position };
                        return e;
                    }
                    let n = {},
                        i = f.A.getMutableGuildChannelsForGuild(e);
                    for (let e in i) n[e] = { channel: i[e], comparator: i[e].position };
                    return n;
                })(t);
            r().forEach(n, (n) => {
                var i;
                let r = n.channel;
                if (
                    ((e.count += 1),
                    c.JT.has(r.type) &&
                        !I.A.can(g.xBc.VIEW_CHANNEL, r) &&
                        !o.A.isChannelGated(r.guild_id, r.id) &&
                        r.id !== y)
                )
                    return;
                let a = ((i = r.type), (0, c.tr)(i) ? T : (0, c.ay)(i) ? S : i);
                (r.type === g.rbe.GUILD_DIRECTORY && (null == L[t] && (L[t] = []), L[t].push(n)),
                    null != e[a] && e[a].push(n));
            });
        })(s),
        s[T].sort(U),
        s[S].sort(U),
        s[g.rbe.GUILD_CATEGORY].sort(U),
        (i = O[(t = s).id] = {}),
        (a = {}),
        t[T].forEach((e) => {
            let { channel: t } = e,
                n = (0, d.m1)(t, m.default, p.A),
                r = Object.prototype.hasOwnProperty.call(a, n) ? a[n] : null;
            (null == r ? (a[n] = 1) : ((a[n] = r + 1), (n += `~${r}`)), (i[t.id] = { id: t.id, name: n }));
        }),
        (n = e),
        !(function (e, t) {
            let n = h.A.getGuild(t);
            if (null != n && B(e, n)) return !0;
            let i = C[t];
            null == i && (i = G(t));
            let { [T]: r, [S]: a } = i;
            for (let { channel: t } of r) if (B(e, t)) return !0;
            for (let { channel: t } of a) if (B(e, t)) return !0;
            return !1;
        })(m.default.getCurrentUser(), n)
            ? delete R[n]
            : (R[n] = !0),
        s
    );
}
function x(e) {
    let {
        guild: { id: t },
    } = e;
    if (null == t) return !1;
    ((C[t] = void 0), N === t && G(t));
}
function k(e) {
    let {
        channel: { guild_id: t },
    } = e;
    if (null == t) return !1;
    ((C[t] = void 0), t === N && G(t));
}
function F(e) {
    let { guildId: t } = e;
    ((C[t] = void 0), t === N && G(t));
}
function B(e, t) {
    return a.X8(_.cc({ user: e, context: t, checkElevated: !1 }), g.Lti);
}
function V(e, t) {
    y = t;
    let n = e?.getGuildId() ?? null;
    return null != n && ((C[n] = void 0), n === N && G(n), !0);
}
function H() {
    for (let e of (0, u.VK)()) G(e.identity.id);
}
class j extends s.Ay.Store {
    static displayName = "GuildChannelStore";
    initialize() {
        (this.waitFor(E.default, f.A, o.A, A.Ay, h.A, I.A, m.default), this.syncWith((0, u.IY)(), H));
    }
    getAllGuilds() {
        return C;
    }
    getChannels(e) {
        let t;
        return null != e ? (null == (t = C[e]) && (t = G(e)), t) : D;
    }
    getFirstChannelOfType(e, t, n) {
        let i = this.getChannels(e)[n].find(t);
        return null != i ? i.channel : null;
    }
    getFirstChannel(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return this.getFirstChannelOfType(e, t, T) ?? (n ? this.getFirstChannelOfType(e, t, S) : null);
    }
    getDefaultChannel(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : g.xBc.VIEW_CHANNEL;
        return this.getFirstChannel(e, (e) => I.A.can(n, e.channel), t);
    }
    getSFWDefaultChannel(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : g.xBc.VIEW_CHANNEL;
        return this.getFirstChannel(e, (e) => I.A.can(n, e.channel) && !e.channel.nsfw, t);
    }
    getSelectableChannelIds(e) {
        return this.getChannels(e)[T].map((e) => {
            let { channel: t } = e;
            return t.id;
        });
    }
    getSelectableChannels(e) {
        return this.getChannels(e)[T];
    }
    getVocalChannelIds(e) {
        return this.getChannels(e)[S].map((e) => {
            let { channel: t } = e;
            return t.id;
        });
    }
    getDirectoryChannelIds(e) {
        return (
            L[e]?.map((e) => {
                let { channel: t } = e;
                return t.id;
            }) ?? v
        );
    }
    hasSelectableChannel(e, t) {
        return this.getSelectableChannelIds(e).includes(t);
    }
    hasElevatedPermissions(e) {
        return R[e] || !1;
    }
    hasChannels(e) {
        return this.getChannels(e).count > 0;
    }
    hasCategories(e) {
        return this.getChannels(e)[g.rbe.GUILD_CATEGORY].length > 1;
    }
    getTextChannelNameDisambiguations(e) {
        return null != e ? (O[e] ?? P) : P;
    }
}
let W = new j(l.h, {
    BACKGROUND_SYNC: w,
    CHANNEL_SELECT: function (e) {
        let { guildId: t } = e;
        if (((N = t ?? null), null == t || null != C[t])) return !1;
        G(t);
    },
    CONNECTION_OPEN: w,
    OVERLAY_INITIALIZE: w,
    CACHE_LOADED_LAZY: w,
    GUILD_CREATE: x,
    GUILD_UPDATE: x,
    GUILD_DELETE: function (e) {
        let {
            guild: { id: t },
        } = e;
        return (delete C[t], delete O[t], delete R[t], delete L[t], !0);
    },
    GUILD_MEMBER_UPDATE: function (e) {
        let { guildId: t, user: n } = e;
        if (E.default.getId() !== n.id) return !1;
        ((C[t] = void 0), t === N && G(t));
    },
    CHANNEL_CREATE: k,
    CHANNEL_DELETE: k,
    CHANNEL_UPDATES: function (e) {
        let { channels: t } = e,
            n = !1;
        for (let e of t) {
            let { guild_id: t } = e;
            null != t && ((C[t] = void 0), (n = !0), N === t && G(t));
        }
        return n;
    },
    GUILD_ROLE_CREATE: F,
    GUILD_ROLE_UPDATE: F,
    GUILD_ROLE_DELETE: F,
    IMPERSONATE_UPDATE: F,
    IMPERSONATE_STOP: F,
    VOICE_CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        return null == t && null != y ? V(f.A.getChannel(y), null) : V(f.A.getChannel(t), t);
    },
    VOICE_CHANNEL_STATUS_UPDATE: function (e) {
        let t = f.A.getBasicChannel(e.id);
        null != t && null != t.guild_id && G(t.guild_id);
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e;
        return t.reduce((e, t) => {
            let { channelId: n, sessionId: i } = t;
            return E.default.getSessionId() !== i ? e : V(f.A.getChannel(n), n) || e;
        }, !1);
    },
});
n.d(t, {}, { A: W, I: T });
