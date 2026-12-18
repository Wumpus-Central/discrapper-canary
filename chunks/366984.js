a.d(t, { u: () => h });
var n = a(73153),
    l = a(734057),
    s = a(287809),
    r = a(661191),
    i = a(952604),
    d = a(857529),
    u = a(396055),
    o = a(385703),
    c = a(485389),
    p = a(353671);
let m = new (class {
    accountId;
    messages = new Map();
    observe(e, t, a, n, l) {
        e !== this.accountId && ((this.accountId = e), this.messages.clear());
        let s = a.content ?? "",
            r = l.cardMarkers?.spawned;
        if (a.author?.id !== l.botUserId || null == r || "" === r || !s.includes("discord.com/channels/")) return [];
        let i = `${t}:${a.id}`,
            d = this.messages.get(i);
        if (d?.content === s && d.threadId === n && d.botId === l.botUserId && d.marker === r)
            return (this.messages.delete(i), this.messages.set(i, d), d.relationships);
        let u = (0, p.c2)(a, n, l);
        if (
            (this.messages.delete(i),
            this.messages.set(i, { content: s, threadId: n, botId: l.botUserId, marker: r, relationships: u }),
            this.messages.size > 512)
        ) {
            let e = this.messages.keys().next().value;
            null != e && this.messages.delete(e);
        }
        return u;
    }
})();
function h(e, t) {
    if (!(0, c.L)()) return;
    let a = l.A.getChannel(e),
        p = (0, i.l3)();
    if (null == p || null == a) return;
    let h = (0, d.r)(a),
        g = !h && o.A.getChannels().some((t) => t.channelId === e);
    if (!h && !g) return;
    let f = s.default.getCurrentUser()?.id,
        v = t.flatMap((t) => {
            let a = l.A.getChannel(r.default.castMessageIdAsChannelId(t.id)),
                n = h ? e : null != a && (0, d.r)(a) && a.parent_id === e ? a.id : void 0;
            return m
                .observe(f, e, t, n, p)
                .map((e) => ({
                    ...e,
                    observedAt: Date.now(),
                    parentGuildId: l.A.getChannel(e.parentThreadId)?.guild_id ?? e.parentGuildId,
                }));
        });
    0 !== v.length &&
        n.h.wait(() => {
            (0, c.L)() && (0, i.l3)() === p && s.default.getCurrentUser()?.id === f && (0, u.Lq)(v);
        });
}
