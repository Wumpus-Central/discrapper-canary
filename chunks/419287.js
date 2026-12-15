var l = n(582128),
    i = n(613412),
    r = n(855986),
    s = n(793574),
    a = n(139286),
    o = n(287809),
    u = n(927578),
    c = n(807348),
    d = n(316747);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.bG)([o.default], () => o.default.getCurrentUser()),
                n = l.useRef(!1);
            return l.useCallback(
                (l) => {
                    if (n.current) return;
                    n.current = !0;
                    let r = 0,
                        o = 0;
                    for (let e of l) e.type === c.uq.SOUND && ((0, d.do)(t, e.sound) ? r++ : o++);
                    (0, a.x)(
                        {
                            type: i.ImpressionTypes.VIEW,
                            name: i.ImpressionNames.SOUNDBOARD_NITRO_SOUNDS_COLLECTION,
                            properties: {
                                location_stack: [...e, s.A.SOUNDBOARD_NITRO_SOUNDS_SECTION],
                                has_nitro: u.Ay.canUseSoundboardEverywhere(t),
                                available_sounds_count: o,
                                locked_sounds_count: r,
                            },
                        },
                        !1,
                        !0,
                    );
                },
                [e, t],
            );
        },
    },
);
