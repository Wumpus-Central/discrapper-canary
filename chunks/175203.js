n(321073);
var s = n(477900),
    i = n(582128),
    t = n(503698),
    a = n.n(t),
    o = n(156150),
    c = n(738678),
    d = n(12470),
    r = n(855986),
    u = n(646514),
    p = n(31300),
    h = n(428689),
    m = n(289020),
    A = n(890856),
    I = n(646270),
    x = n(615675),
    y = n(666654),
    T = n(990836),
    g = n(83107),
    j = n(546861),
    f = n(866665),
    N = n(43990),
    E = n(408278),
    S = n(609731),
    b = n(788120),
    v = n(687966),
    C = n(943812),
    R = n(834730),
    M = n(717421),
    O = n(365199),
    V = n(358618),
    D = n(983851),
    k = n(428678),
    P = n(952270),
    U = n(254138),
    L = n(827343),
    G = n(820284),
    _ = n(765671),
    w = n(672979),
    z = n(793574),
    Y = n(429913),
    W = n(520698),
    H = n(164617),
    X = n(66004),
    B = n(958005),
    J = n(384059),
    Q = n(556525),
    F = n(143133),
    K = n(609425),
    Z = n(73392),
    $ = n(259264),
    q = n(40056),
    ee = n(117029),
    el = n(16833),
    en = n(881780),
    es = n(208603),
    ei = n(612258),
    et = n(551826),
    ea = n(293432),
    eo = n(574172),
    ec = n(986491),
    ed = n(665691),
    er = n(635885),
    eu = n(209932),
    ep = n(58303),
    eh = n(370012),
    em = n(698547),
    eA = n(253932),
    eI = n(461782),
    ex = n(614518),
    ey = n(706787),
    eT = n(46653),
    eg = n(111162),
    ej = n(24898),
    ef = n(290863),
    eN = n(485296),
    eE = n(977997),
    eS = n(712687),
    eb = n(790381),
    ev = n(266080),
    eC = n(723702),
    eR = n(253400),
    eM = n(141035),
    eO = n(541157),
    eV = n(654820),
    eD = n(804980),
    ek = n(272812),
    eP = n(304047),
    eU = n(440545),
    eL = n(83982),
    eG = n(345812),
    e_ = n(110234),
    ew = n(652215),
    ez = n(806931),
    eY = n(31408),
    eW = n(778712),
    eH = n(731854),
    eX = n(146587),
    eB = n(290782),
    eJ = n(584841);
