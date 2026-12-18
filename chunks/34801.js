var l = n(855986),
    s = n(73153);
let r = new Map();
class u extends l.Ay.Store {
    static displayName = "ConjureServerProjectVisitStore";
    getVisit(e) {
        return r.get(e) ?? null;
    }
}
let i = new u(s.h, {
    CONJURE_SERVER_PROJECT_VISIT: function (e) {
        let { projectId: t, open: n } = e,
            l = Date.now();
        if (n) return (r.set(t, { openedAt: l, closedAt: null }), !0);
        let s = r.get(t);
        return null != s && null == s.closedAt && (r.set(t, { ...s, closedAt: l }), !0);
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return r.delete(t);
    },
    LOGOUT: function () {
        r = new Map();
    },
});
n.d(t, {}, { A: i });
