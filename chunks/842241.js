var e = t(477900),
    n = t(582128),
    s = t(503698),
    a = t.n(s),
    o = t(855986),
    d = t(342952),
    r = t(289873),
    c = t(939249),
    u = t(834730),
    h = t(111159),
    A = t(778712),
    x = t(140735),
    g = t(707554),
    C = t(597798),
    m = t(401843),
    j = t(475743),
    p = t(672979),
    v = t(717306),
    N = t(323073),
    _ = t(597306),
    f = t(793574),
    y = t(688810),
    I = t(47167),
    E = t(402216),
    b = t(450149),
    S = t(711589),
    O = t(71393),
    V = t(576705),
    T = t(290863),
    P = t(607567),
    w = t(92240),
    L = t(257367),
    D = t(939496),
    M = t(584904),
    G = t(351638),
    U = t(316770),
    k = t(910607),
    F = t(70963),
    R = t(285909),
    B = t(652215),
    H = t(996988),
    z = t(792996),
    Q = t(260155),
    Y = t(202611),
    $ = t(399162),
    Z = t(181147);
t.d(
    l,
    {},
    {
        A: function (i) {
            let l,
                { user: t, currentUser: s, stream: q, className: J, onClose: K } = i,
                { themeType: X, theme: W } = (0, D.E)(),
                ii = (0, o.bG)([O.A], () => O.A.getGuild(q?.guildId)),
                { actionString: il, actionAriaLabel: it, canWatch: ie, channel: is } = (0, S.K)(q),
                ia = (0, I.Ay)(is),
                io = (0, o.yK)([P.Ay], () =>
                    null != is
                        ? P.Ay.getVoiceStatesForChannel(is).map((i) => {
                              let { user: l } = i;
                              return l;
                          })
                        : [],
                ),
                id = (0, o.bG)([T.A], () => T.A.findActivity(t.id, (i) => (0, p.A)(i) && !(0, v.A)(i))),
                { analyticsLocations: ir } = (0, y.Ay)(f.A.USER_PROFILE_LIVE_ACTIVITY_CARD),
                ic = (0, w.A)({ display: "live", voiceChannelId: is?.id, user: t, stream: q, analyticsLocations: ir }),
                iu = (0, L.A)({ userId: t.id, onAction: ic }),
                { previewUrl: ih, isLoading: iA } = (0, b.A)(q?.guildId, q?.channelId, q?.ownerId),
                ix = (0, _.a)() && (0, N.UK)(is?.id),
                ig = (0, o.bG)([V.A], () => null != is && !ix && V.A.canBasicChannel(B.hVb.CONNECT, is)),
                iC = (0, j.Ay)(iA ? null : ih),
                im = iA || null == ih ? iC : ih,
                ij = n.useId();
            if (null == ii || null == is || !1 === q.discoverable) return null;
            function ip() {
                return null == is || t.id === s.id
                    ? null
                    : (0, e.jsx)("div", {
                          className: Q.o1,
                          children: (0, e.jsx)(F.Ay, { channel: is, onAction: ic, onClose: K }),
                      });
            }
            let iv =
                null != id
                    ? z.intl.formatToPlainString(z.t["4CQq9Q"], { name: id.name })
                    : z.intl.string(z.t["Jpkr/q"]);
            return (0, e.jsx)(y.f5, {
                value: ir,
                children: (0, e.jsxs)(M.A, {
                    ref: iu,
                    className: J,
                    onAction: ic,
                    onClose: K,
                    "aria-labelledby": ij,
                    children: [
                        (0, e.jsx)(G.A, {
                            text: iv,
                            tags: (0, e.jsx)(E.Ay, { size: E.ed.SMALL }),
                            contextMenu: (0, e.jsx)(R.A, { display: "live", user: t, onClose: K }),
                        }),
                        (0, e.jsx)(x.A, { children: (0, e.jsx)(g.H, { id: ij, children: `${iv}, ${ia}` }) }),
                        (0, e.jsxs)("div", {
                            className: Q.rf,
                            children: [
                                (0, e.jsxs)("div", {
                                    className: Q.Qs,
                                    children: [
                                        ((l = (i) => {
                                            (i.stopPropagation(),
                                                ie &&
                                                    (ic({ action: "PRESS_IMAGE" }),
                                                    C.default.selectVoiceChannel(q.channelId),
                                                    (0, m.Nl)(q),
                                                    K?.()));
                                        }),
                                        null == im && iA
                                            ? (0, e.jsx)("div", { className: Y.VH, children: (0, e.jsx)(r.y, {}) })
                                            : null == im || ix
                                              ? (0, e.jsxs)(c.D, {
                                                    className: a()(Y.VH, Y.Lw, ie ? Y.vk : Y.r9),
                                                    onClick: l,
                                                    "aria-label": it,
                                                    "aria-disabled": !ie,
                                                    children: [
                                                        (0, e.jsx)("img", { alt: "", src: W === B.NJ8.LIGHT ? Z : $ }),
                                                        X !== H.d.MODAL_V2 &&
                                                            (0, e.jsxs)(e.Fragment, {
                                                                children: [
                                                                    (0, e.jsx)(u.E, {
                                                                        className: Y.um,
                                                                        variant: "body-sm/medium",
                                                                        color: "text-overlay-light",
                                                                        children: il,
                                                                    }),
                                                                    (0, e.jsx)(u.E, {
                                                                        variant: "body-sm/medium",
                                                                        children: ig
                                                                            ? z.intl.string(z.t.uQZTBV)
                                                                            : z.intl.string(z.t.pgUTZC),
                                                                    }),
                                                                ],
                                                            }),
                                                    ],
                                                })
                                              : (0, e.jsxs)(c.D, {
                                                    className: a()(Y.VH, Y.Lw, ie ? Y.vk : Y.r9),
                                                    onClick: l,
                                                    "aria-label": it,
                                                    "aria-disabled": !ie,
                                                    children: [
                                                        (0, e.jsx)("img", { alt: "", src: im, className: Y.Sl }),
                                                        X !== H.d.MODAL_V2 &&
                                                            (0, e.jsxs)(e.Fragment, {
                                                                children: [
                                                                    (0, e.jsx)(u.E, {
                                                                        className: Y.um,
                                                                        variant: "body-sm/medium",
                                                                        color: "text-overlay-light",
                                                                        children: il,
                                                                    }),
                                                                    (0, e.jsx)(h.ClydeIcon, {
                                                                        size: "xs",
                                                                        color: "currentColor",
                                                                        className: Y.wI,
                                                                    }),
                                                                ],
                                                            }),
                                                    ],
                                                })),
                                        null == ii || null == is || X !== H.d.MODAL_V2
                                            ? null
                                            : (0, e.jsxs)("div", {
                                                  className: Q.zH,
                                                  children: [
                                                      (0, e.jsx)(U.A, {
                                                          channel: is,
                                                          guild: ii,
                                                          onAction: ic,
                                                          onClose: K,
                                                      }),
                                                      (0, e.jsx)(d.A, {
                                                          users: io,
                                                          guildId: ii.id,
                                                          channelId: is.id,
                                                          maxUsers: 3,
                                                          size: A._3.SIZE_16,
                                                          onClickOverflow: (i) => {
                                                              (i?.stopPropagation(),
                                                                  ic?.({ action: "PRESS_VOICE_CHANNEL_AVATARS" }));
                                                          },
                                                          onUserClick: (i) => i.stopPropagation(),
                                                          disableUserPopout: (i) => i === t.id,
                                                          overflowCountColor: "text-muted",
                                                          "aria-label": z.intl.string(z.t["jNqDh/"]),
                                                      }),
                                                      ip(),
                                                  ],
                                              }),
                                    ],
                                }),
                                null == ii || null == is || X === H.d.MODAL_V2
                                    ? null
                                    : (0, e.jsx)(k.A, { user: t, guild: ii, channel: is, onAction: ic, onClose: K }),
                            ],
                        }),
                        X !== H.d.MODAL_V2 && ip(),
                    ],
                }),
            });
        },
    },
);
