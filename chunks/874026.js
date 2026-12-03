var n = i(477900);
i(582128);
var l = i(503698),
    s = i.n(l),
    a = i(855986),
    r = i(342952),
    c = i(834730),
    d = i(939249),
    o = i(778712),
    u = i(821609),
    h = i(367513),
    m = i(597798),
    A = i(401843),
    g = i(652896),
    x = i(346846),
    j = i(711589),
    v = i(607407),
    N = i(682163),
    C = i(860447),
    S = i(129095),
    b = i(575731),
    f = i(10862),
    y = i(616356),
    I = i(46653),
    p = i(71393),
    E = i(967198),
    _ = i(977997),
    w = i(47167),
    T = i(262763),
    G = i(402216),
    L = i(792996),
    O = i(971718);
i.d(
    t,
    {},
    {
        A: function (e) {
            let { channel: t } = e,
                i = (0, a.bG)([_.A], () => _.A.isInChannel(t.id)),
                l = (0, a.bG)([p.A], () => p.A.getGuild(t.guild_id)),
                z = (0, a.bG)([E.A], () => E.A.getGuildId()),
                D = null != l && t.guild_id !== z,
                V = (0, b.A)(t),
                F = (0, w.Ay)(t),
                M = (0, a.bG)([y.A], () => y.A.getAllApplicationStreamsForChannel(t.id)[0]),
                { actionString: $, actionAriaLabel: k, canWatch: H, isWatching: R } = (0, j.K)(M),
                U = (0, n.jsxs)("div", {
                    className: s()(O.HA, D && O.wS),
                    children: [
                        (0, n.jsx)(f.A, { size: D ? "xxs" : "sm", color: "currentColor", channel: t, className: O.Ow }),
                        (0, n.jsx)(c.E, {
                            variant: D ? "body-xs/medium" : "body-sm/medium",
                            color: D ? "text-muted" : "text-strong",
                            className: O.Kw,
                            children: F,
                        }),
                    ],
                }),
                K =
                    null != M &&
                    (0, n.jsxs)(n.Fragment, {
                        children: [
                            (0, n.jsx)(v.A, { stream: M, className: O.Rh, noText: !0 }),
                            H &&
                                (0, n.jsx)("div", {
                                    className: O.H_,
                                    children: (0, n.jsx)(c.E, {
                                        variant: "body-sm/semibold",
                                        color: "text-overlay-light",
                                        children: $,
                                    }),
                                }),
                        ],
                    });
            return (0, n.jsxs)("div", {
                className: O.jC,
                children: [
                    (0, n.jsx)("div", {
                        className: O.hY,
                        children: D
                            ? (0, n.jsxs)(n.Fragment, {
                                  children: [
                                      (0, n.jsx)(N.Ay, {
                                          guild: l,
                                          size: N.Ay.Sizes.SMALL,
                                          active: !0,
                                          className: O.$f,
                                          "aria-hidden": !0,
                                      }),
                                      (0, n.jsxs)("div", {
                                          className: O.gI,
                                          children: [
                                              (0, n.jsx)(c.E, {
                                                  variant: "body-xs/medium",
                                                  color: "text-default",
                                                  className: O.Kw,
                                                  children: l.name,
                                              }),
                                              U,
                                          ],
                                      }),
                                  ],
                              })
                            : U,
                    }),
                    (0, n.jsxs)("div", {
                        className: O.Bm,
                        children: [
                            null != M &&
                                (0, n.jsxs)("div", {
                                    className: O.tL,
                                    children: [
                                        (0, n.jsx)(C.A, {
                                            accessory: (0, n.jsx)(G.Ay, { size: G.Ay.Sizes.SMALL }),
                                            children: L.intl.string(L.t["HV97U/"]),
                                        }),
                                        H
                                            ? (0, n.jsx)(d.D, {
                                                  className: O.yt,
                                                  onClick: function () {
                                                      null != M &&
                                                          (I.default.getId() !== M.ownerId &&
                                                              m.default.selectVoiceChannel(M.channelId),
                                                          R
                                                              ? ((0, x.A)(M),
                                                                h.A.selectParticipant(M.channelId, (0, g._z)(M)))
                                                              : (0, A.Nl)(M));
                                                  },
                                                  "aria-label": k,
                                                  children: K,
                                              })
                                            : (0, n.jsx)("div", { className: O.yt, children: K }),
                                    ],
                                }),
                            (0, n.jsxs)("div", {
                                className: O.tL,
                                children: [
                                    (0, n.jsx)(C.A, {
                                        children: t.isGuildStageVoice()
                                            ? L.intl.string(L.t.QygGCN)
                                            : L.intl.string(L.t.msxteM),
                                    }),
                                    (0, n.jsx)(r.A, {
                                        users: V,
                                        guildId: t.guild_id,
                                        channelId: t.id,
                                        size: o._3.SIZE_32,
                                        maxUsers: 6,
                                        overflowCountColor: "text-default",
                                        overflowCountClassName: O.el,
                                        "aria-label": L.intl.string(L.t["jNqDh/"]),
                                    }),
                                ],
                            }),
                            (0, n.jsx)(u.$, {
                                variant: i ? "secondary" : "active",
                                size: "sm",
                                text: i ? L.intl.string(L.t["3xjX0U"]) : L.intl.string(L.t.VJlc0S),
                                fullWidth: !0,
                                onClick: function () {
                                    t.isGuildStageVoice()
                                        ? (0, S.av)(t)
                                        : T.A.handleVoiceConnect({
                                              channel: t,
                                              connected: i,
                                              needSubscriptionToAccess: !1,
                                              routeDirectlyToChannel: !0,
                                              bypassChangeModal: !0,
                                          });
                                },
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
