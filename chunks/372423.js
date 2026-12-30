var n = l(812729),
    r = l.n(n),
    i = l(855986),
    a = l(73153);
let s = Object.freeze([]),
    u = new Map(),
    d = new Map();
function o(e) {
    if (null == e) return null;
    let t = null;
    for (let l of u.values()) l.applicationId === e && (null == t || l.updatedAt >= t.updatedAt) && (t = l);
    return t;
}
class c extends i.Ay.Store {
    static displayName = "ConjurePreviewPresenceStore";
    getLocalActivity(e) {
        return o(e)?.activity ?? null;
    }
    getLocalUpdatedAt(e) {
        return o(e)?.updatedAt ?? 0;
    }
    getRemoteEntries(e) {
        return d.get(e) ?? s;
    }
}
let f = new c(a.h, {
    CONJURE_PREVIEW_ACTIVITY_UPDATE: function (e) {
        let { socketId: t, applicationId: l, frameId: n, activity: i } = e;
        if (null == i || null == l) return u.delete(t);
        let a = u.get(t);
        return (
            !(null != a && a.applicationId === l && r()(a.activity, i)) &&
            (u.set(t, { applicationId: l, frameId: n, activity: i, updatedAt: Date.now() }), !0)
        );
    },
    CONJURE_PREVIEW_ACTIVITIES_SET: function (e) {
        let { projectId: t, entries: l } = e,
            n = d.get(t) ?? s;
        return !r()(n, l) && (0 === l.length ? d.delete(t) : d.set(t, l), !0);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: l } = e;
        return "open" !== l && d.delete(t);
    },
    RPC_APP_DISCONNECTED: function (e) {
        let { socketId: t } = e;
        return u.delete(t);
    },
    FRAME_STOP: function (e) {
        let { applicationId: t, frameId: l } = e,
            n = !1;
        for (let [e, r] of u) (null != l ? r.frameId === l : r.applicationId === t) && (u.delete(e), (n = !0));
        return n;
    },
    LOGOUT: function () {
        return (0 !== u.size || 0 !== d.size) && (u.clear(), d.clear(), !0);
    },
});
l.d(t, {}, { A: f });
