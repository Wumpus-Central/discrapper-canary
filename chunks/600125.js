n.d(t, { E: () => U });
var i = n(477900),
    r = n(582128),
    l = n(855986),
    s = n(477782),
    a = n(183623),
    o = n(959988),
    u = n(687966),
    c = n(827343),
    d = n(401843),
    h = n(71689),
    m = n(338771),
    p = n(208603),
    f = n(174100),
    g = n(310685),
    A = n(929921),
    v = n(734057),
    E = n(71393),
    y = n(24898),
    I = n(495867),
    C = n(723702),
    S = n(74329),
    b = n(192308),
    w = n(231723),
    x = n(212245),
    T = n(676030),
    _ = n(474626),
    R = n(375742),
    k = n(309010),
    P = n(287809),
    M = n(652215),
    O = n(753070),
    D = n(731854),
    N = n(146587),
    j = n(818348),
    L = n(461571);
function U(e) {
    let {
            stream: t,
            handleGoLive: U,
            showReportOption: z = !1,
            disableChangeWindows: G = !1,
            minimal: W = !1,
            appContext: V = M.BRT.APP,
        } = e,
        { desktopSourceId: F, lastPickedContent: q } = (0, l.cf)([h.Ay, y.Ay], () => {
            let { desktopSource: e } = y.Ay.getGoLiveSource() ?? {},
                t = h.Ay.getLastPickedContent();
            return { desktopSourceId: e?.id, lastPickedContent: t };
        }),
        H = t?.channelId,
        B = (0, l.bG)(
            [v.A, E.A, I.A],
            () => {
                let e = v.A.getChannel(H);
                return (0, f.HB)(e, E.A.getGuild(e?.guild_id), I.A.getRTCConnection());
            },
            [H],
        ),
        K = (0, g.TC)(H, "SelfStreamContextMenu"),
        X = (0, l.bG)([A.A], () => A.A.getState().streamDrawingEnabled),
        Y = (0, l.bG)([A.A], () => A.A.getState().soundshareEnabled),
        $ = y.Ay.supports(D.O5.DESKTOP_CAPTURE_APPLICATIONS),
        J = (0, l.bG)([y.Ay], () => y.Ay.supports(D.O5.SOUNDSHARE)),
        Z = (0, l.bG)([y.Ay], () => y.Ay.supportsScreenSoundshare()),
        Q = (function (e, t) {
            let { preset: a, resolution: o, fps: u, soundshareEnabled: d } = (0, l.cf)([A.A], () => A.A.getState()),
                h = (0, l.bG)([y.Ay], () => y.Ay.getGoLiveSource()),
                m = (0, l.bG)([P.default], () => P.default.getCurrentUser()),
                p = (0, l.bG)([E.A], () => E.A.getGuild(e?.guildId)?.premiumTier),
                { location: f } = (0, x.p)(),
                g = (0, l.bG)([k.Ay, v.A], () => v.A.getChannel(k.Ay.getVoiceChannelId())),
                I = r.useCallback(
                    (e, r, l, s) => {
                        if (e) {
                            if (null != h) {
                                let e = {
                                    qualityOptions: { preset: O.jQ.PRESET_CUSTOM, resolution: r, frameRate: l },
                                    context: D.x.STREAM,
                                };
                                (null != h.desktopSource
                                    ? (e.desktopSettings = { sourceId: h.desktopSource.id, sound: d })
                                    : null != h.cameraSource &&
                                      (e.cameraSettings = {
                                          videoDeviceGuid: h.cameraSource.videoDeviceGuid,
                                          audioDeviceGuid: h.cameraSource.audioDeviceGuid,
                                          sound: d,
                                      }),
                                    c.default.setGoLiveSource(e));
                            }
                        } else {
                            var a;
                            ((a = { ...f, object: M.ZSU.RADIO_ITEM, objectType: s }),
                                (0, b.mM)(
                                    async () => {
                                        let { default: e } = await Promise.all([
                                            n.e(307318),
                                            n.e(454048),
                                            n.e(257709),
                                            n.e(300699),
                                            n.e(668867),
                                            n.e(18630),
                                        ]).then(n.bind(n, 826789));
                                        return (t) => (0, i.jsx)(e, { ...t, analyticsSource: a });
                                    },
                                    { contextKey: t === M.BRT.POPOUT ? "popout" : w.SY },
                                ));
                        }
                    },
                    [t, f, d, h],
                );
            if (null == e) return null;
            let C = a === O.jQ.PRESET_DOCUMENTS ? O.kn.FPS_30 : u,
                S = (0, _.A)("useStreamSettingsItems", m, e.guildId),
                j = o === S?.maxResolution && u === S?.maxFPS;
            function L(e) {
                return j ? ((0, R.A)(e, m, p, g) ?? o) : o;
            }
            let U = L(u),
                z = O.ce.map((e) => {
                    let { value: t, label: n, subtext: r } = e,
                        l = L(t),
                        a = (0, T.A)(O.jQ.PRESET_CUSTOM, l, t, m, p, g);
                    return (0, i.jsx)(
                        s.iD,
                        {
                            group: "stream-settings-fps",
                            id: `stream-settings-fps-${t}`,
                            label: n,
                            subtext: r,
                            checked: t === u,
                            action: () => {
                                (j && t === u) || I(a, l, t, M.btD.RESOLUTION);
                            },
                        },
                        `stream-settings-fps-${t}`,
                    );
                }),
                G = O.Jk.map((e) => {
                    let { value: t, label: n, subtext: r } = e,
                        l = (0, T.A)(O.jQ.PRESET_CUSTOM, t, C, m, p, g);
                    return (0, i.jsx)(
                        s.iD,
                        {
                            group: "stream-settings-resolution",
                            id: `stream-settings-resolution-${t}`,
                            label: n,
                            subtext: r,
                            checked: t === U,
                            action: () => {
                                (j && t === U) || I(l, t, C, M.btD.RESOLUTION);
                            },
                        },
                        `stream-settings-resolution-${t}`,
                    );
                });
            return (0, i.jsxs)(i.Fragment, {
                children: [
                    (0, i.jsx)(s.rX, { label: N.intl.string(N.t.SkkeIt), children: z }),
                    (0, i.jsx)(s.rX, { label: N.intl.string(N.t.rHyPXg), children: G }),
                ],
            });
        })(t, V),
        ee = (0, S.A)(t, V, j.FX),
        et = null != F && J && (!F.startsWith("screen") || Z),
        en = (0, l.bG)([y.Ay], () => y.Ay.getUseSystemScreensharePicker() && (0, C.j9)()),
        ei = (0, p.A)(t),
        er = r.useCallback(() => {
            F?.startsWith("prepicked:")
                ? y.Ay.getMediaEngine().eachConnection((e) => {
                      e.context === D.x.STREAM && e.presentDesktopSourcePicker("window");
                  })
                : U();
        }, [F, U]),
        el = F?.startsWith("prepicked:") ?? !1,
        es = (0, C.cX)() && C.isPlatformEmbedded && el && (q?.windows.length ?? 0) > 0,
        ea = (0, C.cX)() && C.isPlatformEmbedded && el && (q?.applications.length ?? 0) > 0,
        eo = es
            ? N.intl.string(N.t.qDK8gQ)
            : ea
              ? N.intl.string(N.t["3m8w+Q"])
              : W
                ? N.intl.string(N.t.eAktHv)
                : N.intl.string(N.t.qntSal),
        eu = r.useCallback(() => {
            let { preset: e, resolution: t, fps: n } = A.A.getState(),
                i = { qualityOptions: { preset: e, resolution: t, frameRate: n }, context: D.x.STREAM };
            (null != F && (i.desktopSettings = { sourceId: F, sound: !Y }),
                (0, d.Xd)({ preset: e, resolution: t, frameRate: n, soundshareEnabled: !Y }),
                c.default.setGoLiveSource(i));
        }, [F, Y]);
    if (null == t)
        return (0, i.jsx)(s.Dr, {
            id: "share-your-screen",
            label: N.intl.string(N.t.fjBNo1),
            icon: a.ScreenArrowIcon,
            leadingAccessory: { type: "icon", icon: a.ScreenArrowIcon },
            action: U,
        });
    let ec = C.isPlatformEmbedded
            ? (0, i.jsx)(s.Dr, { id: "stream-settings", label: N.intl.string(N.t.ytAD9d), children: Q })
            : null,
        ed = et
            ? (0, i.jsx)(s.sL, {
                  id: "stream-settings-audio-enable",
                  label: W ? N.intl.string(N.t.af2Tw1) : N.intl.string(N.t.ZJEHt7),
                  checked: Y,
                  action: eu,
              })
            : null,
        eh =
            K && B
                ? (0, i.jsx)(s.sL, {
                      id: "stream-settings-drawing-enable",
                      label: N.intl.string(L.default.rvEHMm),
                      checked: X,
                      action: () => (0, d.Xd)({ streamDrawingEnabled: !X }),
                  })
                : null,
        em =
            !$ || G || en
                ? null
                : (0, i.jsx)(s.Dr, {
                      id: "change-windows",
                      label: eo,
                      icon: a.ScreenArrowIcon,
                      leadingAccessory: { type: "icon", icon: a.ScreenArrowIcon },
                      action: er,
                  }),
        ep = (0, i.jsx)(s.Dr, {
            id: "stop-streaming",
            color: "danger",
            label: N.intl.string(N.t.S5anIc),
            icon: o.ScreenXIcon,
            leadingAccessory: { type: "icon", icon: o.ScreenXIcon },
            action: () => (0, m.A)(t),
        }),
        ef =
            null != ei
                ? (0, i.jsx)(s.Dr, {
                      id: "pass-controller",
                      label: ei.label,
                      icon: u.GameControllerIcon,
                      leadingAccessory: { type: "icon", icon: u.GameControllerIcon },
                      action: ei.toggle,
                  })
                : null;
    return W
        ? (0, i.jsxs)(i.Fragment, { children: [ep, em, ec, ed, eh, ef] })
        : (0, i.jsxs)(i.Fragment, { children: [ec, z ? ee : null, ed, eh, em, ep, ef] });
}
