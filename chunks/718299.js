var r = n(855986),
    o = n(73153);
let a = new Map(),
    i = new Set();
function l(e) {
    (a.set(e, Date.now()), i.add(e));
}
class s extends r.Ay.Store {
    static displayName = "ConjureServerProjectActivityStore";
    getTurnStartedAt(e) {
        return a.get(e) ?? null;
    }
}
let _ = new s(o.h, {
    CONJURE_PROJECTS_FETCH_SUCCESS: function (e) {
        let { projects: t } = e,
            n = !1;
        for (let e of t) !0 !== e.running ? i.delete(e.id) : i.has(e.id) || (l(e.id), (n = !0));
        return n;
    },
    CONJURE_PROJECT_UPDATE: function (e) {
        let { projectId: t, running: n } = e;
        return n ? (l(t), !0) : (i.delete(t), !1);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return (i.delete(t), a.delete(t));
    },
    LOGOUT: function () {
        ((a = new Map()), (i = new Set()));
    },
});
n.d(t, {}, { A: _ });
