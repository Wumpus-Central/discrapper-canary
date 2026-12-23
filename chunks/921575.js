n.d(t, { v: () => u });
var r = n(727522),
    i = n(860658),
    l = n(938822),
    a = n(284009),
    o = n.n(a),
    s = n(991690);
function u(e, t) {
    let n = (0, r.useMemoOne)(() => (0, i._n)(), [e.data.url]),
        a = (0, r.useMemoOne)(() => (0, l.f)(), [e.data.proxyTicket]);
    return (function (e, t) {
        var n;
        let r,
            l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, i._n)(),
            a = arguments.length > 3 ? arguments[3] : void 0,
            u = {
                instance_id: "example-cl-instance",
                platform: t,
                discord_proxy_ticket: e.data.proxyTicket,
                ...((n = e.data),
                (r = {}),
                n.launch?.customId != null && (r.custom_id = n.launch.customId),
                n.launch?.referrerId != null && (r.referrer_id = n.launch.referrerId),
                r),
                ...l,
                ...(function (e) {
                    let t = String(e.type);
                    switch (e.type) {
                        case s.U.MAIN:
                        case s.U.DEMO:
                        case s.U.OVERLAY:
                            return { surface: t };
                        case s.U.APP_CHANNEL:
                        case s.U.VOICE_CHANNEL:
                            let n = { surface: t, channel_id: e.channelId };
                            return (null != e.guildId && (n.guild_id = e.guildId), n);
                        case s.U.INTERACTION_MODAL:
                            return (
                                o()(!1, "A Frame cannot be launched at an INTERACTION_MODAL surface"), { surface: t }
                            );
                        default:
                            return { surface: t };
                    }
                })(e.surface),
            };
        return (
            null != a && (u.discord_trace_grant = a),
            e.data.proxyTicketForRefresh && (u.discord_frame_refresh = "true"),
            u
        );
    })(e, t, n, a);
}
