var r = n(5180),
    s = n(652215);
n.d(
    t,
    {},
    {
        y: function (e) {
            return (e.type === s.I4_.GUILD || e.type === s.I4_.GUILD_CHANNEL) && !(0, r.ai)(e.guildId);
        },
    },
);
