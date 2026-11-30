(n(323874), n(14289), n(35956));
var i = n(51906),
    r = n(620632),
    a = n(430593),
    s = n(436845),
    l = n(46653),
    o = n(956518),
    d = n(652215),
    c = n(935213);
let u = new Map();
async function _(e, t, n, i) {
    if (null != i) return { ticket: await A(e, t, n, i), prefetched: !1 };
    let r = E(e, t, n),
        a = u.get(r);
    if ((u.delete(r), null != a && a.expiresAt > Date.now()))
        try {
            let e = await a.ticket;
            if (null != e) return { ticket: e, prefetched: !0 };
        } catch {}
    return { ticket: await A(e, t, n), prefetched: !1 };
}
function E(e, t, n) {
    return [l.default.getId(), e, t ?? "", n ?? ""].join(":");
}
async function A(e, t, n, l) {
    let o;
    null != (o = f(e)) && (0, i.yO)(fetch((0, s.s)(o), { method: "GET", mode: "no-cors", credentials: "omit" }));
    let u = { use_stateless_ticket: !0 };
    (null != l && ((u.invite_channel_id = l.channelId), (u.invite_message_id = l.messageId)),
        null != t && (u.channel_id = t),
        null != n && (u.surface = n));
    let _ = (function () {
        let e = a.A.getGrant();
        if (null != e && new URL((0, r.TP)(), location.href).origin === location.origin) return { [c.T]: e };
    })();
    return (await r.Bo.post({ url: d.Rsh.APPLICATION_PROXY_TICKET(e), body: u, headers: _, rejectWithError: !0 })).body
        .ticket;
}
function f(e) {
    let t = (0, o.Ay)(e);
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
            return (await _(e, t, n, i)).ticket;
        },
        Gt: _,
        M: async function (e, t, n) {
            let i = E(e, t, n),
                r = u.get(i);
            if (null != r && r.expiresAt > Date.now()) return { alreadyPrefetched: !0 };
            let a = A(e, t, n),
                s = { ticket: a, expiresAt: Date.now() + 6e4 };
            u.set(i, s);
            try {
                await a;
            } catch (e) {
                throw (u.get(i) === s && u.delete(i), e);
            }
            return { alreadyPrefetched: !1 };
        },
        SR: function (e) {
            return (0, r.TP)() + d.Rsh.APPLICATION_PROXY_TICKET(e);
        },
        WL: function (e, t, n, i) {
            u.set(E(t, n, i), { ticket: Promise.resolve(e), expiresAt: Date.now() + 6e4 });
        },
        ah: f,
    },
);
