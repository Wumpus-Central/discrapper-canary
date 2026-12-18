var r = n(855986),
    o = n(71393),
    a = n(607567),
    i = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            return (0, r.cf)(
                [a.Ay, o.A],
                () => {
                    let t = a.Ay.countVoiceStatesForChannel(e.id),
                        n = o.A.getGuild(e.getGuildId());
                    return null == n
                        ? { reachedLimit: !1, limit: -1 }
                        : e.type === i.rbe.GUILD_STAGE_VOICE
                          ? { reachedLimit: t > n.maxStageVideoChannelUsers, limit: n.maxStageVideoChannelUsers }
                          : {
                                reachedLimit: n.maxVideoChannelUsers > 0 && t > n.maxVideoChannelUsers,
                                limit: n.maxVideoChannelUsers,
                            };
                },
                [e],
            );
        },
        M: function (e) {
            let t = a.Ay.countVoiceStatesForChannel(e.id),
                n = o.A.getGuild(e.getGuildId());
            return null == n
                ? { reachedLimit: !1, limit: -1 }
                : e.type === i.rbe.GUILD_STAGE_VOICE
                  ? { reachedLimit: t > n.maxStageVideoChannelUsers, limit: n.maxStageVideoChannelUsers }
                  : {
                        reachedLimit: n.maxVideoChannelUsers > 0 && t > n.maxVideoChannelUsers,
                        limit: n.maxVideoChannelUsers,
                    };
        },
    },
);
