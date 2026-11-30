var t = l(811315),
    u = l.n(t),
    i = l(855986),
    s = l(5180),
    r = l(253932),
    a = l(734057),
    d = l(71393),
    c = l(967198),
    g = l(652215);
l.d(
    n,
    {},
    {
        J: function (e) {
            let { guildId: n, channelId: l } = e,
                t = r.Hu.useSetting();
            return (0, i.bG)(
                [d.A, a.A, c.A],
                () => {
                    let e = d.A.getGuild(n),
                        u = a.A.getChannel(l),
                        i = c.A.getGuildId();
                    if ((0, s.ai)(i)) {
                        if (null != u) {
                            if (u.isPrivate()) return { type: g.I4_.CHANNEL, channelId: l };
                            let e = u.getGuildId();
                            if (null != e) return { type: g.I4_.GUILD_CHANNEL, guildId: e, channelId: l };
                        }
                        return null;
                    }
                    return null != n && null != e
                        ? { type: g.I4_.GUILD, guildId: n }
                        : null != l && null != u && u.isPrivate()
                          ? t
                              ? { type: g.I4_.DMS }
                              : { type: g.I4_.CHANNEL, channelId: l }
                          : null;
                },
                [l, n, t],
                u(),
            );
        },
    },
);
