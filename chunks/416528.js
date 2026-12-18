n(321073);
var i = n(477900),
    l = n(582128),
    a = n(435558),
    s = n.n(a),
    r = n(855986),
    o = n(866665),
    c = n(265872),
    d = n(793574),
    u = n(688810),
    p = n(402216),
    h = n(689874),
    A = n(872363),
    m = n(410828),
    g = n(51082),
    x = n(275731),
    C = n(289552),
    f = n(246356),
    I = n(977851),
    N = n(772475),
    E = n(481947),
    y = n(708416),
    j = n(488947),
    T = n(170011),
    _ = n(241606),
    v = n(46653),
    S = n(485296),
    P = n(628983),
    O = n(546871),
    R = n(195007),
    L = n(806931),
    b = n(146587),
    U = n(547368);
function M(e) {
    let { channelId: t, guildId: n } = e,
        l = (0, r.yK)([S.A, P.A, v.default], () => {
            let e = Date.now(),
                n = v.default.getId();
            return s()(S.A.getSpeakers())
                .filter((e) => e !== n)
                .map((e) => P.A.getParticipant(t, e))
                .filter((e) => null != e && e.type === L.lp.USER && e.speaking && !(0, g.Ay)(e))
                .sortBy((t) => -S.A.getSpeakingDuration(t.user.id, e))
                .slice(0, 3)
                .value();
        });
    return 0 === l.length
        ? null
        : (0, i.jsx)("div", {
              className: U.$U,
              children: l.map((e) =>
                  (0, i.jsx)(
                      o.m,
                      {
                          position: "bottom",
                          text: b.intl.formatToPlainString(b.t.JjdizN, { username: e.user.username }),
                          children: (0, i.jsx)(E.Ay, { user: e.user, speaking: !0, collapsed: !0, guildId: n }),
                      },
                      e.id,
                  ),
              ),
          });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    channel: t,
                    appContext: n,
                    inCall: a,
                    isChatOpen: s,
                    isStageAudienceSidebarOpen: o,
                    focusedApplication: g,
                    shouldShowHeaderParticipants: E,
                } = e,
                v = l.useRef(null),
                { analyticsLocations: S } = (0, u.Ay)(d.A.VOICE_CHANNEL_HEADER),
                b = t.id,
                {
                    voiceParticipantsHidden: w,
                    selectedParticipant: D,
                    userParticipantCount: V,
                } = (0, r.cf)(
                    [P.A],
                    () => ({
                        selectedParticipant: P.A.getSelectedParticipant(b),
                        voiceParticipantsHidden: P.A.getVoiceParticipantsHidden(b),
                        userParticipantCount: P.A.getUserParticipantCount(b),
                    }),
                    [b],
                ),
                G = (0, j.F)(n),
                k = (0, y.Fh)(t, a) && G,
                B = (0, y.EJ)(t, a) && G,
                F = t.isGuildVocalOrThread() && !s,
                H = [];
            return (
                E &&
                    (D?.type === L.lp.STREAM
                        ? H.push((0, i.jsx)(O.A, { channel: t, focusedParticipant: D }, "stream-participants"))
                        : D?.type === L.lp.ACTIVITY &&
                          null != g &&
                          H.push((0, i.jsx)(O.A, { channel: t, focusedParticipant: D }, "activity-participants"))),
                w && H.push((0, i.jsx)(M, { channelId: b, guildId: t.guild_id }, "current-speaker")),
                H.push((0, i.jsx)(h.A, { className: U.x6, channelId: b }, "clips-enabled-indicator")),
                D?.type === L.lp.STREAM &&
                    (H.push((0, i.jsx)(x.A, { className: U.x6, participant: D }, "warning")),
                    H.push(
                        (0, i.jsx)(
                            A.A,
                            {
                                size: p.Ay.Sizes.LARGE,
                                className: U.x6,
                                participant: D,
                                showQuality: !0,
                                premiumIndicator: !1,
                            },
                            "live-indicator",
                        ),
                    )),
                D?.type === L.lp.USER && H.push((0, i.jsx)(C.A, { className: U.x6, userId: D.id }, "video-warning")),
                w &&
                    H.push(
                        (0, i.jsx)(
                            c.Y,
                            {
                                targetElementRef: v,
                                position: "bottom",
                                renderPopout: () => (0, i.jsx)(f.A, { children: (0, i.jsx)(R.A, { channel: t }) }),
                                children: (e, t) => {
                                    let { isShown: n } = t;
                                    return (0, l.createElement)(N.A, {
                                        ...e,
                                        buttonRef: v,
                                        isActive: n,
                                        count: V,
                                        key: "call-members",
                                        className: U.x6,
                                    });
                                },
                            },
                            "call-members-popout",
                        ),
                    ),
                t.isGuildStageVoice() &&
                    !o &&
                    H.push((0, i.jsx)(m.di, { channel: t, className: U.x6 }, "stage-audience")),
                k && H.push((0, i.jsx)(_.A, { channel: t, className: U.x6 }, "voice-channel-app-toggle")),
                B && H.push((0, i.jsx)(T.A, { channelId: t.id, className: U.x6 }, "voice-channel-app-close")),
                F && H.push((0, i.jsx)(I.V, { channelId: t.id, className: U.x6, disabled: s }, "chat-spacer")),
                (0, i.jsx)(u.f5, { value: S, children: H })
            );
        },
    },
);
