var i = n(158390),
    r = n(70283),
    a = n(451988),
    s = n(439372),
    l = n(682618),
    o = n(982240),
    d = n(46653),
    c = n(927813),
    u = n(442928),
    _ = n(422533),
    E = n(475489);
let f = new i.A(E.Mf, E.if),
    A = new i.A(E.Mf, E.if),
    h = new a.J_(E.xY, u.c$),
    I = new a.J_(E._n, u.c$);
function p(e) {
    return e === d.default.getId();
}
function m() {
    (_.A.persist(), A.pending || (0, u.Wv)());
}
class g extends s.A {
    actions = {
        ORB_VOID_MODAL_OPEN: () => {
            ((0, u.RJ)(), null == o.Ay.getBadgeById(r.$.ORB_VOID) && (0, l.Ay)(r.$.ORB_VOID));
        },
        ORB_VOID_STATE_FETCH_SUCCESS: (e) => {
            let { userId: t } = e;
            p(t) && (f.succeed(), (0, u.c$)());
        },
        ORB_VOID_STATE_FETCH_FAIL: (e) => {
            let { userId: t } = e;
            p(t) && (_.A.isModalOpen || _.A.isRejected) && f.fail(u.RJ);
        },
        ORB_VOID_CLICK: (e) => {
            let { flushNow: t } = e;
            t ? (0, u.c$)() : (h.delay(), I.delay(!1));
        },
        ORB_VOID_FLUSH: () => {
            (h.cancel(), I.cancel(), m());
        },
        ORB_VOID_BURN_SUCCESS: (e) => {
            let { userId: t, snapshot: n } = e;
            p(t) && (A.succeed(), (0, u.AP)(n.balance), m());
        },
        ORB_VOID_BURN_FAILURE: (e) => {
            let { userId: t, retryable: n, error: i } = e;
            p(t) && (n ? A.fail(u.Wv, null != i.retryAfter ? i.retryAfter * c.A.Millis.SECOND : void 0) : (0, u.RJ)());
        },
        ORB_VOID_MODAL_CLOSE: () => {
            (0, u.c$)();
        },
        LOGOUT: () => {
            (h.cancel(), I.cancel(), f.cancel(), A.cancel());
        },
    };
}
let T = new g();
n.d(t, {}, { A: T });
