var n = l(855986),
    r = l(73153);
let u = new Map(),
    a = new Map(),
    d = new Map(),
    i = new Set(),
    s = new Set(),
    c = [],
    p = c;
class g extends n.Ay.Store {
    getFailure(e) {
        return u.get(e);
    }
    getSetupStartedAt(e) {
        return null === u.get(e) ? d.get(e) : void 0;
    }
    getSetupStage(e) {
        return null === u.get(e) ? a.get(e) : void 0;
    }
    isSetupCompleted(e) {
        return s.has(e);
    }
    isStarting(e) {
        return i.has(e);
    }
    getOfferedCopyWidgetApplicationIds() {
        return p;
    }
}
let S = new g(r.h, {
    CONJURE_REMIX_STATE_SET: function (e) {
        let { projectId: t, pending: l, failed: n, stage: r } = e,
            c = i.delete(t);
        if (!l) {
            (d.delete(t), a.delete(t));
            let e = s.has(t);
            return (s.add(t), u.delete(t) || c || !e);
        }
        return (
            s.delete(t),
            null == n && null !== u.get(t) && d.set(t, Date.now()),
            null == n && null != r ? a.set(t, r) : null != n && a.delete(t),
            u.set(t, n),
            !0
        );
    },
    CONJURE_REMIX_STARTING_SET: function (e) {
        let { projectId: t, starting: l } = e;
        return l ? (s.delete(t), !i.has(t) && (i.add(t), !0)) : i.delete(t);
    },
    CONJURE_COPY_WIDGET_OFFER_SET: function (e) {
        let { applicationId: t, offered: l } = e;
        return p.includes(t) !== l && ((p = l ? [...p, t] : p.filter((e) => e !== t)), !0);
    },
    LOGOUT: function () {
        let e = p.length > 0 || s.size > 0 || a.size > 0 || u.size > 0 || i.size > 0;
        return ((p = c), s.clear(), a.clear(), u.clear(), d.clear(), i.clear(), e);
    },
});
l.d(t, {}, { A: S });
