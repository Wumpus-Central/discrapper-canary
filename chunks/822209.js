n.d(t, { A: () => et });
var i = n(73153),
    r = n(439372),
    a = n(626584),
    s = n(616356),
    l = n(309010),
    o = n(977997),
    d = n(487329),
    c = n(435558),
    u = n.n(c),
    _ = n(166929),
    E = n(590087),
    A = n(973522),
    f = n(652896),
    h = n(624694),
    I = n(747016),
    p = n(967347),
    m = n(929921),
    g = n(734057),
    T = n(988468),
    S = n(495867),
    N = n(873985),
    C = n(753181),
    O = n(129230),
    R = n(353835),
    L = n(321034),
    y = n(652215),
    D = n(731854);
function b(e) {
    let t = h.A.getConnectionStats(e);
    return null == t ? null : (t.stats.rtp.outbound.find((e) => "video" === e.type) ?? null);
}
function v(e, t) {
    if (null == t) return null;
    let n = h.A.getConnectionStats(e);
    if (null == n) return null;
    let i = n.stats.rtp.inbound[t];
    return null == i ? null : (i.find((e) => "video" === e.type) ?? null);
}
function P(e, t, n) {
    return e ? b(t) : v(t, n);
}
var M = n(161518),
    U = n(927813),
    w = n(601900);
let G = 10 * U.A.Millis.SECOND;
var x = n(46653);
let k = 10 * U.A.Millis.SECOND;
function F() {
    return E.X.isIncomingVideoEnabled() && performance.now() - E.X.lastIncomingVideoEnabledChangeTime() > k;
}
function B(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 15,
        i = h.A.getAccumulatedPerformanceStats(e, t, "short"),
        r = h.A.getAccumulatedPerformanceStats(e, t, "long");
    return null == i || null == r || i.numDatapoints < n || r.numDatapoints < n ? null : { short: i, long: r };
}
function V() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
    return e <= 5 ? 3 : e <= 15 ? 8 : e <= 30 ? 15 : 30;
}
let H = 20 * U.A.Millis.SECOND;
var j = n(723702);
let W = BigInt(-3821);
var Y = n(403362),
    K = n(628983),
    $ = n(650338);
