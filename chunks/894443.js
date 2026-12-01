var r = n(855986),
    s = n(73153);
let i = new Map(),
    o = new Map(),
    l = new Set();
class a extends r.Ay.Store {
    getFailure(e) {
        return i.get(e);
    }
    getSetupStartedAt(e) {
        return null === i.get(e) ? o.get(e) : void 0;
    }
    isStarting(e) {
        return l.has(e);
    }
}
let c = new a(s.h, {
    CONJURE_REMIX_STATE_SET: function (e) {
        let { projectId: t, pending: n, failed: r } = e,
            s = l.delete(t);
        return n
            ? (null == r && null !== i.get(t) && o.set(t, Date.now()), i.set(t, r), !0)
            : (o.delete(t), i.delete(t) || s);
    },
    CONJURE_REMIX_STARTING_SET: function (e) {
        let { projectId: t, starting: n } = e;
        return n ? !l.has(t) && (l.add(t), !0) : l.delete(t);
    },
});
n.d(t, {}, { A: c });
