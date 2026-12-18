var s = r(385703);
r.d(
    t,
    {},
    {
        c: function (e, t) {
            return s.A.getChannels().some((r) => r.guildId === e && r.channelId === t);
        },
        r: function (e) {
            return (
                e.isThread() &&
                s.A.getChannels().some((t) => {
                    let { guildId: r, channelId: s } = t;
                    return e.guild_id === r && e.parent_id === s;
                })
            );
        },
    },
);
