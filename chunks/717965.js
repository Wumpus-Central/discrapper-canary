var i = t(477900),
    l = t(582128),
    s = t(855986),
    a = t(43105),
    r = t(309796),
    o = t(297152),
    c = t(666654),
    u = t(117723),
    d = t(265872),
    A = t(165862),
    h = t(477782),
    m = t(285796),
    g = t(381844),
    C = t(532676),
    x = t(432017),
    p = t(597798),
    f = t(517461),
    E = t(478835),
    I = t(171576),
    N = t(793574),
    j = t(688810),
    v = t(628983),
    _ = t(385318),
    S = t(28499),
    T = t(183184),
    O = t(384059),
    b = t(480890),
    y = t(643501),
    R = t(880144),
    D = t(698441),
    M = t(394412),
    P = t(859894),
    L = t(267102),
    U = t(931991),
    G = t(151476),
    k = t(182637),
    V = t(704877),
    B = t(173660),
    w = t(105225),
    H = t(579153),
    K = t(222692),
    Y = t(461782),
    F = t(246356),
    X = t(693409),
    z = t(404355),
    q = t(577062),
    J = t(970636),
    W = t(46653),
    Q = t(24898),
    $ = t(576705),
    Z = t(309010),
    ee = t(287809),
    en = t(993838),
    et = t(849736),
    ei = t(776781),
    el = t(233993),
    es = t(312006),
    ea = t(446600),
    er = t(96566),
    eo = t(302884),
    ec = t(30108),
    eu = t(39938),
    ed = t(106044),
    eA = t(370228),
    eh = t(982279),
    em = t(418208),
    eg = t(505543),
    eC = t(361619),
    ex = t(806931),
    ep = t(146587),
    ef = t(328375),
    eE = t(117816);
