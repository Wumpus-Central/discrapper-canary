var n = l(812729),
    i = l.n(n),
    r = l(855986),
    a = l(73153);
let s = Object.freeze([]),
    u = new Map(),
    o = new Map();
function d(e) {
    if (null == e) return null;
    let t = null;
    for (let l of u.values()) l.applicationId === e && (null == t || l.updatedAt >= t.updatedAt) && (t = l);
    return t;
}
class c extends r.Ay.Store {
    static displayName = "ConjurePreviewPresenceStore";
    getLocalActivity(e) {
        return d(e)?.activity ?? null;
    }
    getLocalUpdatedAt(e) {
        return d(e)?.updatedAt ?? 0;
    }
    getRemoteEntries(e) {
        return o.get(e) ?? s;
    }
}
let f = new c(a.h, {
    CONJURE_PREVIEW_ACTIVITY_UPDATE: function (e) {
        let { socketId: t, applicationId: l, frameId: n, activity: r } = e;
        if (null == r || null == l) return u.delete(t);
        let a = u.get(t);
        return (
            !(null != a && a.applicationId === l && i()(a.activity, r)) &&
            (u.set(t, { applicationId: l, frameId: n, activity: r, updatedAt: Date.now() }), !0)
        );
    },
    CONJURE_PREVIEW_ACTIVITIES_SET: function (e) {
        let { projectId: t, entries: l } = e,
            n = o.get(t) ?? s;
        return !i()(n, l) && (0 === l.length ? o.delete(t) : o.set(t, l), !0);
    },
    CONJURE_CHAT_CONN_STATE: function (e) {
        let { projectId: t, connState: l } = e;
        return "open" !== l && o.delete(t);
    },
    RPC_APP_DISCONNECTED: function (e) {
        let { socketId: t } = e;
        return u.delete(t);
    },
    FRAME_STOP: function (e) {
        let { applicationId: t, frameId: l } = e,
            n = !1;
        for (let [e, i] of u) (null != l ? i.frameId === l : i.applicationId === t) && (u.delete(e), (n = !0));
        return n;
    },
    LOGOUT: function () {
        return (0 !== u.size || 0 !== o.size) && (u.clear(), o.clear(), !0);
    },
});
l.d(t, {}, { A: f });
