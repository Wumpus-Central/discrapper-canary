var r = n(855986),
    u = n(73153);
let l = new Map(),
    d = new Map(),
    i = new Set(),
    s = [],
    a = s;
class p extends r.Ay.Store {
    getFailure(e) {
        return l.get(e);
    }
    getSetupStartedAt(e) {
        return null === l.get(e) ? d.get(e) : void 0;
    }
    isStarting(e) {
        return i.has(e);
    }
    getOfferedCopyWidgetApplicationIds() {
        return a;
    }
}
let c = new p(u.h, {
    CONJURE_REMIX_STATE_SET: function (e) {
        let { projectId: t, pending: n, failed: r } = e,
            u = i.delete(t);
        return n
            ? (null == r && null !== l.get(t) && d.set(t, Date.now()), l.set(t, r), !0)
            : (d.delete(t), l.delete(t) || u);
    },
    CONJURE_REMIX_STARTING_SET: function (e) {
        let { projectId: t, starting: n } = e;
        return n ? !i.has(t) && (i.add(t), !0) : i.delete(t);
    },
    CONJURE_COPY_WIDGET_OFFER_SET: function (e) {
        let { applicationId: t, offered: n } = e;
        return a.includes(t) !== n && ((a = n ? [...a, t] : a.filter((e) => e !== t)), !0);
    },
    LOGOUT: function () {
        return 0 !== a.length && ((a = s), !0);
    },
});
n.d(t, {}, { A: c });
