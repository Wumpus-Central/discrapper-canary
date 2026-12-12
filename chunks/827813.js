var s = r(855986),
    n = r(73153),
    l = r(46653);
let i = [],
    a = { projectIdsByUser: {} },
    c = a;
function u() {
    return l.default.getId() ?? null;
}
function p() {
    let e = u();
    return null == e ? i : (c.projectIdsByUser[e] ?? i);
}
class d extends s.Ay.PersistedStore {
    static displayName = "ConjurePinnedAppsStore";
    static persistKey = "ConjurePinnedApps";
    initialize(e) {
        this.waitFor(l.default);
        let t = e?.projectIdsByUser;
        if (null == t || "object" != typeof t) {
            c = a;
            return;
        }
        let r = {};
        for (let [e, s] of Object.entries(t)) {
            if (!Array.isArray(s)) continue;
            let t = [...new Set(s.filter((e) => "string" == typeof e && e.length > 0))];
            t.length > 0 && (r[e] = t);
        }
        c = { projectIdsByUser: r };
    }
    getState() {
        return c;
    }
    getPinnedProjectIds() {
        return p();
    }
    isPinned(e) {
        return null != e && p().includes(e);
    }
}
function o(e) {
    let t = u();
    if (null == t) return !1;
    let r = c.projectIdsByUser[t];
    if (null == r || !r.includes(e)) return !1;
    let s = r.filter((t) => t !== e),
        n = { ...c.projectIdsByUser };
    return (s.length > 0 ? (n[t] = s) : delete n[t], (c = { projectIdsByUser: n }), !0);
}
function N(e) {
    let { project: t } = e;
    return null != t && "user" !== t.install_scope && o(t.id);
}
function f() {
    return !0;
}
let U = new d(n.h, {
    CONJURE_RAIL_APP_PIN: function (e) {
        let { projectId: t } = e,
            r = u();
        if (null == r) return !1;
        let s = c.projectIdsByUser[r] ?? [];
        return !s.includes(t) && ((c = { projectIdsByUser: { ...c.projectIdsByUser, [r]: [...s, t] } }), !0);
    },
    CONJURE_RAIL_APP_UNPIN: function (e) {
        let { projectId: t } = e;
        return o(t);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return o(t);
    },
    CONJURE_PROJECT_UPDATE: N,
    CONJURE_PROJECT_UPDATE_SUCCESS: N,
    CONNECTION_OPEN: f,
    LOGOUT: f,
});
r.d(t, {}, { A: U });
