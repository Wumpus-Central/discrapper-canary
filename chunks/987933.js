var i = t(477900),
    l = t(582128),
    s = t(554146),
    r = t(43105),
    a = t(7807),
    o = t(263775),
    c = t(246356),
    u = t(676279),
    d = t(49999),
    A = t(146587),
    h = t(876708),
    m = t(642313);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { targetElementRef: n, openSoundboardPicker: t, shouldShowSoundboardPicker: g } = e,
                [C, x] = (0, o.kn)([s.M.SOUNDBOARD_DESKTOP_NUX]),
                f = l.useMemo(
                    () => [
                        {
                            icon: a.SoundboardIcon,
                            text: A.intl.string(A.t["6EJvHt"]),
                            onClick: () => {
                                (t(), x(d.i.TAKE_ACTION));
                            },
                        },
                    ],
                    [x, t],
                );
            if (
                (l.useEffect(() => {
                    g && C === s.M.SOUNDBOARD_DESKTOP_NUX && x(d.i.INDIRECT_ACTION);
                }, [x, g, C]),
                C !== s.M.SOUNDBOARD_DESKTOP_NUX)
            )
                return null;
            let p = (0, u.TM)() ? h.A : m.A;
            return (0, i.jsx)(c.A, {
                children: (0, i.jsx)(r.A, {
                    targetElementRef: n,
                    graphic: { type: "video", src: p, loop: !0, loopAt: 5 },
                    title: A.intl.string(A.t.UaGc2V),
                    body: A.intl.string(A.t.lyhz2x),
                    position: "top",
                    gradientColor: "pink",
                    actions: f,
                    onRequestClose: () => x(d.i.DISMISS),
                }),
            });
        },
    },
);
