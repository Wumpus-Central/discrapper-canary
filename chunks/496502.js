var i = n(477900),
    r = n(582128),
    a = n(442433),
    s = n(71393),
    l = n(287809),
    o = n(927578);
n.d(
    t,
    {},
    {
        v: function (e, t) {
            return r.useCallback(
                (r) => {
                    let d;
                    r.stopPropagation();
                    let c = s.A.getGuild(e.guildId),
                        u = l.default.getCurrentUser();
                    (null != c || o.Ay.canUseCustomCallSounds(u)) &&
                        ((d = l.default.getCurrentUser()),
                        (null != c || o.Ay.canUseCustomCallSounds(d)) &&
                            (0, a.L3)(r, async () => {
                                let { default: r } = await Promise.all([
                                    n.e(503376),
                                    n.e(926132),
                                    n.e(146652),
                                    n.e(482861),
                                    n.e(850424),
                                ]).then(n.bind(n, 923819));
                                return (n) => (0, i.jsx)(r, { ...n, soundGuild: c, activeCallGuildId: t, sound: e });
                            }));
                },
                [e, t],
            );
        },
    },
);
