var i = t(477900),
    l = t(582128),
    s = t(855986),
    r = t(43105),
    a = t(309796),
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
    f = t(597798),
    p = t(517461),
    E = t(478835),
    I = t(171576),
    N = t(793574),
    j = t(688810),
    v = t(628983),
    _ = t(385318),
    T = t(28499),
    S = t(183184),
    b = t(384059),
    O = t(480890),
    y = t(643501),
    R = t(880144),
    D = t(698441),
    M = t(394412),
    P = t(859894),
    L = t(267102),
    G = t(931991),
    U = t(151476),
    k = t(182637),
    V = t(704877),
    B = t(173660),
    w = t(105225),
    H = t(579153),
    K = t(222692),
    F = t(461782),
    Y = t(246356),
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
    er = t(446600),
    ea = t(96566),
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
    ef = t(146587),
    ep = t(328375),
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
        [g, C] = (0, p.V)("age-verification-stage-popover-dismissed", !1),
        x = l.useContext(F.vG);
    if (s) return null;
    let f = h && !g;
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
                          ? ef.intl.string(ef.t.NzITVo)
                          : e
                            ? ef.intl.string(ef.t.GCimTk)
                            : n
                              ? ef.intl.string(ef.t.hLbG5N)
                              : ef.intl.string(ef.t.e4WMvx);
                })(c, d, A, h, g),
                iconComponent: A ? a.HandRequestDenyIcon : o.HandRequestSpeakIcon,
                onClick: () => {
                    ((0, b.XJ)(t, b.OP.REQUEST_TO_SPEAK, !c),
                        C(!0),
                        A
                            ? E.A.showAgeVerificationGetStartedModal({ entryPoint: I.q1.STAGE_CHANNEL_RAISE_HAND })
                            : u());
                },
                color: c ? "green" : void 0,
                disabled: !d && !c,
            }),
            f &&
                (0, i.jsx)(r.A, {
                    targetElementRef: m,
                    graphic: { type: "image", src: eE.A },
                    gradientColor: "blue",
                    title: ef.intl.string(ef.t.zvubnM),
                    body: void 0,
                    shouldShow: !x,
                    actions: [
                        {
                            text: ef.intl.string(ef.t.KXVgjt),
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
        className: ep.kL,
        children: [
            (0, i.jsxs)("div", {
                className: ep.qi,
                children: [
                    (0, i.jsx)(eT, { channelId: n.id }),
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
            ((0, b.XJ)(t, b.OP.SPEAK_ON_STAGE), l)
                ? E.A.showAgeVerificationGetStartedModal({ entryPoint: I.q1.STAGE_CHANNEL_RAISE_HAND })
                : (0, et.e7)(n, !1);
        },
        iconComponent: l ? c.MicrophoneDenyIcon : u.MicrophoneArrowRightIcon,
        label: ef.intl.string(l ? ef.t.NzITVo : ef.t["8Joh+p"]),
    });
}
function ev(e) {
    let { channel: n, onSelect: t } = e,
        r = (0, L.Us)(),
        { canManageGuildEvent: a } = (0, G.nr)(n),
        o = (0, s.bG)([er.A], () => er.A.getStageInstanceByChannel(n.id), [n.id]),
        c = (0, s.bG)([D.Ay], () => D.Ay.getGuildScheduledEvent(o?.guild_scheduled_event_id)),
        { suppress: u } = (0, B.A)(n),
        g = W.default.getId(),
        [C] = (0, eC.A)(n),
        x = es.Ay.isModerator(g, n.id),
        p = (0, ei.Ni)(n.id),
        E = a(c),
        { parentAnalyticsLocation: I } = (0, j.Ay)(),
        v = l.useRef(null);
    function _() {
        return (function (e) {
            let { channel: n, appContext: t } = e;
            ((0, b.XJ)(N.A.VOICE_CONTROL_TRAY, b.OP.DISCONNECT), (0, ed.A)(n))
                ? (0, en.j3)(n, t)
                : f.default.disconnect();
        })({ channel: n, appContext: r });
    }
    return (x || E) && null != o
        ? (0, i.jsx)(d.Y, {
              targetElementRef: v,
              renderPopout: (e) => {
                  let { closePopout: l } = e;
                  return (0, i.jsx)(Y.A, {
                      children: (0, i.jsx)(A.W, {
                          "data-menu-migrated": !0,
                          navId: "exit-options",
                          "aria-label": ef.intl.string(ef.t["3Uj+2p"]),
                          onClose: l,
                          onSelect: t,
                          onInteraction: (0, O.s)("End Stage", I, { entrypoint: ex.GK.CARET }),
                          children: (0, i.jsx)(h.Dr, {
                              id: "end-stage",
                              color: "danger",
                              action: () => (0, en.$q)(n, r),
                              label: ef.intl.string(ef.t["Fmx5y/"]),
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
                      label: ef.intl.string(ef.t.c6qKwr),
                      onClick: _,
                      onPopoutClick: t,
                      popoutOpen: l,
                  });
              },
          })
        : (u && !p) || C
          ? (0, i.jsx)(z.A, { label: ef.intl.string(ef.t.SMKyih), onClick: _ })
          : (0, i.jsx)(z.A, { label: ef.intl.string(ef.t.c6qKwr), onClick: _ });
}
function e_(e) {
    let { channel: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)();
    return (0, i.jsx)(X.l, {
        isTrayButton: !0,
        iconComponent: g.GroupArrowDownIcon,
        label: ef.intl.string(ef.t.ezLpY6),
        onClick: function () {
            ((0, b.XJ)(t, b.OP.MOVE_TO_AUDIENCE), (0, et.Tf)(n));
        },
    });
}
function eT(e) {
    let { channelId: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)(),
        l = (0, s.bG)([eu.A], () => eu.A.isMuted()),
        r = (0, ec.bF)(n),
        a = (0, s.bG)([eu.A], () => eu.A.shouldPlay());
    return r
        ? (0, i.jsx)(X.l, {
              isTrayButton: !0,
              isActive: !l,
              label: l ? ef.intl.string(ef.t.ScHlfl) : ef.intl.string(ef.t.zqxfrf),
              iconComponent: l ? C.MusicSlashIcon : x.MusicIcon,
              color: l ? void 0 : "green",
              onClick: () => {
                  ((0, b.XJ)(t, b.OP.STAGE_MUSIC, l), (0, eo.k)(!l));
              },
          })
        : (0, i.jsx)(X.l, {
              isTrayButton: !0,
              isActive: a,
              label: a ? ef.intl.string(ef.t.zqxfrf) : ef.intl.string(ef.t.ScHlfl),
              iconComponent: a ? x.MusicIcon : C.MusicSlashIcon,
              color: a ? "green" : void 0,
              onClick: () => {
                  ((0, b.XJ)(t, b.OP.STAGE_MUSIC, !a), (0, eo.C)(!a));
              },
          });
}
let eS = l.memo(function (e) {
    let { channel: n } = e,
        { parentAnalyticsLocation: t } = (0, j.Ay)(),
        { suppress: r, selfMute: a, mute: o } = (0, B.A)(n),
        c = (0, ei.Ni)(n.id),
        u = (0, s.bG)([y.default], () => null != y.default.getAwaitingRemoteSessionInfo()),
        { cameraUnavailable: A, enabled: h } = (0, U.A)(),
        m = (0, V.A)(n),
        { limit: g, reachedLimit: C } = (0, k.A)(n),
        x = (0, s.bG)([ee.default], () => ee.default.getCurrentUser()),
        f = (0, s.bG)([Q.Ay], () => (0, R.A)(Q.Ay)),
        p = (0, s.bG)([Z.Ay], () => Z.Ay.getVoiceChannelId() === n.id, [n.id]),
        E = (0, s.bG)([v.A], () => v.A.getStreamParticipants(n.id)[0], [n.id]),
        I = (0, ea.qT)(n.id),
        N = g > 0,
        b = (C && !I) || (null != E && E.user.id !== x?.id),
        D = (0, O.s)("AudioDeviceMenu", t, { entrypoint: ex.GK.CARET }),
        M = l.useRef(null),
        P = l.useRef(null);
    if (null == x) return null;
    let L = (0, i.jsx)(d.Y, {
        targetElementRef: M,
        renderPopout: (e) => {
            let { closePopout: n } = e;
            return (0, i.jsx)(Y.A, {
                children: (0, i.jsx)(T.A, {
                    onClose: n,
                    minimal: !0,
                    onInteraction: (0, O.s)("VideoDeviceMenu", t, { entrypoint: ex.GK.CARET }),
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
        className: ep.iE,
        children: [
            p && !r
                ? (0, i.jsxs)("div", {
                      className: ep.qi,
                      children: [
                          (0, i.jsx)(d.Y, {
                              targetElementRef: P,
                              renderPopout: (e) => {
                                  let { closePopout: n } = e;
                                  return (0, i.jsx)(Y.A, {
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
                                      selfMute: a,
                                      serverMute: o,
                                      suppress: r,
                                      popoutOpen: l,
                                      onClick: () => (0, S.A)(o, r, "Stage Channel Controls"),
                                      awaitingRemote: u,
                                  });
                              },
                          }),
                          N && L,
                      ],
                  })
                : null,
            (0, i.jsxs)("div", {
                className: ep.qi,
                children: [
                    p && !r && N
                        ? (0, i.jsx)(w.rP, {
                              channel: n,
                              currentUser: x,
                              exitFullScreen: () => null,
                              canGoLive: f,
                              hasPermission: m,
                              disabled: b,
                          })
                        : null,
                    (0, i.jsx)(eT, { channelId: n.id }),
                    p && (0, i.jsx)(eI, { channel: n }),
                    p && c && r && (0, i.jsx)(ej, { channel: n }),
                    p && !r && (0, i.jsx)(e_, { channel: n }),
                    (0, i.jsx)(H.A, { channel: n }),
                ],
            }),
            (0, i.jsx)(ev, { channel: n }),
        ],
    });
});
function eb(e) {
    let { channel: n } = e;
    return (0, i.jsxs)("div", {
        className: ep.iE,
        children: [
            (0, i.jsx)("div", { className: ep.qi, children: (0, i.jsx)(eT, { channelId: n.id }) }),
            (0, i.jsx)(ev, { channel: n }),
        ],
    });
}
let eO = l.memo(function (e) {
    let { channel: n, isOnStartStageScreen: t } = e,
        l = (0, eh.A)(n.id),
        r = (0, ei.Ni)(n.id),
        a = (0, s.bG)([$.A], () => $.A.can(el.QY, n), [n]),
        o = (0, em.zU)(),
        c = (0, eg.A)(n.id),
        u = (0, s.bG)([v.A], () => (null != n ? v.A.getSelectedParticipant(n.id) : null)),
        d = !c && null == u;
    return t
        ? (0, i.jsx)(eb, { channel: n })
        : l || r
          ? (0, i.jsxs)("div", {
                className: ep.My,
                children: [
                    (0, i.jsxs)("div", {
                        className: ep.Ac,
                        children: [
                            d ? (0, i.jsx)(M.A, { channelId: n?.id }) : null,
                            (0, i.jsx)("div", { className: ep.me }),
                            d && a && !o ? (0, i.jsx)(P.A, { highlight: !0, channel: n }) : null,
                            (0, i.jsx)("div", { className: ep.me }),
                        ],
                    }),
                    (0, i.jsx)(eS, { channel: n }),
                ],
            })
          : (0, i.jsx)(eN, { channel: n });
});
t.d(n, {}, { A: eO });
