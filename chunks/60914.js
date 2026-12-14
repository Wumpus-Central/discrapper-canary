var t = l(321784),
    r = l(734057),
    i = l(808728),
    u = l(652215);
l.d(
    e,
    {},
    {
        A: function (n, e) {
            if (null == n || null == e) return null;
            if (!(0, t.s8)(n)) return r.A.getChannel(e);
            let l = i.A.getChannels(n),
                a =
                    l[i.I].find((n) => n.channel.id === e) ??
                    l.VOCAL.find((n) => n.channel.id === e) ??
                    l[u.rbe.GUILD_CATEGORY].find((n) => n.channel.id === e);
            return a?.channel;
        },
    },
);
