(n(323874), n(14289), n(35956));
var i = n(991690),
    r = n(51906),
    a = n(620632),
    s = n(938822),
    l = n(436845),
    o = n(46653),
    d = n(956518),
    u = n(652215),
    c = n(935213);
let _ = new Map();
function E(e) {
    return performance.now() <= e.monotonic && Date.now() <= e.wall;
}
async function f(e, t, n, r, a) {
    if (null != r || n === i.U.DEMO) {
        let { ticket: i } = await h(e, t, n, r, a);
        return { ticket: i, prefetched: !1 };
    }
    let s = A(e, t, n),
        l = _.get(s);
    if ((_.delete(s), null != l))
        try {
            let { ticket: e, reuseUntil: t } = await l;
            if (null != e && (null == t || E(t))) return { ticket: e, prefetched: !0 };
        } catch {}
    let { ticket: o } = await h(e, t, n);
    return { ticket: o, prefetched: !1 };
}
function A(e, t, n) {
    return [o.default.getId(), e, t ?? "", n ?? ""].join(":");
}
async function h(e, t, n, o, d) {
    let _;
    n !== i.U.DEMO &&
        null != (_ = I(e)) &&
        (0, r.yO)(fetch((0, l.s)(_), { method: "GET", mode: "no-cors", credentials: "omit" }));
    let E = { use_stateless_ticket: !0 };
    (null != o && ((E.invite_channel_id = o.channelId), (E.invite_message_id = o.messageId)),
        null != t && (E.channel_id = t),
        null != n && ((E.surface = n), n === i.U.DEMO && null != d && (E.share_ticket = d)));
    let f = (function () {
            let e = (0, s.f)();
            if (null != e) return { [c.T]: e };
        })(),
        A = await a.Bo.post({ url: u.Rsh.APPLICATION_PROXY_TICKET(e), body: E, headers: f, rejectWithError: !0 }),
        h = Date.parse(A.body.expires_at) - Date.parse(A.headers?.date) - 15e3;
    return {
        ticket: A.body.ticket,
        reuseUntil: Number.isFinite(h) ? { monotonic: performance.now() + h, wall: Date.now() + h } : null,
    };
}
function I(e) {
    let t = (0, d.Ay)(e);
    if (null == t) return null;
    try {
        return new URL("/.discord/prewarm", t).toString();
    } catch {
        return null;
    }
}
n.d(
    t,
    {},
    {
        D2: async function (e, t, n, i) {
            return (await f(e, t, n, i)).ticket;
        },
        Gt: f,
        M: async function (e, t, n) {
            let i,
                r = A(e, t, n),
                a = _.get(r);
            if (a instanceof Promise || (a?.reuseUntil != null && E(a.reuseUntil))) return { alreadyPrefetched: !0 };
            let s = h(e, t, n);
            _.set(r, s);
            try {
                i = await s;
            } finally {
                _.get(r) === s && (i?.reuseUntil != null ? _.set(r, i) : _.delete(r));
            }
            return { alreadyPrefetched: !1 };
        },
        SR: function (e) {
            return (0, a.TP)() + u.Rsh.APPLICATION_PROXY_TICKET(e);
        },
        ah: I,
    },
);
