var r = n(812729),
    o = n.n(r),
    a = n(855986),
    i = n(73153);
let l = Object.freeze([]),
    s = new Map(),
    _ = new Map();
function c(e) {
    if (null == e) return null;
    let t = null;
    for (let n of s.values()) n.applicationId === e && (null == t || n.updatedAt >= t.updatedAt) && (t = n);
    return t;
}
class d extends a.Ay.Store {
    static displayName = "ConjurePreviewPresenceStore";
    getLocalActivity(e) {
        return c(e)?.activity ?? null;
    }
    getLocalUpdatedAt(e) {
        return c(e)?.updatedAt ?? 0;
    }
    getRemoteEntries(e) {
        return _.get(e) ?? l;
    }
}
let u = new d(i.h, {
    CONJURE_PREVIEW_ACTIVITY_UPDATE: function (e) {
        let { socketId: t, applicationId: n, frameId: r, activity: a } = e;
        if (null == a || null == n) return s.delete(t);
        let i = s.get(t);
        return (
            !(null != i && i.applicationId === n && o()(i.activity, a)) &&
            (s.set(t, { applicationId: n, frameId: r, activity: a, updatedAt: Date.now() }), !0)
        );
    },
    CONJURE_PREVIEW_ACTIVITIES_SET: function (e) {
        let { projectId: t, entries: n } = e,
            r = _.get(t) ?? l;
        return !o()(r, n) && (0 === n.length ? _.delete(t) : _.set(t, n), !0);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: n } = e;
        return "open" !== n && _.delete(t);
    },
    RPC_APP_DISCONNECTED: function (e) {
        let { socketId: t } = e;
        return s.delete(t);
    },
    FRAME_STOP: function (e) {
        let { applicationId: t, frameId: n } = e,
            r = !1;
        for (let [e, o] of s) (null != n ? o.frameId === n : o.applicationId === t) && (s.delete(e), (r = !0));
        return r;
    },
    LOGOUT: function () {
        return (0 !== s.size || 0 !== _.size) && (s.clear(), _.clear(), !0);
    },
});
n.d(t, {}, { A: u });
