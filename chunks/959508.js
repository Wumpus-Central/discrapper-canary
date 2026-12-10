var l = t(855986),
    a = t(73153),
    u = t(811587),
    r = t(505807);
let i = { byProject: {} },
    s = i;
function c(e) {
    if (null == s.byProject[e]) return !1;
    let { [e]: n, ...t } = s.byProject;
    return ((s = { byProject: t }), !0);
}
class p extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize(e) {
        s = e ?? i;
    }
    getState() {
        return s;
    }
    getPending(e) {
        return s.byProject[e] ?? null;
    }
}
let f = new p(a.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: n, placement: t } = e;
        if (null == t) return c(n);
        let l = s.byProject[n];
        return (
            (l?.activity !== t.activity || l.voiceChannel !== t.voiceChannel) &&
            ((s = { byProject: { ...s.byProject, [n]: t } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: n, publishState: t, views: l } = e,
            a = s.byProject[n];
        if (null == a || null == l) return !1;
        let i = (e) =>
            null != e &&
            !l.views.some((n) => {
                let { id: t } = n;
                return t === e;
            });
        return i(a.activity) || i(a.voiceChannel) ? c(n) : !!(0, u.l)(t) && !(0, r.T)(l, a) && c(n);
    },
});
t.d(n, {}, { A: f });
