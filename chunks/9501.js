i.d(t, { default: () => f });
var n = i(477900);
i(582128);
var a = i(613412),
    o = i(192308),
    l = i(930932),
    s = i(878234),
    r = i(382935),
    d = i(21217),
    u = i(747016),
    _ = i(559633),
    c = i(988468),
    m = i(129230),
    p = i(652215),
    g = i(670455),
    b = i(792996),
    v = i(87945);
function f(e) {
    let { onClose: t, transitionState: f, analyticsData: A } = e,
        { surveyEmojiKind: O } = d.A.useConfig({ location: "VoiceCallFeedback" }),
        y = b.intl.string(b.t.Ss6tlb),
        E = b.intl.string(b.t.tLi4cR),
        F = {
            impressionName: a.ImpressionNames.VOICE_FEEDBACK_MODAL,
            impressionProperties: { rtc_connection_id: A.rtc_connection_id, media_session_id: A.media_session_id },
        },
        C = {
            value: g.Eq.CONNECTION,
            label: b.intl.string(v.default.FVhMw6),
            problemsHeader: b.intl.string(b.t.FJmoxF),
            problemOptions: (0, l.A_)(),
            freeformConfig: { value: g.bO.FREEFORM, label: b.intl.string(b.t.emlT91) },
        },
        M = {
            value: g.Eq.AUDIO,
            label: b.intl.string(v.default.PL2l6A),
            problemsHeader: b.intl.string(b.t.FJmoxF),
            problemOptions: (0, l.Op)({ isMobile: !1 }),
            freeformConfig: { value: g.X.FREEFORM, label: b.intl.string(b.t.emlT91) },
        },
        h = {
            value: g.Eq.VIDEO,
            label: b.intl.string(v.default["0WFzPh"]),
            problemsHeader: b.intl.string(b.t.FJmoxF),
            problemOptions: (0, l.de)(),
            freeformConfig: { value: g.AO.FREEFORM, label: b.intl.string(b.t.emlT91) },
        },
        I = {
            value: g.Eq.PEOPLE,
            label: b.intl.string(v.default.Moa3W9),
            problemsHeader: b.intl.string(b.t.FJmoxF),
            problemOptions: (0, l.TK)(),
            freeformConfig: { value: g.CW.FREEFORM, label: b.intl.string(b.t.emlT91) },
        };
    return (0, n.jsx)(r.A, {
        onMount: () => {
            m.default.track(p.HAw.OPEN_MODAL, { type: "voice", source: "Feedback Modal" });
        },
        onSubmit: function (e) {
            let { dontShowAgain: t, rating: a, feedback: r, category: d, problem: v } = e;
            (t && (0, l.n3)({ feedbackType: g.MW.VOICE, location: "VoiceCallFeedbackModal" }),
                null == a ||
                    (!(async function (e, t) {
                        let {
                                rating: i,
                                category: n,
                                reasonCode: a,
                                reasonDescription: o,
                                variant: l,
                                feedback: s,
                                analyticsData: r,
                            } = t,
                            d = c.Ay.getSettings(),
                            p = c.Ay.getInputDeviceId(),
                            g = c.Ay.getInputDevices()[p],
                            b = c.Ay.getOutputDeviceId(),
                            v = c.Ay.getOutputDevices()[b],
                            f = c.Ay.getVideoDeviceId(),
                            A = c.Ay.getVideoDevices()[f],
                            O = c.Ay.getNoiseCancellation(),
                            y = c.Ay.getMediaEngine().getAudioSubsystem(),
                            E = c.Ay.getMediaEngine().getAudioLayer(),
                            F = await _.A.getKrispModel(),
                            { output_audio_route_type: C, ...M } = r ?? {};
                        m.default.track(e, {
                            rating: i ?? "no response",
                            category: n,
                            reason_code: a,
                            reason_description: o,
                            reason_variant: l,
                            feedback: s,
                            audio_input_mode: d.mode,
                            automatic_audio_input_sensitivity_enabled: d.modeOptions.autoThreshold,
                            audio_input_sensitivity: d.modeOptions.threshold,
                            vad_use_advanced_voice_activity: d.modeOptions.vadUseKrisp,
                            echo_cancellation_enabled: d.echoCancellation,
                            noise_suppression_enabled: d.noiseSuppression,
                            automatic_gain_control_enabled: d.automaticGainControl,
                            voice_output_volume: d.outputVolume,
                            noise_cancellation_enabled: O,
                            input_device_name: g?.name,
                            input_device_hardware_id: (0, u.A)(g?.hardwareId),
                            output_device_name: v?.name,
                            output_device_hardware_id: (0, u.A)(v?.hardwareId),
                            video_device_name: A?.name,
                            audio_subsystem: y,
                            audio_layer: E,
                            automatic_audio_subsystem: d.automaticAudioSubsystem,
                            krisp_nc_model: F,
                            audio_output_mode: C,
                            ...M,
                        });
                    })(p.HAw.CALL_REPORT_PROBLEM, {
                        rating: a,
                        category: d,
                        reasonDescription: v?.value ?? null,
                        variant: v?.variant ?? null,
                        feedback: r,
                        analyticsData: A,
                    }),
                    null == v ||
                        (v.value === g.X.NO_AUDIO &&
                        v.variant === g.UV.SELF &&
                        (function (e) {
                            let { duration: t, duration_muted_ms: i } = e;
                            return null != t && null != i && 0 !== t && i / t >= 0.98 && c.Ay.isSelfMute();
                        })(A)
                            ? (0, o.mM)(async () => {
                                  let { default: e } = await Promise.all([i.e(180389), i.e(21226), i.e(141737)]).then(
                                      i.bind(i, 36304),
                                  );
                                  return (t) => (0, n.jsx)(e, { ...t });
                              })
                            : (0, s.r)(a, d, v)
                              ? (0, o.mM)(async () => {
                                    let { default: e } = await i.e(969791).then(i.bind(i, 72514));
                                    return (t) =>
                                        (0, n.jsx)(e, {
                                            ...t,
                                            mediaSessionId: A.media_session_id,
                                            rtcConnectionId: A.rtc_connection_id,
                                        });
                                })
                              : (0, o.mM)(async () => {
                                    let { default: e } = await i.e(137836).then(i.bind(i, 845671));
                                    return (t) => (0, n.jsx)(e, { body: b.intl.string(b.t["d9+vQ8"]), ...t });
                                }))));
        },
        onClose: t,
        ratingHeader: y,
        ratingEmojiKind: O,
        ratingBody: E,
        categoriesHeader: b.intl.string(v.default.tq8598),
        optionsTree: [C, M, h, I],
        impression: F,
        transitionState: f,
    });
}
