var l = n(855986),
    r = n(73153),
    i = n(811587),
    a = n(505807);
let s = { byProject: {} },
    u = s;
function o(e) {
    if (null == u.byProject[e]) return !1;
    let { [e]: t, ...n } = u.byProject;
    return ((u = { byProject: n }), !0);
}
class c extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize() {
        u = s;
    }
    getState() {
        return u;
    }
    getPending(e) {
        return u.byProject[e] ?? null;
    }
}
let d = new c(r.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: t, placement: n } = e;
        if (null == n) return o(t);
        let l = u.byProject[t];
        return (
            (l?.activity !== n.activity || l.voiceChannel !== n.voiceChannel) &&
            ((u = { byProject: { ...u.byProject, [t]: n } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: t, publishState: n, views: l } = e,
            r = u.byProject[t];
        if (null == r || null == l) return !1;
        let s = (e) =>
            null != e &&
            !l.views.some((t) => {
                let { id: n } = t;
                return n === e;
            });
        return s(r.activity) || s(r.voiceChannel) ? o(t) : !!(0, i.lE)(n) && !(0, a.T)(l, r) && o(t);
    },
});
n.d(t, {}, { A: d });
