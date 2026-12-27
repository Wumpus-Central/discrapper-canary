var n = l(855986),
    r = l(73153);
let u = new Map(),
    d = new Map(),
    a = new Map(),
    i = new Set(),
    s = new Set(),
    c = new Map(),
    p = [],
    g = p;
class S extends n.Ay.Store {
    getFailure(e) {
        return u.get(e);
    }
    getSetupStartedAt(e) {
        return null === u.get(e) ? a.get(e) : void 0;
    }
    getSetupStage(e) {
        return null === u.get(e) ? d.get(e) : void 0;
    }
    isSetupCompleted(e) {
        return s.has(e);
    }
    getSourceLive(e) {
        return c.get(e);
    }
    isStarting(e) {
        return i.has(e);
    }
    getOfferedCopyWidgetApplicationIds() {
        return g;
    }
}
let o = new S(r.h, {
    CONJURE_REMIX_STATE_SET: function (e) {
        let { projectId: t, pending: l, failed: n, stage: r, sourceLive: p } = e,
            g = i.delete(t);
        if (!l) {
            (a.delete(t), d.delete(t));
            let e = c.get(t);
            null != p ? c.set(t, p) : c.delete(t);
            let l = s.has(t);
            return (s.add(t), u.delete(t) || g || !l || e !== p);
        }
        return (
            s.delete(t),
            c.delete(t),
            null == n && null !== u.get(t) && a.set(t, Date.now()),
            null == n && null != r ? d.set(t, r) : null != n && d.delete(t),
            u.set(t, n),
            !0
        );
    },
    CONJURE_REMIX_STARTING_SET: function (e) {
        let { projectId: t, starting: l } = e;
        return l ? (s.delete(t), c.delete(t), !i.has(t) && (i.add(t), !0)) : i.delete(t);
    },
    CONJURE_COPY_WIDGET_OFFER_SET: function (e) {
        let { applicationId: t, offered: l } = e;
        return g.includes(t) !== l && ((g = l ? [...g, t] : g.filter((e) => e !== t)), !0);
    },
    LOGOUT: function () {
        let e = g.length > 0 || s.size > 0 || c.size > 0 || d.size > 0 || u.size > 0 || i.size > 0;
        return ((g = p), s.clear(), c.clear(), d.clear(), u.clear(), a.clear(), i.clear(), e);
    },
});
l.d(t, {}, { A: o });
