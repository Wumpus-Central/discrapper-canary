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
                    let u;
                    s.stopPropagation();
                    let c = i.A.getGuild(e.guildId),
                        d = r.default.getCurrentUser();
                    (null != c || o.Ay.canUseCustomCallSounds(d)) &&
                        ((u = r.default.getCurrentUser()),
                        (null != c || o.Ay.canUseCustomCallSounds(u)) &&
                            (0, a.L3)(s, async () => {
                                let { default: s } = await Promise.all([
                                    n.e(503376),
                                    n.e(926132),
                                    n.e(146652),
                                    n.e(638221),
                                    n.e(482861),
                                    n.e(850424),
                                ]).then(n.bind(n, 923819));
                                return (n) => (0, l.jsx)(s, { ...n, soundGuild: c, activeCallGuildId: t, sound: e });
                            }));
                },
                [e, t],
            );
        },
    },
);
