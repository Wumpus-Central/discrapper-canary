var i = n(582128),
    r = n(855986),
    a = n(946261),
    s = n(536184),
    l = n(523006),
    o = n(253932),
    d = n(723702),
    c = n(209932),
    u = n(458976),
    _ = n(102597),
    E = n(904054),
    A = n(257645);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (o.dG.getSetting()?.volume ?? 100),
                f = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : A.a.DEFAULT,
                { audioRef: h } = i.useContext(l.A),
                [I, p] = i.useState(!1),
                m = (0, r.bG)([c.A], () => c.A.isPlayingSound(e.soundId), [e]);
            return {
                playSoundboardSound: i.useCallback(
                    (n) => {
                        (null != h.current && h.current.pause(), null != t && (0, u.Ak)(e, t, n));
                    },
                    [e, h, t],
                ),
                isPlayingSound: m,
                previewSound: i.useCallback(async () => {
                    let t = (0, _.A)(e.soundId),
                        i = new (await (0, s.A)(t))();
                    ((i.src = t),
                        null != h.current && h.current.pause(),
                        d.isPlatformEmbedded && f === A.a.VOICE && i.setSinkId?.(a.B),
                        (h.current = i),
                        (i.currentTime = 0),
                        (i.volume = (0, E.A)(e.volume, n)),
                        i.play(),
                        p(!0),
                        i.addEventListener("pause", () => p(!1), { once: !0 }));
                }, [e, n, h, f]),
                isPreviewingSound: I,
            };
        },
    },
);
