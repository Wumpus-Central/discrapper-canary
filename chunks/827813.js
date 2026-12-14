var n = r(855986),
    s = r(73153),
    l = r(46653);
let i = [],
    u = { projectIdsByUser: {} },
    c = u;
function o() {
    return l.default.getId() ?? null;
}
function d() {
    let e = o();
    return null == e ? i : (c.projectIdsByUser[e] ?? i);
}
class p extends n.Ay.PersistedStore {
    static displayName = "ConjurePinnedAppsStore";
    static persistKey = "ConjurePinnedApps";
    initialize(e) {
        this.waitFor(l.default);
        let t = e?.projectIdsByUser;
        if (null == t || "object" != typeof t) {
            c = u;
            return;
        }
        let r = {};
        for (let [e, n] of Object.entries(t)) {
            if (!Array.isArray(n)) continue;
            let t = [...new Set(n.filter((e) => "string" == typeof e && e.length > 0))];
            t.length > 0 && (r[e] = t);
        }
        c = { projectIdsByUser: r };
    }
    getState() {
        return c;
    }
    getPinnedProjectIds() {
        return d();
    }
    isPinned(e) {
        return null != e && d().includes(e);
    }
}
function f(e) {
    let t = o();
    if (null == t) return !1;
    let r = c.projectIdsByUser[t];
    if (null == r || !r.includes(e)) return !1;
    let n = r.filter((t) => t !== e),
        s = { ...c.projectIdsByUser };
    return (n.length > 0 ? (s[t] = n) : delete s[t], (c = { projectIdsByUser: s }), !0);
}
function U(e) {
    let { project: t } = e;
    return null != t && "user" !== t.install_scope && f(t.id);
}
function a() {
    return !0;
}
let C = new p(s.h, {
    CONJURE_RAIL_APP_PIN: function (e) {
        let { projectId: t } = e,
            r = o();
        if (null == r) return !1;
        let n = c.projectIdsByUser[r] ?? [];
        return !n.includes(t) && ((c = { projectIdsByUser: { ...c.projectIdsByUser, [r]: [...n, t] } }), !0);
    },
    CONJURE_RAIL_APP_UNPIN: function (e) {
        let { projectId: t } = e;
        return f(t);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return f(t);
    },
    CONJURE_PROJECT_UPDATE: U,
    CONJURE_PROJECT_UPDATE_SUCCESS: U,
    CONNECTION_OPEN: a,
    LOGOUT: a,
});
r.d(t, {}, { A: C });
