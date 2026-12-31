var n = l(855986),
    r = l(73153);
let u = new Map(),
    a = new Map(),
    s = new Map(),
    i = new Set(),
    d = new Map(),
    g = new Set(),
    p = new Map(),
    c = [],
    S = c;
class o extends n.Ay.Store {
    getFailure(e) {
        return u.get(e);
    }
    getSetupStartedAt(e) {
        return null === u.get(e) ? s.get(e) : void 0;
    }
    getSetupStage(e) {
        return null === u.get(e) ? a.get(e) : void 0;
    }
    isSetupCompleted(e) {
        return g.has(e);
    }
    getSourceLive(e) {
        return p.get(e);
    }
    isStarting(e) {
        return i.has(e);
    }
    isCopying(e) {
        return i.has(e) || null === u.get(e) || d.has(e);
    }
    getCopyingStartedAt(e) {
        return d.get(e) ?? this.getSetupStartedAt(e);
    }
    getOfferedCopyWidgetApplicationIds() {
        return S;
    }
}
let h = new o(r.h, {
    CONJURE_REMIX_STATE_SET: function (e) {
        let { projectId: t, pending: l, failed: n, stage: r, sourceLive: d } = e,
            c = i.delete(t);
        if (!l) {
            (s.delete(t), a.delete(t));
            let e = p.get(t);
            null != d ? p.set(t, d) : p.delete(t);
            let l = g.has(t);
            return (g.add(t), u.delete(t) || c || !l || e !== d);
        }
        return (
            g.delete(t),
            p.delete(t),
            null == n && null !== u.get(t) && s.set(t, Date.now()),
            null == n && null != r ? a.set(t, r) : null != n && a.delete(t),
            u.set(t, n),
            !0
        );
    },
    CONJURE_REMIX_STARTING_SET: function (e) {
        let { projectId: t, starting: l } = e;
        return l ? (g.delete(t), p.delete(t), !i.has(t) && (i.add(t), !0)) : i.delete(t);
    },
    CONJURE_REMIX_FINISHING_SET: function (e) {
        let { projectId: t, finishing: l } = e;
        return l ? !d.has(t) && (d.set(t, Date.now()), !0) : d.delete(t);
    },
    CONJURE_COPY_WIDGET_OFFER_SET: function (e) {
        let { applicationId: t, offered: l } = e;
        return S.includes(t) !== l && ((S = l ? [...S, t] : S.filter((e) => e !== t)), !0);
    },
    LOGOUT: function () {
        let e = S.length > 0 || g.size > 0 || p.size > 0 || a.size > 0 || u.size > 0 || i.size > 0 || d.size > 0;
        return ((S = c), g.clear(), p.clear(), a.clear(), u.clear(), s.clear(), i.clear(), d.clear(), e);
    },
});
l.d(t, {}, { A: h });
