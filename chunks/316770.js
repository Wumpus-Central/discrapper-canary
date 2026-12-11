var e = t(477900),
    n = t(503698),
    s = t.n(n),
    a = t(855986),
    o = t(939249),
    d = t(834730),
    r = t(646514),
    c = t(597798),
    u = t(963027),
    h = t(47167),
    A = t(378570),
    x = t(345942),
    g = t(129095),
    C = t(576705),
    m = t(531648),
    j = t(10862),
    p = t(818348),
    v = t(146587),
    N = t(260155);
t.d(
    l,
    {},
    {
        A: function (i) {
            let { channel: l, guild: t, onAction: n, onClose: _ } = i,
                f = (0, h.Ay)(l),
                y = (0, a.bG)([C.A], () => l.isPrivate() || C.A.can(p.xB.CONNECT, l));
            return (0, e.jsxs)("div", {
                children: [
                    (0, e.jsxs)(d.E, {
                        tag: "div",
                        variant: "heading-xs/semibold",
                        color: "text-default",
                        className: N.CT,
                        children: [
                            (0, e.jsx)(j.A, {
                                channel: l,
                                size: "xxs",
                                color: r.A.colors.TEXT_DEFAULT,
                                className: N.Ow,
                            }),
                            y
                                ? (0, e.jsx)(o.D, {
                                      className: s()(N.sd, N.mG),
                                      onClick: (i) => {
                                          (i.stopPropagation(),
                                              l.isGuildStageVoice()
                                                  ? (0, g.av)(l)
                                                  : (c.default.selectVoiceChannel(l.id), (0, A.iN)(l.id)),
                                              n?.({ action: "OPEN_VOICE_CHANNEL" }),
                                              _?.());
                                      },
                                      "aria-label": (0, u.Ay)({ channel: l }),
                                      children: f,
                                  })
                                : f,
                        ],
                    }),
                    null == t
                        ? null
                        : (0, e.jsx)(m.A, {
                              variant: "body-xs/normal",
                              text: v.intl.formatToPlainString(v.t["hq/Qze"], { guildName: t.name }),
                              onClick: (i) => {
                                  (i.stopPropagation(), (0, x.u)(t.id), n?.({ action: "OPEN_VOICE_GUILD" }), _?.());
                              },
                              className: N.J5,
                          }),
                ],
            });
        },
    },
);
