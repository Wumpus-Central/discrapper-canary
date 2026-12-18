var n = a(855986),
    s = a(73153),
    i = a(152007),
    l = a(734057),
    r = a(217366),
    d = a(994500),
    u = a(741961),
    h = a(543465),
    c = a(287809),
    o = a(610708),
    p = a(385703),
    A = a(899073),
    g = a(245681);
class E extends n.Ay.Store {
    static displayName = "CapSignalStore";
    initialize() {
        (this.waitFor(l.A, i.A, r.Ay, c.default, d.A, p.A, A.A, u.A, h.Ay),
            this.syncWith([l.A, i.A, p.A, A.A], (0, o.N_)("Cap signal sources", g.Lr, g.rZ)),
            this.syncWith([c.default], (0, o.N_)("Cap signal account", g.ao, g.rZ)),
            this.syncWith(
                [r.Ay],
                (0, o.N_)("Cap read signals", () => (0, g.nL)(), g.rZ),
            ),
            this.syncWith([d.A, h.Ay], (0, o.N_)("Cap relationship signals", g.aq, g.rZ)),
            (0, o.N_)("Cap signal initialization", g.Lr, g.rZ)(),
            this.syncWith(
                [u.A],
                (0, o.N_)("Cap typing signals", () => (0, g.qW)(), g.rZ),
            ),
            (0, o.N_)("Cap signal initialization", g.aq, g.rZ)());
    }
    getStatusBasis(e) {
        return (0, g.o)(e);
    }
    getThreadSignals(e) {
        return (0, g.pb)(e);
    }
    getPullRequests(e) {
        let t = this.getThreadSignals(e);
        return t.workingPullRequests ?? t.pullRequests;
    }
    getAttention() {
        return (0, g.ol)();
    }
}
let _ = new E(
    s.h,
    (0, o.Lb)("CapSignalStore", {
        CAP_THREAD_REMOVE: (e) => {
            let { threadId: t } = e;
            return ((0, g.uD)(t), (0, g.aq)(), !0);
        },
        CAP_THREAD_DETAILS_CLEAR: (e) => {
            let { threadId: t } = e;
            return (0, g.EJ)(t);
        },
        THREAD_CREATE: (e) => {
            let { channel: t } = e;
            return !!i.A.hasJoined(t.id) && (0, g.js)(t.id);
        },
        THREAD_MEMBER_LOCAL_UPDATE: (e) => {
            let { id: t, userId: a } = e;
            return a === c.default.getCurrentUser()?.id && (0, g.js)(t);
        },
        THREAD_MEMBER_UPDATE: (e) => {
            let { id: t, userId: a } = e;
            return a === c.default.getCurrentUser()?.id && (0, g.js)(t);
        },
        THREAD_MEMBERS_UPDATE: (e) => {
            let { id: t, removedMemberIds: a, addedMembers: n } = e,
                s = c.default.getCurrentUser()?.id;
            return null != s && (!!a?.includes(s) || !!n?.some((e) => e.userId === s)) && (0, g.js)(t);
        },
        CONNECTION_OPEN: g.kz,
        LOGOUT: g.fr,
    }),
);
a.d(t, {}, { A: _ });
