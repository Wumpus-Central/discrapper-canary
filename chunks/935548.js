n.d(e, { A: () => p });
var l = n(855986),
    i = n(73153);
class a extends Map {
    maxSize;
    constructor(t) {
        (super(), (this.maxSize = t));
    }
    set(t, e) {
        if (this.size >= this.maxSize) {
            let t = this.keys().next();
            t.done || this.delete(t.value);
        }
        return super.set(t, e);
    }
}
let u = new a(196606),
    o = 0,
    r = new a(196606),
    s = new a(196606);
function c(t, e, n) {
    let l = u.get(t) ?? new Map();
    (l.set(e, n), u.set(t, l), o++);
}
function d(t) {
    let e = r.get(t);
    (null != e && s.delete(e), r.delete(t), u.delete(t), o++);
}
class I extends l.Ay.Store {
    static displayName = "LocalInteractionComponentStateStore";
    getInteractionComponentStates() {
        return u;
    }
    getInteractionComponentStateVersion() {
        return o;
    }
    getInteractionComponentState(t, e) {
        let n = u.get(t);
        return null == n ? null : (n.get(e) ?? null);
    }
}
let p = new I(i.h, {
    LOGOUT: function () {
        (u.clear(), r.clear(), s.clear(), o++);
    },
    QUEUE_INTERACTION_COMPONENT_STATE: function (t) {
        let { messageId: e, nonce: n, componentId: l, state: i } = t;
        (r.set(e, n), s.set(n, { messageId: e, componentId: l }), c(e, l, i));
    },
    SET_INTERACTION_COMPONENT_STATE: function (t) {
        let { rootContainerId: e, componentId: n, state: l } = t;
        c(e, n, l);
    },
    MESSAGE_DELETE: function (t) {
        let { id: e } = t;
        if (!u.has(e)) return !1;
        d(e);
    },
    MESSAGE_UPDATE: function (t) {
        let { message: e } = t;
        if (null == e.id || !u.has(e.id)) return !1;
        d(e.id);
    },
    INTERACTION_SUCCESS: function (t) {
        let { nonce: e } = t;
        if (null == e) return !1;
        let n = s.get(e);
        return null != n && (s.delete(e), r.get(n.messageId) === e && void (r.delete(n.messageId), o++));
    },
    INTERACTION_FAILURE: function (t) {
        let { nonce: e } = t;
        if (null == e) return !1;
        let n = s.get(e);
        return (
            null != n &&
            (s.delete(e),
            r.get(n.messageId) === e &&
                void (r.delete(n.messageId),
                (function (t) {
                    let { componentId: e, messageId: n } = t,
                        l = u.get(n);
                    null == l || !l.has(e) || (l.delete(e), 0 === l.size && u.delete(n), o++);
                })(n)))
        );
    },
    CLEAR_INTERACTION_MODAL_STATE: function (t) {
        let { customId: e } = t;
        (u.delete(e), o++);
    },
});