function eI(e) {
    let { channel: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)(),
        s = (0, eh.A)(n.id),
        [c, u] = (0, eC.A)(n),
        d = (0, eA.L)(n),
        A = (0, em.Vv)(),
        h = (0, em.tp)(),
        m = l.useRef(null),
        [g, C] = (0, f.V)("age-verification-stage-popover-dismissed", !1),
        x = l.useContext(Y.vG);
    if (s) return null;
    let p = h && !g;
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(X.l, {
                ref: m,
                isTrayButton: !0,
                isActive: c,
                label: (function (e, n, t, i) {
                    let l = !(arguments.length > 4) || void 0 === arguments[4] || arguments[4];
                    return !l && i
                        ? null
                        : t
                          ? ep.intl.string(ep.t.NzITVo)
                          : e
                            ? ep.intl.string(ep.t.GCimTk)
                            : n
                              ? ep.intl.string(ep.t.hLbG5N)
                              : ep.intl.string(ep.t.e4WMvx);
                })(c, d, A, h, g),
                iconComponent: A ? r.HandRequestDenyIcon : o.HandRequestSpeakIcon,
                onClick: () => {
                    ((0, O.XJ)(t, O.OP.REQUEST_TO_SPEAK, !c),
                        C(!0),
                        A
                            ? E.A.showAgeVerificationGetStartedModal({ entryPoint: I.q1.STAGE_CHANNEL_RAISE_HAND })
                            : u());
                },
                color: c ? "green" : void 0,
                disabled: !d && !c,
            }),
            p &&
                (0, i.jsx)(a.A, {
                    targetElementRef: m,
                    graphic: { type: "image", src: eE.A },
                    gradientColor: "blue",
                    title: ep.intl.string(ep.t.zvubnM),
                    body: void 0,
                    shouldShow: !x,
                    actions: [
                        {
                            text: ep.intl.string(ep.t.KXVgjt),
                            onClick: () => {
                                (E.A.showAgeVerificationGetStartedModal({
                                    entryPoint: I.q1.STAGE_CHANNEL_AGE_VERIFICATION_PROMPT,
                                }),
                                    C(!0));
                            },
                        },
                    ],
                    onRequestClose: () => C(!0),
                }),
        ],
    });
}
let eN = l.memo(function (e) {
    let { channel: n } = e,
        t = (0, s.bG)([Z.Ay], () => Z.Ay.getVoiceChannelId() === n.id, [n.id]);
    return (0, i.jsxs)("div", {
        className: ef.kL,
        children: [
            (0, i.jsxs)("div", {
                className: ef.qi,
                children: [
                    (0, i.jsx)(eS, { channelId: n.id }),
                    t ? (0, i.jsx)(eI, { channel: n }) : null,
                    (0, i.jsx)(H.A, { channel: n }),
                ],
            }),
            (0, i.jsx)(ev, { channel: n }),
        ],
    });
});
function ej(e) {
    let { channel: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)(),
        l = (0, em.Vv)();
    return (0, i.jsx)(X.l, {
        isTrayButton: !0,
        onClick: function () {
            ((0, O.XJ)(t, O.OP.SPEAK_ON_STAGE), l)
                ? E.A.showAgeVerificationGetStartedModal({ entryPoint: I.q1.STAGE_CHANNEL_RAISE_HAND })
                : (0, et.e7)(n, !1);
        },
        iconComponent: l ? c.MicrophoneDenyIcon : u.MicrophoneArrowRightIcon,
        label: ep.intl.string(l ? ep.t.NzITVo : ep.t["8Joh+p"]),
    });
}
function ev(e) {
    let { channel: n, onSelect: t } = e,
        a = (0, L.Us)(),
        { canManageGuildEvent: r } = (0, U.nr)(n),
        o = (0, s.bG)([ea.A], () => ea.A.getStageInstanceByChannel(n.id), [n.id]),
        c = (0, s.bG)([D.Ay], () => D.Ay.getGuildScheduledEvent(o?.guild_scheduled_event_id)),
        { suppress: u } = (0, B.A)(n),
        g = W.default.getId(),
        [C] = (0, eC.A)(n),
        x = es.Ay.isModerator(g, n.id),
        f = (0, ei.Ni)(n.id),
        E = r(c),
        { parentAnalyticsLocation: I } = (0, j.Ay)(),
        v = l.useRef(null);
    function _() {
        return (function (e) {
            let { channel: n, appContext: t } = e;
            ((0, O.XJ)(N.A.VOICE_CONTROL_TRAY, O.OP.DISCONNECT), (0, ed.A)(n))
                ? (0, en.j3)(n, t)
                : p.default.disconnect();
        })({ channel: n, appContext: a });
    }
    return (x || E) && null != o
        ? (0, i.jsx)(d.Y, {
              targetElementRef: v,
              renderPopout: (e) => {
                  let { closePopout: l } = e;
                  return (0, i.jsx)(F.A, {
                      children: (0, i.jsx)(A.W, {
                          "data-menu-migrated": !0,
                          navId: "exit-options",
                          "aria-label": ep.intl.string(ep.t["3Uj+2p"]),
                          onClose: l,
                          onSelect: t,
                          onInteraction: (0, b.s)("End Stage", I, { entrypoint: ex.GK.CARET }),
                          children: (0, i.jsx)(h.Dr, {
                              id: "end-stage",
                              color: "danger",
                              action: () => (0, en.$q)(n, a),
                              label: ep.intl.string(ep.t["Fmx5y/"]),
                              icon: m.CircleXIcon,
                              leadingAccessory: { type: "icon", icon: m.CircleXIcon },
                          }),
                      }),
                  });
              },
              align: "center",
              position: "top",
              spacing: 16,
              animation: d.Y.Animation.FADE,
              children: (e, n) => {
                  let { onClick: t } = e,
                      { isShown: l } = n;
                  return (0, i.jsx)(z.A, {
                      ref: v,
                      label: ep.intl.string(ep.t.c6qKwr),
                      onClick: _,
                      onPopoutClick: t,
                      popoutOpen: l,
                  });
              },
          })
        : (u && !f) || C
          ? (0, i.jsx)(z.A, { label: ep.intl.string(ep.t.SMKyih), onClick: _ })
          : (0, i.jsx)(z.A, { label: ep.intl.string(ep.t.c6qKwr), onClick: _ });
}
function e_(e) {
    let { channel: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)();
    return (0, i.jsx)(X.l, {
        isTrayButton: !0,
        iconComponent: g.GroupArrowDownIcon,
        label: ep.intl.string(ep.t.ezLpY6),
        onClick: function () {
            ((0, O.XJ)(t, O.OP.MOVE_TO_AUDIENCE), (0, et.Tf)(n));
        },
    });
}
function eS(e) {
    let { channelId: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)(),
        l = (0, s.bG)([eu.A], () => eu.A.isMuted()),
        a = (0, ec.bF)(n),
        r = (0, s.bG)([eu.A], () => eu.A.shouldPlay());
    return a
        ? (0, i.jsx)(X.l, {
              isTrayButton: !0,
              isActive: !l,
              label: l ? ep.intl.string(ep.t.ScHlfl) : ep.intl.string(ep.t.zqxfrf),
              iconComponent: l ? C.MusicSlashIcon : x.MusicIcon,
              color: l ? void 0 : "green",
              onClick: () => {
                  ((0, O.XJ)(t, O.OP.STAGE_MUSIC, l), (0, eo.k)(!l));
              },
          })
        : (0, i.jsx)(X.l, {
              isTrayButton: !0,
              isActive: r,
              label: r ? ep.intl.string(ep.t.zqxfrf) : ep.intl.string(ep.t.ScHlfl),
              iconComponent: r ? x.MusicIcon : C.MusicSlashIcon,
              color: r ? "green" : void 0,
              onClick: () => {
                  ((0, O.XJ)(t, O.OP.STAGE_MUSIC, !r), (0, eo.C)(!r));
              },
          });
}
let eT = l.memo(function (e) {
    let { channel: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)(),
        { suppress: a, selfMute: r, mute: o } = (0, B.A)(n),
        c = (0, ei.Ni)(n.id),
        u = (0, s.bG)([y.default], () => null != y.default.getAwaitingRemoteSessionInfo()),
        { cameraUnavailable: A, enabled: h } = (0, G.A)(),
        m = (0, V.A)(n),
        { limit: g, reachedLimit: C } = (0, k.A)(n),
        x = (0, s.bG)([ee.default], () => ee.default.getCurrentUser()),
        p = (0, s.bG)([Q.Ay], () => (0, R.A)(Q.Ay)),
        f = (0, s.bG)([Z.Ay], () => Z.Ay.getVoiceChannelId() === n.id, [n.id]),
        E = (0, s.bG)([v.A], () => v.A.getStreamParticipants(n.id)[0], [n.id]),
        I = (0, er.qT)(n.id),
        N = g > 0,
        O = (C && !I) || (null != E && E.user.id !== x?.id),
        D = (0, b.s)("AudioDeviceMenu", t, { entrypoint: ex.GK.CARET }),
        M = l.useRef(null),
        P = l.useRef(null);
    if (null == x) return null;
    let L = (0, i.jsx)(d.Y, {
        targetElementRef: M,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(F.A, {
                children: (0, i.jsx)(S.A, {
                    onClose: n,
                    minimal: !0,
                    onInteraction: (0, b.s)("VideoDeviceMenu", t, { entrypoint: ex.GK.CARET }),
                }),
            });
        },
        position: "top",
        align: "right",
        spacing: 16,
        animation: d.Y.Animation.FADE,
        children: (e, n) => {
            let { onClick: t } = e,
                { isShown: l } = n;
            return (0, i.jsx)(J.A, {
                ref: M,
                centerButton: !0,
                hasPermission: m,
                enabled: h,
                cameraUnavailable: A,
                onChange: w.SZ,
                onCameraUnavailable: K.A,
                channelLimitReached: C,
                channelLimit: g,
                popoutOpen: l,
                onPopoutClick: t,
            });
        },
    });
    return (0, i.jsxs)("div", {
        className: ef.iE,
        children: [
            f && !a
                ? (0, i.jsxs)("div", {
                      className: ef.qi,
                      children: [
                          (0, i.jsx)(d.Y, {
                              targetElementRef: P,
                              renderPopout: (e) => {
                                  let { closePopout: n } = e;
                                  return (0, i.jsx)(F.A, {
                                      children: (0, i.jsx)(_.default, {
                                          onClose: n,
                                          renderInputDevices: !0,
                                          renderInputModes: !0,
                                          renderOutputDevices: !0,
                                          renderInputVolume: !0,
                                          renderOutputVolume: !0,
                                          renderDeafen: !0,
                                          minimal: !0,
                                          onInteraction: D,
                                      }),
                                  });
                              },
                              align: "right",
                              position: "top",
                              spacing: 16,
                              animation: d.Y.Animation.FADE,
                              children: (e, n) => {
                                  let { onClick: t } = e,
                                      { isShown: l } = n;
                                  return (0, i.jsx)(q.A, {
                                      ref: P,
                                      centerButton: !0,
                                      onPopoutClick: t,
                                      selfMute: r,
                                      serverMute: o,
                                      suppress: a,
                                      popoutOpen: l,
                                      onClick: () => (0, T.A)(o, a, "Stage Channel Controls"),
                                      awaitingRemote: u,
                                  });
                              },
                          }),
                          N && L,
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: ef.qi,
                children: [
                    f && !a && N
                        ? (0, i.jsx)(w.rP, {
                              channel: n,
                              currentUser: x,
                              exitFullScreen: () => null,
                              canGoLive: p,
                              hasPermission: m,
                              disabled: O,
                          })
                        : null,
                    (0, i.jsx)(eS, { channelId: n.id }),
                    f && (0, i.jsx)(eI, { channel: n }),
                    f && c && a && (0, i.jsx)(ej, { channel: n }),
                    f && !a && (0, i.jsx)(e_, { channel: n }),
                    (0, i.jsx)(H.A, { channel: n }),
                ],
            }),
            (0, i.jsx)(ev, { channel: n }),
        ],
    });
});
function eO(e) {
    let { channel: n } = e;
    return (0, i.jsxs)("div", {
        className: ef.iE,
        children: [
            (0, i.jsx)("div", { className: ef.qi, children: (0, i.jsx)(eS, { channelId: n.id }) }),
            (0, i.jsx)(ev, { channel: n }),
        ],
    });
}
let eb = l.memo(function (e) {
    let { channel: n, isOnStartStageScreen: t } = e,
        l = (0, eh.A)(n.id),
        a = (0, ei.Ni)(n.id),
        r = (0, s.bG)([$.A], () => $.A.can(el.QY, n), [n]),
        o = (0, em.zU)(),
        c = (0, eg.A)(n.id),
        u = (0, s.bG)([v.A], () => (null != n ? v.A.getSelectedParticipant(n.id) : null)),
        d = !c && null == u;
    return t
        ? (0, i.jsx)(eO, { channel: n })
        : l || a
          ? (0, i.jsxs)("div", {
                className: ef.My,
                children: [
                    (0, i.jsxs)("div", {
                        className: ef.Ac,
                        children: [
                            d ? (0, i.jsx)(M.A, { channelId: n?.id }) : null,
                            (0, i.jsx)("div", { className: ef.me }),
                            d && r && !o ? (0, i.jsx)(P.A, { highlight: !0, channel: n }) : null,
                            (0, i.jsx)("div", { className: ef.me }),
                        ],
                    }),
                    (0, i.jsx)(eT, { channel: n }),
                ],
            })
          : (0, i.jsx)(eN, { channel: n });
});
t.d(n, {}, { A: eb });
