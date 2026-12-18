t.d(n, { capGuildModel: () => h });
var l = t(52133),
    i = t(152007),
    a = t(734057),
    d = t(309010),
    r = t(610708),
    u = t(385703),
    o = t(537975);
t(886707);
let s = (0, o.tJ)({ id: "@cap", name: "Cap", description: "Your conversations with Cap", joinedAt: new Date() });
var g = t(422770);
function c() {
    let e = d.Ay.getChannelId("@cap"),
        n = a.A.getChannel(e);
    return {
        channels: u.A.getChannels(),
        configState: u.A.getConfigState(),
        channelId: e,
        guildId: n?.guild_id,
        eligible: null == n ? void 0 : (0, g.T)(n.id),
    };
}
let h = {
    getGuildRecord: () => s,
    containsChannel: (e) => (0, g.T)(e.id),
    getSubscriptionGuildIds: () => [
        ...new Set(
            u.A.getChannels().map((e) => {
                let { guildId: n } = e;
                return n;
            }),
        ),
    ],
    resolveChannel: (e, n) => u.A.getChannels().some((t) => t.guildId === e && t.channelId === n),
    resolveRoute(e) {
        if (null == e || "ready" !== u.A.getConfigState()) return null;
        let n = a.A.getChannel(e);
        return null == n || (0, g.T)(e) ? null : { guildId: n.guild_id, route: [n.id, null] };
    },
    subscribe(e) {
        let n = c(),
            t = (0, r.N_)("Cap guild subscriptions", () => {
                let t = c();
                (0, l.A)(n, t) || ((n = t), e());
            }),
            o = [u.A, a.A, i.A, d.Ay];
        for (let e of o) e.addChangeListener(t);
        return () => {
            for (let e of o) e.removeChangeListener(t);
        };
    },
};
