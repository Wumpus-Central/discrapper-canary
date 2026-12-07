var l = n(477900),
    s = n(582128),
    a = n(442433),
    i = n(71393),
    r = n(287809),
    o = n(448645);
n.d(
    t,
    {},
    {
        v: function (e, t) {
            return s.useCallback(
                (s) => {
                    let c;
                    s.stopPropagation();
                    let u = i.A.getGuild(e.guildId),
                        d = r.default.getCurrentUser();
                    (null != u || o.Ay.canUseCustomCallSounds(d)) &&
                        ((c = r.default.getCurrentUser()),
                        (null != u || o.Ay.canUseCustomCallSounds(c)) &&
                            (0, a.L3)(s, async () => {
                                let { default: s } = await Promise.all([
                                    n.e(503376),
                                    n.e(926132),
                                    n.e(146652),
                                    n.e(638221),
                                    n.e(482861),
                                    n.e(850424),
                                ]).then(n.bind(n, 923819));
                                return (n) => (0, l.jsx)(s, { ...n, soundGuild: u, activeCallGuildId: t, sound: e });
                            }));
                },
                [e, t],
            );
        },
    },
);