let X = 20 * U.A.Millis.SECOND;
var z = n(877717);
n(321073);
var q = n(803301);
let Q = {
        [d.iy.NO_AUDIO_INPUT_DETECTED]: {
            getActiveErrors: (e) => {
                let { voiceChannelId: t, voiceState: n } = e,
                    i = g.A.getChannel(t),
                    r = i?.isGuildStageVoice() && n?.suppress,
                    a = S.A.getMediaSessionId();
                if (
                    null != i &&
                    null != a &&
                    !T.Ay.getInputDetectedThisConnection() &&
                    S.A.getState() === y.S7L.RTC_CONNECTED &&
                    T.Ay.getSettings().mode === y.TBI.VOICE_ACTIVITY &&
                    T.Ay.getSettings().silenceWarning &&
                    !1 === T.Ay.getInputDetected() &&
                    !r &&
                    !T.Ay.isSelfMute()
                )
                    return [{ type: d.iy.NO_AUDIO_INPUT_DETECTED, ...(0, w.jY)() }];
            },
            makeErrorContextKey: (e) => `${e.mediaSessionId}:${e.audioInputDeviceName}`,
        },
        [d.iy.NO_INPUT_DEVICES]: {
            getActiveErrors: (e) => {
                let { voiceChannelId: t, voiceState: n } = e,
                    i = g.A.getChannel(t),
                    r = i?.isGuildStageVoice() && n?.suppress,
                    a = 0 === Object.keys(T.Ay.getInputDevices()).length,
                    s = S.A.getMediaSessionId();
                if (a && null != i && null != s && !r) return [{ type: d.iy.NO_INPUT_DEVICES, ...(0, w.jY)() }];
            },
            makeErrorContextKey: (e) => `${e.mediaSessionId}`,
        },
        [d.iy.STREAM_VIEW_LOW_FPS]: {
            getActiveErrors: () =>
                F()
                    ? s.A.getAllActiveStreams().reduce((e, t) => {
                          let n = C.A.getRTCConnection((0, f._z)(t))?.getMediaEngineConnectionId();
                          if (null == n || t.ownerId === x.default.getId() || t.state === y.XYD.PAUSED) return e;
                          let i = B(n, t.ownerId);
                          if (null == i) return e;
                          let r = K.A.getParticipant(t.channelId, (0, f._z)(t));
                          if (null == r) return e;
                          let a = (0, $.wz)(r);
                          return (
                              null == a ||
                                  ((i.short.frameRate < V(a.maxFrameRate) || i.long.frameRate < V(a.maxFrameRate)) &&
                                      e.push({ type: d.iy.STREAM_VIEW_LOW_FPS, ...(0, w.id)((0, f._z)(t)) })),
                              e
                          );
                      }, [])
                    : null,
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_VIEW_HIGH_PACKET_LOSS]: {
            getActiveErrors: () =>
                F()
                    ? s.A.getAllActiveStreams().reduce((e, t) => {
                          let n = C.A.getRTCConnection((0, f._z)(t))?.getMediaEngineConnectionId();
                          if (null == n || t.ownerId === x.default.getId()) return e;
                          let i = B(n, t.ownerId);
                          return (
                              null == i ||
                                  ((100 * i.short.packetLossRate > 10 || 100 * i.long.packetLossRate > 10) &&
                                      e.push({ type: d.iy.STREAM_VIEW_HIGH_PACKET_LOSS, ...(0, w.id)((0, f._z)(t)) })),
                              e
                          );
                      }, [])
                    : null,
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_SEND_HIGH_PACKET_LOSS]: {
            getActiveErrors: () => {
                let e = s.A.getCurrentUserActiveStream();
                if (null == e || 0 === s.A.getViewerIds(e).length) return null;
                let t = C.A.getRTCConnection((0, f._z)(e))?.getMediaEngineConnectionId();
                if (null == t) return null;
                let n = B(t, e.ownerId);
                return null == n
                    ? null
                    : 100 * n.short.packetLossRate > 10 || 100 * n.long.packetLossRate > 10
                      ? [{ type: d.iy.STREAM_SEND_HIGH_PACKET_LOSS, ...(0, w.id)((0, f._z)(e)) }]
                      : void 0;
            },
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_SEND_LOW_FPS]: {
            getActiveErrors: () => {
                let e = s.A.getCurrentUserActiveStream();
                if (null == e || e.state === y.XYD.PAUSED || 0 === s.A.getViewerIds(e).length) return null;
                let t = (0, f._z)(e),
                    n = C.A.getRTCConnection(t);
                if (null == n) return null;
                let i = n.getMediaEngineConnectionId();
                if (null == i) return null;
                let r = C.A.getLastNonZeroRemoteVideoSinkWantsTime(t);
                if ((null != r && performance.now() - r < X) || !n.hasActiveRemoteWants()) return null;
                let a = K.A.getParticipant(e.channelId, (0, f._z)(e));
                if (null == a) return null;
                let l = B(i, e.ownerId);
                if (null == l) return null;
                let o = (0, $.wz)(a);
                return null == o
                    ? null
                    : l.short.frameRate < V(o.maxFrameRate) || l.long.frameRate < V(o.maxFrameRate)
                      ? [{ type: d.iy.STREAM_SEND_LOW_FPS, ...(0, w.id)((0, f._z)(e)) }]
                      : null;
            },
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_BAD_NETWORK_QUALITY]: {
            getActiveErrors: () =>
                C.A.getAllActiveStreamKeys()
                    .map((e) =>
                        C.A.getQuality(e) === y.bFR.BAD
                            ? { type: d.iy.STREAM_BAD_NETWORK_QUALITY, ...(0, w.id)(e) }
                            : null,
                    )
                    .filter(Y.Vq),
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_SOUNDSHARE_FAILED]: {
            getActiveErrors: () => {
                let e = s.A.getCurrentUserActiveStream();
                return null != e && null != z.A.getHookError(y.LU7.SOUND)
                    ? [{ type: d.iy.STREAM_SOUNDSHARE_FAILED, ...(0, w.id)((0, f._z)(e)) }]
                    : void 0;
            },
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_FAILED_TO_START]: {
            getActiveErrors: (e) => {
                let { activeStreams: t } = e;
                return t
                    .filter((e) => e.state === y.XYD.FAILED && null == e.errorCode)
                    .map((e) => ({ type: d.iy.STREAM_FAILED_TO_START, ...(0, w.id)((0, f._z)(e)) }));
            },
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.STREAM_RECONNECTING]: {
            getActiveErrors: (e) => {
                let { activeStreams: t } = e;
                return t
                    .filter((e) => e.state === y.XYD.RECONNECTING)
                    .map((e) => ({ type: d.iy.STREAM_RECONNECTING, ...(0, w.id)((0, f._z)(e)) }));
            },
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.SCREENSHARE_OS_ERROR]: {
            getActiveErrors: (e) => {
                let { activeStreams: t } = e;
                return t
                    .filter((e) => null != e.errorCode)
                    .map((e) => {
                        var t;
                        return {
                            type: d.iy.SCREENSHARE_OS_ERROR,
                            errorMessage:
                                ((t = e.errorCode),
                                (0, j.cX)() && t === W ? `${t} - your Mac may be low on disk space` : t.toString()),
                            ...(0, w.id)((0, f._z)(e)),
                        };
                    });
            },
            makeErrorContextKey: (e) => `${e.streamKey}:${e.mediaSessionId}`,
        },
        [d.iy.AUDIO_CAPTURE_SAMPLE_RATE_MISMATCH]: {
            getActiveErrors: () => {
                if (
                    (S.A.getRTCConnection()?.getDurationSeconds() ?? 0) < 30 ||
                    performance.now() - T.Ay.getLastAudioInputDeviceChangeTimestamp() < G
                )
                    return;
                let e =
                    h.A.getConnectionStats(
                        S.A.getRTCConnection()?.getMediaEngineConnectionId(),
                    )?.stats.rtp.outbound.find((e) => "audio" === e.type)?.sampleRateMismatchPercent ?? 0;
                if (Math.abs(e) > 30)
                    return [
                        {
                            type: d.iy.AUDIO_CAPTURE_SAMPLE_RATE_MISMATCH,
                            audioCaptureSampleRateMismatchPercent: e,
                            ...(0, w.jY)(),
                        },
                    ];
            },
            makeErrorContextKey: (e) => `${e.mediaSessionId}:${e.audioInputDeviceName}`,
        },
        [d.iy.VIDEO_STREAM_SENDER_READY_TIMEOUT]: {
            getActiveErrors: () =>
                Object.values(q.A.getTimedoutVideos())
                    .filter((e) => {
                        let { userId: t, videoStreamId: n } = e;
                        return x.default.getId() === t && null != n;
                    })
                    .map((e) => ({ type: d.iy.VIDEO_STREAM_SENDER_READY_TIMEOUT, ...e })),
            makeErrorContextKey: (e) => `${e.mediaContext}:${e.userId}`,
        },
        [d.iy.VIDEO_STREAM_RECEIVER_READY_TIMEOUT]: {
            getActiveErrors: () =>
                Object.values(q.A.getTimedoutVideos())
                    .filter((e) => {
                        let { userId: t, videoStreamId: n } = e;
                        return x.default.getId() !== t && null != n;
                    })
                    .map((e) => ({ type: d.iy.VIDEO_STREAM_RECEIVER_READY_TIMEOUT, ...e })),
            makeErrorContextKey: (e) => `${e.mediaContext}:${e.userId}`,
        },
        [d.iy.VIDEO_STREAM_SENDER_READY_TIMEOUT_NO_STREAM]: {
            getActiveErrors: () =>
                Object.values(q.A.getTimedoutVideos())
                    .filter((e) => {
                        let { userId: t, videoStreamId: n } = e;
                        return x.default.getId() === t && null == n;
                    })
                    .map((e) => ({ type: d.iy.VIDEO_STREAM_SENDER_READY_TIMEOUT_NO_STREAM, ...e })),
            makeErrorContextKey: (e) => `${e.mediaContext}:${e.userId}`,
        },
        [d.iy.VIDEO_STREAM_RECEIVER_READY_TIMEOUT_NO_STREAM]: {
            getActiveErrors: () =>
                Object.values(q.A.getTimedoutVideos())
                    .filter((e) => {
                        let { userId: t, videoStreamId: n } = e;
                        return x.default.getId() !== t && null == n;
                    })
                    .map((e) => ({ type: d.iy.VIDEO_STREAM_RECEIVER_READY_TIMEOUT_NO_STREAM, ...e })),
            makeErrorContextKey: (e) => `${e.mediaContext}:${e.userId}`,
        },
        [d.iy.CAMERA_SEND_LOW_FPS]: {
            getActiveErrors: () => {
                let e = S.A.getRTCConnection();
                if (null == e) return null;
                let t = e.getMediaEngineConnectionId();
                if (null == t || !T.Ay.isVideoEnabled()) return null;
                let n = S.A.getLastNonZeroRemoteVideoSinkWantsTime();
                if ((null != n && performance.now() - n < H) || !e.hasActiveRemoteWants()) return null;
                let i = B(t, x.default.getId());
                return null == i
                    ? null
                    : i.short.frameRate < 10 || i.long.frameRate < 10
                      ? [{ type: d.iy.CAMERA_SEND_LOW_FPS, userId: x.default.getId(), ...(0, w.jY)() }]
                      : void 0;
            },
            makeErrorContextKey: (e) => `${e.mediaSessionId}`,
        },
    },
    J = new a.A("AVErrorManager");
