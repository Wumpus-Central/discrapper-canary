var l = t(855986),
    a = t(73153),
    u = t(811587),
    r = t(505807);
let i = { byProject: {} },
    c = i;
function s(e) {
    if (null == c.byProject[e]) return !1;
    let { [e]: n, ...t } = c.byProject;
    return ((c = { byProject: t }), !0);
}
class p extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize(e) {
        c = e ?? i;
    }
    getState() {
        return c;
    }
    getPending(e) {
        return c.byProject[e] ?? null;
    }
}
let f = new p(a.h, {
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
            a = c.byProject[n];
        if (null == a || null == l) return !1;
        let i = (e) =>
            null != e &&
            !l.views.some((n) => {
                let { id: t } = n;
                return t === e;
            });
        return i(a.activity) || i(a.voiceChannel) ? s(n) : !!(0, u.l)(t) && !(0, r.T)(l, a) && s(n);
    },
});
t.d(n, {}, { A: f });
