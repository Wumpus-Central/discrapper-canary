n(321073);
var s = n(477900),
    t = n(582128),
    i = n(503698),
    a = n.n(i),
    o = n(534798),
    c = n(738678),
    d = n(12470),
    r = n(855986),
    u = n(646514),
    p = n(31300),
    A = n(428689),
    h = n(289020),
    m = n(890856),
    I = n(646270),
    x = n(615675),
    y = n(666654),
    T = n(990836),
    g = n(83107),
    j = n(546861),
    f = n(788120),
    S = n(609731),
    E = n(687966),
    N = n(943812),
    b = n(834730),
    C = n(717421),
    v = n(365199),
    R = n(983851),
    M = n(358618),
    O = n(428678),
    V = n(952270),
    D = n(866665),
    P = n(254138),
    k = n(827343),
    G = n(820284),
    U = n(765671),
    L = n(672979),
    _ = n(793574),
    w = n(429913),
    z = n(520698),
    W = n(164617),
    Y = n(66004),
    H = n(958005),
    X = n(384059),
    B = n(556525),
    Q = n(143133),
    J = n(609425),
    F = n(73392),
    K = n(259264),
    Z = n(40056),
    $ = n(117029),
    q = n(130444),
    ee = n(16833),
    el = n(881780),
    en = n(208603),
    es = n(612258),
    et = n(551826),
    ei = n(293432),
    ea = n(574172),
    eo = n(986491),
    ec = n(665691),
    ed = n(635885),
    er = n(209932),
    eu = n(58303),
    ep = n(370012),
    eA = n(698547),
    eh = n(253932),
    em = n(461782),
    eI = n(614518),
    ex = n(706787),
    ey = n(46653),
    eT = n(111162),
    eg = n(24898),
    ej = n(290863),
    ef = n(485296),
    eS = n(977997),
    eE = n(712687),
    eN = n(790381),
    eb = n(266080),
    eC = n(723702),
    ev = n(253400),
    eR = n(141035),
    eM = n(541157),
    eO = n(654820),
    eV = n(804980),
    eD = n(272812),
    eP = n(943935),
    ek = n(304047),
    eG = n(440545),
    eU = n(83982),
    eL = n(345812),
    e_ = n(110234),
    ew = n(652215),
    ez = n(806931),
    eW = n(31408),
    eY = n(778712),
    eH = n(731854),
    eX = n(146587),
    eB = n(630448),
    eQ = n(584841);
