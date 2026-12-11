var i = n(855986),
    r = n(765379),
    a = n(714114),
    s = n(290863),
    l = n(977997);
function o(e) {
    let { activity: t, voiceChannelId: n, voiceStateForSession: i } = e;
    return (0, r.A)(t) && i?.channelId === n;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { userId: t, guildId: n } = e,
                { voiceState: r, voiceChannel: d } = (0, a.Ay)({ userId: t, guildId: n }),
                c = d?.id;
            return {
                voiceState: r,
                voiceChannel: d,
                voiceActivity: (0, i.bG)([s.A, l.A], () => {
                    if (null != t && null != c)
                        return (
                            s.A.findActivity(t, (e) =>
                                o({
                                    activity: e,
                                    voiceChannelId: c,
                                    voiceStateForSession: l.A.getVoiceStateForSession(t, e.session_id),
                                }),
                            ) ?? void 0
                        );
                }),
            };
        },
        c: o,
    },
);
