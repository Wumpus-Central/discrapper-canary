n.r(t);
var i = n(649852),
    r = n.n(i),
    a = n(73153),
    s = n(626584),
    l = n(747016),
    o = n(400492),
    d = n(833473),
    c = n(386723),
    u = n(855302),
    _ = n(854325),
    E = n(443637),
    A = n(734057),
    f = n(988468),
    h = n(495867),
    I = n(309010),
    p = n(287809),
    m = n(129230),
    g = n(650338),
    T = n(652215),
    S = n(257645),
    N = n(731854);
let C = new s.A("AudioActionCreators");
function O() {
    (0, o.Ak)("mention3", void 0, void 0, void 0, { outputChannel: S.a.VOICE });
}
function R() {
    return f.Ay.getInputDevices()[f.Ay.getInputDeviceId()];
}
function L(e, t, n, i) {
    let { location: r, analyticsLocations: a } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
    if (t === n) return;
    let s = I.Ay.getVoiceChannelId(),
        o = null != s ? A.A.getChannel(s) : null,
        d = e[t],
        c = e[n],
        u = f.Ay.getMediaEngine().getAudioSubsystem(),
        _ = f.Ay.getMediaEngine().getAudioLayer();
    m.default.track(T.HAw.MEDIA_DEVICE_CHANGED, {
        device_from_name: E.A.getCertifiedDeviceName(t, null != d ? d.name : ""),
        device_to_name: E.A.getCertifiedDeviceName(n, null != c ? c.name : ""),
        device_from_hardware_id: "Video" === i ? null : (0, l.A)(d?.hardwareId),
        device_to_hardware_id: "Video" === i ? null : (0, l.A)(c?.hardwareId),
        device_type: i,
        device_is_certified: E.A.isCertified(n),
        location: r,
        location_stack: a,
        voice_channel_type: o?.type,
        audio_subsystem: u,
        audio_layer: _,
    });
}
C.enableNativeLogger(!0);
let y = r()((e, t, n) => {
        m.default.track(T.HAw.USER_VOLUME_SETTING_UPDATED, {
            target_user_id: e,
            context: t,
            volume: n,
            media_session_id: h.A.getMediaSessionId(),
            rtc_connection_id: h.A.getRTCConnectionId(),
        });
    }, 300),
    D = {
        isNotSupported: () => !1,
        enable: (e) => Promise.resolve(!0),
        trackToggleSelfMute(e) {},
        trackToggleSelfDeaf(e) {},
    },
    { enable: b, isNotSupported: v, trackToggleSelfMute: P, trackToggleSelfDeaf: M } = (D = n(401124));