let eQ = [ez.lp.ACTIVITY],
    eF = i.memo((e) => {
        var l, n, t;
        let o,
            c,
            d,
            u,
            {
                participant: I,
                popoutType: x,
                onDoubleClick: y,
                onContextMenu: T,
                onClick: g,
                onMouseDown: j,
                onKeyDown: f,
                className: N,
                style: E,
                containerStyle: S,
                channel: b,
                width: v,
                onVideoResize: C,
                inCall: R = !1,
                selected: M = !1,
                noBorder: O = !1,
                noVideoRender: V = !1,
                focused: D = !1,
                blocked: k = !1,
                ignored: P = !1,
                fit: U = $.$.CONTAIN,
                paused: w = !1,
                pulseSpeakingIndicator: z = !1,
                forceIdle: H = !1,
                controlsBottom: B,
            } = e,
            J = i.useContext(eI.vG) || H,
            [F, K] = i.useState(!1),
            Z = eA.Q_.useSetting(),
            ee = (0, r.bG)([eg.default], () => eg.default.isStreamInfoOverlayEnabled),
            [el, en] = i.useState(!1),
            es = (0, r.bG)([eT.default], () => eT.default.getId()),
            ea = I.type === ez.lp.ACTIVITY ? null : I.user,
            eo = ea?.id ?? null,
            [ec] = (0, Y.A)(I.type === ez.lp.ACTIVITY ? [I.applicationId] : []),
            er = (0, r.bG)([eu.A], () => null != eo && eu.A.isLocalSoundboardMuted(eo)),
            eh = (0, r.bG)([ej.Ay], () => null != eo && ej.Ay.isLocalVideoDisabled(eo, (0, W.A)(I.type)), [eo, I.type]),
            ef = (0, r.bG)(
                [ej.Ay],
                () => (null != eo ? ej.Ay.getVideoToggleState(eo, (0, W.A)(I.type)) : ew.bb8.NONE),
                [eo, I.type],
            ),
            eS = ef === ew.bb8.AUTO_PROBING,
            { speaking: eb, ringing: ev, hasVideo: eC } = (0, e_.A)(I, es),
            eR = (0, r.bG)([eu.A], () => null !== eo && eu.A.isUserPlayingSounds(eo), [eo]),
            eP =
                ((l = es),
                (n = I),
                (t = b.getGuildId()),
                (o = n.type !== ez.lp.ACTIVITY ? n.user.id : n.applicationId),
                (c = (0, r.cf)([eE.A], () => {
                    let e = eE.A.getVoiceState(t, o);
                    return {
                        muted: e?.mute ?? !1,
                        deafened: e?.deaf ?? !1,
                        suppressed: e?.suppress ?? !1,
                        voiceChannelId: e?.channelId,
                    };
                })),
                (d = (0, r.cf)(
                    [ej.Ay],
                    () => {
                        let e = (0, W.A)(n.type);
                        return l === o
                            ? { muted: !1, deafened: !1 }
                            : {
                                  muted: ej.Ay.isLocalMute(o, e),
                                  localVideoDisabled: ej.Ay.isLocalVideoDisabled(o, e),
                                  localVideoAutoDisabled: ej.Ay.isLocalVideoAutoDisabled(o, e),
                              };
                    },
                    [l, n.type, o],
                )),
                (u = (0, eO.Nd)(n.type === ez.lp.USER ? n.voiceState : null, (0, eO.oN)())),
                {
                    serverMuted: c.muted,
                    serverDeafened: c.deafened,
                    suppressed: c.suppressed,
                    localMuted: d.muted,
                    muted: u?.isVoiceMuted() ?? !1,
                    deafened: u?.isVoiceDeafened() ?? !1,
                }),
            eG = I.type === ez.lp.STREAM && eo === es,
            eB = (0, r.bG)([ex.A], () => (I.type === ez.lp.USER && null != eo ? ex.A.getEffectForUserId(eo) : null)),
            eF = (0, r.bG)([eE.A], () => eE.A.getVoicePlatformForChannel(b.id, eo ?? "")),
            eK = (0, ed.UF)({ userId: eo, channelId: b.id }),
            eZ = (0, ed.DY)({ streamKey: I.type === ez.lp.STREAM ? I.id : null, channelId: b.id }),
            e$ = i.useMemo(
                () => (I.type === ez.lp.STREAM ? (eZ ?? !1) : I.type === ez.lp.USER && (eK ?? !1)),
                [eZ, eK, I.type],
            );
        i.useEffect(() => {
            K(D);
        }, [D]);
        let eq = i.useCallback(() => {
                null != eo && L.default.toggleLocalMute(eo, eH.x.STREAM);
            }, [eo]),
            e1 = i.useCallback(
                (e) => {
                    g?.(I, e);
                },
                [g, I],
            ),
            e8 = i.useCallback(
                (e) => {
                    y?.(I, e);
                },
                [y, I],
            ),
            e6 = (0, em.A)(I.type === ez.lp.STREAM ? I.id : null, { onClick: e1, onDoubleClick: e8, onMouseDown: j }),
            e2 = i.useCallback(
                (e, l, n) => {
                    T?.(I, e, l, n);
                },
                [T, I],
            ),
            e7 = null,
            e5 = null,
            e4 = "";
        switch (I.type) {
            case ez.lp.STREAM:
                ((e7 = (0, s.jsx)(eU.A, {
                    participant: I,
                    selected: M,
                    popoutType: x,
                    width: v,
                    fit: U,
                    onVideoResize: C,
                    paused: w,
                })),
                    (e5 = (0, s.jsx)(eU.D, {
                        participant: I,
                        selected: M,
                        width: v,
                        focused: D,
                        idle: J,
                        premiumIndicator: !1,
                    })),
                    (e4 = eX.intl.formatToPlainString(eX.t.gHPz3Q, { streamerName: I.user.username })));
                break;
            case ez.lp.USER:
                ((e7 = (0, s.jsx)(eL.A, {
                    channel: b,
                    inCall: R,
                    participant: I,
                    popoutType: x,
                    fit: U,
                    onVideoResize: C,
                    paused: w,
                    selected: M,
                    width: v,
                    blocked: k,
                    ignored: P,
                    noVideoRender: V || eS,
                    pulseSpeakingIndicator: z,
                })),
                    (e5 = (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)(eL.s, { participant: I, channelId: b.id }),
                            b.isGuildStageVoice() && !V ? (0, s.jsx)(ep.A, { channel: b, userId: I.user.id }) : null,
                        ],
                    })),
                    (e4 = eX.intl.formatToPlainString(eX.t["iC/x/Q"], { username: I.user.username })));
                break;
            case ez.lp.ACTIVITY:
                ((e7 = (0, s.jsx)(eD.Ay, { interactible: D, participant: I, selected: M, channel: b, width: v })),
                    (e4 = eX.intl.formatToPlainString(eX.t.YCvOsO, { activityName: ec?.name })));
                break;
            case ez.lp.HIDDEN_STREAM:
                e7 = (0, s.jsx)(eU.A, {
                    participant: I,
                    selected: M,
                    width: v,
                    fit: U,
                    onVideoResize: C,
                    paused: w,
                    popoutType: x,
                });
        }
        let { ref: e3, width: e9, height: le } = (0, _.Ay)(),
            ll = (0, r.bG)([eN.A], () => (I.type === ez.lp.USER ? eN.A.getVoiceVolume(I.id) : -1 / 0)),
            ln = (0, Q.v)({
                voiceStatus: eR ? eW.T2.PLAYING_SOUNDBOARD : eb ? eW.T2.SPEAKING : null,
                voiceDb: ll,
                spreadDirection: Q.O.INSET_ONLY,
                maxInnerSpreadRadius: 4,
            }),
            ls = (0, ez.Ay)(I) ? p.ScreenIcon : eC ? h.VideoIcon : m.PhoneIcon,
            li = I.type === ez.lp.STREAM && D;
        return (0, s.jsx)(G.A, {
            section: ew.JJy.VOICE_CHANNEL_TILE,
            children: (0, s.jsx)(q.Ay, {
                streamKey: I.id,
                enableZoom: li,
                children: (0, s.jsx)("div", {
                    className: a()(eJ.iE, { [eJ.DF]: ev }, N),
                    style: S,
                    onMouseEnter: function () {
                        en(!0);
                    },
                    onMouseLeave: function () {
                        en(!1);
                    },
                    children: (0, s.jsxs)(et.A, {
                        shakeLocation: eY.uD.VOICE_USER,
                        isShaking: eb,
                        className: eJ.Vs,
                        children: [
                            (0, s.jsx)(ek.A, {
                                ref: e3,
                                className: a()(eJ.Vs, { [eJ.E7]: O, [eJ.k_]: null == g, [eJ.N7]: J }),
                                noBorder: O,
                                style: E,
                                participantUserId: eo,
                                children: (0, s.jsxs)(A.s, {
                                    "aria-label": e4,
                                    className: eJ.lG,
                                    onDoubleClick: e6.onDoubleClick,
                                    onContextMenu: (e) => e2(e, I.type === ez.lp.STREAM),
                                    onClick: e6.onClick,
                                    onMouseDown: e6.onMouseDown,
                                    onKeyDown: f,
                                    focusProps: { offset: 1 },
                                    children: [
                                        null != eB && null != eo
                                            ? (0, s.jsx)(ey.A, {
                                                  voiceChannelEffect: eB,
                                                  onComplete: () => (0, ex.a)(eo),
                                                  userId: eo,
                                              })
                                            : null,
                                        I.type === ez.lp.USER
                                            ? (0, s.jsx)("div", {
                                                  className: eJ.nl,
                                                  children: (0, s.jsx)(X.A, {
                                                      userId: eo,
                                                      channelId: b.id,
                                                      guildId: b.getGuildId(),
                                                      containerDimensions: { width: e9 ?? 0, height: le ?? 0 },
                                                  }),
                                              })
                                            : null,
                                        e7,
                                        O ? null : (0, s.jsx)("div", { className: eJ.hD, children: e5 }),
                                        M
                                            ? (0, s.jsx)("div", {
                                                  className: eJ._Q,
                                                  children: (0, s.jsx)(ls, {
                                                      size: "md",
                                                      color: "currentColor",
                                                      className: eJ.Dt,
                                                  }),
                                              })
                                            : null,
                                        eQ.includes(I.type)
                                            ? null
                                            : (0, s.jsx)(e0, {
                                                  focused: D,
                                                  width: v,
                                                  inCall: R,
                                                  participantId: I.id,
                                                  participantType: I.type,
                                                  hasVideo: eC ?? !1,
                                                  ...eP,
                                                  idle: J,
                                                  platform: eF,
                                                  title: (0, eM.A)(b, I),
                                                  blocked: k,
                                                  ignored: P,
                                                  localVideoDisabled: eh,
                                                  videoToggleState: ef,
                                                  hideAudioIcon: eG,
                                                  onContextMenu: e2,
                                                  onToggleMute: eq,
                                                  participantUserId: eo,
                                                  channel: b,
                                                  secureFramesVerified: e$,
                                                  isHovered: el,
                                                  popoutType: x,
                                                  paused: w,
                                                  controlsBottom: B,
                                                  streamId: I.type === ez.lp.STREAM ? I.streamId : null,
                                                  soundboardMuted: er,
                                                  stream: I.type === ez.lp.STREAM ? I.stream : null,
                                              }),
                                        R && !O
                                            ? (0, s.jsx)("div", {
                                                  className: a()(eJ.PQ, { [eJ.pU]: !D && (eR || null != eB) }),
                                                  style: D || eR ? void 0 : ln,
                                              })
                                            : null,
                                    ],
                                }),
                            }),
                            Z && ee && el && (0, s.jsx)(eV.A, { currentUserId: es, participant: I }),
                            (0, s.jsx)(ei.A, { isFiring: F, callTileRef: e3 }),
                        ],
                    }),
                }),
            }),
        });
    });
