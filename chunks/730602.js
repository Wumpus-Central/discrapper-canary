(n(323874), n(14289), n(35956));
var i = n(51906),
    r = n(620632),
    a = n(277817),
    s = n(46653),
    l = n(956518),
    o = n(652215);
let d = new Map();
async function c(e, t, n, i) {
    if (null != i) return { ticket: await _(e, t, n, i), prefetched: !1 };
    let r = u(e, t, n),
        a = d.get(r);
    if ((d.delete(r), null != a && a.expiresAt > Date.now()))
        try {
            let e = await a.ticket;
            if (null != e) return { ticket: e, prefetched: !0 };
        } catch {}
    return { ticket: await _(e, t, n), prefetched: !1 };
}
function u(e, t, n) {
    return [s.default.getId(), e, t ?? "", n ?? ""].join(":");
}
async function _(e, t, n, s) {
    let l;
    null != (l = E(e)) && (0, i.yO)(fetch((0, a.s)(l), { method: "GET", mode: "no-cors", credentials: "omit" }));
    let d = { use_stateless_ticket: !0 };
    return (
        null != s && ((d.invite_channel_id = s.channelId), (d.invite_message_id = s.messageId)),
        null != t && (d.channel_id = t),
        null != n && (d.surface = n),
        (await r.Bo.post({ url: o.Rsh.APPLICATION_PROXY_TICKET(e), body: d, rejectWithError: !0 })).body.ticket
    );
}
function E(e) {
    let t = (0, l.Ay)(e);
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
            return (await c(e, t, n, i)).ticket;
        },
        Gt: c,
        M: async function (e, t, n) {
            let i = u(e, t, n),
                r = d.get(i);
            if (null != r && r.expiresAt > Date.now()) return { alreadyPrefetched: !0 };
            let a = _(e, t, n),
                s = { ticket: a, expiresAt: Date.now() + 6e4 };
            d.set(i, s);
            try {
                await a;
            } catch (e) {
                throw (d.get(i) === s && d.delete(i), e);
            }
            return { alreadyPrefetched: !1 };
        },
        SR: function (e) {
            return (0, r.TP)() + o.Rsh.APPLICATION_PROXY_TICKET(e);
        },
        WL: function (e, t, n, i) {
            d.set(u(t, n, i), { ticket: Promise.resolve(e), expiresAt: Date.now() + 6e4 });
        },
        ah: E,
    },
);
