var l = n(855986),
    i = n(73153),
    r = n(811587),
    a = n(505807);
let u = { byProject: {} },
    o = u;
function s(e) {
    if (null == o.byProject[e]) return !1;
    let { [e]: t, ...n } = o.byProject;
    return ((o = { byProject: n }), !0);
}
class c extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize() {
        o = u;
    }
    getState() {
        return o;
    }
    getPending(e) {
        return o.byProject[e] ?? null;
    }
}
let d = new c(i.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: t, placement: n } = e;
        if (null == n) return s(t);
        let l = o.byProject[t];
        return (
            (l?.activity !== n.activity || l.voiceChannel !== n.voiceChannel) &&
            ((o = { byProject: { ...o.byProject, [t]: n } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: t, publishState: n, views: l } = e,
            i = o.byProject[t];
        if (null == i || null == l) return !1;
        let u = (e) =>
            null != e &&
            !l.views.some((t) => {
                let { id: n } = t;
                return n === e;
            });
        return u(i.activity) || u(i.voiceChannel) ? s(t) : !!(0, r.lE)(n) && !(0, a.T)(l, i) && s(t);
    },
});
n.d(t, {}, { A: d });
