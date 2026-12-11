n.d(t, { T: () => j, A: () => W });
var i = n(477900);
n(582128);
var r = n(855986),
    a = n(714114),
    s = n(323073),
    l = n(597306),
    o = n(10862),
    d = n(734057),
    c = n(576705),
    u = n(84804),
    _ = n(503698),
    E = n.n(_),
    A = n(342952),
    f = n(834730),
    h = n(939249),
    I = n(778712),
    p = n(43990),
    m = n(367513),
    g = n(597798),
    T = n(401843),
    S = n(652896),
    N = n(346846),
    C = n(711589),
    O = n(607407),
    R = n(682163),
    y = n(860447),
    L = n(129095),
    b = n(575731),
    D = n(616356),
    v = n(46653),
    P = n(71393),
    M = n(967198),
    U = n(977997),
    w = n(47167),
    G = n(262763),
    x = n(402216),
    k = n(146587),
    F = n(971718);
let B = function (e) {
    let { channel: t } = e,
        n = (0, r.bG)([U.A], () => U.A.isInChannel(t.id)),
        a = (0, r.bG)([P.A], () => P.A.getGuild(t.guild_id)),
        s = (0, r.bG)([M.A], () => M.A.getGuildId()),
        l = null != a && t.guild_id !== s,
        d = (0, b.A)(t),
        c = (0, w.Ay)(t),
        u = (0, r.bG)([D.A], () => D.A.getAllApplicationStreamsForChannel(t.id)[0]),
        { actionString: _, actionAriaLabel: B, canWatch: V, isWatching: H } = (0, C.K)(u),
        j = (0, i.jsxs)("div", {
            className: E()(F.HA, l && F.wS),
            children: [
                (0, i.jsx)(o.A, { size: l ? "xxs" : "sm", color: "currentColor", channel: t, className: F.Ow }),
                (0, i.jsx)(f.E, {
                    variant: l ? "body-xs/medium" : "body-sm/medium",
                    color: l ? "text-muted" : "text-strong",
                    className: F.Kw,
                    children: c,
                }),
            ],
        }),
        W =
            null != u &&
            (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(O.A, { stream: u, className: F.Rh, noText: !0 }),
                    V &&
                        (0, i.jsx)("div", {
                            className: F.H_,
                            children: (0, i.jsx)(f.E, {
                                variant: "body-sm/semibold",
                                color: "text-overlay-light",
                                children: _,
                            }),
                        }),
                ],
            });
    return (0, i.jsxs)("div", {
        className: F.jC,
        children: [
            (0, i.jsx)("div", {
                className: F.hY,
                children: l
                    ? (0, i.jsxs)(i.Fragment, {
                          children: [
                              (0, i.jsx)(R.Ay, {
                                  guild: a,
                                  size: R.Ay.Sizes.SMALL,
                                  active: !0,
                                  className: F.$f,
                                  "aria-hidden": !0,
                              }),
                              (0, i.jsxs)("div", {
                                  className: F.gI,
                                  children: [
                                      (0, i.jsx)(f.E, {
                                          variant: "body-xs/medium",
                                          color: "text-default",
                                          className: F.Kw,
                                          children: a.name,
                                      }),
                                      j,
                                  ],
                              }),
                          ],
                      })
                    : j,
            }),
            (0, i.jsxs)("div", {
                className: F.Bm,
                children: [
                    null != u &&
                        (0, i.jsxs)("div", {
                            className: F.tL,
                            children: [
                                (0, i.jsx)(y.A, {
                                    accessory: (0, i.jsx)(x.Ay, { size: x.Ay.Sizes.SMALL }),
                                    children: k.intl.string(k.t["HV97U/"]),
                                }),
                                V
                                    ? (0, i.jsx)(h.D, {
                                          className: F.yt,
                                          onClick: function () {
                                              null != u &&
                                                  (v.default.getId() !== u.ownerId &&
                                                      g.default.selectVoiceChannel(u.channelId),
                                                  H
                                                      ? ((0, N.A)(u), m.A.selectParticipant(u.channelId, (0, S._z)(u)))
                                                      : (0, T.Nl)(u));
                                          },
                                          "aria-label": B,
                                          children: W,
                                      })
                                    : (0, i.jsx)("div", { className: F.yt, children: W }),
                            ],
                        }),
                    (0, i.jsxs)("div", {
                        className: F.tL,
                        children: [
                            (0, i.jsx)(y.A, {
                                children: t.isGuildStageVoice() ? k.intl.string(k.t.QygGCN) : k.intl.string(k.t.msxteM),
                            }),
                            (0, i.jsx)(A.A, {
                                users: d,
                                guildId: t.guild_id,
                                channelId: t.id,
                                size: I._3.SIZE_32,
                                maxUsers: 6,
                                overflowCountColor: "text-default",
                                overflowCountClassName: F.el,
                                "aria-label": k.intl.string(k.t["jNqDh/"]),
                            }),
                        ],
                    }),
                    (0, i.jsx)(p.$, {
                        variant: n ? "secondary" : "active",
                        size: "sm",
                        text: n ? k.intl.string(k.t["3xjX0U"]) : k.intl.string(k.t.VJlc0S),
                        fullWidth: !0,
                        onClick: function () {
                            t.isGuildStageVoice()
                                ? (0, L.av)(t)
                                : G.A.handleVoiceConnect({
                                      channel: t,
                                      connected: n,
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
};
var V = n(652215),
    H = n(396975);
function j(e) {
    let { channel: t, children: n, childWrapperClassName: r } = e;
    return (0, i.jsx)(u.A, {
        renderPopout: () => (0, i.jsx)(B, { channel: t }),
        childWrapperClassName: r,
        children: n,
    });
}
function W(e) {
    let { guild: t, message: n } = e,
        { voiceState: u, voiceChannel: _ } = (0, a.Ay)({ userId: n.author.id, guildId: t.id }),
        E = (0, r.bG)([d.A], () => d.A.getChannel(n.channel_id)?.isVocal()),
        A = (0, r.bG)([c.A], () => {
            if (null == _) return !1;
            let e = (0, l.r)() && (0, s.UK)(_.id);
            return (_.isPrivate() || (c.A.can(V.xBc.VIEW_CHANNEL, _) && c.A.can(V.xBc.CONNECT, _))) && !e;
        });
    return null != u && null != _ && _.isGuildVocal() && A && !E
        ? (0, i.jsx)(j, {
              channel: _,
              childWrapperClassName: H.y,
              children: (0, i.jsx)(o.A, {
                  className: H.B,
                  size: "custom",
                  color: "currentColor",
                  width: 20,
                  height: 20,
                  channel: _,
              }),
          })
        : null;
}
