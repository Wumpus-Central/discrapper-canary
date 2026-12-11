var i = n(477900);
n(582128);
var r = n(837381),
    a = n(260762),
    s = n(915089),
    l = n(368309),
    o = n(782618),
    d = n(454992);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t, isInteractive: n, analyticsLocations: c, sounds: u, onUpsellOpen: _ } = e,
                E = (0, s.GV)(),
                A = (0, a.A)(E);
            return (0, i.jsx)(r.hD, {
                navigator: A,
                children: (0, i.jsx)(r.PR, {
                    children: (e) => {
                        let { ref: r, ...a } = e;
                        return (0, i.jsx)("ul", {
                            ...a,
                            ref: r,
                            className: d.G2,
                            children: u.map((e) =>
                                (0, i.jsx)(
                                    o.A,
                                    {
                                        channel: t,
                                        interactive: n,
                                        analyticsLocations: [...c, e.analyticsLocationSection],
                                        sound: e,
                                        openUpsellForSound: () => {
                                            (_?.(), (0, l.p)(c));
                                        },
                                    },
                                    e.soundId,
                                ),
                            ),
                        });
                    },
                }),
            });
        },
    },
);