let eJ = [ez.lp.ACTIVITY],
    eF = t.memo((e) => {
        var l, n, i;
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
                className: S,
                style: E,
                containerStyle: N,
                channel: b,
                width: C,
                onVideoResize: v,
                inCall: R = !1,
                selected: M = !1,
                noBorder: O = !1,
                noVideoRender: V = !1,
                focused: D = !1,
                blocked: P = !1,
                ignored: L = !1,
                fit: _ = K.$.CONTAIN,
                paused: W = !1,
                pulseSpeakingIndicator: H = !1,
                forceIdle: X = !1,
                controlsBottom: Q,
            } = e,
            J = t.useContext(em.vG) || X,
            [F, $] = t.useState(!1),
            q = eh.Q_.useSetting(),
            ee = (0, r.bG)([eT.default], () => eT.default.isStreamInfoOverlayEnabled),
            [el, en] = t.useState(!1),
            ei = (0, r.bG)([ey.default], () => ey.default.getId()),
            ea = I.type === ez.lp.ACTIVITY ? null : I.user,
            eo = ea?.id ?? null,
            [ed] = (0, w.A)(I.type === ez.lp.ACTIVITY ? [I.applicationId] : []),
            ep = (0, r.bG)([er.A], () => null != eo && er.A.isLocalSoundboardMuted(eo)),
            ej = (0, r.bG)([eg.Ay], () => null != eo && eg.Ay.isLocalVideoDisabled(eo, (0, z.A)(I.type)), [eo, I.type]),
            eE = (0, r.bG)(
                [eg.Ay],
                () => (null != eo ? eg.Ay.getVideoToggleState(eo, (0, z.A)(I.type)) : ew.bb8.NONE),
                [eo, I.type],
            ),
            eN = eE === ew.bb8.AUTO_PROBING,
            { speaking: eb, ringing: eC, hasVideo: ev } = (0, e_.A)(I, ei),
            eP = (0, r.bG)([er.A], () => null !== eo && er.A.isUserPlayingSounds(eo), [eo]),
            ek =
                ((l = ei),
                (n = I),
                (i = b.getGuildId()),
                (o = n.type !== ez.lp.ACTIVITY ? n.user.id : n.applicationId),
                (c = (0, r.cf)([eS.A], () => {
                    let e = eS.A.getVoiceState(i, o);
                    return {
                        muted: e?.mute ?? !1,
                        deafened: e?.deaf ?? !1,
                        suppressed: e?.suppress ?? !1,
                        voiceChannelId: e?.channelId,
                    };
                })),
                (d = (0, r.cf)(
                    [eg.Ay],
                    () => {
                        let e = (0, z.A)(n.type);
                        return l === o
                            ? { muted: !1, deafened: !1 }
                            : {
                                  muted: eg.Ay.isLocalMute(o, e),
                                  localVideoDisabled: eg.Ay.isLocalVideoDisabled(o, e),
                                  localVideoAutoDisabled: eg.Ay.isLocalVideoAutoDisabled(o, e),
                              };
                    },
                    [l, n.type, o],
                )),
                (u = (0, eM.Nd)(n.type === ez.lp.USER ? n.voiceState : null, (0, eM.oN)())),
                {
                    serverMuted: c.muted,
                    serverDeafened: c.deafened,
                    suppressed: c.suppressed,
                    localMuted: d.muted,
                    muted: u?.isVoiceMuted() ?? !1,
                    deafened: u?.isVoiceDeafened() ?? !1,
                }),
            eL = I.type === ez.lp.STREAM && eo === ei,
            eB = (0, r.bG)([eI.A], () => (I.type === ez.lp.USER && null != eo ? eI.A.getEffectForUserId(eo) : null)),
            eF = (0, r.bG)([eS.A], () => eS.A.getVoicePlatformForChannel(b.id, eo ?? "")),
            eK = (0, ec.UF)({ userId: eo, channelId: b.id }),
            eZ = (0, ec.DY)({ streamKey: I.type === ez.lp.STREAM ? I.id : null, channelId: b.id }),
            e$ = t.useMemo(
                () => (I.type === ez.lp.STREAM ? (eZ ?? !1) : I.type === ez.lp.USER && (eK ?? !1)),
                [eZ, eK, I.type],
            );
        t.useEffect(() => {
            $(D);
        }, [D]);
        let e0 = t.useCallback(() => {
                null != eo && k.default.toggleLocalMute(eo, eH.x.STREAM);
            }, [eo]),
            e1 = t.useCallback(
                (e) => {
                    g?.(I, e);
                },
                [g, I],
            ),
            e8 = t.useCallback(
                (e) => {
                    y?.(I, e);
                },
                [y, I],
            ),
            e6 = (0, eA.A)(I.type === ez.lp.STREAM ? I.id : null, { onClick: e1, onDoubleClick: e8, onMouseDown: j }),
            e5 = t.useCallback(
                (e, l, n) => {
                    T?.(I, e, l, n);
                },
                [T, I],
            ),
            e2 = null,
            e4 = null,
            e7 = "";
        switch (I.type) {
            case ez.lp.STREAM:
                ((e2 = (0, s.jsx)(eG.A, {
                    participant: I,
                    selected: M,
                    popoutType: x,
                    width: C,
                    fit: _,
                    onVideoResize: v,
                    paused: W,
                })),
                    (e4 = (0, s.jsx)(eG.D, {
                        participant: I,
                        selected: M,
                        width: C,
                        focused: D,
                        idle: J,
                        premiumIndicator: !1,
                    })),
                    (e7 = eX.intl.formatToPlainString(eX.t.gHPz3Q, { streamerName: I.user.username })));
                break;
            case ez.lp.USER:
                ((e2 = (0, s.jsx)(eU.A, {
                    channel: b,
                    inCall: R,
                    participant: I,
                    popoutType: x,
                    fit: _,
                    onVideoResize: v,
                    paused: W,
                    selected: M,
                    width: C,
                    blocked: P,
                    ignored: L,
                    noVideoRender: V || eN,
                    pulseSpeakingIndicator: H,
                })),
                    (e4 = (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)(eU.s, { participant: I, channelId: b.id }),
                            b.isGuildStageVoice() && !V ? (0, s.jsx)(eu.A, { channel: b, userId: I.user.id }) : null,
                        ],
                    })),
                    (e7 = eX.intl.formatToPlainString(eX.t["iC/x/Q"], { username: I.user.username })));
                break;
            case ez.lp.ACTIVITY:
                ((e2 = (0, s.jsx)(eV.Ay, { interactible: D, participant: I, selected: M, channel: b, width: C })),
                    (e7 = eX.intl.formatToPlainString(eX.t.YCvOsO, { activityName: ed?.name })));
                break;
            case ez.lp.HIDDEN_STREAM:
                e2 = (0, s.jsx)(eG.A, {
                    participant: I,
                    selected: M,
                    width: C,
                    fit: _,
                    onVideoResize: v,
                    paused: W,
                    popoutType: x,
                });
        }
        let { ref: e3, width: e9, height: le } = (0, U.Ay)(),
            ll = (0, r.bG)([ef.A], () => (I.type === ez.lp.USER ? ef.A.getVoiceVolume(I.id) : -1 / 0)),
            ln = (0, B.v)({
                voiceStatus: eP ? eY.T2.PLAYING_SOUNDBOARD : eb ? eY.T2.SPEAKING : null,
                voiceDb: ll,
                spreadDirection: B.O.INSET_ONLY,
                maxInnerSpreadRadius: 4,
            }),
            ls = (0, ez.Ay)(I) ? p.ScreenIcon : ev ? A.VideoIcon : h.PhoneIcon,
            lt = I.type === ez.lp.STREAM && D;
        return (0, s.jsx)(G.A, {
            section: ew.JJy.VOICE_CHANNEL_TILE,
            children: (0, s.jsx)(Z.Ay, {
                streamKey: I.id,
                enableZoom: lt,
                children: (0, s.jsx)("div", {
                    className: a()(eQ.iE, { [eQ.DF]: eC }, S),
                    style: N,
                    onMouseEnter: function () {
                        en(!0);
                    },
                    onMouseLeave: function () {
                        en(!1);
                    },
                    children: (0, s.jsxs)(et.A, {
                        shakeLocation: eW.uD.VOICE_USER,
                        isShaking: eb,
                        className: eQ.Vs,
                        children: [
                            (0, s.jsx)(eD.A, {
                                ref: e3,
                                className: a()(eQ.Vs, { [eQ.E7]: O, [eQ.k_]: null == g, [eQ.N7]: J }),
                                noBorder: O,
                                style: E,
                                participantUserId: eo,
                                children: (0, s.jsxs)(m.s, {
                                    "aria-label": e7,
                                    className: eQ.lG,
                                    onDoubleClick: e6.onDoubleClick,
                                    onContextMenu: (e) => e5(e, I.type === ez.lp.STREAM),
                                    onClick: e6.onClick,
                                    onMouseDown: e6.onMouseDown,
                                    onKeyDown: f,
                                    focusProps: { offset: 1 },
                                    children: [
                                        null != eB && null != eo
                                            ? (0, s.jsx)(ex.A, {
                                                  voiceChannelEffect: eB,
                                                  onComplete: () => (0, eI.a)(eo),
                                                  userId: eo,
                                              })
                                            : null,
                                        I.type === ez.lp.USER
                                            ? (0, s.jsx)("div", {
                                                  className: eQ.nl,
                                                  children: (0, s.jsx)(Y.A, {
                                                      userId: eo,
                                                      channelId: b.id,
                                                      guildId: b.getGuildId(),
                                                      containerDimensions: { width: e9 ?? 0, height: le ?? 0 },
                                                  }),
                                              })
                                            : null,
                                        e2,
                                        O ? null : (0, s.jsx)("div", { className: eQ.hD, children: e4 }),
                                        M
                                            ? (0, s.jsx)("div", {
                                                  className: eQ._Q,
                                                  children: (0, s.jsx)(ls, {
                                                      size: "md",
                                                      color: "currentColor",
                                                      className: eQ.Dt,
                                                  }),
                                              })
                                            : null,
                                        eJ.includes(I.type)
                                            ? null
                                            : (0, s.jsx)(eq, {
                                                  focused: D,
                                                  width: C,
                                                  inCall: R,
                                                  participantId: I.id,
                                                  participantType: I.type,
                                                  hasVideo: ev ?? !1,
                                                  ...ek,
                                                  idle: J,
                                                  platform: eF,
                                                  title: (0, eR.A)(b, I),
                                                  blocked: P,
                                                  ignored: L,
                                                  localVideoDisabled: ej,
                                                  videoToggleState: eE,
                                                  hideAudioIcon: eL,
                                                  onContextMenu: e5,
                                                  onToggleMute: e0,
                                                  participantUserId: eo,
                                                  channel: b,
                                                  secureFramesVerified: e$,
                                                  isHovered: el,
                                                  popoutType: x,
                                                  paused: W,
                                                  controlsBottom: Q,
                                                  streamId: I.type === ez.lp.STREAM ? I.streamId : null,
                                                  soundboardMuted: ep,
                                                  stream: I.type === ez.lp.STREAM ? I.stream : null,
                                              }),
                                        R && !O
                                            ? (0, s.jsx)("div", {
                                                  className: a()(eQ.PQ, { [eQ.pU]: !D && (eP || null != eB) }),
                                                  style: D || eP ? void 0 : ln,
                                              })
                                            : null,
                                    ],
                                }),
                            }),
                            q && ee && el && (0, s.jsx)(eO.A, { currentUserId: ei, participant: I }),
                            (0, s.jsx)(es.A, { isFiring: F, callTileRef: e3 }),
                        ],
                    }),
                }),
            }),
        });
    });
