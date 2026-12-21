var i = n(477900),
    r = n(582128),
    a = n(442433),
    s = n(152465),
    l = n(734057);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channelId: t, originalLink: o, messageId: d } = e,
                c = (0, s.I)();
            return r.useCallback(
                (e) => {
                    if (null == t) return;
                    let r = l.A.getChannel(t);
                    return (0, a.L3)(e, async () => {
                        let { default: e } = await Promise.all([n.e(343266), n.e(359729)]).then(n.bind(n, 223816));
                        return (n) =>
                            (0, i.jsx)(e, {
                                ...n,
                                composerChannelId: c,
                                channel: r,
                                channelId: t,
                                originalLink: o,
                                messageId: d,
                            });
                    });
                },
                [t, o, d, c],
            );
        },
    },
);
