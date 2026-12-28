var r = l(151754),
    n = l.n(r),
    s = l(855986),
    a = l(648787),
    i = l(253932),
    o = l(734057),
    c = l(71393),
    u = l(967198),
    d = l(652215);
l.d(
    t,
    {},
    {
        J: function (e) {
            let { guildId: t, channelId: l } = e,
                r = i.Hu.useSetting();
            return (0, s.bG)(
                [c.A, o.A, u.A],
                () => {
                    let e = c.A.getGuild(t),
                        n = o.A.getChannel(l),
                        s = u.A.getGuildId();
                    return (0, a.s8)(s)
                        ? ((0, a.Qp)(s)?.channels.getSearchContext(n) ?? null)
                        : null != t && null != e
                          ? { type: d.I4_.GUILD, guildId: t }
                          : null != l && null != n && n.isPrivate()
                            ? r
                                ? { type: d.I4_.DMS }
                                : { type: d.I4_.CHANNEL, channelId: l }
                            : null;
                },
                [l, t, r],
                n(),
            );
        },
    },
);
