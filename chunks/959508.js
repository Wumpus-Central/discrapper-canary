var l = t(855986),
    i = t(73153),
    a = t(811587),
    r = t(505807);
let u = { byProject: {} },
    s = u;
function o(e) {
    if (null == s.byProject[e]) return !1;
    let { [e]: n, ...t } = s.byProject;
    return ((s = { byProject: t }), !0);
}
class d extends l.Ay.PersistedStore {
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
let c = new d(i.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: n, placement: t } = e;
        if (null == t) return o(n);
        let l = s.byProject[n];
        return (
            (l?.activity !== t.activity || l.voiceChannel !== t.voiceChannel) &&
            ((s = { byProject: { ...s.byProject, [n]: t } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: n, publishState: t, views: l } = e,
            i = s.byProject[n];
        if (null == i || null == l) return !1;
        let u = (e) =>
            null != e &&
            !l.views.some((n) => {
                let { id: t } = n;
                return t === e;
            });
        return u(i.activity) || u(i.voiceChannel) ? o(n) : !!(0, a.lE)(t) && !(0, r.T)(l, i) && o(n);
    },
});
t.d(n, {}, { A: c });
