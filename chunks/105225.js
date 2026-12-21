var i = t(477900),
    l = t(582128),
    s = t(503698),
    a = t.n(s),
    r = t(284009),
    o = t.n(r),
    c = t(534798),
    u = t(855986),
    d = t(554146),
    A = t(265872),
    h = t(844222),
    m = t(717421),
    g = t(827343),
    C = t(597798),
    x = t(401843),
    p = t(820284),
    f = t(933958),
    E = t(967812),
    I = t(793574),
    N = t(688810),
    j = t(628983),
    v = t(96020),
    _ = t(28499),
    S = t(183184),
    T = t(384059),
    O = t(480890),
    b = t(379848),
    y = t(643501),
    R = t(857253),
    D = t(652896),
    M = t(880144),
    P = t(338771),
    L = t(508654),
    U = t(984624),
    G = t(394412),
    k = t(267102),
    V = t(625075),
    B = t(526292),
    w = t(396495),
    H = t(123973),
    K = t(447404),
    Y = t(246356),
    F = t(401685),
    X = t(710801),
    z = t(496841),
    q = t(383831),
    J = t(905216),
    W = t(577062),
    Q = t(533978),
    $ = t(958449),
    Z = t(970636),
    ee = t(616356),
    en = t(470710),
    et = t(24898),
    ei = t(309010),
    el = t(287809),
    es = t(151476),
    ea = t(182637),
    er = t(704877),
    eo = t(173660),
    ec = t(543274),
    eu = t(579153),
    ed = t(848362),
    eA = t(222692),
    eh = t(702904),
    em = t(471993),
    eg = t(442353),
    eC = t(652215),
    ex = t(806931),
    ep = t(49999),
    ef = t(731854),
    eE = t(843395);
