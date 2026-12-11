var i = n(477900),
    r = n(582128),
    a = n(442433),
    s = n(152465),
    l = n(54304);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let o = (0, s.I)(),
                { hasItems: d } = (0, l.A)({ guildId: e, roleId: t, targetChannelId: o });
            return r.useCallback(
                (r) => {
                    null == e ||
                        null == t ||
                        (d &&
                            (0, a.L3)(r, async () => {
                                let { default: r } = await Promise.all([
                                    n.e(123216),
                                    n.e(592028),
                                    n.e(425906),
                                    n.e(182408),
                                    n.e(542822),
                                ]).then(n.bind(n, 179589));
                                return (n) => (0, i.jsx)(r, { composerChannelId: o, ...n, guildId: e, roleId: t });
                            }));
                },
                [e, t, o, d],
            );
        },
    },
);