function eK(e) {
    let { participantType: l, platform: n, className: t } = e;
    if (l === ez.lp.STREAM)
        return n === ez.J7.XBOX
            ? (0, s.jsx)(eb.A, { className: t })
            : (0, s.jsx)(p.ScreenIcon, { size: "md", color: "currentColor", className: t });
    switch (n) {
        case ez.J7.MOBILE:
            return (0, s.jsx)(I.MobilePhoneIcon, { size: "xs", color: "currentColor", className: t });
        case ez.J7.XBOX:
            return (0, s.jsx)(eb.A, { className: t });
        case ez.J7.PLAYSTATION:
            return (0, s.jsx)(eN.A, { className: t });
        case ez.J7.QUEST:
            return (0, s.jsx)(c.VrHeadsetIcon, { size: "xs", color: "currentColor", className: t });
        default:
            return null;
    }
}
function eZ(e) {
    let { channelId: l, participantId: n, hideWhenInactive: i, idle: a } = e,
        o = t.useMemo(() => (0, H.A)(l, n), [l, n]),
        c = (0, r.bG)([ei.A], () => ei.A.getIsAlwaysOnTop(o)),
        d = t.useCallback(() => {
            ((0, X.XJ)(_.A.CALL_TILE_POPOUT, X.OP.STAY_ON_TOP, !c), ea.uR(o, !c));
        }, [o, c]);
    return eC.isPlatformEmbedded && ev.Ay.supportsFeature(ew.BYE.POPOUT_WINDOWS)
        ? (0, s.jsx)(eP.A, {
              onClick: d,
              pressed: c,
              "aria-label": eX.intl.string(eX.t.ZVGHwP),
              tooltipText: c ? eX.intl.string(eX.t.YdyDM9) : eX.intl.string(eX.t.ZVGHwP),
              icon: f.PinUprightIcon,
              selectedIcon: S.PinUprightSlashIcon,
              hideWhenInactive: i,
              idle: a,
          })
        : null;
}
function e$(e) {
    let { stream: l, hideWhenInactive: n, idle: t } = e,
        i = (0, r.bG)([ey.default], () => ey.default.getId()),
        a = (0, en.A)(l.ownerId === i ? l : null),
        o = (0, ee.A)(l),
        c = (0, el.A)(l),
        d = a ?? o;
    return null == d
        ? null
        : (0, s.jsx)(eP.A, {
              icon: E.GameControllerIcon,
              "aria-label": null != a ? q.Q.PASS : q.Q.GRAB,
              tooltipText: d.label,
              pressed: d.isActive,
              onClick: d.toggle,
              hideWhenInactive: n && !d.isActive,
              idle: t,
              text: c,
          });
}
eF.displayName = "CallTile";
let eq = t.memo((e) => {
    let {
            idle: l,
            title: n,
            width: i,
            focused: c,
            videoToggleState: p,
            blocked: A,
            ignored: h,
            participantId: m,
            participantType: I,
            participantUserId: f,
            channel: S,
            platform: E,
            secureFramesVerified: k,
            onContextMenu: G,
            muted: U,
            deafened: w,
            localMuted: Y,
            serverMuted: B,
            serverDeafened: K,
            hasVideo: Z,
            hideAudioIcon: q,
            onToggleMute: ee,
            popoutType: el,
            paused: en,
            controlsBottom: es,
            streamId: et,
            inCall: ei,
            soundboardMuted: ec,
            stream: er,
        } = e,
        eu = (0, r.bG)([ey.default], () => ey.default.getId()),
        eA = (0, r.bG)([ej.A], () =>
            I === ez.lp.USER && null != f ? ej.A.getActivities(f).find(L.A)?.application_id : null,
        ),
        eh = ei && I === ez.lp.STREAM && null != f && null != eu && f !== eu,
        em = (0, ed.V)(f),
        eI = (0, r.bG)([eg.Ay], () => null != f && eg.Ay.isLocalVideoAutoDisabled(f, (0, z.A)(I)), [f, I]),
        ex = (0, J.A)({ userId: f, guildId: S.getGuildId() }),
        eT = (0, F.a)({ displayNameStyles: ex }),
        ef = (0, eL.Yb)(i),
        eS = (0, eL.VE)(i),
        eN = (0, eL.DO)(i),
        [eb, eC] = t.useState(!1);
    t.useEffect(() => {
        let e = !1;
        function l() {
            e !== eE.A.isOpen() && ((e = eE.A.isOpen()) || eC(!1));
        }
        return (eE.A.addChangeListener(l), () => eE.A.removeChangeListener(l));
    }, []);
    let ev = !q && I === ez.lp.STREAM && Z && (!eS || Y),
        eR = (function (e) {
            let { localMuted: l, serverMuted: n, serverDeafened: s, deafened: t, muted: i, soundboardMuted: a } = e;
            return s
                ? x.HeadphonesDenyIcon
                : n
                  ? y.MicrophoneDenyIcon
                  : t
                    ? T.HeadphonesSlashIcon
                    : l
                      ? y.MicrophoneDenyIcon
                      : i
                        ? g.MicrophoneSlashIcon
                        : a
                          ? j.SoundboardDenyIcon
                          : null;
        })({ localMuted: Y, serverMuted: B, serverDeafened: K, deafened: w, muted: U, soundboardMuted: ec }),
        eM = (0, C.z)({ value: null != es ? es : 0, config: { ...o.config.stiff, clamp: !0 } }, "animate-always"),
        eO = [];
    (c &&
        I === ez.lp.STREAM &&
        (eO.push((0, s.jsx)(ep.A, { streamKey: m }, "stream-drawing")),
        null != er && eO.push((0, s.jsx)(e$, { stream: er, hideWhenInactive: !1, idle: l }, "pass-the-controller")),
        eO.push((0, s.jsx)($.A, { streamId: et, paused: en }, "zoom-controls"))),
        c
            ? el === W.N.CALL_TILE &&
              (eO.push(
                  (0, s.jsx)(eZ, { channelId: S.id, participantId: m, hideWhenInactive: !1, idle: l }, "stay-on-top"),
              ),
              eO.push(
                  (0, s.jsx)(
                      eP.A,
                      {
                          onClick: () => {
                              ((0, X.XJ)(_.A.CALL_TILE_POPOUT, X.OP.POPOUT_RETURN), ea.close((0, H.A)(S.id, m)));
                          },
                          tooltipText: eX.intl.string(eX.t["7Dwcnj"]),
                          icon: d.WindowReturnIcon,
                          hideWhenInactive: !1,
                          idle: l,
                      },
                      "close",
                  ),
              ))
            : (eN ||
                  I !== ez.lp.USER ||
                  null == f ||
                  f === eu ||
                  null == em ||
                  eO.push(
                      (0, s.jsx)(
                          ek.M,
                          { userId: f, channel: S, applicationId: em, hideWhenInactive: !eb, idle: l },
                          "gift",
                      ),
                  ),
              I === ez.lp.STREAM &&
                  null != er &&
                  eO.push((0, s.jsx)(e$, { stream: er, hideWhenInactive: !eb, idle: l }, "pass-the-controller")),
              eO.push(
                  (0, s.jsx)(
                      eP.A,
                      {
                          onClick: function (e) {
                              (e.stopPropagation(), eC(!0), G(e, !0, ez.GK.THREE_DOT));
                          },
                          tooltipText: eX.intl.string(eX.t["+1H47t"]),
                          icon: v.MoreHorizontalIcon,
                          hideWhenInactive: !eb,
                          idle: l,
                      },
                      "options",
                  ),
              ),
              ev &&
                  eO.push(
                      (0, s.jsx)(
                          eP.A,
                          {
                              pressed: Y,
                              onClick: ee,
                              "aria-label": eX.intl.string(eX.t.w4m945),
                              tooltipText: Y ? eX.intl.string(eX.t.YqAjXy) : eX.intl.string(eX.t.w4m945),
                              icon: R.VoiceNormalIcon,
                              selectedIcon: M.VoiceXIcon,
                              hideWhenInactive: !Y && !eb,
                              idle: l,
                          },
                          "mute",
                      ),
                  )));
    let eV = [];
    (null != eR &&
        I === ez.lp.USER &&
        eV.push((0, s.jsx)(eR, { className: eQ.gr, size: "xs", color: "currentColor" }, "sound-icon")),
        A &&
            eV.push(
                (0, s.jsx)(
                    "div",
                    {
                        className: eQ.Z5,
                        children: (0, s.jsx)(O.DenyIcon, {
                            size: "lg",
                            className: eQ.Q6,
                            color: u.A.unsafe_rawColors.RED_400.css,
                        }),
                    },
                    "blocked-icon",
                ),
            ),
        h &&
            eV.push(
                (0, s.jsx)(
                    "div",
                    { className: eQ.PP, children: (0, s.jsx)(V.EyeSlashIcon, { size: "lg", className: eQ.Q6 }) },
                    "ignored-icon",
                ),
            ),
        l || eV.push((0, s.jsx)(eK, { participantType: I, platform: E, className: eQ.gr }, "title-icon")),
        null == n ||
            "" === n ||
            l ||
            eV.push((0, s.jsx)("span", { className: a()(eQ.Wk, eT), children: n }, "title-text")),
        k &&
            eV.push(
                (0, s.jsx)(
                    D.m,
                    {
                        text: eX.intl.string(eX.t.ZEem6O),
                        children: (0, s.jsx)(P.ShieldLockIcon, {
                            className: eQ.vW,
                            size: "xs",
                            color: u.A.colors.TEXT_STRONG,
                            "aria-label": eX.intl.string(eX.t.mR9cf3),
                        }),
                    },
                    "secure-frames-icon",
                ),
            ));
    let eD = em ?? eA,
        eG =
            (c && el !== W.N.CALL_TILE) || l || eN || I !== ez.lp.USER || null == f || null == eD
                ? null
                : (0, s.jsx)(ek.X, { applicationId: eD, hideApplicationName: eS });
    return (0, s.jsxs)("div", {
        className: a()(eQ.MU, { [eQ.oE]: eS, [eQ.Ol]: c }),
        children: [
            (0, s.jsx)("div", {
                className: a()(eQ.Ik, { [eQ.EX]: i < 195 }),
                children:
                    eI || p === ew.bb8.AUTO_PROBING
                        ? l
                            ? (0, s.jsx)("div", {
                                  className: eQ.h5,
                                  children: (0, s.jsx)(N.VideoSlashIcon, { size: "md", color: "currentColor" }),
                              })
                            : (0, s.jsxs)("div", {
                                  className: a()(eQ.ns, eQ.WP),
                                  children: [
                                      (0, s.jsx)("div", {
                                          className: eQ.h5,
                                          children: (0, s.jsx)(N.VideoSlashIcon, { size: "md", color: "currentColor" }),
                                      }),
                                      (0, s.jsx)(b.E, {
                                          variant: "body-sm/normal",
                                          className: eQ.Wk,
                                          children: eX.intl.string((0, Q.dU)(eX.t.m2Hyj0, eB.default.u5hfnz)),
                                      }),
                                  ],
                              })
                        : null,
            }),
            !ef &&
                (0, s.jsxs)("div", {
                    className: a()(eQ.Qp, { [eQ.EX]: i < 195 }),
                    children: [
                        (0, s.jsxs)("div", {
                            className: eQ.qV,
                            children: [
                                eV.length > 0 &&
                                    (0, s.jsx)(b.E, {
                                        className: eQ.ac,
                                        color: "none",
                                        variant: eS ? "body-sm/normal" : "body-md/normal",
                                        children: eV,
                                    }),
                                eh && null != f && !eS
                                    ? (0, s.jsx)(eo.A, { streamerId: f, guildId: S.getGuildId(), idle: l })
                                    : null,
                                eG,
                            ],
                        }),
                        eO.length > 0
                            ? (0, s.jsx)(o.animated.div, {
                                  className: a()(eQ._v, { [eQ.N7]: l }),
                                  style: { marginBottom: eM.value },
                                  children: eO,
                              })
                            : null,
                    ],
                }),
        ],
    });
});
eq.displayName = "CallTileOverlay";
let e0 = /^(221552|614256)$/.test(n.j) ? K.$ : null;
n.d(l, {}, { Ay: eF, Yl: e0 });
