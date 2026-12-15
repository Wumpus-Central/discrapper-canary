var l = t(811315),
    u = t.n(l),
    s = t(855986),
    a = t(648787),
    i = t(253932),
    r = t(734057),
    d = t(71393),
    c = t(967198),
    g = t(652215);
t.d(
    n,
    {},
    {
        J: function (e) {
            let { guildId: n, channelId: t } = e,
                l = i.Hu.useSetting();
            return (0, s.bG)(
                [d.A, r.A, c.A],
                () => {
                    let e = d.A.getGuild(n),
                        u = r.A.getChannel(t),
                        s = c.A.getGuildId(),
                        i = (0, a.Qp)(s);
                    return null != i
                        ? i.channels.getSearchContext(u)
                        : null != n && null != e
                          ? { type: g.I4_.GUILD, guildId: n }
                          : null != t && null != u && u.isPrivate()
                            ? l
                                ? { type: g.I4_.DMS }
                                : { type: g.I4_.CHANNEL, channelId: t }
                            : null;
                },
                [t, n, l],
                u(),
            );
        },
    },
);
