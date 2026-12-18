var i = n(477900);
n(582128);
var r = n(837381),
    a = n(260762),
    s = n(915089),
    l = n(942875),
    o = n(807348),
    d = n(21234),
    u = n(368309),
    c = n(782618),
    _ = n(454992);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    isInteractive: n,
                    analyticsLocations: E,
                    sounds: f,
                    onUpsellOpen: A,
                    inNitroLockedSection: h = !1,
                } = e,
                I = (0, s.GV)(),
                p = (0, a.A)(I);
            return (0, i.jsx)(r.hD, {
                navigator: p,
                children: (0, i.jsx)(r.PR, {
                    children: (e) => {
                        let { ref: r, ...a } = e;
                        return (0, i.jsx)("ul", {
                            ...a,
                            ref: r,
                            className: _.G2,
                            children: f.map((e) =>
                                (0, i.jsx)(
                                    c.A,
                                    {
                                        channel: t,
                                        interactive: n,
                                        analyticsLocations: [...E, e.analyticsLocationSection],
                                        sound: e,
                                        inNitroLockedSection: h,
                                        openUpsellForSound: () => {
                                            (A?.(), !(0, l.LS)(e))
                                                ? (0, u.p)(E)
                                                : (0, d.af)({
                                                      source: d.ET.QUICK_ACCESS,
                                                      subtype: d.TH.QUICK_ACCESS_LOCKED_SOUND,
                                                      sound: e,
                                                      analyticsLocations: [...E, e.analyticsLocationSection],
                                                      sectionType: o.Cx.NITRO_PREMIUM,
                                                  });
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
