n.d(t, { v: () => u });
var i = n(727522),
    r = n(873727),
    l = n(938822),
    s = n(284009),
    a = n.n(s),
    o = n(991690);
function u(e, t) {
    let n = (0, i.useMemoOne)(() => (0, r._n)(), [e.data.url]),
        s = (0, i.useMemoOne)(() => (0, l.f)(), [e.data.proxyTicket]);
    return (function (e, t) {
        var n;
        let i,
            l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, r._n)(),
            s = arguments.length > 3 ? arguments[3] : void 0,
            u = {
                instance_id: "example-cl-instance",
                platform: t,
                discord_proxy_ticket: e.data.proxyTicket,
                ...((n = e.data),
                (i = {}),
                n.launch?.customId != null && (i.custom_id = n.launch.customId),
                n.launch?.referrerId != null && (i.referrer_id = n.launch.referrerId),
                i),
                ...l,
                ...(function (e) {
                    let t = String(e.type);
                    switch (e.type) {
                        case o.U.MAIN:
                        case o.U.DEMO:
                        case o.U.OVERLAY:
                            return { surface: t };
                        case o.U.APP_CHANNEL:
                        case o.U.VOICE_CHANNEL:
                            let n = { surface: t, channel_id: e.channelId };
                            return (null != e.guildId && (n.guild_id = e.guildId), n);
                        case o.U.INTERACTION_MODAL:
                            return (
                                a()(!1, "A Frame cannot be launched at an INTERACTION_MODAL surface"), { surface: t }
                            );
                        default:
                            return { surface: t };
                    }
                })(e.surface),
            };
        return (
            null != s && (u.discord_trace_grant = s),
            e.data.proxyTicketForRefresh && (u.discord_frame_refresh = "true"),
            u
        );
    })(e, t, n, s);
}
