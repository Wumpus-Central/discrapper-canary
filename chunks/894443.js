var r = n(855986),
    l = n(73153);
let s = new Map(),
    i = new Map(),
    a = new Set();
class o extends r.Ay.Store {
    getFailure(e) {
        return s.get(e);
    }
    getSetupStartedAt(e) {
        return null === s.get(e) ? i.get(e) : void 0;
    }
    isStarting(e) {
        return a.has(e);
    }
}
let d = new o(l.h, {
    CONJURE_REMIX_STATE_SET: function (e) {
        let { projectId: t, pending: n, failed: r } = e,
            l = a.delete(t);
        return n
            ? (null == r && null !== s.get(t) && i.set(t, Date.now()), s.set(t, r), !0)
            : (i.delete(t), s.delete(t) || l);
    },
    CONJURE_REMIX_STARTING_SET: function (e) {
        let { projectId: t, starting: n } = e;
        return n ? !a.has(t) && (a.add(t), !0) : a.delete(t);
    },
});
n.d(t, {}, { A: d });
