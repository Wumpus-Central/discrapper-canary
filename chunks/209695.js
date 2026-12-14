n.d(t, { A: () => E });
var r = n(855986),
    s = n(73153);
class l {
    seqOf;
    items = [];
    cached = null;
    constructor(e) {
        this.seqOf = e;
    }
    indexOfSeq(e) {
        let t = 0,
            n = this.items.length - 1;
        for (; t <= n;) {
            let r = (t + n) >> 1,
                s = this.keyOf(this.items[r]);
            if (s === e) return r;
            s < e ? (t = r + 1) : (n = r - 1);
        }
        return -1;
    }
    insert(e) {
        let t = this.keyOf(e),
            n = this.items.length;
        for (; n > 0 && this.keyOf(this.items[n - 1]) > t;) n--;
        (this.items.splice(n, 0, e), (this.cached = null));
    }
    trim(e) {
        this.items.length <= e || (this.items.splice(0, this.items.length - e), (this.cached = null));
    }
    snapshot() {
        return ((this.cached ??= this.items.slice()), this.cached);
    }
    keyOf(e) {
        return this.seqOf(e) ?? 1 / 0;
    }
}
let i = [],
    a = new Map(),
    o = 0,
    d = { status: "idle", truncated: !1, count: 0 },
    u = new Map();
class c extends r.Ay.Store {
    getLogs(e) {
        return a.get(e)?.snapshot() ?? i;
    }
    getHistoryState(e, t) {
        return u.get(e)?.get(t) ?? d;
    }
}
function p(e) {
    return e.log.seq;
}
function _(e, t, n) {
    let r = u.get(e);
    (null == r && ((r = new Map()), u.set(e, r)), r.set(t, n));
}
function h(e) {
    let t,
        { projectId: n, log: r } = e,
        s = (null == (t = a.get(n)) && ((t = new l(p)), a.set(n, t)), t);
    if (null != r.seq && -1 !== s.indexOfSeq(r.seq)) return !1;
    (s.insert({ key: ++o, log: r }), s.trim(500));
}
function f(e) {
    let { projectId: t, scope: n, status: r, count: s, truncated: l } = e;
    if ("failed" === r) {
        let e = u.get(t)?.get(n);
        _(t, n, { status: "failed", truncated: e?.truncated ?? !1, count: e?.count ?? 0 });
        return;
    }
    _(t, n, { status: "loaded", truncated: l, count: s });
}
let g = new c(s.h, {
        LOGOUT: function () {
            if (0 === a.size && 0 === u.size) return !1;
            (a.clear(), u.clear());
        },
        CONJURE_HISTORY_LOAD_SETTLE: f,
        CONJURE_DEBUG_BACKLOG: function (e) {
            let { projectId: t, backlog: n } = e;
            for (let e of n.logs) h({ type: "CONJURE_LOG_APPEND", projectId: t, log: e });
            for (let e of n.states)
                f({
                    type: "CONJURE_HISTORY_LOAD_SETTLE",
                    projectId: t,
                    scope: e.scope,
                    status: e.status,
                    count: e.count,
                    truncated: !0 === e.truncated,
                });
        },
        CONJURE_LOG_APPEND: h,
        CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
            let { projectId: t } = e;
            (a.delete(t), u.delete(t));
        },
    }),
    E = 221552 == n.j ? g : null;