function eK(e) {
    let { participantType: l, platform: n, className: i } = e;
    if (l === ez.lp.STREAM)
        return n === ez.J7.XBOX
            ? (0, s.jsx)(ev.A, { className: i })
            : (0, s.jsx)(p.ScreenIcon, { size: "md", color: "currentColor", className: i });
    switch (n) {
        case ez.J7.MOBILE:
            return (0, s.jsx)(I.MobilePhoneIcon, { size: "xs", color: "currentColor", className: i });
        case ez.J7.XBOX:
            return (0, s.jsx)(ev.A, { className: i });
        case ez.J7.PLAYSTATION:
            return (0, s.jsx)(eb.A, { className: i });
        case ez.J7.QUEST:
            return (0, s.jsx)(c.VrHeadsetIcon, { size: "xs", color: "currentColor", className: i });
        default:
            return null;
    }
}
function eZ(e) {
    let { icon: l, tooltipText: n, hideWhenInactive: i, idle: t, onClick: o, highlighted: c = !1, text: d = null } = e;
    function r(e) {
        (e.stopPropagation(), o(e));
    }
    return (0, s.jsx)(f.m, {
        text: n,
        children: (0, s.jsx)("div", {
            className: a()(eJ.V7, { [eJ.kl]: i, [eJ.N7]: t, [eJ.Ym]: c }),
            children:
                null != d
                    ? (0, s.jsx)(N.$, { size: "sm", variant: "overlay-secondary", onClick: r, icon: l, text: d })
                    : (0, s.jsx)(E.K, {
                          size: "sm",
                          variant: "overlay-secondary",
                          onClick: r,
                          "aria-label": n,
                          icon: l,
                      }),
        }),
    });
}
function e$(e) {
    let { channelId: l, participantId: n, hideWhenInactive: t, idle: a } = e,
        o = i.useMemo(() => (0, B.A)(l, n), [l, n]),
        c = (0, r.bG)([ea.A], () => ea.A.getIsAlwaysOnTop(o)),
        d = i.useCallback(() => {
            ((0, J.XJ)(z.A.CALL_TILE_POPOUT, J.OP.STAY_ON_TOP, !c), eo.uR(o, !c));
        }, [o, c]);
    return eC.isPlatformEmbedded && eR.Ay.supportsFeature(ew.BYE.POPOUT_WINDOWS)
        ? (0, s.jsx)(eZ, {
              onClick: d,
              tooltipText: c ? eX.intl.string(eX.t.YdyDM9) : eX.intl.string(eX.t.ZVGHwP),
              icon: c ? S.PinUprightSlashIcon : b.PinUprightIcon,
              hideWhenInactive: t,
              idle: a,
          })
        : null;
}
function eq(e) {
    let { stream: l, hideWhenInactive: n, idle: i } = e,
        t = (0, r.bG)([eT.default], () => eT.default.getId()),
        a = (0, es.A)(l.ownerId === t ? l : null),
        o = (0, el.A)(l),
        c = (0, en.A)(l),
        d = a ?? o;
    if (null == d) return null;
    let u = null == a && o?.isActive === !0;
    return (0, s.jsx)(eZ, {
        onClick: d.toggle,
        tooltipText: d.label,
        icon: v.GameControllerIcon,
        hideWhenInactive: n && !d.isActive,
        highlighted: a?.isActive === !0 || u,
        idle: i,
        text: c,
    });
}
eF.displayName = "CallTile";
let e0 = i.memo((e) => {
    let {
            idle: l,
            title: n,
            width: t,
            focused: c,
            videoToggleState: p,
            blocked: h,
            ignored: m,
            participantId: A,
            participantType: I,
            participantUserId: N,
            channel: E,
            platform: S,
            secureFramesVerified: b,
            onContextMenu: v,
            muted: L,
            deafened: G,
            localMuted: _,
            serverMuted: Y,
            serverDeafened: X,
            hasVideo: Q,
            hideAudioIcon: $,
            onToggleMute: q,
            popoutType: el,
            paused: en,
            controlsBottom: es,
            streamId: ei,
            inCall: et,
            soundboardMuted: ea,
            stream: ed,
        } = e,
        eu = (0, r.bG)([eT.default], () => eT.default.getId()),
        ep = (0, r.bG)([ef.A], () =>
            I === ez.lp.USER && null != N ? ef.A.getActivities(N).find(w.A)?.application_id : null,
        ),
        em = et && I === ez.lp.STREAM && null != N && null != eu && N !== eu,
        eA = (0, er.V)(N),
        eI = (0, r.bG)([ej.Ay], () => null != N && ej.Ay.isLocalVideoAutoDisabled(N, (0, W.A)(I)), [N, I]),
        ex = (0, K.A)({ userId: N, guildId: E.getGuildId() }),
        ey = (0, Z.a)({ displayNameStyles: ex }),
        eg = (0, eG.Yb)(t),
        eN = (0, eG.VE)(t),
        eE = (0, eG.DO)(t),
        [eb, ev] = i.useState(!1);
    i.useEffect(() => {
        let e = !1;
        function l() {
            e !== eS.A.isOpen() && ((e = eS.A.isOpen()) || ev(!1));
        }
        return (eS.A.addChangeListener(l), () => eS.A.removeChangeListener(l));
    }, []);
    let eC = !$ && I === ez.lp.STREAM && Q && (!eN || _),
        eR = (function (e) {
            let { localMuted: l, serverMuted: n, serverDeafened: s, deafened: i, muted: t, soundboardMuted: a } = e;
            return s
                ? x.HeadphonesDenyIcon
                : n
                  ? y.MicrophoneDenyIcon
                  : i
                    ? T.HeadphonesSlashIcon
                    : l
                      ? y.MicrophoneDenyIcon
                      : t
                        ? g.MicrophoneSlashIcon
                        : a
                          ? j.SoundboardDenyIcon
                          : null;
        })({ localMuted: _, serverMuted: Y, serverDeafened: X, deafened: G, muted: L, soundboardMuted: ea }),
        eM = (0, M.z)({ value: null != es ? es : 0, config: { ...o.config.stiff, clamp: !0 } }, "animate-always"),
        eO = [];
    (c &&
        I === ez.lp.STREAM &&
        (eO.push((0, s.jsx)(eh.A, { streamKey: A }, "stream-drawing")),
        null != ed && eO.push((0, s.jsx)(eq, { stream: ed, hideWhenInactive: !1, idle: l }, "pass-the-controller")),
        eO.push((0, s.jsx)(ee.A, { streamId: ei, paused: en }, "zoom-controls"))),
        c
            ? el === H.N.CALL_TILE &&
              (eO.push(
                  (0, s.jsx)(e$, { channelId: E.id, participantId: A, hideWhenInactive: !1, idle: l }, "stay-on-top"),
              ),
              eO.push(
                  (0, s.jsx)(
                      eZ,
                      {
                          onClick: () => {
                              ((0, J.XJ)(z.A.CALL_TILE_POPOUT, J.OP.POPOUT_RETURN), eo.close((0, B.A)(E.id, A)));
                          },
                          tooltipText: eX.intl.string(eX.t["7Dwcnj"]),
                          icon: d.WindowReturnIcon,
                          hideWhenInactive: !1,
                          idle: l,
                      },
                      "close",
                  ),
              ))
            : (eE ||
                  I !== ez.lp.USER ||
                  null == N ||
                  N === eu ||
                  null == eA ||
                  eO.push(
                      (0, s.jsx)(
                          eP.M,
                          { userId: N, channel: E, applicationId: eA, hideWhenInactive: !eb, idle: l },
                          "gift",
                      ),
                  ),
              I === ez.lp.STREAM &&
                  null != ed &&
                  eO.push((0, s.jsx)(eq, { stream: ed, hideWhenInactive: !eb, idle: l }, "pass-the-controller")),
              eO.push(
                  (0, s.jsx)(
                      eZ,
                      {
                          onClick: function (e) {
                              (e.stopPropagation(), ev(!0), v(e, !0, ez.GK.THREE_DOT));
                          },
                          tooltipText: eX.intl.string(eX.t["+1H47t"]),
                          icon: O.MoreHorizontalIcon,
                          hideWhenInactive: !eb,
                          idle: l,
                      },
                      "options",
                  ),
              ),
              eC &&
                  eO.push(
                      (0, s.jsx)(
                          eZ,
                          {
                              onClick: q,
                              tooltipText: _ ? eX.intl.string(eX.t.YqAjXy) : eX.intl.string(eX.t.w4m945),
                              icon: _ ? V.VoiceXIcon : D.VoiceNormalIcon,
                              hideWhenInactive: !_ && !eb,
                              idle: l,
                          },
                          "mute",
                      ),
                  )));
    let eV = [];
    (null != eR &&
        I === ez.lp.USER &&
        eV.push((0, s.jsx)(eR, { className: eJ.gr, size: "xs", color: "currentColor" }, "sound-icon")),
        h &&
            eV.push(
                (0, s.jsx)(
                    "div",
                    {
                        className: eJ.Z5,
                        children: (0, s.jsx)(k.DenyIcon, {
                            size: "lg",
                            className: eJ.Q6,
                            color: u.A.unsafe_rawColors.RED_400.css,
                        }),
                    },
                    "blocked-icon",
                ),
            ),
        m &&
            eV.push(
                (0, s.jsx)(
                    "div",
                    { className: eJ.PP, children: (0, s.jsx)(P.EyeSlashIcon, { size: "lg", className: eJ.Q6 }) },
                    "ignored-icon",
                ),
            ),
        l || eV.push((0, s.jsx)(eK, { participantType: I, platform: S, className: eJ.gr }, "title-icon")),
        null == n ||
            "" === n ||
            l ||
            eV.push((0, s.jsx)("span", { className: a()(eJ.Wk, ey), children: n }, "title-text")),
        b &&
            eV.push(
                (0, s.jsx)(
                    f.m,
                    {
                        text: eX.intl.string(eX.t.ZEem6O),
                        children: (0, s.jsx)(U.ShieldLockIcon, {
                            className: eJ.vW,
                            size: "xs",
                            color: u.A.colors.TEXT_STRONG,
                            "aria-label": eX.intl.string(eX.t.mR9cf3),
                        }),
                    },
                    "secure-frames-icon",
                ),
            ));
    let eD = eA ?? ep,
        ek =
            (c && el !== H.N.CALL_TILE) || l || eE || I !== ez.lp.USER || null == N || null == eD
                ? null
                : (0, s.jsx)(eP.X, { applicationId: eD, hideApplicationName: eN });
    return (0, s.jsxs)("div", {
        className: a()(eJ.MU, { [eJ.oE]: eN, [eJ.Ol]: c }),
        children: [
            (0, s.jsx)("div", {
                className: a()(eJ.Ik, { [eJ.EX]: t < 195 }),
                children:
                    eI || p === ew.bb8.AUTO_PROBING
                        ? l
                            ? (0, s.jsx)("div", {
                                  className: eJ.h5,
                                  children: (0, s.jsx)(C.VideoSlashIcon, { size: "md", color: "currentColor" }),
                              })
                            : (0, s.jsxs)("div", {
                                  className: a()(eJ.ns, eJ.WP),
                                  children: [
                                      (0, s.jsx)("div", {
                                          className: eJ.h5,
                                          children: (0, s.jsx)(C.VideoSlashIcon, { size: "md", color: "currentColor" }),
                                      }),
                                      (0, s.jsx)(R.E, {
                                          variant: "body-sm/normal",
                                          className: eJ.Wk,
                                          children: eX.intl.string((0, F.dU)(eX.t.m2Hyj0, eB.default.u5hfnz)),
                                      }),
                                  ],
                              })
                        : null,
            }),
            !eg &&
                (0, s.jsxs)("div", {
                    className: a()(eJ.Qp, { [eJ.EX]: t < 195 }),
                    children: [
                        (0, s.jsxs)("div", {
                            className: eJ.qV,
                            children: [
                                eV.length > 0 &&
                                    (0, s.jsx)(R.E, {
                                        className: eJ.ac,
                                        color: "none",
                                        variant: eN ? "body-sm/normal" : "body-md/normal",
                                        children: eV,
                                    }),
                                em && null != N && !eN
                                    ? (0, s.jsx)(ec.A, { streamerId: N, guildId: E.getGuildId(), idle: l })
                                    : null,
                                ek,
                            ],
                        }),
                        eO.length > 0
                            ? (0, s.jsx)(o.animated.div, {
                                  className: a()(eJ._v, { [eJ.N7]: l }),
                                  style: { marginBottom: eM.value },
                                  children: eO,
                              })
                            : null,
                    ],
                }),
        ],
    });
});
e0.displayName = "CallTileOverlay";
let e1 = $.$;
n.d(l, {}, { Ay: eF, Yl: e1 });
