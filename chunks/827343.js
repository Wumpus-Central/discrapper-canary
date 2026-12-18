n.r(t);
var i = n(649852),
    r = n.n(i),
    a = n(517846),
    s = n(73153),
    l = n(626584),
    o = n(747016),
    d = n(669700),
    c = n(400492),
    u = n(833473),
    _ = n(386723),
    E = n(855302),
    f = n(854325),
    A = n(443637),
    h = n(734057),
    I = n(24898),
    p = n(495867),
    m = n(309010),
    g = n(287809),
    T = n(129230),
    S = n(650338),
    N = n(652215),
    C = n(257645),
    O = n(731854);
let R = new l.A("AudioActionCreators");
function y() {
    (0, c.Ak)("mention3", void 0, void 0, void 0, { outputChannel: C.a.VOICE });
}
function L() {
    return I.Ay.getInputDevices()[I.Ay.getInputDeviceId()];
}
function b(e, t, n, i) {
    let { location: r, analyticsLocations: a } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (t === n) return;
    let s = m.Ay.getVoiceChannelId(),
        l = null != s ? h.A.getChannel(s) : null,
        d = e[t],
        c = e[n],
        u = I.Ay.getMediaEngine().getAudioSubsystem(),
        _ = I.Ay.getMediaEngine().getAudioLayer();
    T.default.track(N.HAw.MEDIA_DEVICE_CHANGED, {
        device_from_name: A.A.getCertifiedDeviceName(t, null != d ? d.name : ""),
        device_to_name: A.A.getCertifiedDeviceName(n, null != c ? c.name : ""),
        device_from_hardware_id: "Video" === i ? null : (0, o.A)(d?.hardwareId),
        device_to_hardware_id: "Video" === i ? null : (0, o.A)(c?.hardwareId),
        device_type: i,
        device_is_certified: A.A.isCertified(n),
        location: r,
        location_stack: a,
        voice_channel_type: l?.type,
        audio_subsystem: u,
        audio_layer: _,
    });
}
R.enableNativeLogger(!0);
let D = r()((e, t, n) => {
        T.default.track(N.HAw.USER_VOLUME_SETTING_UPDATED, {
            target_user_id: e,
            context: t,
            volume: n,
            media_session_id: p.A.getMediaSessionId(),
            rtc_connection_id: p.A.getRTCConnectionId(),
        });
    }, 300),
    v = {
        isNotSupported: () => !1,
        enable: (e) => Promise.resolve(!0),
        trackToggleSelfMute(e) {},
        trackToggleSelfDeaf(e) {},
    },
    { enable: P, isNotSupported: M, trackToggleSelfMute: U, trackToggleSelfDeaf: w } = (v = n(401124));
