var l = n(855986),
    i = n(73153),
    r = n(811587),
    a = n(505807);
let u = { byProject: {} },
    s = u;
function o(e) {
    if (null == s.byProject[e]) return !1;
    let { [e]: t, ...n } = s.byProject;
    return ((s = { byProject: n }), !0);
}
class c extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize() {
        s = u;
    }
    getState() {
        return s;
    }
    getPending(e) {
        return s.byProject[e] ?? null;
    }
}
let d = new c(i.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: t, placement: n } = e;
        if (null == n) return o(t);
        let l = s.byProject[t];
        return (
            (l?.activity !== n.activity || l.voiceChannel !== n.voiceChannel) &&
            ((s = { byProject: { ...s.byProject, [t]: n } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: t, publishState: n, views: l } = e,
            i = s.byProject[t];
        if (null == i || null == l) return !1;
        let u = (e) =>
            null != e &&
            !l.views.some((t) => {
                let { id: n } = t;
                return n === e;
            });
        return u(i.activity) || u(i.voiceChannel) ? o(t) : !!(0, r.lE)(n) && !(0, a.T)(l, i) && o(t);
    },
});
n.d(t, {}, { A: d });