function eI(e, n) {
    et.Ay.isVideoEnabled() !== e && ((0, T.XJ)(I.A.VOICE_CONTROL_TRAY, T.OP.CAMERA, e), e ? (0, eg.A)(t, n) : t());
    function t() {
        return g.default.setVideoEnabled(e);
    }
}
function eN(e) {
    let {
            channel: n,
            currentUser: t,
            exitFullScreen: s,
            canGoLive: a,
            hasPermission: r,
            videoBlocked: o = !1,
            disabled: c,
        } = e,
        { parentAnalyticsLocation: h, analyticsLocations: m } = (0, N.Ay)(),
        g = (0, k.Us)(),
        C = (0, u.yK)([ee.A], () => ee.A.getAllActiveStreams()),
        x = C.find((e) => e.ownerId === t.id),
        p = l.useRef(null),
        f = l.useRef(null),
        E = n.getGuildId(),
        I = l.useCallback(() => {
            if ((s?.(), !a)) return (0, eh.A)();
            (0, em.A)(E, n.id, m);
        }, [E, n.id, a, s, m]),
        j = (0, B.k0)(),
        [v, _] = l.useState(!1);
    if (!(0, u.bG)([et.Ay], () => et.Ay.supports(ef.O5.VIDEO))) return null;
    function S() {
        ((0, T.XJ)(h, T.OP.STREAM, !0), a) ? I() : (0, eh.A)();
    }
    function O() {
        ((0, T.XJ)(h, T.OP.STREAM, !1), (0, P.A)(x));
    }
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (function () {
                if (j && 0 === C.length)
                    return (0, i.jsx)(b.Ay, {
                        contentTypes: [d.M.TRIAL_NUX_STREAM_COACH_MARK],
                        bypassAutoDismiss: !0,
                        children: (e) => {
                            let { visibleContent: n, markAsDismissed: t } = e;
                            if (n === d.M.TRIAL_NUX_STREAM_COACH_MARK)
                                return (
                                    _(!0),
                                    (0, i.jsx)(w.b, {
                                        buttonRef: p,
                                        dismissed: !1,
                                        onDismiss: () => {
                                            (t(ep.i.USER_DISMISS), _(!1));
                                        },
                                    })
                                );
                        },
                    });
            })(),
            (0, i.jsx)(K.A, {
                children: (0, i.jsx)(A.Y, {
                    targetElementRef: f,
                    renderPopout: (e) => {
                        let { closePopout: l } = e;
                        return (0, i.jsx)(Y.A, {
                            children: (0, i.jsx)(ed.A, {
                                channel: n,
                                currentUser: t,
                                activeStreams: null != x ? [x] : [],
                                handleGoLive: I,
                                appContext: g,
                                onClose: l,
                                onInteraction: eS("ManageStreamsMenu"),
                            }),
                        });
                    },
                    position: "top",
                    align: "center",
                    spacing: 16,
                    animation: A.Y.Animation.FADE,
                    children: (e, n) => {
                        let { ...t } = e,
                            { isShown: l } = n;
                        return (0, i.jsx)("div", {
                            ref: f,
                            children: (function (e, n) {
                                let { onClick: t, ...l } = e ?? { onClick: void 0 },
                                    s = null != x;
                                return (0, i.jsx)($.h, {
                                    ...l,
                                    centerButton: !0,
                                    disabled: c || !r,
                                    className: eE.uH,
                                    hasPermission: r,
                                    streamActive: null != x,
                                    videoBlocked: o,
                                    isSelfStream: !0,
                                    onPopoutClick: s
                                        ? function (e) {
                                              t?.(e);
                                          }
                                        : null,
                                    popoutOpen: n,
                                    shouldShowTooltip: !n,
                                    renderNUXHighlight: v,
                                    buttonRef: p,
                                    onClick: null != x ? O : S,
                                });
                            })(t, l),
                        });
                    },
                }),
            }),
        ],
    });
}
function ej(e) {
    let { channel: n, idle: t, whichPopoutIsOpen: l, setWhichPopoutIsOpen: s } = e,
        a = n.getGuildId();
    return (0, E.A)(a, n.id)
        ? (0, i.jsx)("div", {
              className: eE.UD,
              children: (0, i.jsx)(ec.K, { channel: n, idle: t, whichPopoutIsOpen: l, setWhichPopoutIsOpen: s }),
          })
        : null;
}
let ev = l.memo(function (e) {
    let { currentUser: n, onDisconnectCall: t, channel: s, connectedEmbeddedActivity: a } = e,
        { parentAnalyticsLocation: r } = (0, N.Ay)(),
        o = (0, u.bG)([j.A], () => j.A.getSelectedParticipant(s.id)),
        { reducedMotion: d } = l.useContext(h.C),
        [g, p] = l.useState(!1),
        f = o?.id,
        E = (0, u.bG)([ee.A], () => (null != f ? ee.A.getActiveStreamForStreamKey(f) : null), [f]),
        I = o?.type === ex.lp.STREAM && null != E && E.ownerId !== n?.id,
        v = (0, u.yK)([ee.A], () =>
            ee.A.getAllActiveStreamsForChannel(s.id).filter((e) => {
                let { ownerId: t } = e;
                return t !== n?.id;
            }),
        ),
        _ = (0, L.Qs)(s.id),
        S = l.useRef(null),
        O = l.useCallback(
            () =>
                o?.type === ex.lp.ACTIVITY && (null != o.frameId || o.applicationId === a?.applicationId)
                    ? "ACTIVITY"
                    : I
                      ? "STREAM"
                      : null != _
                        ? "EVENT"
                        : "CALL",
            [o, a?.applicationId, I, _],
        ),
        [b, y] = l.useState(O()),
        R = (0, m.z)(
            {
                opacity: g ? 0.2 : 1,
                transform: g && !d.enabled ? "scale(0.7)" : "scale(1)",
                config: { mass: 2, tension: g ? 600 : 1e3, friction: 45, precision: 0.01, clamp: g },
                onRest: () => {
                    (y(O()), p(!1));
                },
            },
            "animate-always",
        );
    l.useEffect(() => {
        O() !== b && p(!0);
    }, [b, O]);
    let M = l.useCallback(() => {
        if (null != E) (0, x.vN)((0, D._z)(E));
        else for (let e of v) (0, x.vN)((0, D._z)(e));
    }, [v, E]);
    return (0, i.jsx)(A.Y, {
        targetElementRef: S,
        renderPopout: (e) => {
            let { closePopout: t } = e;
            return (0, i.jsx)(ed.A, {
                channel: s,
                currentUser: n,
                activeStreams: v,
                handleGoLive: eC.FXj,
                hideSelfOptions: !0,
                onClose: t,
                onInteraction: eS("ManageStreamsMenu"),
            });
        },
        position: "top",
        align: "center",
        animation: A.Y.Animation.FADE,
        children: (e, l) => {
            let { onClick: u } = e,
                { isShown: d } = l;
            return (0, i.jsx)(c.animated.div, {
                style: R,
                ref: S,
                children: (function (e, l) {
                    let c = { isTrayButton: !1, centerButton: !0, popoutOpen: e };
                    switch (b) {
                        case "ACTIVITY":
                            if (null == o || null == n || o.type !== ex.lp.ACTIVITY) return;
                            if (null != o.frameId)
                                return (0, i.jsx)(q.A, {
                                    ...c,
                                    frameId: o.frameId,
                                    color: "disconnect",
                                    onPopoutClick: v.length > 0 ? l : null,
                                });
                            if (null == a) return;
                            return (0, i.jsx)(q.A, {
                                ...c,
                                applicationId: o.applicationId,
                                color: "disconnect",
                                location: a.location,
                                onPopoutClick: v.length > 0 ? l : null,
                            });
                        case "STREAM":
                            return (0, i.jsx)($.h, {
                                ...c,
                                hasPermission: !0,
                                streamActive: !0,
                                color: "disconnect",
                                onClick: () => {
                                    ((0, T.XJ)(r, T.OP.STOP_WATCHING), M());
                                },
                                onPopoutClick: v.length > 1 ? l : null,
                                isSelfStream: !1,
                            });
                        case "CALL":
                            return (0, i.jsx)(J.A, {
                                ...c,
                                color: "disconnect",
                                onClick: () => {
                                    ((0, T.XJ)(r, T.OP.DISCONNECT), t?.());
                                },
                                onPopoutClick: v.length > 0 ? l : null,
                            });
                        case "EVENT":
                            return (0, i.jsx)(U.A, {
                                channelId: s.id,
                                onClick: () => {
                                    ((0, T.XJ)(r, T.OP.DISCONNECT), C.default.disconnect(), t?.());
                                },
                            });
                    }
                })(d, u),
            });
        },
    });
});
function e_(e) {
    let { channel: n, cameraUnavailable: t, hasCameraPermission: s, videoBlocked: a = !1, currentUser: r } = e,
        o = (0, k.Us)(),
        { parentAnalyticsLocation: c } = (0, N.Ay)(),
        { reachedLimit: d, limit: A } = (0, ea.A)(n),
        h = l.useCallback(() => {
            ((0, T.XJ)(c, T.OP.JOIN_VIDEO_CALL),
                (0, eg.A)(function () {
                    return C.default.selectVoiceChannel(n.id, !0);
                }, o));
        }, [n.id, o, c]),
        m = l.useCallback(() => {
            t || a ? (0, eA.A)() : h();
        }, [t, a, h]),
        g = (0, u.bG)([en.A], () => {
            let e = en.A.getCall(n.id);
            return e?.ringing.includes(r.id) === !0;
        });
    return (0, i.jsxs)("div", {
        className: eE.iE,
        children: [
            (0, i.jsx)(Z.A, {
                enabled: !0,
                centerButton: !0,
                join: !0,
                color: "join",
                channelLimitReached: d,
                channelLimit: A,
                channel: n,
                cameraUnavailable: t,
                videoBlocked: a,
                hasPermission: s,
                onCameraUnavailable: m,
                className: eE.uH,
                onChange: h,
            }),
            (0, i.jsx)(z.A, { centerButton: !0, color: "join", channel: n, className: eE.uH }),
            g ? (0, i.jsx)(X.A, { color: "disconnect", channel: n, className: eE.uH, isTrayButton: !1 }) : null,
        ],
    });
}
function eS(e) {
    return (0, O.s)(e, I.A.VOICE_CONTROL_TRAY, { entrypoint: ex.GK.CARET });
}
t.d(
    n,
    {},
    {
        Ay: function (e) {
            let { channel: n, className: t, onDisconnectCall: s, exitFullScreen: r, idleProps: c } = e,
                d = (0, F.Bx)(),
                h = l.useRef(null),
                [m, g] = l.useState(void 0),
                C = (0, u.bG)([el.default], () => {
                    let e = el.default.getCurrentUser();
                    return (o()(null != e, "CenterControlTray: currentUser cannot be undefined"), e);
                }),
                { cameraUnavailable: x, enabled: E } = (0, es.A)(),
                j = !V.k.useConfig({ location: "CenterControlTray" }).videoEnabled,
                T = (0, er.A)(n),
                { suppress: O, selfMute: b, mute: D } = (0, eo.A)(n),
                { canGoLive: P } = (0, u.cf)([et.Ay], () => ({ canGoLive: (0, M.A)(et.Ay) })),
                L = (0, R.A)(),
                U = (0, u.bG)([y.default], () => null != y.default.getAwaitingRemoteSessionInfo()),
                B = null != L,
                w = (0, u.bG)([ei.Ay], () => (L?.channelId ?? ei.Ay.getVoiceChannelId()) === n.id),
                K = (0, u.bG)([f.Ay], () => f.Ay.getCurrentEmbeddedActivity()),
                { reachedLimit: X, limit: z } = (0, ea.A)(n),
                { analyticsLocations: q } = (0, N.Ay)(I.A.VOICE_CONTROL_TRAY),
                J = (0, H.Ay)(n),
                $ = l.useRef(null),
                ee = l.useRef(null),
                en = (0, k.Us)();
            return w
                ? (0, i.jsx)(N.f5, {
                      value: q,
                      children: (0, i.jsxs)(p.A, {
                          section: eC.JJy.VOICE_CONTROL_TRAY,
                          children: [
                              (0, i.jsx)("div", { className: eE.rt, children: (0, i.jsx)(G.A, { channelId: n.id }) }),
                              (0, i.jsxs)("div", {
                                  ref: h,
                                  className: a()(eE.iE, t),
                                  children: [
                                      (0, i.jsxs)("div", {
                                          className: eE.qi,
                                          children: [
                                              (0, i.jsx)(A.Y, {
                                                  targetElementRef: $,
                                                  renderPopout: (e) => {
                                                      let { closePopout: n } = e,
                                                          t = (0, i.jsx)(v.A, {
                                                              onInteraction: eS("AudioDeviceMenu"),
                                                              onClose: n,
                                                              maybeRenderPTTCheckbox: !0,
                                                              renderInputProfiles: !0,
                                                              renderInputDevices: !0,
                                                              renderInputVolume: !0,
                                                              maybeRenderInputMeter: !0,
                                                              renderDeafenCheckbox: !0,
                                                              renderOutputDevices: !0,
                                                              renderOutputVolume: !0,
                                                              maybeRenderSpatialAudioCheckbox: !0,
                                                              renderSettingsButton: !0,
                                                              appContext: en,
                                                          });
                                                      return (0, i.jsxs)(Y.A, { children: [t, " "] });
                                                  },
                                                  align: "center",
                                                  position: "top",
                                                  animation: A.Y.Animation.FADE,
                                                  spacing: 8,
                                                  children: (e, n) => {
                                                      let { onClick: t } = e,
                                                          { isShown: l } = n;
                                                      return (0, i.jsx)(W.A, {
                                                          ref: $,
                                                          centerButton: !0,
                                                          onPopoutClick: B ? null : t,
                                                          selfMute: b,
                                                          serverMute: D,
                                                          suppress: O,
                                                          popoutOpen: l,
                                                          awaitingRemote: U,
                                                          onClick: () => (0, S.A)(D, O, eC.JJy.VOICE_CONTROL_TRAY),
                                                      });
                                                  },
                                              }),
                                              !B &&
                                                  (0, i.jsx)(A.Y, {
                                                      targetElementRef: ee,
                                                      renderPopout: (e) => {
                                                          let { closePopout: n } = e;
                                                          return (0, i.jsx)(Y.A, {
                                                              children: (0, i.jsx)(_.A, {
                                                                  onClose: n,
                                                                  minimal: !0,
                                                                  onInteraction: eS("VideoDeviceMenu"),
                                                                  appContext: en,
                                                              }),
                                                          });
                                                      },
                                                      position: "top",
                                                      align: "right",
                                                      spacing: 16,
                                                      animation: A.Y.Animation.FADE,
                                                      children: (e, n) => {
                                                          let { onClick: t } = e,
                                                              { isShown: l } = n;
                                                          return (0, i.jsx)(Z.A, {
                                                              ref: ee,
                                                              centerButton: !0,
                                                              hasPermission: T,
                                                              enabled: E,
                                                              cameraUnavailable: x,
                                                              videoBlocked: j,
                                                              onChange: eI,
                                                              onCameraUnavailable: eA.A,
                                                              channelLimitReached: X,
                                                              channelLimit: z,
                                                              popoutOpen: l,
                                                              onPopoutClick: x ? null : t,
                                                          });
                                                      },
                                                  }),
                                          ],
                                      }),
                                      d < F.vs.MINIMAL
                                          ? (0, i.jsxs)("div", {
                                                className: eE.qi,
                                                children: [
                                                    !B &&
                                                        (0, i.jsx)(eN, {
                                                            channel: n,
                                                            currentUser: C,
                                                            exitFullScreen: r,
                                                            canGoLive: P,
                                                            hasPermission: T,
                                                            videoBlocked: j,
                                                        }),
                                                    !B &&
                                                        (0, i.jsx)(ej, {
                                                            channel: n,
                                                            idle: c?.idle ?? !0,
                                                            whichPopoutIsOpen: m,
                                                            setWhichPopoutIsOpen: g,
                                                        }),
                                                    J &&
                                                        (0, i.jsx)(Q.A, {
                                                            channel: n,
                                                            themeable: !0,
                                                            whichPopoutIsOpen: m,
                                                            setWhichPopoutIsOpen: g,
                                                            idle: c?.idle ?? !0,
                                                        }),
                                                    (0, i.jsx)(eu.A, {
                                                        channel: n,
                                                        whichPopoutIsOpen: m,
                                                        setWhichPopoutIsOpen: g,
                                                        remoteMode: B,
                                                    }),
                                                ],
                                            })
                                          : null,
                                      (0, i.jsx)(ev, {
                                          connectedEmbeddedActivity: K,
                                          currentUser: C,
                                          channel: n,
                                          onDisconnectCall: s,
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  })
                : (0, i.jsx)(N.f5, {
                      value: q,
                      children: (0, i.jsx)(e_, {
                          channel: n,
                          cameraUnavailable: x,
                          hasCameraPermission: T,
                          videoBlocked: j,
                          currentUser: C,
                      }),
                  });
        },
        SZ: eI,
        rP: eN,
    },
);
