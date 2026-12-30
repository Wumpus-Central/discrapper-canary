n.d(t, { A: () => L });
var i = n(477900),
    l = n(582128),
    r = n(404598),
    s = n(855986),
    a = n(205693),
    u = n(165862),
    o = n(477782),
    d = n(827343),
    c = n(820284),
    h = n(688810),
    g = n(139286),
    f = n(270816),
    A = n(833473),
    I = n(844981),
    E = n(486487),
    m = n(110027),
    S = n(298242),
    _ = n(24898),
    p = n(495867),
    C = n(532624),
    N = n(782600);
function T(e) {
    let { ref: t, ...n } = e,
        { "aria-label": r, location: s, containerClassName: a, notchClassName: u } = n,
        o = l.useRef(null);
    return (
        l.useImperativeHandle(
            t,
            () => ({ focus: () => o.current?.focus(), blur: () => o.current?.blur(), activate: () => !1 }),
            [],
        ),
        (0, i.jsx)("div", {
            ref: o,
            tabIndex: -1,
            role: "img",
            "aria-label": r,
            children: (0, i.jsx)(N.A, {
                notchBackground: N.V.BLACK,
                location: s,
                meterOnly: !0,
                containerClassName: a,
                notchClassName: u,
            }),
        })
    );
}
var v = n(819027),
    M = n(652215),
    y = n(621380),
    O = n(731854),
    D = n(146587),
    U = n(293008),
    R = n(788066);
function L(e) {
    let {
            appContext: t,
            onInteraction: n,
            onSelect: l,
            onClose: N,
            maybeRenderPTTCheckbox: L = !1,
            renderDeafenCheckbox: x = !1,
            renderInputProfiles: w = !1,
            renderOutputDevices: b = !1,
            renderOutputVolume: G = !1,
            renderInputDevices: P = !1,
            renderInputVolume: F = !1,
            maybeRenderInputMeter: V = !1,
            renderSettingsButton: j = !1,
            maybeRenderSpatialAudioCheckbox: k = !1,
        } = e,
        { analyticsLocations: H } = (0, h.Ay)();
    (0, g.A)({
        type: r.ImpressionTypes.MENU,
        name: r.ImpressionNames.AUDIO_DEVICE_MENU,
        properties: { location_stack: H },
    });
    let B = (0, v.A)(t),
        W = (0, f.H)({ deviceType: O.oh.AUDIO_INPUT, analyticsLocations: H, asSubmenu: !0 }),
        Y = (0, f.H)({ deviceType: O.oh.AUDIO_OUTPUT, analyticsLocations: H, asSubmenu: !0 }),
        $ = (0, s.bG)([_.Ay], () => _.Ay.getActiveInputProfile()),
        z = (0, m.A)(H),
        K = (0, E.A)(H),
        X = (0, S.A)(H),
        J = a.x.DEFAULT,
        Z = _.Ay.isSelfDeaf(J),
        Q = (0, I.Ay)("AudioDeviceMenu"),
        q = (0, s.bG)([A.A], () => A.A.isSpatialAudioEnabled()),
        ee = (0, s.bG)([_.Ay], () => _.Ay.getMode()),
        et = ee === M.TBI.VOICE_ACTIVITY ? M.TBI.PUSH_TO_TALK : M.TBI.VOICE_ACTIVITY,
        en = (0, s.bG)([_.Ay, C.Ay], () => {
            let e = _.Ay.getModeOptions().shortcut?.length > 0,
                t = null != C.Ay.getKeybindForAction(M.hCu.PUSH_TO_TALK, !1, !0),
                n = null != C.Ay.getKeybindForAction(M.hCu.PUSH_TO_TALK_PRIORITY, !1, !0);
            return e || t || n;
        }),
        ei = (0, s.bG)([p.A], () => null != p.A.getChannelId());
    return (0, i.jsx)(c.A, {
        object: M.ZSU.CONTEXT_MENU,
        children: (0, i.jsxs)(u.W, {
            "data-menu-migrated": !0,
            onSelect: l,
            onInteraction: n,
            onClose: N,
            navId: "audio-device-context",
            variant: "fixed",
            "aria-label": D.intl.string(D.t.ZR1Ss6),
            className: R.MK,
            children: [
                (0, i.jsxs)(o.rX, { children: [P && W, w && z, b && Y] }),
                (0, i.jsxs)(o.rX, {
                    children: [
                        F && K,
                        V &&
                            ei &&
                            (0, i.jsx)(o.aK, {
                                id: "input-device-meter",
                                interactive: !1,
                                label: D.intl.string(D.t["ye+BAy"]),
                                control: (e, t) =>
                                    (0, i.jsx)(T, {
                                        ...e,
                                        ref: t,
                                        "aria-label": D.intl.string(D.t["ye+BAy"]),
                                        location: { section: M.JJy.CONTEXT_MENU },
                                        containerClassName: R.Eq,
                                        notchClassName: R.CO,
                                    }),
                            }),
                        G && X,
                    ],
                }),
                (0, i.jsxs)(o.rX, {
                    children: [
                        L &&
                            en &&
                            (0, i.jsx)(o.sL, {
                                checked: ee === M.TBI.PUSH_TO_TALK,
                                id: "input-mode",
                                label: D.intl.string(D.t.Q8gkVL),
                                action: () => d.default.setMode(et, void 0, void 0, { analyticsLocations: H }),
                                disabled: $ === y.m.STUDIO,
                            }),
                        x &&
                            (0, i.jsx)(
                                o.sL,
                                {
                                    id: "deafen",
                                    label: D.intl.string(D.t.wjcRFX),
                                    action: () => d.default.toggleSelfDeaf({ context: J, location: "AudioDeviceMenu" }),
                                    checked: Z,
                                },
                                "self-deafen",
                            ),
                        k &&
                            Q !== I.L3.HIDDEN &&
                            (0, i.jsx)(o.sL, {
                                id: "spatial-audio",
                                label: D.intl.string(U.default.EWQJcc),
                                checked: q,
                                disabled: (0, I.Xt)(Q),
                                subtext: (function (e) {
                                    if ((0, I.Xt)(e))
                                        return D.intl.format(
                                            e === I.L3.BLOCKED_MONO_OUTPUT ? U.default.rOXfEw : U.default.O7Aa3Y,
                                            {},
                                        );
                                })(Q),
                                action: () => d.default.setSpatialAudio(!q, H),
                            }),
                        j && B,
                    ],
                }),
            ],
        }),
    });
}
