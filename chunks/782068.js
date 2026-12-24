(n(134528), n(947204));
var r = n(855986),
    l = n(73153);
let s = new Map(),
    i = new Map(),
    a = new Map(),
    o = new Set(),
    d = new Map(),
    c = new Map();
class u extends r.Ay.Store {
    getCopy(e) {
        return s.get(e) ?? null;
    }
    getLastSync(e) {
        return i.get(e) ?? null;
    }
    isCheckingSync(e) {
        return o.has(e);
    }
    getManualCheckedAtMs(e) {
        return d.get(e) ?? null;
    }
    getDownstreamUpdates(e) {
        return c.get(e) ?? null;
    }
}
let p = new u(l.h, {
    CONJURE_COPY_STATE_SET: function (e) {
        let { projectId: t, event: n } = e;
        (c.delete(t),
            s.set(t, {
                sourceProjectId: n.source_project_id,
                sourceName: n.source_name ?? null,
                sourceApplicationId: n.source_application_id ?? null,
                updatesPaused: !0 === n.updates_paused,
            }));
    },
    CONJURE_COPY_SYNC_SET: function (e) {
        let { projectId: t, event: n } = e,
            r = o.has(t),
            l = a.get(t),
            s = (function (e) {
                if (null == e) return null;
                let t = Date.parse(e);
                return Number.isNaN(t) ? null : t;
            })(n.at);
        ("updating" !== n.status &&
            (o.delete(t),
            r && ("current" === n.status || "updated" === n.status) && null != s && n.at !== l && d.set(t, Date.now())),
            a.set(t, n.at),
            i.set(t, { status: n.status, atMs: s, message: n.message ?? null }));
    },
    CONJURE_COPY_SYNC_CHECK_REQUEST: function (e) {
        let { projectId: t } = e;
        return !o.has(t) && (o.add(t), !0);
    },
    CONJURE_COPY_SYNC_CHECK_UNANSWERED: function (e) {
        let { projectId: t } = e;
        return o.delete(t);
    },
    CONJURE_DOWNSTREAM_UPDATES_SET: function (e) {
        let { projectId: t, event: n } = e;
        (s.delete(t),
            i.delete(t),
            a.delete(t),
            o.delete(t),
            d.delete(t),
            c.set(t, { enabled: n.enabled, pending: !1, error: n.error ?? null }));
    },
    CONJURE_DOWNSTREAM_UPDATES_REQUEST: function (e) {
        let { projectId: t, enabled: n } = e;
        return null != c.get(t) && (c.set(t, { enabled: n, pending: !0, error: null }), !0);
    },
    CONJURE_DOWNSTREAM_UPDATES_UNANSWERED: function (e) {
        let { projectId: t, enabled: n } = e;
        return c.get(t)?.pending === !0 && (c.set(t, { enabled: n, pending: !1, error: null }), !0);
    },
});
n.d(t, {}, { A: p });
