var l = t(855986),
    a = t(73153),
    i = t(811587),
    u = t(505807);
let r = { byProject: {} },
    c = r,
    s = {};
function h(e) {
    if ((delete s[e], null == c.byProject[e])) return !1;
    let { [e]: n, ...t } = c.byProject;
    return ((c = { byProject: t }), !0);
}
class p extends l.Ay.PersistedStore {
    static displayName = "ConjurePendingViewPlacementStore";
    static persistKey = "ConjurePendingViewPlacement";
    initialize() {
        ((c = r), (s = {}));
    }
    getState() {
        return c;
    }
    getPending(e) {
        return c.byProject[e] ?? null;
    }
}
let o = new p(a.h, {
    CONJURE_PENDING_VIEW_PLACEMENT_SET: function (e) {
        let { projectId: n, placement: t, baseRequestedAppLauncher: l } = e;
        if (null == t) return h(n);
        s[n] = l ?? null;
        let a = c.byProject[n];
        return (
            (a?.activity !== t.activity || a.voiceChannel !== t.voiceChannel) &&
            ((c = { byProject: { ...c.byProject, [n]: t } }), !0)
        );
    },
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let { projectId: n, publishState: t, views: l } = e,
            a = c.byProject[n];
        if (null == a || null == l) return !1;
        let r = (e) =>
            null != e &&
            !l.views.some((n) => {
                let { id: t } = n;
                return t === e;
            });
        if (r(a.activity) || r(a.voiceChannel)) return h(n);
        if (null != l.requestedAppLauncher) {
            let e = s[n] ?? null;
            return l.requestedAppLauncher !== e && h(n);
        }
        return !!(0, i.lE)(t) && !(0, u.T)(l, a) && h(n);
    },
});
t.d(n, {}, { A: o });
