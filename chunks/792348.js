var l = n(582128),
    s = n(855986),
    a = n(946261),
    i = n(536184),
    r = n(523006),
    o = n(253932),
    u = n(723702),
    c = n(209932),
    d = n(458976),
    m = n(102597),
    x = n(904054),
    h = n(257645);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (o.dG.getSetting()?.volume ?? 100),
                p = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : h.a.DEFAULT,
                { audioRef: j } = l.useContext(r.A),
                [g, v] = l.useState(!1),
                f = (0, s.bG)([c.A], () => c.A.isPlayingSound(e.soundId), [e]);
            return {
                playSoundboardSound: l.useCallback(
                    (n) => {
                        (null != j.current && j.current.pause(), null != t && (0, d.Ak)(e, t, n));
                    },
                    [e, j, t],
                ),
                isPlayingSound: f,
                previewSound: l.useCallback(async () => {
                    let t = (0, m.A)(e.soundId),
                        l = new (await (0, i.A)(t))();
                    ((l.src = t),
                        null != j.current && j.current.pause(),
                        u.isPlatformEmbedded && p === h.a.VOICE && l.setSinkId?.(a.B),
                        (j.current = l),
                        (l.currentTime = 0),
                        (l.volume = (0, x.A)(e.volume, n)),
                        l.play(),
                        v(!0),
                        l.addEventListener("pause", () => v(!1), { once: !0 }));
                }, [e, n, j, p]),
                isPreviewingSound: g,
            };
        },
    },
);
