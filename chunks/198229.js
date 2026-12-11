var l = i(477900);
i(582128);
var s = i(855986),
    d = i(477782),
    o = i(695366),
    n = i(157559),
    a = i(827343),
    u = i(143133),
    c = i(209932),
    r = i(24898),
    b = i(495867),
    f = i(287809),
    A = i(129230),
    g = i(652215),
    L = i(731854),
    m = i(146587),
    D = i(290782),
    h = i(695052);
i.d(
    t,
    {},
    {
        A: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : L.x.DEFAULT,
                i = (0, s.bG)([f.default], () => f.default.getCurrentUser()?.id === e),
                _ = (0, s.bG)([c.A], () => c.A.isLocalSoundboardMuted(e)),
                {
                    muted: x,
                    deafened: E = !1,
                    localVideoDisabled: M = !1,
                    localVideoAutoDisabled: p = !1,
                } = (0, s.cf)(
                    [r.Ay],
                    () =>
                        i
                            ? { muted: r.Ay.isSelfMute(t), deafened: r.Ay.isSelfDeaf(t) }
                            : {
                                  muted: r.Ay.isLocalMute(e, t),
                                  localVideoDisabled: r.Ay.isLocalVideoDisabled(e, t),
                                  localVideoAutoDisabled: r.Ay.isLocalVideoAutoDisabled(e, t),
                              },
                    [i, t, e],
                ),
                y =
                    r.Ay.supports(L.O5.DISABLE_VIDEO) && !i
                        ? (0, l.jsx)(
                              d.sL,
                              {
                                  id: "disable-video",
                                  label: m.intl.string(m.t["4MMsWF"]),
                                  action: () => {
                                      if (p)
                                          return void n.A.show({
                                              title: m.intl.string(m.t.m2Hyj0),
                                              body: m.intl.string(m.t.EhaK6B),
                                              confirmText: m.intl.string(m.t.ND1my3),
                                              cancelText: m.intl.string(m.t.jEqEhy),
                                              onConfirm: () => a.default.setDisableLocalVideo(e, g.bb8.MANUAL_ENABLED),
                                          });
                                      let i = M ? g.bb8.MANUAL_ENABLED : g.bb8.DISABLED;
                                      a.default.setDisableLocalVideo(e, i, t);
                                  },
                                  checked: M,
                                  subtext: p
                                      ? (0, l.jsxs)("div", {
                                            className: h.Y,
                                            children: [
                                                (0, l.jsx)(o.CircleErrorIcon, {
                                                    size: "custom",
                                                    color: "currentColor",
                                                    width: 12,
                                                    className: h.p,
                                                }),
                                                m.intl.string((0, u.dU)(m.t.m2Hyj0, D.default.u5hfnz)),
                                            ],
                                        })
                                      : null,
                              },
                              "disable-video",
                          )
                        : null,
                j = i
                    ? null
                    : (0, l.jsx)(
                          d.sL,
                          {
                              id: "soundboard-sound-mute",
                              label: m.intl.string(m.t.LxhEuG),
                              action: () => {
                                  let i = b.A.getRTCConnection();
                                  (A.default.track(g.HAw.AUDIO_LOCAL_SOUNDBOARD_MUTE_TOGGLED, {
                                      guild_id: b.A.getGuildId(),
                                      target_user_id: e,
                                      media_session_id: i?.getMediaSessionId(),
                                      parent_media_session_id: i?.parentMediaSessionId,
                                      mute_soundboard: !_,
                                  }),
                                      a.default.toggleLocalSoundboardMute(e, t));
                              },
                              checked: _,
                          },
                          "soundboard-sound-mute",
                      );
            return i
                ? [
                      (0, l.jsx)(
                          d.sL,
                          {
                              id: "mute",
                              label: m.intl.string(m.t.sWmtI6),
                              action: () => a.default.toggleSelfMute({ context: t, location: "User Context Menu" }),
                              checked: x,
                          },
                          "self-mute",
                      ),
                      (0, l.jsx)(
                          d.sL,
                          {
                              id: "deafen",
                              label: m.intl.string(m.t.wjcRFX),
                              action: () => a.default.toggleSelfDeaf({ context: t, location: "User Context Menu" }),
                              checked: E,
                          },
                          "self-deafen",
                      ),
                      y,
                  ]
                : [
                      (0, l.jsx)(
                          d.sL,
                          {
                              id: "mute",
                              label: m.intl.string(m.t.sWmtI6),
                              action: () => a.default.toggleLocalMute(e, t),
                              checked: x,
                          },
                          "self-mute",
                      ),
                      j,
                      y,
                  ];
        },
    },
);
