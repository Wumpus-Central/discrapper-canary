(n(134528), n(947204));
var r = n(855986),
    l = n(73153);
let s = new Map(),
    i = new Map(),
    a = new Map();
function o(e) {
    if (null == e) return null;
    let t = Date.parse(e);
    return Number.isNaN(t) ? null : t;
}
class d extends r.Ay.Store {
    getCopy(e) {
        return s.get(e) ?? null;
    }
    getLastSync(e) {
        return i.get(e) ?? null;
    }
    getDownstreamUpdates(e) {
        return a.get(e) ?? null;
    }
}
let u = new d(l.h, {
    CONJURE_COPY_STATE_SET: function (e) {
        let { projectId: t, event: n } = e;
        (a.delete(t),
            s.set(t, {
                sourceProjectId: n.source_project_id,
                sourceName: n.source_name ?? null,
                sourceApplicationId: n.source_application_id ?? null,
                updatesPaused: !0 === n.updates_paused,
            }));
    },
    CONJURE_COPY_SYNC_SET: function (e) {
        let { projectId: t, event: n } = e,
            r = o(n.at),
            l = i.get(t)?.lastUpdatedAtMs ?? null,
            s = o(n.last_updated_at) ?? ("updated" === n.status ? r : l);
        i.set(t, { status: n.status, atMs: r, lastUpdatedAtMs: s, message: n.message ?? null });
    },
    CONJURE_DOWNSTREAM_UPDATES_SET: function (e) {
        let { projectId: t, event: n } = e;
        (s.delete(t), i.delete(t), a.set(t, { enabled: n.enabled, pending: !1, error: n.error ?? null }));
    },
    CONJURE_DOWNSTREAM_UPDATES_REQUEST: function (e) {
        let { projectId: t, enabled: n } = e;
        return null != a.get(t) && (a.set(t, { enabled: n, pending: !0, error: null }), !0);
    },
    CONJURE_DOWNSTREAM_UPDATES_UNANSWERED: function (e) {
        let { projectId: t, enabled: n } = e;
        return a.get(t)?.pending === !0 && (a.set(t, { enabled: n, pending: !1, error: null }), !0);
    },
});
n.d(t, {}, { A: u });
