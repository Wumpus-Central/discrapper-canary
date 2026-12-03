var l = n(477900),
    s = n(582128),
    a = n(442433),
    i = n(152465),
    r = n(734057);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, originalLink: o, messageId: c } = e,
                u = (0, i.I)();
            return s.useCallback(
                (e) => {
                    if (null == t) return;
                    let s = r.A.getChannel(t);
                    return (0, a.L3)(e, async () => {
                        let { default: e } = await Promise.all([
                            n.e(638221),
                            n.e(302008),
                            n.e(951811),
                            n.e(343266),
                            n.e(359729),
                        ]).then(n.bind(n, 223816));
                        return (n) =>
                            (0, l.jsx)(e, {
                                ...n,
                                composerChannelId: u,
                                channel: s,
                                channelId: t,
                                originalLink: o,
                                messageId: c,
                            });
                    });
                },
                [t, o, c, u],
            );
        },
    },
);
