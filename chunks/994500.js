var i = n(855986),
    r = n(73153),
    a = n(518782),
    s = n(383233),
    l = n(287809),
    o = n(652215),
    d = n(235627);
let c = new Map(),
    u = {},
    _ = {},
    E = {},
    A = new Set(),
    f = new Set(),
    h = new Set(),
    I = {},
    p = 0,
    m = {},
    g = 0,
    T = 0,
    S = 0,
    N = { friends: void 0, blocked: void 0, ignored: void 0, blockedOrIgnored: void 0 },
    C = new Set();
function O(e) {
    e === o.eA$.FRIEND
        ? C.add("friends")
        : e === o.eA$.BLOCKED && (C.add("blocked"), C.add("ignored"), C.add("blockedOrIgnored"));
}
function R() {
    (C.add("ignored"), C.add("blockedOrIgnored"));
}
function L() {
    (C.add("friends"), C.add("blocked"), C.add("ignored"), C.add("blockedOrIgnored"));
}
function y() {
    for (let e of C) N[e] = void 0;
    C.clear();
}
function b(e) {
    f.has(e) || (f.add(e), R());
}
function D(e) {
    f.delete(e) && R();
}
let v = new Map();
function P(e, t) {
    let n = c.get(e);
    if (n === t) return;
    (null != n && v.get(n)?.delete(e), c.set(e, t));
    let i = v.get(t);
    (null != i ? i.add(e) : v.set(t, new Set([e])), O(n), O(t));
}
function M(e) {
    let t = c.get(e);
    null != t && (c.delete(e), v.get(t)?.delete(e), O(t));
}
function U() {
    ((T = A.size), (S = h.size), (g = Math.max((v.get(o.eA$.PENDING_INCOMING)?.size ?? 0) - T - S, 0)), p++);
}
class w extends i.Ay.Store {
    static displayName = "RelationshipStore";
    initialize() {
        this.waitFor(l.default);
    }
    isFriend(e) {
        return null != e && c.get(e) === o.eA$.FRIEND;
    }
    isBlockedOrIgnored(e) {
        return this.isBlocked(e) || this.isIgnored(e);
    }
    isBlockedOrIgnoredForMessage(e) {
        return this.isBlockedForMessage(e) || this.isIgnoredForMessage(e);
    }
    isBlocked(e) {
        return null != e && c.get(e) === o.eA$.BLOCKED;
    }
    isBlockedForMessage(e) {
        if (null != e.author && c.get(e.author.id) === o.eA$.BLOCKED) return !0;
        if (e instanceof s.Ay) {
            if (this.isBlocked(e.interactionMetadata?.user?.id)) return !0;
        } else if (this.isBlocked(e.interaction_metadata?.user?.id)) return !0;
        let t = e instanceof s.Ay ? e.guildSpaceData?.leaderboard : e.guild_space_data?.leaderboard;
        return null != t && (0, a.e7)(t).some((e) => this.isBlocked(e));
    }
    isIgnored(e) {
        return null != e && c.get(e) !== o.eA$.BLOCKED && f.has(e);
    }
    isIgnoredForMessage(e) {
        if (null != e.author && this.isIgnored(e.author.id)) return !0;
        if (e instanceof s.Ay) {
            if (this.isIgnored(e.interactionMetadata?.user?.id)) return !0;
        } else if (this.isIgnored(e.interaction_metadata?.user?.id)) return !0;
        let t = e instanceof s.Ay ? e.guildSpaceData?.leaderboard : e.guild_space_data?.leaderboard;
        return null != t && (0, a.e7)(t).some((e) => this.isIgnored(e));
    }
    isUnfilteredPendingIncoming(e) {
        return c.get(e) === o.eA$.PENDING_INCOMING && !this.isSpam(e) && !this.isIgnored(e);
    }
    getPendingCount() {
        return g;
    }
    getSpamCount() {
        return T;
    }
    getPendingIgnoredCount() {
        return S;
    }
    getOutgoingCount() {
        return v.get(o.eA$.PENDING_OUTGOING)?.size ?? 0;
    }
    getFriendCount() {
        return v.get(o.eA$.FRIEND)?.size ?? 0;
    }
    getRelationshipCount() {
        return c.size;
    }
    getMutableRelationships() {
        return c;
    }
    getVersion() {
        return p;
    }
    isSpam(e) {
        return A.has(e);
    }
    getRelationshipType(e) {
        let t = c.get(e);
        return null != t ? t : o.eA$.NONE;
    }
    getNickname(e) {
        return u[e];
    }
    getSince(e) {
        return _[e];
    }
    getSinces() {
        return _;
    }
    getNote(e) {
        return E[e];
    }
    getFriendIDs() {
        return (null == N.friends && (N.friends = Array.from(v.get(o.eA$.FRIEND) ?? [])), N.friends);
    }
    getBlockedIDs() {
        return (null == N.blocked && (N.blocked = Array.from(v.get(o.eA$.BLOCKED) ?? [])), N.blocked);
    }
    getIgnoredIDs() {
        return (null == N.ignored && (N.ignored = Array.from(f.values()).filter((e) => this.isIgnored(e))), N.ignored);
    }
    getBlockedOrIgnoredIDs() {
        if (null == N.blockedOrIgnored) {
            let e = new Set(f),
                t = v.get(o.eA$.BLOCKED);
            if (null != t) for (let n of t) e.add(n);
            N.blockedOrIgnored = e;
        }
        return N.blockedOrIgnored;
    }
    getOriginApplicationId(e) {
        return I[e];
    }
    isStranger(e) {
        if (null != m[e]) return m[e].expiry < Date.now() ? void delete m[e] : m[e].isStranger;
    }
}
let G = new w(r.h, {
    CONNECTION_OPEN: function (e) {
        (c.clear(),
            v.clear(),
            (u = {}),
            (_ = {}),
            (E = {}),
            f.clear(),
            A.clear(),
            h.clear(),
            L(),
            (I = {}),
            (m = {}),
            e.relationships.forEach((e) => {
                (P(e.id, e.type),
                    null != e.nickname && (u[e.id] = e.nickname),
                    null != e.since && (_[e.id] = e.since),
                    null != e.note && (E[e.id] = e.note),
                    e.is_spam_request && A.add(e.id),
                    null != e.origin_application_id && (I[e.id] = e.origin_application_id),
                    e.user_ignored && (b(e.id), e.type === o.eA$.PENDING_INCOMING && h.add(e.id)));
            }),
            y(),
            U());
    },
    OVERLAY_INITIALIZE: function (e) {
        for (let [t, n] of (c.clear(), v.clear(), L(), e.relationships)) P(t, n);
        (y(), U());
    },
    RELATIONSHIP_ADD: function (e) {
        let t = c.get(e.relationship.id);
        (P(e.relationship.id, e.relationship.type),
            null != e.relationship.nickname && (u = { ...u, [e.relationship.id]: e.relationship.nickname }),
            null != e.relationship.since && (_ = { ..._, [e.relationship.id]: e.relationship.since }),
            null != e.relationship.note && (E = { ...E, [e.relationship.id]: e.relationship.note }),
            null != e.relationship.originApplicationId &&
                (I = { ...I, [e.relationship.id]: e.relationship.originApplicationId }),
            e.relationship.isSpamRequest ? A.add(e.relationship.id) : A.delete(e.relationship.id),
            e.relationship.userIgnored
                ? (b(e.relationship.id),
                  e.relationship.type === o.eA$.PENDING_INCOMING
                      ? h.add(e.relationship.id)
                      : e.relationship.type === o.eA$.FRIEND && h.delete(e.relationship.id))
                : (D(e.relationship.id), h.delete(e.relationship.id)),
            y(),
            U(),
            e.relationship.type === o.eA$.FRIEND &&
                t === o.eA$.PENDING_OUTGOING &&
                r.h.dispatch({ type: "FRIEND_REQUEST_ACCEPTED", user: e.relationship.user }));
    },
    RELATIONSHIP_REMOVE: function (e) {
        (M(e.relationship.id),
            null != u[e.relationship.id] && ((u = { ...u }), delete u[e.relationship.id]),
            null != _[e.relationship.id] && ((_ = { ..._ }), delete _[e.relationship.id]),
            null != E[e.relationship.id] && ((E = { ...E }), delete E[e.relationship.id]),
            null != I[e.relationship.id] && ((I = { ...I }), delete I[e.relationship.id]),
            e.relationship.userIgnored || D(e.relationship.id),
            h.delete(e.relationship.id),
            A.delete(e.relationship.id),
            y(),
            U());
    },
    RELATIONSHIP_UPDATE: function (e) {
        let { relationship: t } = e;
        (P(t.id, t.type),
            null == t.since ? delete _[t.id] : (_[t.id] = t.since),
            null == t.nickname ? delete u[t.id] : (u[t.id] = t.nickname),
            null == t.note ? delete E[t.id] : (E[t.id] = t.note),
            t.isSpamRequest ? A.add(t.id) : A.delete(t.id),
            null != m[t.id] && delete m[t.id],
            null == t.originApplicationId ? delete I[t.id] : (I[t.id] = t.originApplicationId),
            t.userIgnored ? (b(t.id), t.type === o.eA$.PENDING_INCOMING && h.add(t.id)) : (D(t.id), h.delete(t.id)),
            y(),
            U());
    },
    RELATIONSHIP_PENDING_INCOMING_REMOVED: function (e) {
        let { filters: t } = e,
            n = !1;
        for (let e of c.keys())
            c.get(e) === o.eA$.PENDING_INCOMING &&
                (null == t ||
                    0 === t.length ||
                    (t.includes(d.w.SPAM) && A.has(e)) ||
                    (t.includes(d.w.IGNORED) && h.has(e))) &&
                (M(e), A.delete(e), h.delete(e), delete m[e], (n = !0));
        if (!n) return !1;
        (y(), U());
    },
    RELATIONSHIP_IGNORE_USER_SUCCESS: function (e) {
        let { userId: t } = e;
        (b(t), c.get(t) === o.eA$.PENDING_INCOMING && h.add(t), y(), U());
    },
    RELATIONSHIP_UNIGNORE_USER_SUCCESS: function (e) {
        let { userId: t } = e;
        (D(t), h.delete(t), y(), U());
    },
    UPDATE_STRANGER_STATUS: function (e) {
        m[e.userId] = { expiry: Date.now() + 3e5, isStranger: e.isStranger };
    },
});
n.d(t, {}, { A: G });