function Z(e, t) {
    let n = new Set();
    for (let i of e) t.has(i) || n.add(i);
    return n;
}
class ee extends r.A {
    actions = {
        MEDIA_ENGINE_SET_AUDIO_ENABLED: this.updateActiveErrors,
        AUDIO_INPUT_DETECTED: this.updateActiveErrors,
        AUDIO_SET_DISPLAY_SILENCE_WARNING: this.updateActiveErrors,
        CERTIFIED_DEVICES_SET: this.updateActiveErrors,
        AUDIO_SET_INPUT_DEVICE: this.updateActiveErrors,
        AUDIO_SET_OUTPUT_DEVICE: this.updateActiveErrors,
        MEDIA_ENGINE_DEVICES: this.updateActiveErrors,
        RTC_CONNECTION_STATE: this.updateActiveErrors,
        VOICE_STATE_UPDATES: this.updateActiveErrors,
        MEDIA_ENGINE_SET_GO_LIVE_SOURCE: this.updateActiveErrors,
        MEDIA_ENGINE_SOUNDSHARE_FAILED: this.updateActiveErrors,
        MEDIA_ENGINE_NOISE_CANCELLATION_ERROR: this.updateActiveErrors,
        MEDIA_ENGINE_VOICE_ACTIVITY_DETECTION_ERROR: this.updateActiveErrors,
        MEDIA_ENGINE_VIDEO_FILTER_ERROR: this.updateActiveErrors,
        MEDIA_ENGINE_VIDEO_STATE_CHANGED: this.updateActiveErrors,
        NATIVE_SCREEN_SHARE_PICKER_UPDATE: this.updateActiveErrors,
        NATIVE_SCREEN_SHARE_PICKER_ERROR: this.updateActiveErrors,
        MEDIA_SESSION_JOINED: this.updateActiveErrors,
        RTC_CONNECTION_UPDATE_ID: this.updateActiveErrors,
        RTC_CONNECTION_VIDEO: this.updateActiveErrors,
        RTC_CONNECTION_REMOTE_VIDEO_SINK_WANTS: this.updateActiveErrors,
        VIDEO_STREAM_READY_TIMEOUT: this.updateActiveErrors,
        CLEAR_VIDEO_STREAM_READY_TIMEOUT: this.updateActiveErrors,
        REPORT_AV_ERROR: this.handleReportAVError,
        STREAM_CLOSE: this.updateActiveErrors,
    };
    updateActiveErrors() {
        if (__OVERLAY__) return;
        let e = l.Ay.getVoiceChannelId() ?? null,
            t = null != e ? (o.A.getVoiceStateForChannel(e) ?? null) : null,
            n = s.A.getAllActiveStreams(),
            r = new Map();
        for (let i of Object.values(Q)) {
            let a = i.getActiveErrors({ voiceChannelId: e, voiceState: t, activeStreams: n });
            if (null != a)
                for (let e of a)
                    r.set(
                        (function (e) {
                            let t = Q[e.type];
                            return `${e.type}:${t?.makeErrorContextKey(e)}`;
                        })(e),
                        e,
                    );
        }
        let a = M.A.getActiveErrors();
        if (!(a instanceof Map))
            return void J.error(`existingErrors is not a Map: ${a} type: ${Object.prototype.toString.call(a)}`);
        if (0 === r.size && 0 === a.size) return;
        let c = new Set(r.keys()),
            u = new Set(a.keys());
        if (c.size > u.size)
            for (let e of Z(c, u)) {
                let t = r.get(e);
                null != t && (0, d.QW)(t);
            }
        if (u.size > c.size)
            for (let e of Z(u, c)) {
                let t = a.get(e);
                if (null != t) {
                    let { type: e, ...n } = t;
                    J.info(`Error resolved: ${e} ${JSON.stringify(n)}`);
                }
            }
        i.h.dispatch({ type: "ACTIVE_AV_ERRORS_CHANGED", activeErrors: r });
    }
    handleReportAVError(e) {
        let { error: t, context: n } = e;
        __OVERLAY__ ||
            (function (e, t) {
                let n,
                    i,
                    r = (0, d.B1)(e),
                    a = ((i = l.Ay.getVoiceChannelId()), ("channelId" in t ? t.channelId : void 0) ?? i ?? null),
                    s = g.A.getChannel(a),
                    o = "streamKey" in t ? t.streamKey : void 0,
                    c = "mediaContext" in t ? t.mediaContext : void 0,
                    M = "underlyingError" in t ? t.underlyingError : void 0,
                    U = "errorMessage" in t ? t.errorMessage : void 0,
                    w = "mediaSessionId" in t ? t.mediaSessionId : void 0,
                    G = "rtcConnectionId" in t ? t.rtcConnectionId : void 0,
                    x = "videoCodec" in t ? t.videoCodec : void 0,
                    k = "videoEncoder" in t ? t.videoEncoder : void 0,
                    F = "videoDecoder" in t ? t.videoDecoder : void 0,
                    B = "audioCaptureSampleRateMismatchPercent" in t ? t.audioCaptureSampleRateMismatchPercent : void 0,
                    V = "audioInputDeviceName" in t ? t.audioInputDeviceName : void 0,
                    H = "audioOutputDeviceName" in t ? t.audioOutputDeviceName : void 0,
                    j = "audioInputDeviceHardwareId" in t ? t.audioInputDeviceHardwareId : null,
                    W = "audioOutputDeviceHardwareId" in t ? t.audioOutputDeviceHardwareId : null,
                    Y = "videoDeviceName" in t ? t.videoDeviceName : void 0,
                    K = "userId" in t ? t.userId : void 0,
                    $ = "voiceProcessingErrorDetails" in t ? t.voiceProcessingErrorDetails : void 0,
                    X = null != o ? (0, f.Iy)(o) : null,
                    z = null != o ? C.A.getRTCConnection(o) : null,
                    q = null != o ? z : S.A.getRTCConnection(),
                    Q = null != o ? z?.analyticsContext?.streamApplication : null,
                    { resolution: J, fps: Z } = m.A.getState(),
                    { gameName: ee, gameId: et, exe: en, distributor: ei } = (0, A.wH)(Q),
                    er = r.isErrorOutbound,
                    ea = c ?? D.x.DEFAULT,
                    es = null != X ? X.ownerId : K,
                    el = null != z ? z?.getVoiceParticipantType() : er ? "sender" : "receiver",
                    eo = q?.getMediaEngineConnectionId() ?? null;
                ((n =
                    null != o && null != X
                        ? er
                            ? q?.getOutboundStats()?.find((e) => 100 === e.quality)
                            : q?.getInboundStats(X.ownerId)
                        : er
                          ? (u().maxBy(q?.getOutboundStats() ?? [], (e) => e.num_frames) ?? null)
                          : null != es
                            ? q?.getInboundStats(es)
                            : null),
                    (0, p.w)().then((t) => {
                        let i = T.Ay.getInputDevices()[T.Ay.getInputDeviceId()],
                            l = T.Ay.getOutputDevices()[T.Ay.getOutputDeviceId()],
                            o = {
                                error_name: e.valueOf(),
                                error_code: r.errorCode,
                                error_severity: r.severity,
                                error_category: r.category,
                                underlying_error: M ?? null,
                                error_message: U ?? null,
                                guild_id: s?.guild_id ?? null,
                                channel_id: a ?? null,
                                channel_type: s?.type ?? null,
                                rtc_connection_id: G ?? null,
                                media_session_id: w ?? S.A.getMediaSessionId() ?? null,
                                parent_media_session_id: z?.parentMediaSessionId ?? null,
                                context: c ?? null,
                                voice_backend_version: S.A.getRTCConnection()?.getVoiceVersion() ?? null,
                                rtc_worker_backend_version: S.A.getRTCConnection()?.getRtcWorkerVersion() ?? null,
                                guild_region: N.A.getRegion(S.A.getHostname()) ?? null,
                                hostname: S.A.getHostname() ?? null,
                                duration: q?.getDurationSeconds() ?? null,
                                participant_type: el ?? null,
                                num_frames: n?.num_frames ?? 0,
                                num_packets: n?.num_packets ?? 0,
                                num_bytes: n?.num_bytes ?? 0,
                                num_packets_lost: P(er, eo, es)?.packetsLost ?? 0,
                                video_codec: x ?? (0, _.aV)(P(er, eo, es)?.codec.name) ?? null,
                                video_encoder: k ?? (0, _.kZ)(b(eo)?.encoderImplementationName) ?? null,
                                video_decoder: F ?? (0, _.s7)(v(eo, es)?.decoderImplementationName) ?? null,
                                audio_capture_sample_rate_mismatch_percent: B ?? null,
                                audio_capture_processing_sample_rate:
                                    h.A.getConnectionStats(eo)?.stats.rtp.outbound.find((e) => "audio" === e.type)
                                        ?.currentSampleRate ?? null,
                                voice_processing_process_time_us: $?.processTimeUs ?? null,
                                voice_processing_frame_count: $?.frameCount ?? null,
                                voice_processing_sample_rate: $?.sampleRate ?? null,
                                voice_processing_setup_count: $?.setupCount ?? null,
                                incoming_video_stopped_for_occlusion: !E.X.isIncomingVideoEnabled(),
                                bitrate: P(er, eo, es)?.bitrate ?? null,
                                target_bitrate: er ? (b(eo)?.bitrateTarget ?? null) : null,
                                fps:
                                    (er ? (b(ea)?.frameRateEncode ?? null) : (v(ea, es)?.frameRateDecode ?? null)) ??
                                    null,
                                target_fps: ea === D.x.STREAM && er ? Z : null,
                                sender_user_id: X?.ownerId ?? null,
                                stream_region: z?.getRegion() ?? null,
                                stream_source_type: er ? (z?.analyticsContext?.streamSourceType ?? null) : null,
                                num_stream_viewers: z?.analyticsContext?.numViewers ?? null,
                                video_input_resolution_height: er ? (J ?? null) : null,
                                video_input_frame_rate: er ? (Z ?? null) : null,
                                screenshare_capture_method: (function (e) {
                                    let t = h.A.getConnectionStats(e),
                                        n = h.A.getLastConnectionStats(e);
                                    if (null == t || null == n) return null;
                                    let i = {};
                                    for (let e of [
                                        "videohookFrames",
                                        "hybridDxgiFrames",
                                        "hybridGdiFrames",
                                        "hybridVideohookFrames",
                                        "hybridGraphicsCaptureFrames",
                                        "hybridGdiBitBltFrames",
                                        "hybridGdiPrintWindowFrames",
                                        "quartzFrames",
                                        "screenCaptureKitFrames",
                                    ]) {
                                        let r = n.stats.screenshare?.[e] ?? 0,
                                            a = t.stats.screenshare?.[e] ?? 0;
                                        i[e] = a - r;
                                    }
                                    let r = -1,
                                        a = null;
                                    for (let [e, t] of Object.entries(i)) t > r && ((r = t), (a = e));
                                    return r > 0 ? a : null;
                                })(eo),
                                share_application_name: ee ?? null,
                                share_application_id: et ?? null,
                                share_application_executable: en ?? null,
                                share_application_distributor: ei ?? null,
                                cpu_brand: t?.cpu_brand ?? null,
                                cpu_vendor: t?.cpu_vendor ?? null,
                                cpu_memory: t?.cpu_memory ?? null,
                                gpu_brand: t?.gpu_brand ?? null,
                                gpu_count: t?.gpu_count ?? null,
                                gpu_memory: t?.gpu_memory ?? null,
                                gpu_device_vendor_id: t?.gpu_device_vendor_id ?? null,
                                gpu_device_device_id: t?.gpu_device_device_id ?? null,
                                gpu_device_sub_sys_id: t?.gpu_device_sub_sys_id ?? null,
                                gpu_device_revision: t?.gpu_device_revision ?? null,
                                gpu_driver_version: t?.gpu_driver_version ?? null,
                                cpu_usage: L.A.getCurrentCPUUsagePercent() ?? null,
                                memory_usage: L.A.getCurrentMemoryUsageKB() ?? null,
                                outbound_bitrate_estimate:
                                    h.A.getConnectionStats(eo)?.stats.transport.outboundBitrateEstimate ?? null,
                                inbound_bitrate_estimate:
                                    h.A.getConnectionStats(eo)?.stats.transport.inboundBitrateEstimate ?? null,
                                hardware_enabled: T.Ay.getHardwareEncoding(),
                                audio_input_device_name: V ?? i?.name,
                                audio_input_device_hardware_id: (0, I.A)(null != V ? j : i?.hardwareId),
                                audio_output_device_name: H ?? l?.name,
                                audio_output_device_hardware_id: (0, I.A)(null != H ? W : l?.hardwareId),
                                video_device_name: Y ?? T.Ay.getVideoDevices()[T.Ay.getVideoDeviceId()]?.name,
                                audio_subsystem: T.Ay.getMediaEngine().getAudioSubsystem(),
                                automatic_audio_subsystem: T.Ay.getSettings().automaticAudioSubsystem,
                                audio_layer: T.Ay.getMediaEngine().getAudioLayer(),
                                audio_input_mode: T.Ay.getSettings().mode,
                                automatic_audio_input_sensitivity_enabled: T.Ay.getSettings().modeOptions.autoThreshold,
                                audio_input_sensitivity: T.Ay.getSettings().modeOptions.threshold,
                                echo_cancellation_enabled: T.Ay.getEchoCancellation(),
                                noise_suppression_enabled: T.Ay.getNoiseSuppression(),
                                noise_cancellation_enabled: T.Ay.getNoiseCancellation(),
                                automatic_gain_control_enabled: T.Ay.getAutomaticGainControl(),
                                sidechain_compression_enabled: T.Ay.getSidechainCompression(),
                                input_volume: T.Ay.getInputVolume(),
                                output_volume: T.Ay.getOutputVolume(),
                                audio_input_device_count: Object.keys(T.Ay.getInputDevices()).length,
                                audio_output_device_count: Object.keys(T.Ay.getOutputDevices()).length,
                                app_hardware_acceleration_enabled: R.A.getAppHardwareAccelerationEnabled(),
                                input_device_os_muted: T.Ay.getInputDeviceOSMuted() ?? null,
                                input_device_os_volume: T.Ay.getInputDeviceOSVolume() ?? null,
                            };
                        O.default.track(y.HAw.AV_ERROR_REPORTED, o);
                    }));
            })(t, n);
    }
}
let et = new ee();
