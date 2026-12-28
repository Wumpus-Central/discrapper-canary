var i = e(477900);
e(582128);
var l = e(855986),
    a = e(3026),
    r = e(342952),
    s = e(866665),
    o = e(834730),
    c = e(939249),
    u = e(320448),
    d = e(646514),
    A = e(778712),
    x = e(597798),
    _ = e(963027),
    p = e(47167),
    f = e(682163),
    C = e(378570),
    E = e(345942),
    T = e(576705),
    m = e(575731),
    I = e(21241),
    g = e(939496),
    N = e(10862),
    S = e(652215),
    j = e(996988),
    O = e(146587),
    P = e(260155);
e.d(
    n,
    {},
    {
        A: function (t) {
            let { user: n, guild: e, channel: y, onAction: h, onClose: v } = t,
                { themeType: R } = (0, g.E)(),
                b = (0, m.A)(y),
                U = (0, p.Ay)(y),
                { canViewChannel: L, canConnect: D } = (0, l.cf)([T.A], () => ({
                    canViewChannel: T.A.can(S.xBc.VIEW_CHANNEL, y),
                    canConnect: y.isPrivate() || T.A.can(S.xBc.CONNECT, y),
                }));
            if (!L) return null;
            let M = R !== j.d.MODAL_V2 && R !== j.d.SIDEBAR;
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(I.A, { className: P.Ph }),
                    (0, i.jsxs)("div", {
                        className: P.gx,
                        children: [
                            (0, i.jsx)(s.m, {
                                asContainer: !0,
                                text: e.name,
                                "aria-label": !1,
                                children: (0, i.jsx)(f.Ay, {
                                    guild: e,
                                    size: f.Ay.Sizes.SMOL,
                                    className: P.$f,
                                    onClick: (t) => {
                                        (t.stopPropagation(),
                                            (0, E.u)(e.id),
                                            h?.({ action: "OPEN_VOICE_GUILD" }),
                                            v?.());
                                    },
                                }),
                            }),
                            (0, i.jsx)(u.ChevronSmallRightIcon, { size: "xxs", color: d.A.colors.TEXT_SUBTLE }),
                            (0, i.jsxs)("div", {
                                className: P.FH,
                                children: [
                                    (0, i.jsx)(N.A, {
                                        channel: y,
                                        size: "xxs",
                                        color: d.A.colors.TEXT_SUBTLE,
                                        className: P.Ow,
                                    }),
                                    D
                                        ? (0, i.jsx)(c.D, {
                                              onClick: (t) => {
                                                  (t.stopPropagation(),
                                                      x.default.selectVoiceChannel(y.id),
                                                      (0, C.iN)(y.id),
                                                      h?.({ action: "OPEN_VOICE_CHANNEL" }),
                                                      v?.());
                                              },
                                              className: P.sd,
                                              "aria-label": (0, _.Ay)({ channel: y }),
                                              children: (0, i.jsx)(o.E, {
                                                  variant: "body-xs/normal",
                                                  color: "text-subtle",
                                                  lineClamp: 1,
                                                  children: (0, i.jsx)(a.A, { children: U }),
                                              }),
                                          })
                                        : (0, i.jsx)(o.E, {
                                              variant: "body-xs/normal",
                                              color: "text-subtle",
                                              lineClamp: 1,
                                              children: (0, i.jsx)(a.A, { children: U }),
                                          }),
                                ],
                            }),
                            (0, i.jsx)(r.A, {
                                users: b,
                                guildId: e.id,
                                channelId: y.id,
                                maxUsers: 3,
                                size: A._3.SIZE_16,
                                overflowCountColor: "text-subtle",
                                overflowCountClassName: P.NS,
                                onClickOverflow: (t) => {
                                    (t.stopPropagation(), h?.({ action: "PRESS_VOICE_CHANNEL_AVATARS" }));
                                },
                                onUserClick: (t) => t.stopPropagation(),
                                disableUserPopout: !!M || ((t) => t === n.id),
                                "aria-label": O.intl.string(O.t["jNqDh/"]),
                            }),
                        ],
                    }),
                ],
            });
        },
    },
);
