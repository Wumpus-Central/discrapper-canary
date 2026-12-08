var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(477782),
    r = t(367513),
    o = t(303227),
    c = t(558076),
    u = t(360729),
    d = t(628983),
    A = t(806931),
    h = t(792996);
t.d(
    n,
    {},
    {
        A: function (e, n) {
            let t = (0, s.bG)([d.A], () => d.A.getSelectedParticipant(e), [e]),
                { enabled: m } = (0, u.mf)({ guildId: n, location: "useGridViewItem" }),
                { isGuildRoomVisible: g, isVideoOverlayVisible: C } = (0, s.cf)(
                    [c.A],
                    () => ({
                        isGuildRoomVisible: c.A.isVisible(e),
                        isVideoOverlayVisible: c.A.getVideoOverlayVisibility(),
                    }),
                    [e],
                ),
                x = m && g,
                f = x ? C : null == t,
                p = l.useCallback(() => {
                    x
                        ? (0, o.UV)(!C, e)
                        : null != t
                          ? r.A.selectParticipant(e, null)
                          : r.A.selectParticipant(e, A.jd.AUTO);
                }, [x, C, t, e]);
            return (0, i.jsx)(a.sL, {
                id: "call-grid-view",
                label: h.intl.string(h.t["3jrUBj"]),
                checked: f,
                action: p,
            });
        },
    },
);