n.d(
    t,
    {},
    {
        default: {
            enable: P,
            toggleSelfMute() {
                let {
                    context: e = O.x.DEFAULT,
                    syncRemote: t = !0,
                    usedKeybind: n = !1,
                    playSoundEffect: i = !0,
                    location: r,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return M()
                    ? Promise.resolve()
                    : (U({ usedKeybind: n, location: r }),
                        (i = i && !I.Ay.hasActiveSystemTelecomCall()),
                        g.default.getCurrentUser()?.isStaff() && R.info("Toggling self mute"),
                        I.Ay.isEnabled())
                      ? s.h.dispatch({ type: "AUDIO_TOGGLE_SELF_MUTE", context: e, syncRemote: t, playSoundEffect: i })
                      : this.enable(!0);
            },
            setSelfMute(e, t) {
                let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                M() ||
                    ((n = n && !I.Ay.hasActiveSystemTelecomCall()),
                    g.default.getCurrentUser()?.isStaff() && R.info("Setting self mute", t),
                    s.h.dispatch({ type: "AUDIO_SET_SELF_MUTE", context: e, mute: t, playSoundEffect: n }));
            },
            setTemporarySelfMute(e) {
                M() ||
                    (g.default.getCurrentUser()?.isStaff() && R.info("Setting temporary self mute", e),
                    s.h.dispatch({ type: "AUDIO_SET_TEMPORARY_SELF_MUTE", mute: e }));
            },
            toggleSelfDeaf() {
                let {
                    context: e = O.x.DEFAULT,
                    syncRemote: t = !0,
                    usedKeybind: n = !1,
                    location: i,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                M() ||
                    (w({ usedKeybind: n, location: i }),
                    s.h.dispatch({ type: "AUDIO_TOGGLE_SELF_DEAF", context: e, syncRemote: t }));
            },
            toggleLocalMute(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : O.x.DEFAULT;
                M() || s.h.dispatch({ type: "AUDIO_TOGGLE_LOCAL_MUTE", context: t, userId: e });
            },
            toggleLocalSoundboardMute(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : O.x.DEFAULT;
                s.h.dispatch({ type: "AUDIO_TOGGLE_LOCAL_SOUNDBOARD_MUTE", context: t, userId: e });
            },
            setDisableLocalVideo(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : O.x.DEFAULT,
                    i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                    r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                M() ||
                    s.h.dispatch({
                        type: "AUDIO_SET_LOCAL_VIDEO_DISABLED",
                        context: n,
                        userId: e,
                        videoToggleState: t,
                        persist: i,
                        isAutomatic: r,
                    });
            },
            setLocalVolume(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : O.x.DEFAULT,
                    i = (0, _.z)(t, n);
                (s.h.dispatch({ type: "AUDIO_SET_LOCAL_VOLUME", context: n, userId: e, volume: i }), D(e, n, i));
            },
            setSpatialAudioOverrides(e, t) {
                s.h.dispatch({ type: "AUDIO_SET_SPATIAL_AUDIO_OVERRIDES", overrides: e, source: t });
            },
            setSpatialAudioEnabled(e) {
                s.h.dispatch({ type: "AUDIO_SET_SPATIAL_AUDIO_ENABLED", enabled: e });
            },
            setSpatialAudio(e, t) {
                if (M()) return;
                let n = u.A.isSpatialAudioEnabled(),
                    i = u.A.isSpatialAudioActive();
                ((0, E.A)("spatial_audio_enabled", e, n, t),
                    this.setSpatialAudioEnabled(e),
                    n && i && !e && d.Ay.fireSurveyAction(a.w.SPATIAL_AUDIO_OPT_OUT));
            },
            setLocalPan(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : O.x.DEFAULT;
                s.h.dispatch({ type: "AUDIO_SET_LOCAL_PAN", context: i, userId: e, left: t, right: n });
            },
            setMode(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : O.x.DEFAULT,
                    { analyticsLocations: i } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                if (M()) return;
                let r = e !== I.Ay.getMode(),
                    a = I.Ay.getModeOptions(n);
                if ((s.h.dispatch({ type: "AUDIO_SET_MODE", context: n, mode: e, options: { ...a, ...t } }), r)) {
                    let t = I.Ay.getMediaEngine().getAudioSubsystem(),
                        n = I.Ay.getMediaEngine().getAudioLayer(),
                        r = m.Ay.getVoiceChannelId(),
                        a = null != r ? h.A.getChannel(r) : null,
                        s = L();
                    T.default.track(N.HAw.VOICE_ACTIVATION_MODE_CHANGED, {
                        mode: e,
                        location_stack: i,
                        voice_channel_type: a?.type,
                        input_device_name: s?.name ?? "",
                        input_device_hardware_id: (0, o.A)(s?.hardwareId),
                        audio_subsystem: t,
                        audio_layer: n,
                    });
                } else if (e === N.TBI.VOICE_ACTIVITY && a !== t) {
                    let e = I.Ay.getMediaEngine().getAudioSubsystem(),
                        n = I.Ay.getMediaEngine().getAudioLayer(),
                        r = m.Ay.getVoiceChannelId(),
                        s = null != r ? h.A.getChannel(r) : null,
                        l = L();
                    T.default.track(N.HAw.VOICE_ACTIVITY_THRESHOLD_CHANGED, {
                        location_stack: i,
                        voice_channel_type: s?.type,
                        input_device_name: l?.name ?? "",
                        input_device_hardware_id: (0, o.A)(l?.hardwareId),
                        audio_subsystem: e,
                        audio_layer: n,
                        old_threshold: a.threshold,
                        new_threshold: t.threshold,
                        old_auto_threshold: a.autoThreshold,
                        new_auto_threshold: t.autoThreshold,
                    });
                }
            },
            setBypassSystemInputProcessing(e, t) {
                M() ||
                    s.h.dispatch({ type: "AUDIO_SET_BYPASS_SYSTEM_INPUT_PROCESSING", bypassEnabled: e, location: t });
            },
            setInputVolume(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (M()) return;
                s.h.dispatch({ type: "AUDIO_SET_INPUT_VOLUME", volume: e });
                let n = m.Ay.getVoiceChannelId(),
                    i = null != n ? h.A.getChannel(n) : null;
                T.default.track(N.HAw.MEDIA_INPUT_VOLUME_CHANGED, {
                    volume: e,
                    location_stack: t,
                    voice_channel_type: i?.type,
                });
            },
            setOutputVolume(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (M()) return;
                s.h.dispatch({ type: "AUDIO_SET_OUTPUT_VOLUME", volume: e });
                let n = m.Ay.getVoiceChannelId(),
                    i = null != n ? h.A.getChannel(n) : null;
                T.default.track(N.HAw.MEDIA_OUTPUT_VOLUME_CHANGED, {
                    volume: e,
                    location_stack: t,
                    voice_channel_type: i?.type,
                });
            },
            setInputDevice(e) {
                let { location: t, analyticsLocations: n } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (M()) return;
                let i = I.Ay.getInputDeviceId();
                ((null != t || null != n) &&
                    b(I.Ay.getInputDevices(), i, e, "Audio Input", { location: t, analyticsLocations: n }),
                    s.h.dispatch({ type: "AUDIO_SET_INPUT_DEVICE", id: e, oldId: i }),
                    y());
            },
            setOutputDevice(e) {
                let { location: t, analyticsLocations: n } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (M()) return;
                let i = I.Ay.getOutputDeviceId();
                ((null != t || null != n) &&
                    b(I.Ay.getOutputDevices(), i, e, "Audio Output", { location: t, analyticsLocations: n }),
                    s.h.dispatch({ type: "AUDIO_SET_OUTPUT_DEVICE", id: e, oldId: i }),
                    y());
            },
            setVideoDevice(e) {
                let { location: t, analyticsLocations: n } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (M()) return;
                let i = I.Ay.getVideoDeviceId();
                ((null != t || null != n) &&
                    b(I.Ay.getVideoDevices(), i, e, "Video", { location: t, analyticsLocations: n }),
                    s.h.dispatch({ type: "MEDIA_ENGINE_SET_VIDEO_DEVICE", id: e, oldId: i }));
            },
            setActiveInputProfile(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                M() ||
                    ((0, E.A)("active_input_profile", e, I.Ay.getActiveInputProfile() ?? void 0, t),
                    s.h.dispatch({ type: "AUDIO_SET_ACTIVE_INPUT_PROFILE", inputProfile: e }));
            },
            setEchoCancellation(e, t) {
                M() || s.h.dispatch({ type: "AUDIO_SET_ECHO_CANCELLATION", enabled: e, location: t });
            },
            setSidechainCompression(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                M() ||
                    ((0, E.A)("stream_attenuation_enabled", e, I.Ay.getSidechainCompression(), t),
                    s.h.dispatch({ type: "AUDIO_SET_SIDECHAIN_COMPRESSION", enabled: e }));
            },
            setSidechainCompressionStrength(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                M() ||
                    ((0, E.A)("stream_attenuation_strength", e, I.Ay.getSidechainCompressionStrength(), t),
                    s.h.dispatch({ type: "AUDIO_SET_SIDECHAIN_COMPRESSION_STRENGTH", strength: e }));
            },
            setLoopback(e, t) {
                M() || s.h.dispatch({ type: "AUDIO_SET_LOOPBACK", loopbackReason: e, enabled: t });
            },
            setNoiseSuppression(e, t) {
                M() || s.h.dispatch({ type: "AUDIO_SET_NOISE_SUPPRESSION", enabled: e, location: t });
            },
            setNoiseCancellation(e, t) {
                M() ||
                    (s.h.dispatch({ type: "AUDIO_SET_NOISE_CANCELLATION", enabled: e, location: t }),
                    s.h.dispatch({ type: "AUDIO_SET_NOISE_SUPPRESSION", enabled: !e, location: t }));
            },
            setAutomaticGainControl(e, t) {
                M() || s.h.dispatch({ type: "AUDIO_SET_AUTOMATIC_GAIN_CONTROL", enabled: e, location: t });
            },
            setAttenuation(e, t, n) {
                if (!M()) {
                    let i, r, a;
                    ((i = I.Ay.getAttenuation()),
                        (r = I.Ay.getAttenuateWhileSpeakingSelf()),
                        (a = I.Ay.getAttenuateWhileSpeakingOthers()),
                        i !== e
                            ? (0, E.A)("global_attenuation_strength", e, i)
                            : r !== t
                              ? (0, E.A)("global_attenuation_for_self_speak_enabled", t, r)
                              : a !== n && (0, E.A)("global_attenuation_for_other_speak_enabled", n, a),
                        s.h.dispatch({
                            type: "AUDIO_SET_ATTENUATION",
                            attenuation: e,
                            attenuateWhileSpeakingSelf: t,
                            attenuateWhileSpeakingOthers: n,
                        }));
                }
            },
            setQoS(e) {
                M() ||
                    ((0, E.A)("quality_of_service_packets_enabled", e, I.Ay.getQoS()),
                    s.h.dispatch({ type: "AUDIO_SET_QOS", enabled: e }));
            },
            reset() {
                M() || s.h.dispatch({ type: "AUDIO_RESET" });
            },
            setSilenceWarning(e) {
                M() ||
                    ((0, E.A)("silence_warning_enabled", e, I.Ay.getEnableSilenceWarning()),
                    s.h.dispatch({ type: "AUDIO_SET_DISPLAY_SILENCE_WARNING", enabled: e }));
            },
            async setDebugLogging(e) {
                M() ||
                    (await (0, E.A)("debug_logging_enabled", e, I.Ay.getDebugLogging()),
                    s.h.dispatch({ type: "AUDIO_SET_DEBUG_LOGGING", enabled: e }));
            },
            setVideoHook(e) {
                M() ||
                    ((0, E.A)("video_hook_enabled", e, I.Ay.getVideoHook()),
                    s.h.dispatch({ type: "MEDIA_ENGINE_SET_VIDEO_HOOK", enabled: e }));
            },
            setExperimentalSoundshare(e) {
                M() ||
                    ((0, E.A)("experimental_soundshare_enabled", e, I.Ay.getExperimentalSoundshare()),
                    s.h.dispatch({ type: "MEDIA_ENGINE_SET_EXPERIMENTAL_SOUNDSHARE", enabled: e }));
            },
            setUseSystemScreensharePicker(e) {
                M() ||
                    ((0, E.A)("system_screenshare_picker_enabled", e, I.Ay.getUseSystemScreensharePicker()),
                    s.h.dispatch({ type: "MEDIA_ENGINE_SET_USE_SYSTEM_SCREENSHARE_PICKER", enabled: e }));
            },
            async setAudioSubsystem(e) {
                M() ||
                    (await (0, E.A)("audio_subsystem", e, I.Ay.getAudioSubsystem()),
                    s.h.dispatch({ type: "AUDIO_SET_SUBSYSTEM", subsystem: e }));
            },
            setVideoEnabled(e) {
                (e && (0, f.PX)(), s.h.dispatch({ type: "MEDIA_ENGINE_SET_VIDEO_ENABLED", enabled: e }));
            },
            setGoLiveSource(e) {
                (e?.qualityOptions != null &&
                    (0, S.K2)(
                        e.qualityOptions.preset,
                        e.qualityOptions.resolution,
                        e.qualityOptions.frameRate,
                        e.desktopSettings?.sound,
                    ),
                    s.h.dispatch({ type: "MEDIA_ENGINE_SET_GO_LIVE_SOURCE", settings: e }));
            },
            setAecDump(e) {
                M() ||
                    ((0, E.A)("diagnostic_audio_recording_enabled", e, I.Ay.getAecDump()),
                    s.h.dispatch({ type: "MEDIA_ENGINE_SET_AEC_DUMP", enabled: e }));
            },
            interact() {
                M() || s.h.dispatch({ type: "MEDIA_ENGINE_INTERACTION_REQUIRED", required: !1 });
            },
            setEnableHardwareMuteNotice(e) {
                M() || s.h.dispatch({ type: "MEDIA_ENGINE_SET_ENABLE_HARDWARE_MUTE_NOTICE", enabled: e });
            },
            setKrispSuppressionLevel(e) {
                M() || s.h.dispatch({ type: "AUDIO_SET_KRISP_SUPPRESSION_LEVEL", level: e });
            },
            setKrispModelOverride(e) {
                !M() &&
                    (s.h.dispatch({ type: "AUDIO_SET_KRISP_MODEL_OVERRIDE", model: e }),
                    I.Ay.getNoiseCancellation() && (this.setNoiseCancellation(!1), this.setNoiseCancellation(!0)));
            },
            setNoiseCancellationEnableStats(e) {
                M() || s.h.dispatch({ type: "AUDIO_SET_NOISE_CANCELLATION_ENABLE_STATS", enabled: e });
            },
            setOpenH264Enabled(e) {
                M() || s.h.dispatch({ type: "MEDIA_ENGINE_SET_OPENH264_ENABLED", enabled: e });
            },
            resetMediaEngineSettings: (e) => s.h.dispatch({ type: "MEDIA_ENGINE_RESET_SETTINGS", overrides: e }),
        },
    },
);