n.d(
    t,
    {},
    {
        default: {
            enable: b,
            toggleSelfMute() {
                let {
                    context: e = N.x.DEFAULT,
                    syncRemote: t = !0,
                    usedKeybind: n = !1,
                    playSoundEffect: i = !0,
                    location: r,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                return v()
                    ? Promise.resolve()
                    : (P({ usedKeybind: n, location: r }),
                        (i = i && !f.Ay.hasActiveSystemTelecomCall()),
                        p.default.getCurrentUser()?.isStaff() && C.info("Toggling self mute"),
                        f.Ay.isEnabled())
                      ? a.h.dispatch({ type: "AUDIO_TOGGLE_SELF_MUTE", context: e, syncRemote: t, playSoundEffect: i })
                      : this.enable(!0);
            },
            setSelfMute(e, t) {
                let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
                v() ||
                    ((n = n && !f.Ay.hasActiveSystemTelecomCall()),
                    p.default.getCurrentUser()?.isStaff() && C.info("Setting self mute", t),
                    a.h.dispatch({ type: "AUDIO_SET_SELF_MUTE", context: e, mute: t, playSoundEffect: n }));
            },
            setTemporarySelfMute(e) {
                v() ||
                    (p.default.getCurrentUser()?.isStaff() && C.info("Setting temporary self mute", e),
                    a.h.dispatch({ type: "AUDIO_SET_TEMPORARY_SELF_MUTE", mute: e }));
            },
            toggleSelfDeaf() {
                let {
                    context: e = N.x.DEFAULT,
                    syncRemote: t = !0,
                    usedKeybind: n = !1,
                    location: i,
                } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                v() ||
                    (M({ usedKeybind: n, location: i }),
                    a.h.dispatch({ type: "AUDIO_TOGGLE_SELF_DEAF", context: e, syncRemote: t }));
            },
            toggleLocalMute(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : N.x.DEFAULT;
                v() || a.h.dispatch({ type: "AUDIO_TOGGLE_LOCAL_MUTE", context: t, userId: e });
            },
            toggleLocalSoundboardMute(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : N.x.DEFAULT;
                a.h.dispatch({ type: "AUDIO_TOGGLE_LOCAL_SOUNDBOARD_MUTE", context: t, userId: e });
            },
            setDisableLocalVideo(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : N.x.DEFAULT,
                    i = !(arguments.length > 3) || void 0 === arguments[3] || arguments[3],
                    r = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                v() ||
                    a.h.dispatch({
                        type: "AUDIO_SET_LOCAL_VIDEO_DISABLED",
                        context: n,
                        userId: e,
                        videoToggleState: t,
                        persist: i,
                        isAutomatic: r,
                    });
            },
            setLocalVolume(e, t) {
                let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : N.x.DEFAULT,
                    i = (0, c.z)(t, n);
                (a.h.dispatch({ type: "AUDIO_SET_LOCAL_VOLUME", context: n, userId: e, volume: i }), y(e, n, i));
            },
            setSpatialAudioOverrides(e, t) {
                a.h.dispatch({ type: "AUDIO_SET_SPATIAL_AUDIO_OVERRIDES", overrides: e, source: t });
            },
            setSpatialAudioEnabled(e) {
                a.h.dispatch({ type: "AUDIO_SET_SPATIAL_AUDIO_ENABLED", enabled: e });
            },
            setSpatialAudio(e, t) {
                if (v()) return;
                let n = d.A.isSpatialAudioEnabled();
                ((0, u.A)("spatial_audio_enabled", e, n, t), this.setSpatialAudioEnabled(e));
            },
            setLocalPan(e, t, n) {
                let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : N.x.DEFAULT;
                a.h.dispatch({ type: "AUDIO_SET_LOCAL_PAN", context: i, userId: e, left: t, right: n });
            },
            setMode(e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : N.x.DEFAULT,
                    { analyticsLocations: i } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                if (v()) return;
                let r = e !== f.Ay.getMode(),
                    s = f.Ay.getModeOptions(n);
                if ((a.h.dispatch({ type: "AUDIO_SET_MODE", context: n, mode: e, options: { ...s, ...t } }), r)) {
                    let t = f.Ay.getMediaEngine().getAudioSubsystem(),
                        n = f.Ay.getMediaEngine().getAudioLayer(),
                        r = I.Ay.getVoiceChannelId(),
                        a = null != r ? A.A.getChannel(r) : null,
                        s = R();
                    m.default.track(T.HAw.VOICE_ACTIVATION_MODE_CHANGED, {
                        mode: e,
                        location_stack: i,
                        voice_channel_type: a?.type,
                        input_device_name: s?.name ?? "",
                        input_device_hardware_id: (0, l.A)(s?.hardwareId),
                        audio_subsystem: t,
                        audio_layer: n,
                    });
                } else if (e === T.TBI.VOICE_ACTIVITY && s !== t) {
                    let e = f.Ay.getMediaEngine().getAudioSubsystem(),
                        n = f.Ay.getMediaEngine().getAudioLayer(),
                        r = I.Ay.getVoiceChannelId(),
                        a = null != r ? A.A.getChannel(r) : null,
                        o = R();
                    m.default.track(T.HAw.VOICE_ACTIVITY_THRESHOLD_CHANGED, {
                        location_stack: i,
                        voice_channel_type: a?.type,
                        input_device_name: o?.name ?? "",
                        input_device_hardware_id: (0, l.A)(o?.hardwareId),
                        audio_subsystem: e,
                        audio_layer: n,
                        old_threshold: s.threshold,
                        new_threshold: t.threshold,
                        old_auto_threshold: s.autoThreshold,
                        new_auto_threshold: t.autoThreshold,
                    });
                }
            },
            setBypassSystemInputProcessing(e, t) {
                v() ||
                    a.h.dispatch({ type: "AUDIO_SET_BYPASS_SYSTEM_INPUT_PROCESSING", bypassEnabled: e, location: t });
            },
            setInputVolume(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (v()) return;
                a.h.dispatch({ type: "AUDIO_SET_INPUT_VOLUME", volume: e });
                let n = I.Ay.getVoiceChannelId(),
                    i = null != n ? A.A.getChannel(n) : null;
                m.default.track(T.HAw.MEDIA_INPUT_VOLUME_CHANGED, {
                    volume: e,
                    location_stack: t,
                    voice_channel_type: i?.type,
                });
            },
            setOutputVolume(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (v()) return;
                a.h.dispatch({ type: "AUDIO_SET_OUTPUT_VOLUME", volume: e });
                let n = I.Ay.getVoiceChannelId(),
                    i = null != n ? A.A.getChannel(n) : null;
                m.default.track(T.HAw.MEDIA_OUTPUT_VOLUME_CHANGED, {
                    volume: e,
                    location_stack: t,
                    voice_channel_type: i?.type,
                });
            },
            setInputDevice(e) {
                let { location: t, analyticsLocations: n } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (v()) return;
                let i = f.Ay.getInputDeviceId();
                ((null != t || null != n) &&
                    L(f.Ay.getInputDevices(), i, e, "Audio Input", { location: t, analyticsLocations: n }),
                    a.h.dispatch({ type: "AUDIO_SET_INPUT_DEVICE", id: e, oldId: i }),
                    O());
            },
            setOutputDevice(e) {
                let { location: t, analyticsLocations: n } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (v()) return;
                let i = f.Ay.getOutputDeviceId();
                ((null != t || null != n) &&
                    L(f.Ay.getOutputDevices(), i, e, "Audio Output", { location: t, analyticsLocations: n }),
                    a.h.dispatch({ type: "AUDIO_SET_OUTPUT_DEVICE", id: e, oldId: i }),
                    O());
            },
            setVideoDevice(e) {
                let { location: t, analyticsLocations: n } =
                    arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                if (v()) return;
                let i = f.Ay.getVideoDeviceId();
                ((null != t || null != n) &&
                    L(f.Ay.getVideoDevices(), i, e, "Video", { location: t, analyticsLocations: n }),
                    a.h.dispatch({ type: "MEDIA_ENGINE_SET_VIDEO_DEVICE", id: e, oldId: i }));
            },
            setActiveInputProfile(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                v() ||
                    ((0, u.A)("active_input_profile", e, f.Ay.getActiveInputProfile() ?? void 0, t),
                    a.h.dispatch({ type: "AUDIO_SET_ACTIVE_INPUT_PROFILE", inputProfile: e }));
            },
            setEchoCancellation(e, t) {
                v() || a.h.dispatch({ type: "AUDIO_SET_ECHO_CANCELLATION", enabled: e, location: t });
            },
            setSidechainCompression(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                v() ||
                    ((0, u.A)("stream_attenuation_enabled", e, f.Ay.getSidechainCompression(), t),
                    a.h.dispatch({ type: "AUDIO_SET_SIDECHAIN_COMPRESSION", enabled: e }));
            },
            setSidechainCompressionStrength(e) {
                let { analyticsLocations: t } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                v() ||
                    ((0, u.A)("stream_attenuation_strength", e, f.Ay.getSidechainCompressionStrength(), t),
                    a.h.dispatch({ type: "AUDIO_SET_SIDECHAIN_COMPRESSION_STRENGTH", strength: e }));
            },
            setLoopback(e, t) {
                v() || a.h.dispatch({ type: "AUDIO_SET_LOOPBACK", loopbackReason: e, enabled: t });
            },
            setNoiseSuppression(e, t) {
                v() || a.h.dispatch({ type: "AUDIO_SET_NOISE_SUPPRESSION", enabled: e, location: t });
            },
            setNoiseCancellation(e, t) {
                v() ||
                    (a.h.dispatch({ type: "AUDIO_SET_NOISE_CANCELLATION", enabled: e, location: t }),
                    a.h.dispatch({ type: "AUDIO_SET_NOISE_SUPPRESSION", enabled: !e, location: t }));
            },
            setAutomaticGainControl(e, t) {
                v() || a.h.dispatch({ type: "AUDIO_SET_AUTOMATIC_GAIN_CONTROL", enabled: e, location: t });
            },
            setAttenuation(e, t, n) {
                if (!v()) {
                    let i, r, s;
                    ((i = f.Ay.getAttenuation()),
                        (r = f.Ay.getAttenuateWhileSpeakingSelf()),
                        (s = f.Ay.getAttenuateWhileSpeakingOthers()),
                        i !== e
                            ? (0, u.A)("global_attenuation_strength", e, i)
                            : r !== t
                              ? (0, u.A)("global_attenuation_for_self_speak_enabled", t, r)
                              : s !== n && (0, u.A)("global_attenuation_for_other_speak_enabled", n, s),
                        a.h.dispatch({
                            type: "AUDIO_SET_ATTENUATION",
                            attenuation: e,
                            attenuateWhileSpeakingSelf: t,
                            attenuateWhileSpeakingOthers: n,
                        }));
                }
            },
            setQoS(e) {
                v() ||
                    ((0, u.A)("quality_of_service_packets_enabled", e, f.Ay.getQoS()),
                    a.h.dispatch({ type: "AUDIO_SET_QOS", enabled: e }));
            },
            reset() {
                v() || a.h.dispatch({ type: "AUDIO_RESET" });
            },
            setSilenceWarning(e) {
                v() ||
                    ((0, u.A)("silence_warning_enabled", e, f.Ay.getEnableSilenceWarning()),
                    a.h.dispatch({ type: "AUDIO_SET_DISPLAY_SILENCE_WARNING", enabled: e }));
            },
            async setDebugLogging(e) {
                v() ||
                    (await (0, u.A)("debug_logging_enabled", e, f.Ay.getDebugLogging()),
                    a.h.dispatch({ type: "AUDIO_SET_DEBUG_LOGGING", enabled: e }));
            },
            setVideoHook(e) {
                v() ||
                    ((0, u.A)("video_hook_enabled", e, f.Ay.getVideoHook()),
                    a.h.dispatch({ type: "MEDIA_ENGINE_SET_VIDEO_HOOK", enabled: e }));
            },
            setExperimentalSoundshare(e) {
                v() ||
                    ((0, u.A)("experimental_soundshare_enabled", e, f.Ay.getExperimentalSoundshare()),
                    a.h.dispatch({ type: "MEDIA_ENGINE_SET_EXPERIMENTAL_SOUNDSHARE", enabled: e }));
            },
            setUseSystemScreensharePicker(e) {
                v() ||
                    ((0, u.A)("system_screenshare_picker_enabled", e, f.Ay.getUseSystemScreensharePicker()),
                    a.h.dispatch({ type: "MEDIA_ENGINE_SET_USE_SYSTEM_SCREENSHARE_PICKER", enabled: e }));
            },
            async setAudioSubsystem(e) {
                v() ||
                    (await (0, u.A)("audio_subsystem", e, f.Ay.getAudioSubsystem()),
                    a.h.dispatch({ type: "AUDIO_SET_SUBSYSTEM", subsystem: e }));
            },
            setVideoEnabled(e) {
                (e && (0, _.PX)(), a.h.dispatch({ type: "MEDIA_ENGINE_SET_VIDEO_ENABLED", enabled: e }));
            },
            setGoLiveSource(e) {
                (e?.qualityOptions != null &&
                    (0, g.K2)(
                        e.qualityOptions.preset,
                        e.qualityOptions.resolution,
                        e.qualityOptions.frameRate,
                        e.desktopSettings?.sound,
                    ),
                    a.h.dispatch({ type: "MEDIA_ENGINE_SET_GO_LIVE_SOURCE", settings: e }));
            },
            setAecDump(e) {
                v() ||
                    ((0, u.A)("diagnostic_audio_recording_enabled", e, f.Ay.getAecDump()),
                    a.h.dispatch({ type: "MEDIA_ENGINE_SET_AEC_DUMP", enabled: e }));
            },
            interact() {
                v() || a.h.dispatch({ type: "MEDIA_ENGINE_INTERACTION_REQUIRED", required: !1 });
            },
            setEnableHardwareMuteNotice(e) {
                v() || a.h.dispatch({ type: "MEDIA_ENGINE_SET_ENABLE_HARDWARE_MUTE_NOTICE", enabled: e });
            },
            setKrispSuppressionLevel(e) {
                v() || a.h.dispatch({ type: "AUDIO_SET_KRISP_SUPPRESSION_LEVEL", level: e });
            },
            setKrispModelOverride(e) {
                !v() &&
                    (a.h.dispatch({ type: "AUDIO_SET_KRISP_MODEL_OVERRIDE", model: e }),
                    f.Ay.getNoiseCancellation() && (this.setNoiseCancellation(!1), this.setNoiseCancellation(!0)));
            },
            setNoiseCancellationEnableStats(e) {
                v() || a.h.dispatch({ type: "AUDIO_SET_NOISE_CANCELLATION_ENABLE_STATS", enabled: e });
            },
            setOpenH264Enabled(e) {
                v() || a.h.dispatch({ type: "MEDIA_ENGINE_SET_OPENH264_ENABLED", enabled: e });
            },
            resetMediaEngineSettings: (e) => a.h.dispatch({ type: "MEDIA_ENGINE_RESET_SETTINGS", overrides: e }),
        },
    },
);
