var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(534514),
    r = t(834730),
    o = t(43990),
    c = t(597798),
    u = t(628983),
    d = t(164617),
    A = t(47167),
    h = t(202384),
    m = t(51758),
    g = t(175203),
    C = t(426660),
    x = t(403362),
    p = t(597886),
    f = t(110618),
    E = t(743115),
    I = t(146587),
    N = t(853325);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { participants: n, channel: t, hasConnectPermission: j } = e,
                v = (0, m.H)(t.guild_id),
                _ = l.useCallback(() => {
                    v
                        ? (0, h.Ze)(t.guild_id, () => c.default.selectVoiceChannel(t.id))
                        : c.default.selectVoiceChannel(t.id);
                }, [t.id, t.guild_id, v]),
                S = n.filter((e) => e.type === p.wY.VOICE),
                T = (0, A.Ay)(t),
                O = 4 === S.length ? 2 : 3,
                b = (0, s.yK)([u.A], () => S.map((e) => u.A.getParticipant(t.id, e.id)).filter(x.Vq), [t.id, S]);
            return (0, i.jsxs)("div", {
                className: N.kL,
                children: [
                    (0, i.jsx)(C.A, {}),
                    (0, i.jsx)("div", {
                        className: N.os,
                        style: { maxWidth: 168 * O },
                        children: b
                            .slice(0, 5)
                            .map((e) =>
                                (0, i.jsx)(
                                    g.Ay,
                                    {
                                        participant: e,
                                        channel: t,
                                        className: N.Vs,
                                        inCall: !0,
                                        noVideoRender: !0,
                                        popoutType: d.N.NO_POPOUT,
                                        width: 48,
                                    },
                                    e.id,
                                ),
                            ),
                    }),
                    (0, i.jsx)(a.D, { className: N.HA, variant: "heading-xxl/medium", children: T }),
                    (0, i.jsx)("div", {
                        className: N.Nu,
                        children: (0, i.jsx)(r.E, {
                            tag: "div",
                            color: "text-default",
                            variant: "heading-lg/medium",
                            children: (0, f.DO)(t, S),
                        }),
                    }),
                    (0, i.jsxs)("div", {
                        className: N.UD,
                        children: [
                            (0, i.jsx)("div", {
                                className: N.PD,
                                children: (0, i.jsx)(o.$, {
                                    variant: "overlay-primary",
                                    text: j ? I.intl.string(I.t["7vb2cc"]) : I.intl.string(I.t.TVBCKZ),
                                    onClick: _,
                                    disabled: !j,
                                }),
                            }),
                            (0, i.jsx)(E.l, { channel: t }),
                        ],
                    }),
                ],
            });
        },
    },
);
