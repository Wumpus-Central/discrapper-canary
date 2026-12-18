var i = n(477900);
n(582128);
var l = n(503698),
    a = n.n(l),
    s = n(855986),
    r = n(778712),
    o = n(834730),
    c = n(866665),
    d = n(939249),
    u = n(192308),
    p = n(254138),
    h = n(646514),
    A = n(730134),
    m = n(440594),
    g = n(429913),
    x = n(47167),
    C = n(882840),
    f = n(713654),
    I = n(522265),
    N = n(104299),
    E = n(769015),
    y = n(208971),
    j = n(508654),
    T = n(974930),
    _ = n(961314),
    v = n(58736),
    S = n(742589),
    P = n(376352),
    O = n(353428),
    R = n(46054),
    L = n(425887),
    b = n(665691),
    U = n(410828),
    M = n(366265),
    w = n(241756),
    D = n(628983),
    V = n(532622),
    G = n(416528),
    k = n(136523),
    B = n(806931),
    F = n(146587),
    H = n(776811),
    z = n(165648);
function W(e) {
    let { user: t, channel: n, stream: l, color: a } = e,
        s = (0, w.A)(n, t, l);
    return null == t || null == l
        ? null
        : (0, i.jsxs)(i.Fragment, {
              children: [
                  (0, i.jsx)(A.A, { className: H.my, size: r._3.SIZE_24, user: t, animate: !1 }),
                  (0, i.jsx)(o.E, { variant: "body-md/medium", color: a, lineClamp: 1, children: s }),
              ],
          });
}
function Y(e) {
    let t,
        { focusedApplication: n, focusedParticipant: l, channel: a } = e,
        s = (0, j.Qs)(a.id),
        r = null != s ? (0, T.G3)(s) : null,
        c = null != s;
    if (l?.type === B.lp.ACTIVITY)
        null != n &&
            (t = (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(v.Ay.Divider, { className: H.yF }),
                    (0, i.jsx)(E.A, {
                        game: n,
                        className: H.RI,
                        unknownGameIconFallback:
                            null != n.conjureProjectId
                                ? (0, i.jsx)(N.A, {
                                      applicationId: n.id,
                                      name: n.name,
                                      glyphSize: (0, I.w)(24).glyphSize,
                                      className: H.RI,
                                  })
                                : void 0,
                    }),
                    (0, i.jsx)(o.E, {
                        className: H.W$,
                        variant: "body-md/normal",
                        color: "none",
                        children: (0, m.A)(n.name),
                    }),
                ],
            }));
    else if (l?.type === B.lp.STREAM) {
        let e = l.user,
            n = l.stream;
        t = (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(v.Ay.Divider, { className: H.yF }),
                (0, i.jsx)(W, { user: e, channel: a, stream: n, color: "text-strong" }),
                (0, i.jsx)(P.F, { user: e, stream: n, channel: a }),
            ],
        });
    } else c && (t = (0, i.jsx)(_.A, { guildEvent: s, recurrenceId: r }));
    return (0, i.jsx)("div", { className: H.kL, children: t });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    guild: l,
                    appContext: r,
                    inCall: A,
                    isChatOpen: m,
                    isStageAudienceSidebarOpen: I,
                    exitFullScreen: N,
                } = e,
                E = (0, s.bG)([D.A], () => D.A.getSelectedParticipant(t.id), [t.id]),
                j = (0, x.Ay)(t),
                T = t.isGuildStageVoice(),
                _ = (0, U.nd)(t),
                P = (0, f.gU)(t),
                [w] = (0, g.A)(E?.type === B.lp.ACTIVITY ? [E.applicationId] : []),
                W = F.intl.string(F.t.BVZqJl);
            T
                ? (W = F.intl.string(F.t.EErMzA))
                : t.isDM()
                  ? (W = F.intl.string(F.t.jN2DfZ))
                  : t.isGroupDM() && (W = F.intl.string(F.t["e5y+gm"]));
            let X = (0, y.G)((0, C.l)(t)),
                K = t.isGuildVoice() && A && null != X && X.length > 0,
                q = (0, V.Ay)(t),
                Z = K
                    ? (0, i.jsx)("div", {
                          className: H.Ke,
                          children: (0, i.jsx)(c.m, {
                              text: F.intl.string(F.t.Mgpxiw),
                              delay: 500,
                              position: "bottom",
                              shouldShow: q,
                              children: (0, i.jsx)(d.D, {
                                  className: a()(H.WH, { [H.BI]: q }),
                                  onClick: q
                                      ? function () {
                                            (0, u.mM)(
                                                async () => {
                                                    let { default: e } = await Promise.resolve().then(
                                                        n.bind(n, 136523),
                                                    );
                                                    return (n) => (0, i.jsx)(e, { channel: t, ...n });
                                                },
                                                { modalKey: k.m },
                                            );
                                        }
                                      : void 0,
                                  children: (0, i.jsx)(o.E, {
                                      variant: "body-xs/normal",
                                      className: a()(H.Gh, z.PT),
                                      children: R.A.parseVoiceChannelStatus(X, !0, { channelId: t.id }),
                                  }),
                              }),
                          }),
                      })
                    : null,
                Q = (0, b.bG)({ channelId: t.id });
            return (0, i.jsxs)("div", {
                className: H.SC,
                children: [
                    (0, i.jsxs)(v.Ay, {
                        onDoubleClick: S.I,
                        transparent: !0,
                        className: H.jr,
                        innerClassName: H.gi,
                        toolbarClassName: H.KE,
                        childrenBottom: Z,
                        toolbar: (0, i.jsx)(G.A, {
                            channel: t,
                            appContext: r,
                            inCall: A,
                            isChatOpen: m,
                            isStageAudienceSidebarOpen: I,
                            exitFullScreen: N,
                            focusedApplication: w,
                            shouldShowHeaderParticipants: !0,
                        }),
                        children: [
                            (0, i.jsx)(v.Ay.Title, {
                                wrapperClassName: H.DD,
                                children: (0, i.jsxs)(i.Fragment, {
                                    children: [
                                        null != P ? (0, i.jsx)(v.Ay.ChannelIcon, { icon: P, "aria-label": W }) : null,
                                        _ ?? j,
                                        Q &&
                                            (0, i.jsx)(c.m, {
                                                text: F.intl.string(F.t.QyZ4Td),
                                                children: (0, i.jsx)(p.ShieldLockIcon, {
                                                    size: "xs",
                                                    "aria-label": F.intl.string(F.t.VHXh8a),
                                                    color: h.A.colors.INTERACTIVE_TEXT_DEFAULT,
                                                    className: H.vW,
                                                }),
                                            }),
                                    ],
                                }),
                            }),
                            T
                                ? (0, i.jsxs)(i.Fragment, {
                                      children: [
                                          (0, i.jsx)(v.Ay.Divider, { className: H.yF }),
                                          (0, i.jsx)(U.Pb, { channel: t }),
                                      ],
                                  })
                                : null,
                            (0, i.jsx)(O.i$, { channel: t, guild: l }),
                            (0, i.jsx)(Y, { focusedApplication: w, focusedParticipant: E, channel: t }),
                        ],
                    }),
                    T && (0, i.jsx)(M.A, { channel: t }),
                    (0, i.jsx)(L.A, { channelId: t.id }),
                ],
            });
        },
    },
);
