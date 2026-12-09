var l = t(855986),
    u = t(73153),
    a = t(811587),
    i = t(505807);
let r = { byProject: {} },
    c = r;
function s(e) {
    if (null == c.byProject[e]) return !1;
    let { [e]: n, ...t } = c.byProject;
    return ((c = { byProject: t }), !0);
}
class p extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize(e) {
        c = e ?? r;
    }
    getState() {
        return c;
    }
    getPending(e) {
        return c.byProject[e] ?? null;
    }
}
let f = new p(u.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: n, placement: t } = e;
        if (null == t) return s(n);
        let l = c.byProject[n];
        return (
            (l?.activity !== t.activity || l.voiceChannel !== t.voiceChannel) &&
            ((c = { byProject: { ...c.byProject, [n]: t } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: n, publishState: t, views: l } = e,
            u = c.byProject[n];
        if (null == u || null == l) return !1;
        let r = (e) =>
            null != e &&
            !l.views.some((n) => {
                let { id: t } = n;
                return t === e;
            });
        return r(u.activity) || r(u.voiceChannel) ? s(n) : !!(0, a.l)(t) && !(0, i.T)(l, u) && s(n);
    },
});
t.d(n, {}, { A: f });
