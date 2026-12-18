var n = s(151754),
    r = s.n(n),
    l = s(855986),
    i = s(648787),
    a = s(253932),
    o = s(734057),
    c = s(71393),
    u = s(967198),
    d = s(652215);
s.d(
    t,
    {},
    {
        J: function (e) {
            let { guildId: t, channelId: s } = e,
                n = a.Hu.useSetting();
            return (0, l.bG)(
                [c.A, o.A, u.A],
                () => {
                    let e = c.A.getGuild(t),
                        r = o.A.getChannel(s),
                        l = u.A.getGuildId();
                    return (0, i.s8)(l)
                        ? ((0, i.Qp)(l)?.channels.getSearchContext(r) ?? null)
                        : null != t && null != e
                          ? { type: d.I4_.GUILD, guildId: t }
                          : null != s && null != r && r.isPrivate()
                            ? n
                                ? { type: d.I4_.DMS }
                                : { type: d.I4_.CHANNEL, channelId: s }
                            : null;
                },
                [s, t, n],
                r(),
            );
        },
    },
);
