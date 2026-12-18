(n(323874), n(14289), n(35956));
var i = n(991690),
    r = n(51906),
    a = n(620632),
    s = n(938822),
    l = n(436845),
    o = n(46653),
    d = n(956518),
    c = n(652215),
    u = n(935213);
let _ = new Map();
async function E(e, t, n, r, a) {
    if (null != r || n === i.U.DEMO) return { ticket: await A(e, t, n, r, a), prefetched: !1 };
    let s = f(e, t, n),
        l = _.get(s);
    if ((_.delete(s), null != l && l.expiresAt > Date.now()))
        try {
            let e = await l.ticket;
            if (null != e) return { ticket: e, prefetched: !0 };
        } catch {}
    return { ticket: await A(e, t, n), prefetched: !1 };
}
function f(e, t, n) {
    return [o.default.getId(), e, t ?? "", n ?? ""].join(":");
}
async function A(e, t, n, o, d) {
    let _;
    n !== i.U.DEMO &&
        null != (_ = h(e)) &&
        (0, r.yO)(fetch((0, l.s)(_), { method: "GET", mode: "no-cors", credentials: "omit" }));
    let E = { use_stateless_ticket: !0 };
    (null != o && ((E.invite_channel_id = o.channelId), (E.invite_message_id = o.messageId)),
        null != t && (E.channel_id = t),
        null != n && ((E.surface = n), n === i.U.DEMO && null != d && (E.share_ticket = d)));
    let f = (function () {
        let e = (0, s.f)();
        if (null != e) return { [u.T]: e };
    })();
    return (await a.Bo.post({ url: c.Rsh.APPLICATION_PROXY_TICKET(e), body: E, headers: f, rejectWithError: !0 })).body
        .ticket;
}
function h(e) {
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
            return (await E(e, t, n, i)).ticket;
        },
        Gt: E,
        M: async function (e, t, n) {
            let i = f(e, t, n),
                r = _.get(i);
            if (null != r && r.expiresAt > Date.now()) return { alreadyPrefetched: !0 };
            let a = A(e, t, n),
                s = { ticket: a, expiresAt: Date.now() + 6e4 };
            _.set(i, s);
            try {
                await a;
            } catch (e) {
                throw (_.get(i) === s && _.delete(i), e);
            }
            return { alreadyPrefetched: !1 };
        },
        SR: function (e) {
            return (0, a.TP)() + c.Rsh.APPLICATION_PROXY_TICKET(e);
        },
        WL: function (e, t, n, i) {
            _.set(f(t, n, i), { ticket: Promise.resolve(e), expiresAt: Date.now() + 6e4 });
        },
        ah: h,
    },
);
