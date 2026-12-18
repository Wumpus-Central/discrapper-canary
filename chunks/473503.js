var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(620632),
    l = n(73153),
    o = n(734057),
    d = n(661191),
    u = n(207777),
    c = n(969043);
n(246943);
var _ = n(652215);
class E {
    _set;
    _defaultValueFunc;
    constructor(e) {
        ((this._set = {}), (this._defaultValueFunc = e));
    }
    get(e) {
        return (this._set.hasOwnProperty(e) || (this._set[e] = this._defaultValueFunc()), this._set[e]);
    }
    delete(e) {
        delete this._set[e];
    }
    hasNext() {
        return !r().isEmpty(this._set);
    }
    next() {
        return d.default.keys(this._set)[0];
    }
}
let f = new (class {
        requested;
        constructor() {
            this.requested = new E(() => new Set());
        }
        request(e, t) {
            this.requested.get(e).add(t);
        }
        hasRequested(e, t) {
            return this.requested.get(e).has(t);
        }
        finishRequesting(e, t) {
            let n = this.requested.get(e);
            (t.forEach((e) => n.delete(e)), f.compact(e));
        }
        getRequested(e) {
            return this.requested.get(e);
        }
        getNextBatch(e, t) {
            return Array.from(this.requested.get(e)).slice(0, t);
        }
        hasNext() {
            return this.requested.hasNext();
        }
        next() {
            return this.requested.next();
        }
        compact(e) {
            0 === this.requested.get(e).size && this.requested.delete(e);
        }
    })(),
    A = null;
function h(e, t) {
    let n = !1;
    (t.forEach((t) => {
        let { loaded: i, firstMessage: r } = c.A.getMessage(t);
        i || null != r || (f.request(e.id, t), (n = !0));
    }),
        n && null == A && (A = setTimeout(I, 0)));
}
async function I() {
    try {
        for (; f.hasNext();)
            await (async function (e) {
                let t = f.getNextBatch(e, 10);
                try {
                    if (0 === t.length) return;
                    let n = o.A.getChannel(e)?.guild_id;
                    if (null == n) return;
                    let {
                        body: { threads: i },
                    } = await s.Bo.post({ url: _.Rsh.FORUM_POSTS(e), body: { thread_ids: t }, rejectWithError: !0 });
                    l.h.dispatch({ type: "LOAD_FORUM_POSTS", guildId: n, threads: i });
                } catch (e) {
                } finally {
                    f.finishRequesting(e, t);
                }
            })(f.next());
    } finally {
        A = null;
    }
}
n.d(
    t,
    {},
    {
        OA: function (e) {
            let { enabled: t = !0, allowArchived: n = !1 } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                { loaded: i, firstMessage: r } = (0, a.cf)([c.A], () => c.A.getMessage(e.id)),
                s = (0, a.bG)([o.A], () => o.A.getChannel(e.parent_id));
            return (
                t &&
                    null != s &&
                    !i &&
                    null == r &&
                    (n
                        ? h(s, [e.id])
                        : (function (e, t) {
                              if (f.hasRequested(e.id, t)) return;
                              let n = (0, u.S)(e.id),
                                  i = n.findIndex((e) => e === t),
                                  r = n.slice(i, i + 5).filter((t) => !f.hasRequested(e.id, t));
                              h(e, r);
                          })(s, e.id)),
                { loaded: i, firstMessage: t ? r : null }
            );
        },
        kB: function (e) {
            h(e, (0, u.S)(e.id).slice(0, 10));
        },
    },
);
