var i = n(477900);
n(582128);
var r = n(192308),
    a = n(597798),
    s = n(643501),
    l = n(976860),
    o = n(549022),
    d = n(148354),
    c = n(152007),
    u = n(7909),
    _ = n(46653),
    E = n(309010),
    A = n(977997),
    f = n(129230),
    h = n(389234),
    I = n(652215),
    p = n(64175);
n.d(
    t,
    {},
    {
        A: {
            async handleVoiceConnect(e) {
                let {
                    channel: t,
                    connected: m,
                    needSubscriptionToAccess: g,
                    locked: T = !1,
                    routeDirectlyToChannel: S = !1,
                    bypassChangeModal: N,
                    bypassBlockedWarningModal: C,
                    bypassGuildIdCheck: O = !1,
                    transitionExtras: R,
                } = e;
                t.isThread() &&
                    (await u.A.unarchiveThreadIfNecessary(t.id),
                    c.A.hasJoined(t.id) || (await u.A.joinThread(t, "Join Voice")));
                let L = s.default.getRemoteSessionId(),
                    y = A.A.getVoiceStateForSession(_.default.getId(), L),
                    b = y?.channelId === t.id || E.Ay.getChannelId() === A.A.getCurrentClientVoiceChannelId(t.guild_id),
                    D = d.A.getBlockedUsersForVoiceChannel(t.id),
                    v = d.A.getIgnoredUsersForVoiceChannel(t.id);
                return ((0, o.oE)(new Set([...D, ...v])) && (C = !0), C || T || m || (!(D.size > 0) && !(v.size > 0)))
                    ? !N && !T && (0, h.H)(t)
                        ? new Promise((e) => {
                              (0, r.mM)(async () => {
                                  let { default: r } = await n.e(412963).then(n.bind(n, 24814));
                                  return (n) =>
                                      (0, i.jsx)(r, {
                                          channel: t,
                                          onConfirm: () =>
                                              e(
                                                  this.handleVoiceConnect({
                                                      channel: t,
                                                      connected: m,
                                                      needSubscriptionToAccess: g,
                                                      routeDirectlyToChannel: S,
                                                      locked: T,
                                                      bypassChangeModal: !0,
                                                  }),
                                              ),
                                          ...n,
                                      });
                              });
                          })
                        : (T || m || a.default.selectVoiceChannel(t.id),
                          !__OVERLAY__ &&
                              (m || b || g || S) &&
                              (function (e) {
                                  let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                                      n = arguments.length > 2 ? arguments[2] : void 0,
                                      i = e.getGuildId();
                                  if (null == i && !t)
                                      throw Error("VoiceChannel, transitionTo: Channel does not have a guildId");
                                  (0, l.pX)(I.BVt.CHANNEL(i, e.id), n);
                              })(t, O, R),
                          !0)
                    : new Promise((e) => {
                          (0, r.mM)(
                              async () => {
                                  let { default: r } = await Promise.all([
                                      n.e(677625),
                                      n.e(560338),
                                      n.e(524434),
                                      n.e(921327),
                                      n.e(722640),
                                      n.e(454048),
                                      n.e(257709),
                                      n.e(481647),
                                      n.e(565617),
                                      n.e(488934),
                                      n.e(24922),
                                      n.e(342234),
                                      n.e(420577),
                                      n.e(383792),
                                      n.e(910117),
                                  ]).then(n.bind(n, 525828));
                                  return (n) => {
                                      let { onClose: a, transitionState: s } = n;
                                      return (0, i.jsx)(r, {
                                          channelId: t.id,
                                          blockedUserIds: D,
                                          ignoredUserIds: v,
                                          transitionState: s,
                                          onClose: a,
                                          onJoin: () =>
                                              e(
                                                  this.handleVoiceConnect({
                                                      channel: t,
                                                      connected: m,
                                                      needSubscriptionToAccess: g,
                                                      routeDirectlyToChannel: S,
                                                      locked: T,
                                                      bypassChangeModal: !0,
                                                      bypassBlockedWarningModal: !0,
                                                  }),
                                              ),
                                      });
                                  };
                              },
                              {
                                  onCloseCallback: () => {
                                      f.default.track(I.HAw.VOICE_CHANNEL_BLOCKED_USER_WARNING_ENGAGEMENT, {
                                          action: p.Qi.DISMISS,
                                          channel_id: t.id,
                                          blocked_user_ids: Array.from(D),
                                          ignored_user_ids: Array.from(v),
                                          warning_surface: p.gD.PRE_JOIN_MODAL,
                                      });
                                  },
                              },
                          );
                      });
            },
        },
    },
);
