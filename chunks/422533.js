var i = n(855986),
    r = n(73153),
    a = n(46653);
n(475489);
let s = null,
    l = null,
    o = !1,
    d = 0,
    c = null,
    u = null,
    _ = !1,
    E = !1,
    A = !1,
    f = "unknown",
    h = !1,
    I = 100,
    p = !1,
    m = !1;
function g() {
    ((f = "unknown"),
        (s = null),
        (l = null),
        (o = !1),
        (d = 0),
        (c = null),
        (u = null),
        (_ = !1),
        (E = !1),
        (A = !1),
        (h = !1),
        (I = 100),
        (p = !1),
        (m = !1));
}
function T() {
    return (c?.quantity ?? 0) + (u?.quantity ?? 0) + d;
}
function S(e) {
    let { userId: t } = e;
    return t === a.default.getId();
}
function N() {
    ((c = u), (u = null));
}
class C extends i.Ay.PersistedStore {
    static displayName = "OrbVoidStore";
    static persistKey = "OrbVoidStore";
    initialize(e) {
        (this.waitFor(a.default),
            g(),
            (s = e?.snapshot ?? null),
            (c = e?.batch ?? null),
            (u = e?.nextBatch ?? null),
            (h = e?.hasConsented ?? !1),
            (I = e?.soundVolume ?? 100),
            (p = e?.isSoundMuted ?? !1),
            (m = e?.hasHeardElevatorMusic ?? !1));
    }
    getState() {
        return {
            snapshot: s,
            batch: c,
            nextBatch: u,
            hasConsented: h,
            soundVolume: I,
            isSoundMuted: p,
            hasHeardElevatorMusic: m,
        };
    }
    get hasConsented() {
        return h;
    }
    get hasHeardElevatorMusic() {
        return m;
    }
    get soundVolume() {
        return I;
    }
    get isSoundMuted() {
        return p;
    }
    get soundLevel() {
        return p ? 0 : I / 100;
    }
    get eligible() {
        return o;
    }
    get isModalOpen() {
        return A;
    }
    get analyticsEntrypoint() {
        return f;
    }
    get serverSnapshot() {
        return s;
    }
    get isRejected() {
        return E;
    }
    hasFetchedState() {
        return null != l;
    }
    getDisplayedBalance() {
        return null == s ? null : Math.max(0, s.balance - T());
    }
    getDisplayedTotal() {
        return null == s ? null : s.totalBurned + T();
    }
    getBatchToSend() {
        return _ || E ? null : c;
    }
    canSpend(e) {
        let t = this.getDisplayedBalance();
        return !!o && null != l && null != t && !(t < e) && (u?.quantity ?? 0) + d + e <= l.maxBatchQuantity;
    }
}
let O = new C(r.h, {
    ORB_VOID_CONSENT_GRANT: function () {
        if (h) return !1;
        h = !0;
    },
    ORB_VOID_ELEVATOR_MUSIC_HEARD: function () {
        if (m) return !1;
        m = !0;
    },
    ORB_VOID_SOUND_MUTE_TOGGLE: function () {
        if (!p && 0 === I) {
            I = 100;
            return;
        }
        p = !p;
    },
    ORB_VOID_SOUND_VOLUME_SET: function (e) {
        let { volume: t } = e,
            n = Math.min(200, Math.max(0, t));
        if (n === I && !p) return !1;
        ((I = n), (p = !1));
    },
    ORB_VOID_MODAL_OPEN: function (e) {
        if (A) return !1;
        ((A = !0), (f = e.entrypoint));
    },
    ORB_VOID_MODAL_CLOSE: function () {
        if (!A) return !1;
        A = !1;
    },
    ORB_VOID_STATE_FETCH_SUCCESS: function (e) {
        if (!S(e)) return !1;
        (E && ((c = null), (E = !1)),
            (o = e.state.eligible),
            (l = e.state.config),
            (_ && null != s) || (s = e.state.snapshot));
        let t = (u?.quantity ?? 0) + d;
        ((!o || s.balance < t) && ((u = null), (d = 0)), o || _ || (c = null), null == c && N());
    },
    ORB_VOID_CLICK: function (e) {
        let { amount: t } = e;
        if (t <= 0) return !1;
        d += t;
    },
    ORB_VOID_FLUSH: function (e) {
        let { sinkId: t, batchTimestamp: n } = e;
        if (d <= 0) return !1;
        (null == c
            ? (c = { sinkId: t, quantity: d, batchTimestamp: n })
            : (u = null == u ? { sinkId: t, quantity: d, batchTimestamp: n } : { ...u, quantity: u.quantity + d }),
            (d = 0));
    },
    ORB_VOID_BURN_BEGIN: function () {
        if (_) return !1;
        _ = !0;
    },
    ORB_VOID_BURN_SUCCESS: function (e) {
        if (!S(e) || c?.sinkId !== e.sinkId) return !1;
        ((s = e.snapshot), N(), (_ = !1));
    },
    ORB_VOID_BURN_FAILURE: function (e) {
        if (!S(e) || c?.sinkId !== e.sinkId) return !1;
        ((_ = !1), (E = !e.retryable));
    },
    LOGOUT: function () {
        g();
    },
});
n.d(t, {}, { A: O });
