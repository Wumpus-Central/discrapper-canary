var e = t(477900),
    n = t(582128),
    s = t(503698),
    a = t.n(s),
    o = t(855986),
    d = t(963736),
    r = t(342952),
    c = t(289873),
    u = t(939249),
    h = t(834730),
    A = t(111159),
    x = t(778712),
    g = t(140735),
    m = t(707554),
    C = t(597798),
    j = t(401843),
    p = t(475743),
    N = t(672979),
    v = t(717306),
    _ = t(323073),
    f = t(597306),
    y = t(793574),
    I = t(688810),
    E = t(47167),
    b = t(402216),
    S = t(450149),
    O = t(711589),
    V = t(71393),
    T = t(576705),
    P = t(290863),
    w = t(607567),
    D = t(92240),
    L = t(257367),
    M = t(939496),
    G = t(584904),
    U = t(351638),
    k = t(316770),
    F = t(910607),
    R = t(70963),
    B = t(285909),
    H = t(652215),
    z = t(996988),
    Q = t(146587),
    Y = t(260155),
    $ = t(202611);
t.d(
    l,
    {},
    {
        A: function (i) {
            let l,
                { user: t, currentUser: s, stream: Z, className: q, onClose: K } = i,
                { themeType: X } = (0, M.E)(),
                J = (0, o.bG)([V.A], () => V.A.getGuild(Z?.guildId)),
                { actionString: W, actionAriaLabel: ii, canWatch: il, channel: it } = (0, O.K)(Z),
                ie = (0, E.Ay)(it),
                is = (0, o.yK)([w.Ay], () =>
                    null != it
                        ? w.Ay.getVoiceStatesForChannel(it).map((i) => {
                              let { user: l } = i;
                              return l;
                          })
                        : [],
                ),
                ia = (0, o.bG)([P.A], () => P.A.findActivity(t.id, (i) => (0, N.A)(i) && !(0, v.A)(i))),
                { analyticsLocations: io } = (0, I.Ay)(y.A.USER_PROFILE_LIVE_ACTIVITY_CARD),
                id = (0, D.A)({ display: "live", voiceChannelId: it?.id, user: t, stream: Z, analyticsLocations: io }),
                ir = (0, L.A)({ userId: t.id, onAction: id }),
                { previewUrl: ic, isLoading: iu } = (0, S.A)(Z?.guildId, Z?.channelId, Z?.ownerId),
                ih = (0, f.a)() && (0, _.UK)(it?.id),
                iA = (0, o.bG)([T.A], () => null != it && !ih && T.A.canBasicChannel(H.hVb.CONNECT, it)),
                ix = (0, p.Ay)(iu ? null : ic),
                ig = iu || null == ic ? ix : ic,
                im = n.useId();
            if (null == J || null == it || !1 === Z.discoverable) return null;
            function iC() {
                return null == it || t.id === s.id
                    ? null
                    : (0, e.jsx)("div", {
                          className: Y.o1,
                          children: (0, e.jsx)(R.Ay, { channel: it, onAction: id, onClose: K }),
                      });
            }
            let ij =
                null != ia
                    ? Q.intl.formatToPlainString(Q.t["4CQq9Q"], { name: ia.name })
                    : Q.intl.string(Q.t["Jpkr/q"]);
            return (0, e.jsx)(I.f5, {
                value: io,
                children: (0, e.jsxs)(G.A, {
                    ref: ir,
                    className: q,
                    onAction: id,
                    onClose: K,
                    "aria-labelledby": im,
                    children: [
                        (0, e.jsx)(U.A, {
                            text: ij,
                            tags: (0, e.jsx)(b.Ay, { size: b.ed.SMALL }),
                            contextMenu: (0, e.jsx)(B.A, { display: "live", user: t, onClose: K }),
                        }),
                        (0, e.jsx)(g.A, { children: (0, e.jsx)(m.H, { id: im, children: `${ij}, ${ie}` }) }),
                        (0, e.jsxs)("div", {
                            className: Y.rf,
                            children: [
                                (0, e.jsxs)("div", {
                                    className: Y.Qs,
                                    children: [
                                        ((l = (i) => {
                                            (i.stopPropagation(),
                                                il &&
                                                    (id({ action: "PRESS_IMAGE" }),
                                                    C.default.selectVoiceChannel(Z.channelId),
                                                    (0, j.Nl)(Z),
                                                    K?.()));
                                        }),
                                        null == ig && iu
                                            ? (0, e.jsx)("div", { className: $.VH, children: (0, e.jsx)(c.y, {}) })
                                            : null == ig || ih
                                              ? (0, e.jsxs)(u.D, {
                                                    className: a()($.VH, $.Lw, $.Np, il ? $.vk : $.r9),
                                                    onClick: l,
                                                    "aria-label": ii,
                                                    "aria-disabled": !il,
                                                    children: [
                                                        (0, e.jsx)(d.s, {
                                                            alt: "",
                                                            ariaHidden: !0,
                                                            width: "100%",
                                                            className: $.bm,
                                                        }),
                                                        X !== z.d.MODAL_V2 &&
                                                            (0, e.jsxs)(e.Fragment, {
                                                                children: [
                                                                    (0, e.jsx)(h.E, {
                                                                        className: $.um,
                                                                        variant: "body-sm/medium",
                                                                        color: "text-overlay-light",
                                                                        children: W,
                                                                    }),
                                                                    (0, e.jsx)(h.E, {
                                                                        variant: "body-sm/medium",
                                                                        children: iA
                                                                            ? Q.intl.string(Q.t.uQZTBV)
                                                                            : Q.intl.string(Q.t.pgUTZC),
                                                                    }),
                                                                ],
                                                            }),
                                                    ],
                                                })
                                              : (0, e.jsxs)(u.D, {
                                                    className: a()($.VH, $.Lw, il ? $.vk : $.r9),
                                                    onClick: l,
                                                    "aria-label": ii,
                                                    "aria-disabled": !il,
                                                    children: [
                                                        (0, e.jsx)("img", { alt: "", src: ig, className: $.Sl }),
                                                        X !== z.d.MODAL_V2 &&
                                                            (0, e.jsxs)(e.Fragment, {
                                                                children: [
                                                                    (0, e.jsx)(h.E, {
                                                                        className: $.um,
                                                                        variant: "body-sm/medium",
                                                                        color: "text-overlay-light",
                                                                        children: W,
                                                                    }),
                                                                    (0, e.jsx)(A.ClydeIcon, {
                                                                        size: "xs",
                                                                        color: "currentColor",
                                                                        className: $.wI,
                                                                    }),
                                                                ],
                                                            }),
                                                    ],
                                                })),
                                        null == J || null == it || X !== z.d.MODAL_V2
                                            ? null
                                            : (0, e.jsxs)("div", {
                                                  className: Y.zH,
                                                  children: [
                                                      (0, e.jsx)(k.A, {
                                                          channel: it,
                                                          guild: J,
                                                          onAction: id,
                                                          onClose: K,
                                                      }),
                                                      (0, e.jsx)(r.A, {
                                                          users: is,
                                                          guildId: J.id,
                                                          channelId: it.id,
                                                          maxUsers: 3,
                                                          size: x._3.SIZE_16,
                                                          onClickOverflow: (i) => {
                                                              (i?.stopPropagation(),
                                                                  id?.({ action: "PRESS_VOICE_CHANNEL_AVATARS" }));
                                                          },
                                                          onUserClick: (i) => i.stopPropagation(),
                                                          disableUserPopout: (i) => i === t.id,
                                                          overflowCountColor: "text-muted",
                                                          "aria-label": Q.intl.string(Q.t["jNqDh/"]),
                                                      }),
                                                      iC(),
                                                  ],
                                              }),
                                    ],
                                }),
                                null == J || null == it || X === z.d.MODAL_V2
                                    ? null
                                    : (0, e.jsx)(F.A, { user: t, guild: J, channel: it, onAction: id, onClose: K }),
                            ],
                        }),
                        X !== z.d.MODAL_V2 && iC(),
                    ],
                }),
            });
        },
    },
);
