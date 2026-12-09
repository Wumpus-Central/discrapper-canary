n(321073);
var i = n(812729),
    r = n.n(i),
    a = n(435558),
    s = n.n(a),
    l = n(350835),
    o = n(855986),
    d = n(73153),
    c = n(682261),
    u = n(499466),
    _ = n(189117),
    E = n(661191),
    A = n(46653),
    f = n(287809),
    h = n(652215);
let I = Object.freeze([]),
    p = {},
    m = {},
    g = {},
    T = {},
    S = {},
    N = {},
    C = {};
function O(e, t) {
    let n = p[e];
    return null != n ? n[t] : null;
}
function R(e) {
    switch (e.type) {
        case l.$.CUSTOM_STATUS:
            return 4;
        case l.$.COMPETING:
            return 3;
        case l.$.STREAMING:
            return 2;
        case l.$.PLAYING:
            return (0, _.$_)(e) ? 0.5 : 1;
        default:
            return 0;
    }
}
function y(e, t) {
    var n, i;
    return (
        R(t) - R(e) ||
        ((n = t), +!!(0, c.A)(n) - ((i = e), +!!(0, c.A)(i))) ||
        (t.created_at ?? 0) - (e.created_at ?? 0)
    );
}
function L(e) {
    if (0 === e.length) return e;
    let t = [],
        n = [];
    for (let i of e) i.type !== l.$.PLAYING || (0, _.$_)(i) ? t.push(i) : n.push(i);
    if (n.length <= 1) return e;
    let i = [...n].sort(y)[0];
    return [...t, i].sort(y);
}
let b = new WeakMap();
function D(e) {
    if (!e.some(_.$_) || (0, u.zN)("PresenceStore")) return e;
    let t = b.get(e);
    return (null == t && ((t = e.filter((e) => !(0, _.$_)(e))), b.set(e, t)), t);
}
function v(e, t) {
    ((g[e] = t), (T[e] = L(t)));
}
function P(e) {
    if ((delete m[e], delete g[e], delete T[e], delete S[e], delete N[e], null == p[e])) return;
    let t = Object.values(p[e]),
        n = t.reduce((e, t) => {
            let n = t.processedAtTimestamp,
                i = e.processedAtTimestamp,
                r = null != t.activities ? t.activities.length : 0,
                a = null != e.activities ? e.activities.length : 0;
            return n > i || (n === i && r > a) ? t : e;
        }, t[0]);
    n.status !== h.clD.OFFLINE || (null != n.hiddenActivities && n.hiddenActivities.length > 0)
        ? ((m[e] = n.status),
          v(e, n.activities),
          (S[e] = M(Object.values(t).flatMap((e) => e.hiddenActivities ?? []))),
          null != n.clientStatus && (N[e] = n.clientStatus))
        : s().every(
                p[e],
                (e) => e.status === h.clD.OFFLINE && (null == e.hiddenActivities || 0 === e.hiddenActivities.length),
            )
          ? delete p[e]
          : t.some((e) => null != e.hiddenActivities && e.hiddenActivities.length > 0) &&
            (S[e] = M(Object.values(t).flatMap((e) => e.hiddenActivities ?? [])));
}
function M(e) {
    return 0 === e.length
        ? e
        : [...new Map([...e].reverse().map((e) => [`${e.application_id}:${e.party?.id}`, e])).values()];
}
function U(e) {
    let t = p[e];
    if (null == t) return;
    let n = s().maxBy(Object.values(t), (e) => e.processedAtTimestamp);
    (n.status !== h.clD.OFFLINE || (null != n.hiddenActivities && n.hiddenActivities.length > 0)) &&
        ((m[e] = n.status),
        v(e, n.activities),
        (S[e] = n.hiddenActivities ?? []),
        null != n.clientStatus && (N[e] = n.clientStatus));
}
function w(e) {
    let {
        guildId: t,
        userId: n,
        status: i,
        clientStatus: a,
        activities: s,
        hiddenActivities: l,
        processedAtTimestamp: o,
    } = e;
    if (n === A.default.getId()) return !1;
    let d = i === h.clD.OFFLINE && (null == l || 0 === l.length),
        c = p[n];
    if (null == c) {
        if (d) return !1;
        c = p[n] = {};
    }
    if (d) c[t] = { status: i, clientStatus: a, activities: I, hiddenActivities: I, processedAtTimestamp: o };
    else {
        let e = s.length > 1 ? [...s].sort(y) : s,
            n = M(l ?? []),
            d = c[t];
        ((s = null != d && r()(d.activities, e) ? d.activities : e),
            (c[t] = { status: i, clientStatus: a, activities: s, hiddenActivities: n, processedAtTimestamp: o }));
    }
    return (delete C[n], P(n), !0);
}
function G(e) {
    let {
        guildId: t,
        userId: n,
        status: i,
        clientStatus: r,
        activities: a,
        hiddenActivities: s,
        processedAtTimestamp: l,
    } = e;
    if (n === A.default.getId()) return;
    let o = i === h.clD.OFFLINE && (null == s || 0 === s.length),
        d = p[n];
    if (null == d) {
        if (o) return;
        d = p[n] = {};
    }
    if (o) d[t] = { status: i, clientStatus: r, activities: I, hiddenActivities: I, processedAtTimestamp: l };
    else {
        let e = a.length > 1 ? [...a].sort(y) : a,
            n = M(s ?? []);
        d[t] = { status: i, clientStatus: r, activities: e, hiddenActivities: n, processedAtTimestamp: l };
    }
}
function x(e, t) {
    if (t === A.default.getId()) return !1;
    let n = p[t];
    if (null == n || null == n[e]) return !1;
    (delete n[e], 0 === Object.keys(n).length && delete p[t], P(t));
}
function k(e) {
    for (let t of E.default.keys(p)) x(e, t);
}
class F extends o.Ay.Store {
    static displayName = "PresenceStore";
    initialize() {
        this.waitFor(A.default, f.default);
    }
    setCurrentUserOnConnectionOpen(e, t) {
        ((m[A.default.getId()] = e), v(A.default.getId(), [...t].sort(y)));
    }
    getStatus(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : h.clD.OFFLINE,
            i = f.default.getUser(e);
        if ((null != i && i.hasFlag(h.nhx.BOT_HTTP_INTERACTIONS) && (n = h.clD.UNKNOWN), null == t)) return m[e] ?? n;
        let r = O(e, t);
        return r?.status ?? n;
    }
    getActivities(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null == t) return D(T[e] ?? I);
        let n = O(e, t);
        return null == n || null == n.activities ? I : D(L(n.activities));
    }
    getUnfilteredActivities(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null == t) return g[e] ?? I;
        let n = O(e, t);
        return null == n || null == n.activities ? I : n.activities;
    }
    getHiddenActivities(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null == t ? (S[e] ?? I) : (O(e, t)?.hiddenActivities ?? I);
    }
    getPrimaryActivity(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getActivities(e, t).filter((e) => e.type !== l.$.HANG_STATUS)[0];
    }
    getAllApplicationActivities(e) {
        let t = [];
        for (let n of E.default.keys(T))
            for (let i of T[n]) i.application_id === e && t.push({ userId: n, activity: i });
        return t;
    }
    getApplicationActivity(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        return this.findActivity(e, (e) => e.application_id === t, n, !0);
    }
    findActivity(e, t) {
        let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
            i = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        i = i ?? !1;
        let r = this.getActivities(e, n);
        return (i && (r = r.concat(this.getHiddenActivities(e, n))), r.find(t));
    }
    getActivityMetadata(e) {
        return C[e];
    }
    getUserIds() {
        return E.default.keys(g);
    }
    isMobileOnline(e) {
        let t = N[e];
        return (
            null != t &&
            t[h.xfJ.MOBILE] === h.clD.ONLINE &&
            t[h.xfJ.DESKTOP] !== h.clD.ONLINE &&
            t[h.xfJ.VR] !== h.clD.ONLINE
        );
    }
    isVROnline(e) {
        let t = N[e];
        return null != t && t[h.xfJ.VR] === h.clD.ONLINE;
    }
    getClientStatus(e) {
        return N[e];
    }
    getState() {
        return {
            presencesForGuilds: p,
            statuses: m,
            activities: g,
            filteredActivities: T,
            hiddenActivities: S,
            activityMetadata: C,
            clientStatuses: N,
        };
    }
}
let B = new F(d.h, {
    CONNECTION_OPEN: function () {
        return !0;
    },
    CONNECTION_OPEN_SUPPLEMENTAL: function (e) {
        let { guilds: t, presences: n } = e,
            i = A.default.getId();
        ((p = {}),
            (C = {}),
            (m = { [i]: m[i] }),
            (g = { [i]: g[i] }),
            (T = { [i]: T[i] }),
            (S = { [i]: S[i] }),
            (N = { [i]: {} }));
        let r = new Set();
        (t.forEach((e) => {
            e.presences.forEach((t) => {
                let {
                    user: n,
                    status: i,
                    clientStatus: a,
                    activities: s,
                    hiddenActivities: l,
                    processedAtTimestamp: o,
                } = t;
                (G({
                    guildId: e.id,
                    userId: n.id,
                    status: i,
                    clientStatus: a,
                    activities: s,
                    hiddenActivities: l,
                    processedAtTimestamp: o,
                }),
                    r.add(n.id));
            });
        }),
            n.forEach((e) => {
                let {
                    user: t,
                    status: n,
                    clientStatus: i,
                    activities: a,
                    hiddenActivities: s,
                    processedAtTimestamp: l,
                } = e;
                null != t &&
                    (G({
                        guildId: h.ME,
                        userId: t.id,
                        status: n,
                        clientStatus: i,
                        activities: a,
                        hiddenActivities: s,
                        processedAtTimestamp: l,
                    }),
                    r.add(t.id));
            }),
            r.delete(i),
            r.forEach(U));
    },
    OVERLAY_INITIALIZE: function (e) {
        let { presences: t } = e;
        ((p = t.presencesForGuilds),
            (m = t.statuses),
            (g = t.activities),
            (S = t.hiddenActivities),
            (C = t.activityMetadata));
    },
    GUILD_CREATE: function (e) {
        let { guild: t } = e;
        t.presences.forEach((e) => {
            let {
                user: n,
                status: i,
                clientStatus: r,
                activities: a,
                hiddenActivities: s,
                processedAtTimestamp: l,
            } = e;
            w({
                guildId: t.id,
                userId: n.id,
                status: i,
                clientStatus: r,
                activities: a,
                hiddenActivities: s,
                processedAtTimestamp: l,
            });
        });
    },
    GUILD_DELETE: function (e) {
        let { guild: t } = e;
        k(t.id);
    },
    GUILD_MEMBER_REMOVE: function (e) {
        let { guildId: t, user: n } = e;
        return x(t, n.id);
    },
    PRESENCE_UPDATES: function (e) {
        let { updates: t } = e;
        return t
            .map((e) => {
                let {
                    guildId: t,
                    user: n,
                    status: i,
                    clientStatus: r,
                    activities: a,
                    hiddenActivities: s,
                    processedAtTimestamp: l,
                } = e;
                return w({
                    guildId: t ?? h.ME,
                    userId: n.id,
                    status: i,
                    clientStatus: r,
                    activities: a,
                    hiddenActivities: s,
                    processedAtTimestamp: l,
                });
            })
            .some((e) => e);
    },
    PRESENCES_REPLACE: function (e) {
        let { presences: t } = e;
        (k(h.ME),
            t.forEach((e) => {
                let {
                    user: t,
                    status: n,
                    clientStatus: i,
                    activities: r,
                    hiddenActivities: a,
                    processedAtTimestamp: s,
                } = e;
                null != t &&
                    w({
                        guildId: h.ME,
                        userId: t.id,
                        status: n,
                        clientStatus: i,
                        activities: r,
                        hiddenActivities: a,
                        processedAtTimestamp: s,
                    });
            }));
    },
    ACTIVITY_METADATA_UPDATE: function (e) {
        let { userId: t, metadata: n } = e;
        return ((C[t] = n), !1);
    },
    THREAD_MEMBER_LIST_UPDATE: function (e) {
        let { guildId: t, members: n } = e;
        n.forEach((e) => {
            null != e.presence &&
                w({
                    guildId: t,
                    userId: e.user_id,
                    status: e.presence.status,
                    clientStatus: e.presence.clientStatus,
                    activities: e.presence.activities,
                    hiddenActivities: e.presence.hiddenActivities,
                    processedAtTimestamp: e.presence.processedAtTimestamp,
                });
        });
    },
    THREAD_MEMBERS_UPDATE: function (e) {
        let { guildId: t, addedMembers: n } = e;
        n?.forEach((e) => {
            null != e.presence &&
                w({
                    guildId: t,
                    userId: e.userId,
                    status: e.presence.status,
                    clientStatus: e.presence.clientStatus,
                    activities: e.presence.activities,
                    hiddenActivities: e.presence.hiddenActivities,
                    processedAtTimestamp: e.presence.processedAtTimestamp,
                });
        });
    },
    SELF_PRESENCE_STORE_UPDATE: function (e) {
        let t = A.default.getId();
        if (m[t] === e.status && g[t] === e.activities && S[t] === e.hiddenActivities) return !1;
        ((m[t] = e.status), v(t, [...e.activities].sort(y)), (S[t] = [...e.hiddenActivities].sort(y)), delete C[t]);
    },
});
n.d(t, {}, { A: B, m: y });
