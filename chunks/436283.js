let i;
var r = n(127258),
    a = n(855986),
    s = n(73153),
    l = n(966608),
    o = n(46653),
    d = n(734057),
    u = n(927813),
    c = n(337591);
let _ = 5 * u.A.Millis.MINUTE,
    E = 10 * u.A.Millis.SECOND,
    f = {},
    A = {},
    h = {},
    I = {};
function p(e) {
    return e.data.interactionType === r.G.MESSAGE_COMPONENT && e.state === c.m.FAILED;
}
function m(e) {
    if (null == e) return !1;
    let t = f[e];
    if (null == t) return !1;
    let n = h[e];
    if (p(t) && (null == n || A[n] !== e)) return !1;
    (t.onSuccess?.(), g(e));
}
function g(e) {
    if (null != I[e]) return void delete I[e];
    let t = f[e];
    delete f[e];
    let n = h[e];
    (null != n && A[n] === e && delete A[n],
        delete h[e],
        (I[e] = { insertedAt: Date.now(), nonce: e, messageId: n, interaction: t }));
}
class T extends a.Ay.Store {
    initialize() {
        this.waitFor(o.default, d.A);
    }
    static displayName = "InteractionStore";
    getInteraction(e) {
        let t = A[e.id];
        return null != t ? f[t] : null;
    }
    getMessageInteractionStates() {
        let e = {};
        for (let [t, n] of Object.entries(f)) {
            let i = h[t];
            null != i && (e[i] = n.state);
        }
        return e;
    }
    getPendingMessageComponentInteraction(e) {
        let t = f[e],
            n = h[e];
        if (t?.data.interactionType === r.G.MESSAGE_COMPONENT && t.state !== c.m.FAILED && null != n && A[n] === e)
            return t;
    }
    canQueueInteraction(e, t) {
        let n = A[e];
        return (null == n || null == f[n] || f[n].state === c.m.FAILED) && (null == f[t] || f[t].state === c.m.FAILED);
    }
    getIFrameModal() {
        return i;
    }
}
let S = new T(s.h, {
    LOGOUT: function () {
        ((f = {}),
            (A = {}),
            (h = {}),
            (I = {}),
            setInterval(() => {
                let e = Date.now();
                for (let [t, n] of Object.entries(I)) e - n.insertedAt > E && delete I[t];
            }, _));
    },
    INTERACTION_QUEUE: function (e) {
        let { nonce: t, messageId: n, data: i, onCreate: r, onCancel: a, onSuccess: s, onFailure: l } = e;
        (null != n && ((A[n] = t), (h[t] = n)),
            (f[t] = { state: c.m.QUEUED, data: i, onCreate: r, onCancel: a, onSuccess: s, onFailure: l }));
    },
    INTERACTION_CREATE: function (e) {
        let { nonce: t, interactionId: n } = e;
        if (null == t) return !1;
        let i = f[t];
        if (null == i || i.state !== c.m.QUEUED) return !1;
        ((i.state = c.m.CREATED), i.onCreate?.(n));
    },
    INTERACTION_SUCCESS: function (e) {
        let { nonce: t } = e;
        m(t);
    },
    INTERACTION_FAILURE: function (e) {
        let { nonce: t, errorCode: n, errorMessage: i, status: a, reasonCode: s } = e;
        if (null == t) return !1;
        let l = f[t];
        if (null == l || p(l)) return !1;
        (l.onFailure?.(n, i, a, s),
            l.data.interactionType === r.G.APPLICATION_COMMAND
                ? g(t)
                : (f[t] = { ...l, state: c.m.FAILED, errorCode: n, errorMessage: i, reasonCode: s }));
    },
    MESSAGE_CREATE: function (e) {
        let { message: t } = e;
        return m(t.nonce);
    },
    CHANNEL_SELECT: function (e) {
        let { channelId: t } = e;
        if (null == d.A.getChannel(t)) return !1;
        for (let [e, t] of Object.entries(f)) t.state === c.m.FAILED && g(e);
    },
    INTERACTION_IFRAME_MODAL_CREATE: function (e) {
        let { application: t, nonce: n, id: r, customId: a, channelId: s } = e;
        ((i = { applicationId: t.id, interactionId: r, customId: a, channelId: s, modalKey: void 0 }), m(n));
    },
    INTERACTION_IFRAME_MODAL_CLOSE: function () {
        i = void 0;
    },
    INTERACTION_IFRAME_MODAL_KEY_CREATE: function (e) {
        let { interactionId: t, modalKey: n } = e;
        if (null == i || i.interactionId !== t) return !1;
        i = { ...i, modalKey: n };
    },
    INTERACTION_MODAL_CREATE: function (e) {
        let { nonce: t } = e;
        m(t);
    },
    EMBEDDED_ACTIVITY_UPDATE_V2: function (e) {
        let t,
            n,
            { instance: i } = e,
            r = i.participants,
            a = o.default.getSessionId(),
            s = o.default.getId(),
            d = r.find((e) => e.user_id === s && e.session_id === a);
        if (null == d || null == d.nonce) return;
        let u = I[d.nonce];
        (null == u ? ((t = h[d.nonce]), (n = f[d.nonce])) : ((t = u.messageId), (n = u.interaction)),
            null != n &&
                null != t &&
                (g(d.nonce), null != t && "channelId" in n.data && l.A.deleteMessage(n.data.channelId, t, !0)));
    },
});
n.d(t, {}, { Ay: S });
