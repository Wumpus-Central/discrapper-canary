var r = l(855986),
    n = l(73153),
    i = l(290863),
    u = l(189117),
    s = l(652215);
let E = [],
    a = new Map(),
    f = new Map(),
    c = new Map(),
    d = new Map(),
    A = new Map();
function _(e) {
    d.delete(e);
    let t = `${e}:`;
    for (let e of Array.from(A.keys())) e.startsWith(t) && A.delete(e);
}
function o(e) {
    return e.find((e) => (0, u.$_)(e) && e.party?.id != null)?.party?.id ?? null;
}
function p(e, t) {
    let l = f.get(e) ?? null;
    if (t === l) return null != t && (_(t), !0);
    if (null != l) {
        f.delete(e);
        let t = c.get(l);
        (t?.delete(e), t?.size === 0 && c.delete(l), _(l));
    }
    if (null != t) {
        f.set(e, t);
        let l = c.get(t);
        (null == l && ((l = new Set()), c.set(t, l)), l.add(e), _(t));
    }
    return !0;
}
function T(e) {
    return p(e, o(i.A.getUnfilteredActivities(e)));
}
function g(e) {
    let t = !1;
    for (let l of e) T(l) && (t = !0);
    return t;
}
function S() {
    let e = new Set(i.A.getUserIds()),
        t = g(e);
    for (let l of Array.from(f.keys())) !e.has(l) && p(l, null) && (t = !0);
    return t;
}
class U extends r.Ay.Store {
    initialize() {
        (this.waitFor(i.A), S());
    }
    getActiveUserIds(e, t) {
        let l = a.get(e);
        if (null != l) return l;
        let r = c.get(e);
        if (null == r || 0 === r.size) return E;
        let n = d.get(e);
        if ((null == n && ((n = [...r]), d.set(e, n)), null == t)) return n;
        let u = `${e}:${t}`,
            f = A.get(u);
        if (null != f) return f;
        let _ = n.filter((l) => i.A.getStatus(l, t) === s.clD.OFFLINE || o(i.A.getUnfilteredActivities(l, t)) === e),
            p = 0 === _.length ? E : _.length === n.length ? n : _;
        return (A.set(u, p), p);
    }
}
let I = new U(n.h, {
    CONJURE_ACTIVE_USERS_SET: function (e) {
        let { projectId: t, userIds: l } = e;
        a.set(t, l);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: l } = e;
        return "open" !== l && a.delete(t);
    },
    CONNECTION_OPEN_SUPPLEMENTAL: S,
    OVERLAY_INITIALIZE: S,
    PRESENCES_REPLACE: S,
    GUILD_CREATE: (e) => {
        let { guild: t } = e;
        return g((t.presences ?? []).map((e) => e.user.id));
    },
    GUILD_DELETE: () => g(Array.from(f.keys())),
    GUILD_MEMBER_REMOVE: (e) => {
        let { user: t } = e;
        return f.has(t.id) && T(t.id);
    },
    PRESENCE_UPDATES: (e) => {
        let { updates: t } = e;
        return g(t.map((e) => e.user.id));
    },
    THREAD_MEMBER_LIST_UPDATE: (e) => {
        let { members: t } = e;
        return g(t.filter((e) => null != e.presence).map((e) => e.user_id));
    },
    THREAD_MEMBERS_UPDATE: (e) => {
        let { addedMembers: t } = e;
        return null != t && g(t.filter((e) => null != e.presence).map((e) => e.userId));
    },
    LOGOUT: function () {
        return (0 !== a.size || 0 !== f.size) && (a.clear(), f.clear(), c.clear(), d.clear(), A.clear(), !0);
    },
});
l.d(t, {}, { A: I });
