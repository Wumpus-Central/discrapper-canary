n.d(t, { E: () => U });
var r = n(477900),
    i = n(582128),
    l = n(855986),
    a = n(477782),
    o = n(183623),
    s = n(959988),
    u = n(687966),
    c = n(827343),
    d = n(401843),
    h = n(71689),
    m = n(338771),
    f = n(208603),
    p = n(174100),
    g = n(310685),
    A = n(929921),
    v = n(734057),
    b = n(71393),
    E = n(24898),
    y = n(495867),
    I = n(723702),
    C = n(74329),
    S = n(192308),
    x = n(231723),
    w = n(212245),
    T = n(676030),
    k = n(474626),
    _ = n(375742),
    R = n(309010),
    P = n(287809),
    M = n(652215),
    O = n(753070),
    D = n(731854),
    N = n(146587),
    j = n(818348),
    L = n(774775);
function U(e) {
    let {
            stream: t,
            handleGoLive: U,
            showReportOption: z = !1,
            disableChangeWindows: G = !1,
            minimal: W = !1,
            appContext: F = M.BRT.APP,
        } = e,
        { desktopSourceId: V, lastPickedContent: q } = (0, l.cf)([h.Ay, E.Ay], () => {
            let { desktopSource: e } = E.Ay.getGoLiveSource() ?? {},
                t = h.Ay.getLastPickedContent();
            return { desktopSourceId: e?.id, lastPickedContent: t };
        }),
        H = t?.channelId,
        B = (0, l.bG)(
            [v.A, b.A, y.A],
            () => {
                let e = v.A.getChannel(H);
                return (0, p.HB)(e, b.A.getGuild(e?.guild_id), y.A.getRTCConnection());
            },
            [H],
        ),
        K = (0, g.TC)(H, "SelfStreamContextMenu"),
        X = (0, l.bG)([A.A], () => A.A.getState().streamDrawingEnabled),
        Y = (0, l.bG)([A.A], () => A.A.getState().soundshareEnabled),
        $ = E.Ay.supports(D.O5.DESKTOP_CAPTURE_APPLICATIONS),
        J = (0, l.bG)([E.Ay], () => E.Ay.supports(D.O5.SOUNDSHARE)),
        Q = (0, l.bG)([E.Ay], () => E.Ay.supportsScreenSoundshare()),
        Z = (function (e, t) {
            let { preset: o, resolution: s, fps: u, soundshareEnabled: d } = (0, l.cf)([A.A], () => A.A.getState()),
                h = (0, l.bG)([E.Ay], () => E.Ay.getGoLiveSource()),
                m = (0, l.bG)([P.default], () => P.default.getCurrentUser()),
                f = (0, l.bG)([b.A], () => b.A.getGuild(e?.guildId)?.premiumTier),
                { location: p } = (0, w.p)(),
                g = (0, l.bG)([R.Ay, v.A], () => v.A.getChannel(R.Ay.getVoiceChannelId())),
                y = i.useCallback(
                    (e, i, l, a) => {
                        if (e) {
                            if (null != h) {
                                let e = {
                                    qualityOptions: { preset: O.jQ.PRESET_CUSTOM, resolution: i, frameRate: l },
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
                            var o;
                            ((o = { ...p, object: M.ZSU.RADIO_ITEM, objectType: a }),
                                (0, S.mM)(
                                    async () => {
                                        let { default: e } = await Promise.all([n.e(668867), n.e(18630)]).then(
                                            n.bind(n, 826789),
                                        );
                                        return (t) => (0, r.jsx)(e, { ...t, analyticsSource: o });
                                    },
                                    { contextKey: t === M.BRT.POPOUT ? "popout" : x.SY },
                                ));
                        }
                    },
                    [t, p, d, h],
                );
            if (null == e) return null;
            let I = o === O.jQ.PRESET_DOCUMENTS ? O.kn.FPS_30 : u,
                C = (0, k.A)("useStreamSettingsItems", m, e.guildId),
                j = s === C?.maxResolution && u === C?.maxFPS;
            function L(e) {
                return j ? ((0, _.A)(e, m, f, g) ?? s) : s;
            }
            let U = L(u),
                z = O.ce.map((e) => {
                    let { value: t, label: n, subtext: i } = e,
                        l = L(t),
                        o = (0, T.A)(O.jQ.PRESET_CUSTOM, l, t, m, f, g);
                    return (0, r.jsx)(
                        a.iD,
                        {
                            group: "stream-settings-fps",
                            id: `stream-settings-fps-${t}`,
                            label: n,
                            subtext: i,
                            checked: t === u,
                            action: () => {
                                (j && t === u) || y(o, l, t, M.btD.RESOLUTION);
                            },
                        },
                        `stream-settings-fps-${t}`,
                    );
                }),
                G = O.Jk.map((e) => {
                    let { value: t, label: n, subtext: i } = e,
                        l = (0, T.A)(O.jQ.PRESET_CUSTOM, t, I, m, f, g);
                    return (0, r.jsx)(
                        a.iD,
                        {
                            group: "stream-settings-resolution",
                            id: `stream-settings-resolution-${t}`,
                            label: n,
                            subtext: i,
                            checked: t === U,
                            action: () => {
                                (j && t === U) || y(l, t, I, M.btD.RESOLUTION);
                            },
                        },
                        `stream-settings-resolution-${t}`,
                    );
                });
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(a.rX, { label: N.intl.string(N.t.SkkeIt), children: z }),
                    (0, r.jsx)(a.rX, { label: N.intl.string(N.t.rHyPXg), children: G }),
                ],
            });
        })(t, F),
        ee = (0, C.A)(t, F, j.FX),
        et = null != V && J && (!V.startsWith("screen") || Q),
        en = (0, l.bG)([E.Ay], () => E.Ay.getUseSystemScreensharePicker() && (0, I.j9)()),
        er = (0, f.A)(t),
        ei = i.useCallback(() => {
            V?.startsWith("prepicked:")
                ? E.Ay.getMediaEngine().eachConnection((e) => {
                      e.context === D.x.STREAM && e.presentDesktopSourcePicker("window");
                  })
                : U();
        }, [V, U]),
        el = V?.startsWith("prepicked:") ?? !1,
        ea = (0, I.cX)() && I.isPlatformEmbedded && el && (q?.windows.length ?? 0) > 0,
        eo = (0, I.cX)() && I.isPlatformEmbedded && el && (q?.applications.length ?? 0) > 0,
        es = ea
            ? N.intl.string(N.t.qDK8gQ)
            : eo
              ? N.intl.string(N.t["3m8w+Q"])
              : W
                ? N.intl.string(N.t.eAktHv)
                : N.intl.string(N.t.qntSal),
        eu = i.useCallback(() => {
            let { preset: e, resolution: t, fps: n } = A.A.getState(),
                r = { qualityOptions: { preset: e, resolution: t, frameRate: n }, context: D.x.STREAM };
            (null != V && (r.desktopSettings = { sourceId: V, sound: !Y }),
                (0, d.Xd)({ preset: e, resolution: t, frameRate: n, soundshareEnabled: !Y }),
                c.default.setGoLiveSource(r));
        }, [V, Y]);
    if (null == t)
        return (0, r.jsx)(a.Dr, {
            id: "share-your-screen",
            label: N.intl.string(N.t.fjBNo1),
            icon: o.ScreenArrowIcon,
            leadingAccessory: { type: "icon", icon: o.ScreenArrowIcon },
            action: U,
        });
    let ec = I.isPlatformEmbedded
            ? (0, r.jsx)(a.Dr, { id: "stream-settings", label: N.intl.string(N.t.ytAD9d), children: Z })
            : null,
        ed = et
            ? (0, r.jsx)(a.sL, {
                  id: "stream-settings-audio-enable",
                  label: W ? N.intl.string(N.t.af2Tw1) : N.intl.string(N.t.ZJEHt7),
                  checked: Y,
                  action: eu,
              })
            : null,
        eh =
            K && B
                ? (0, r.jsx)(a.sL, {
                      id: "stream-settings-drawing-enable",
                      label: N.intl.string(L.default.rvEHMm),
                      checked: X,
                      action: () => (0, d.Xd)({ streamDrawingEnabled: !X }),
                  })
                : null,
        em =
            !$ || G || en
                ? null
                : (0, r.jsx)(a.Dr, {
                      id: "change-windows",
                      label: es,
                      icon: o.ScreenArrowIcon,
                      leadingAccessory: { type: "icon", icon: o.ScreenArrowIcon },
                      action: ei,
                  }),
        ef = (0, r.jsx)(a.Dr, {
            id: "stop-streaming",
            color: "danger",
            label: N.intl.string(N.t.S5anIc),
            icon: s.ScreenXIcon,
            leadingAccessory: { type: "icon", icon: s.ScreenXIcon },
            action: () => (0, m.A)(t),
        }),
        ep =
            null != er
                ? (0, r.jsx)(a.Dr, {
                      id: "pass-controller",
                      label: er.label,
                      icon: u.GameControllerIcon,
                      leadingAccessory: { type: "icon", icon: u.GameControllerIcon },
                      action: er.toggle,
                  })
                : null;
    return W
        ? (0, r.jsxs)(r.Fragment, { children: [ef, em, ec, ed, eh, ep] })
        : (0, r.jsxs)(r.Fragment, { children: [ec, z ? ee : null, ed, eh, em, ef, ep] });
}
