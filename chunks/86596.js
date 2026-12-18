let i;
n.d(t, { A: () => e_ });
var r = n(284009),
    a = n.n(r),
    s = n(435558),
    l = n.n(s),
    o = n(855986),
    d = n(205693),
    u = n(73153),
    c = n(787763);
n(321073);
var _ = n(499979),
    E = n(451988),
    f = n(673779),
    A = n(507821);
class h {
    _report;
    _pids;
    constructor() {
        ((this._report = {
            soundshare_attach_requested_count: 0,
            soundshare_capturing_count: 0,
            soundshare_capture_stopped_count: 0,
            soundshare_hooked_count: 0,
            soundshare_recv_connect_count: 0,
            soundshare_recv_disconnect_count: 0,
            soundshare_recv_started_count: 0,
            soundshare_recv_stopped_count: 0,
            soundshare_recv_failed_count: 0,
            soundshare_recv_format_count: 0,
            soundshare_send_announce_count: 0,
            soundshare_send_start_count: 0,
            soundshare_send_stop_count: 0,
            soundshare_malformed_trace_count: 0,
            soundshare_audio_detected_count: 0,
            soundshare_state_transition_detached_count: 0,
            soundshare_state_transition_waiting_count: 0,
            soundshare_state_transition_attached_count: 0,
            soundshare_state_transition_started_count: 0,
            soundshare_state_transition_playing_count: 0,
            soundshare_state_transition_silence_count: 0,
            soundshare_unknown_event_count: 0,
            soundshare_first_pid: 0,
            soundshare_last_pid: 0,
            soundshare_unique_pids: 0,
            soundshare_first_session: null,
            soundshare_last_session: null,
        }),
            (this._pids = new Set()));
    }
    traceEvent(e, t) {
        let n,
            i = this._report;
        (void 0 !==
        i[
            (n =
                "soundshare_state_transition" === t.type
                    ? `soundshare_state_transition_${["detached", "waiting", "attached", "started", "playing", "silence"][t.newState]}_count`
                    : `${t.type}_count`)
        ]
            ? i[n] < 32767 && i[n]++
            : i.soundshare_unknown_event_count++,
            "pid" in t &&
                (0 === i.soundshare_first_pid && (i.soundshare_first_pid = t.pid),
                (i.soundshare_last_pid = t.pid),
                this._pids.add(t.pid)),
            null != e &&
                (null == i.soundshare_first_session && (i.soundshare_first_session = e),
                (i.soundshare_last_session = e)));
    }
    restartForFragment() {
        let e = Object.keys(this._report).filter((e) => e.endsWith("_count"));
        Object.assign(this._report, Object.fromEntries(e.map((e) => [e, 0])));
    }
    getStats() {
        return { ...this._report, soundshare_unique_pids: this._pids.size };
    }
}
var I = n(419490),
    p = n(572164),
    m = n(680725),
    g = n(973522),
    T = n(945810);
let S = { dtxEnabled: !1, avSyncDisabled: !1 },
    N = (0, T.mj)({
        name: "2026-12-screen-share-dtx-av-sync",
        kind: "guild",
        defaultConfig: S,
        variations: {
            0: { dtxEnabled: !1, avSyncDisabled: !1 },
            1: { dtxEnabled: !0, avSyncDisabled: !1 },
            2: { dtxEnabled: !0, avSyncDisabled: !0 },
            3: { dtxEnabled: !1, avSyncDisabled: !0 },
        },
    });
function C(e, t) {
    return null == e ? S : N.getConfig({ guildId: e, location: t });
}
let O = (0, T.mj)({
    name: "2026-11-screen-share-dtx",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var R = n(967347),
    y = n(929921),
    L = n(616356),
    b = n(46653),
    D = n(734057),
    v = n(877717),
    P = n(24898),
    M = n(544180),
    U = n(495867),
    w = n(873985),
    G = n(129230),
    x = n(353835),
    k = n(927813),
    F = n(652215);
function B(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return null != e ? Math.round(e) : t;
}
class V {
    _statInterval;
    _isSender;
    _streamEnd;
    _targetResolution = 0;
    _targetFPS = 0;
    _streamSettingsChanged = !1;
    _lastLayout;
    _lastLayoutChanged = 0;
    _layoutChanges = 0;
    layoutPaused = !1;
    _layoutBuckets;
    _automaticQualityChanges = 0;
    constructor(e, t) {
        ((this._isSender = t), (this._statInterval = new E.IX()), (this._lastLayout = e), (this._layoutBuckets = {}));
    }
    start() {
        let { resolution: e, fps: t } = y.A.getState();
        ((this._targetResolution = e),
            (this._targetFPS = t),
            this._statInterval.start(1e3, this._sampleStats),
            (this._lastLayoutChanged = (0, _.tB)()));
    }
    stop() {
        (this._statInterval.stop(), this.pause(), (this._streamEnd = (0, _.tB)()));
    }
    pause() {
        if (this.layoutPaused || null != this._streamEnd) return;
        let e = (0, _.tB)();
        (this._incrementLayout(this._lastLayout, (e - this._lastLayoutChanged) / 1e3),
            (this._lastLayoutChanged = e),
            (this.layoutPaused = !0));
    }
    resume() {
        this.layoutPaused &&
            null == this._streamEnd &&
            ((this._lastLayoutChanged = (0, _.tB)()), (this.layoutPaused = !1));
    }
    autoQualityChange() {
        this._automaticQualityChanges += 1;
    }
    layoutChange(e) {
        if (e === this._lastLayout || null != this._streamEnd) return;
        let t = (0, _.tB)();
        (this.layoutPaused || this._incrementLayout(this._lastLayout, (t - this._lastLayoutChanged) / 1e3),
            this._layoutChanges++,
            (this._lastLayout = e),
            (this._lastLayoutChanged = t));
    }
    _incrementLayout = (e, t) => {
        (null == this._layoutBuckets[e] && (this._layoutBuckets[e] = 0), (this._layoutBuckets[e] += t));
    };
    getLayout() {
        return this._lastLayout;
    }
    restartForFragment() {
        ((this._layoutChanges = 0),
            (this._layoutBuckets = {}),
            (this._automaticQualityChanges = 0),
            (this._lastLayoutChanged = (0, _.tB)()));
    }
    getStats() {
        let e = { ...this._layoutBuckets };
        null != this._streamEnd ||
            this.layoutPaused ||
            (e[this._lastLayout] = (e[this._lastLayout] ?? 0) + ((0, _.tB)() - this._lastLayoutChanged) / 1e3);
        let t = {
            num_layout_changes: this._layoutChanges,
            duration_layout_fullscreen: B(e[F.SO9.FULL_SCREEN]),
            duration_layout_theatre: B(e[F.SO9.THEATRE]),
            duration_layout_pip: B(e[F.SO9.PIP]),
            duration_layout_popout: B(e[F.SO9.POPOUT]),
            duration_layout_portrait: B(e[F.SO9.PORTRAIT]),
            duration_layout_landscape: B(e[F.SO9.LANDSCAPE]),
            duration_layout_minimized: B(e[F.SO9.MINIMIZED]),
        };
        return this._isSender
            ? {
                  ...t,
                  target_fps: this._targetFPS,
                  target_resolution_height: this._targetResolution,
                  stream_settings_changed: this._streamSettingsChanged,
                  num_auto_quality_changes: this._automaticQualityChanges,
              }
            : t;
    }
    _sampleStats = () => {
        let { resolution: e, fps: t } = y.A.getState();
        this._streamSettingsChanged = e !== this._targetResolution || t !== this._targetFPS;
    };
}
var H = n(652896),
    j = n(965025),
    W = n(540305);
let Y = n(815706).p;
var K = n(731854);
let $ = 5 * k.A.Millis.SECOND;
class z {
    streamRegion;
    streamApplication;
    streamApplicationHistory;
    streamSourceType;
    actionContext;
    maxViewers;
    nativePickerStyleUsed;
    startTime;
    endTime;
    goLiveModalDurationMs;
    numViewers;
    analyticsLocations;
    constructor({
        streamRegion: e,
        streamApplication: t,
        streamSourceType: n,
        actionContext: i,
        numViewers: r,
        goLiveModalDurationMs: a,
        analyticsLocations: s,
    }) {
        ((this.streamRegion = e),
            (this.streamApplication = t),
            (this.streamApplicationHistory = [t]),
            (this.streamSourceType = n),
            (this.actionContext = i),
            (this.maxViewers = r),
            (this.goLiveModalDurationMs = a),
            (this.numViewers = r),
            (this.analyticsLocations = s ?? []));
    }
    setActionContext(e) {
        this.actionContext = e;
    }
    updateStreamApplication(e) {
        ((this.streamApplication = e), (this.streamApplicationHistory = [...this.streamApplicationHistory, e]));
    }
    setAnalyticsLocations(e) {
        this.analyticsLocations = e;
    }
    trackViewerCount(e) {
        ((this.maxViewers = Math.max(e, this.maxViewers)), (this.numViewers = e));
    }
    setNativePickerStyleUsed(e) {
        this.nativePickerStyleUsed = e;
    }
    trackStart() {
        this.startTime = performance.now();
    }
    trackEnd() {
        this.endTime = performance.now();
    }
    getStreamApplicationFromHistory(e) {
        return this.streamApplicationHistory[e];
    }
    getDuration() {
        if (null == this.startTime) return null;
        let e = performance.now();
        return (this.endTime ?? e) - this.startTime;
    }
}
class X extends f.A {
    analyticsContext;
    videoStreamStats;
    streamContext;
    streamKey;
    soundshareStats = new h();
    updateVideoStreamId;
    _firstFrameDelivered = !1;
    screenshareFinishedCount = 0;
    soundshareFailuresReported = {};
    errorTimer = new E.Ep();
    constructor({
        sessionId: e,
        streamKey: t,
        serverId: n,
        initialLayout: i,
        analyticsContext: r,
        parentMediaSessionId: a,
        channelId: s,
    }) {
        let o = (0, H.Iy)(t),
            { guildId: d, channelId: c } = o;
        (super({
            userId: b.default.getId(),
            sessionId: e,
            guildId: d,
            channelId: c,
            context: K.x.STREAM,
            streamServerId: n,
            streamChannelId: s,
            parentMediaSessionId: a,
            joinVoiceId: null,
        }),
            (this.streamContext = o),
            (this.streamKey = t),
            (this.videoStreamStats = new V(i, this.isOwner)),
            (this.analyticsContext = r),
            (this.updateVideoStreamId = l().debounce((e, t) => {
                let { guildId: n, channelId: i, ownerId: r } = (0, H.Iy)(this.streamKey);
                u.h.dispatch({
                    type: "RTC_CONNECTION_VIDEO",
                    guildId: n,
                    channelId: i,
                    userId: r,
                    streamId: e,
                    rtcServerId: t,
                    mediaEngineConnectionId: this.getMediaEngineConnectionId(),
                    context: K.x.STREAM,
                });
            }, 200)),
            this.videoStreamStats.start(),
            this.initializeEvents(),
            L.A.addChangeListener(this._handleDaveVoiceStatesChange));
    }
    get isOwner() {
        let { ownerId: e } = this.streamContext;
        return b.default.getId() === e;
    }
    destroy(e) {
        (this.videoStreamStats.stop(),
            this._flushFinalVideoStreamEndedEvents(e),
            this.updateVideoStreamId.cancel(),
            this.updateVideoStreamId(null, null),
            this.updateVideoStreamId.flush(),
            this.errorTimer.stop(),
            L.A.removeChangeListener(this._handleDaveVoiceStatesChange),
            super.destroy());
    }
    _getDaveVoiceStateUserIds() {
        return [this.userId, this.streamContext.ownerId, ...L.A.getViewerIds(this.streamKey).map((e) => e)];
    }
    _measuresDaveKeyHolderDisplay() {
        return !1;
    }
    _isDaveStreamOwner() {
        return this.isOwner;
    }
    streamUpdate(e) {
        let t = this._videoQuality;
        null != t && (e ? t.pause() : t.resume());
    }
    layoutChange(e) {
        this.videoStreamStats.layoutChange(e);
    }
    autoQualityChange() {
        this.videoStreamStats.autoQualityChange();
    }
    getVideoStats() {
        let { ownerId: e } = this.streamContext,
            t = this._videoQuality;
        return null != t
            ? (function (e) {
                  if (1 === e.length) {
                      let [
                          {
                              duration: t,
                              avg_bitrate: n,
                              avg_fps: i,
                              avg_resolution: r,
                              inbound_bitrate_estimate_percentile99: a,
                          },
                      ] = e;
                      return {
                          duration: t,
                          avg_bitrate: n,
                          avg_fps: i,
                          avg_resolution: r,
                          inbound_bitrate_estimate_percentile99: a,
                      };
                  }
                  let t = e.reduce((e, t) => e + (t.duration_aggregation ?? 0), 0);
                  function n(n) {
                      return t <= 0
                          ? e[e.length - 1][n]
                          : Math.round(e.reduce((e, t) => e + (t[n] ?? 0) * (t.duration_aggregation ?? 0), 0) / t);
                  }
                  let i = e.map((e) => e.inbound_bitrate_estimate_percentile99).filter((e) => null != e);
                  return {
                      duration: e.reduce((e, t) => e + (t.duration ?? 0), 0),
                      avg_bitrate: n("avg_bitrate"),
                      avg_fps: n("avg_fps"),
                      avg_resolution: n("avg_resolution"),
                      inbound_bitrate_estimate_percentile99: i.length > 0 ? Math.max(...i) : void 0,
                  };
              })(
                  [...this._earlierFragmentVideoQualities, t].map((t) =>
                      this.isOwner ? (t.getOutboundStats()[0] ?? {}) : (t.getInboundStats(e) ?? {}),
                  ),
              )
            : null;
    }
    _stopFragmentAnalytics(e) {
        (this.videoStreamStats.pause(),
            e && (this.videoStreamStats.restartForFragment(), this.soundshareStats.restartForFragment()));
    }
    _restartFragmentAnalytics() {
        this.videoStreamStats.resume();
    }
    getRegion() {
        return this.analyticsContext.streamRegion;
    }
    getMaxViewers() {
        return this.analyticsContext.maxViewers;
    }
    getVoiceParticipantType() {
        return this.isOwner ? "streamer" : "receiver";
    }
    initializeEvents() {
        let e = !1;
        (this.on(A.q.UsersMerged, (e) => {
            e.includes(this.streamContext.ownerId) && this.applyReceiverAvSync();
        }),
            this.on(A.q.State, (e, t, n) => {
                (u.h.dispatch({ type: "RTC_CONNECTION_STATE", state: e, ...t, ...n, streamKey: this.streamKey }),
                    e === F.S7L.RTC_CONNECTED &&
                        (this.applyReceiverAvSync(),
                        this._connection?.on(
                            d.yq.ScreenshareFinish,
                            (e, t, n, i, r, a, s, l, o, d, u, c, _, E, f, A, h, I, p, m, T, S, N, C, O, y) => {
                                let L = this.analyticsContext.getStreamApplicationFromHistory(
                                    this.screenshareFinishedCount,
                                );
                                this.screenshareFinishedCount++;
                                let { gameName: b, gameId: D, exe: v, distributor: P } = (0, g.wH)(L),
                                    M = this.getMediaSessionId(),
                                    U = this.getRTCConnectionId(),
                                    w = (d ?? 0) + (u ?? 0) + (c ?? 0) + (_ ?? 0) + (E ?? 0);
                                (0, R.w)().then((g) => {
                                    let R =
                                            null != g
                                                ? {
                                                      cpu_brand: g.cpu_brand,
                                                      cpu_vendor: g.cpu_vendor,
                                                      cpu_memory: g.cpu_memory,
                                                      gpu_brand: g.gpu_brand,
                                                      gpu_memory: g.gpu_memory,
                                                  }
                                                : null,
                                        L =
                                            (e ?? 0) +
                                            (t ?? 0) +
                                            (n ?? 0) +
                                            (i ?? 0) +
                                            (r ?? 0) +
                                            (a ?? 0) +
                                            (A ?? 0) +
                                            (m ?? 0) +
                                            (p ?? 0) +
                                            (O ?? 0) +
                                            (C ?? 0);
                                    G.default.track(F.HAw.SCREENSHARE_FINISHED, {
                                        screenshare_frames: e,
                                        videohook_frames: t,
                                        hybrid_dxgi_frames: n,
                                        hybrid_gdi_frames: i,
                                        hybrid_videohook_frames: r,
                                        hybrid_graphics_capture_frames: a,
                                        hybrid_capture_method_switches: s,
                                        hybrid_gdi_bitblt_frames: l,
                                        hybrid_gdi_printwindow_frames: o,
                                        hybrid_graphics_capture_frames_unique: d,
                                        hybrid_dxgi_frames_unique: u,
                                        hybrid_videohook_frames_unique: c,
                                        hybrid_gdi_bitblt_frames_unique: _,
                                        hybrid_gdi_printwindow_frames_unique: E,
                                        skip_history_json: f,
                                        quartz_frames: A,
                                        screencapturekit_frames: m,
                                        go_live_camera_frames: p,
                                        total_frames: L,
                                        total_frames_unique: w,
                                        desktop_capturer_type: h,
                                        media_session_id: M,
                                        rtc_connection_id: U,
                                        context: K.x.STREAM,
                                        activity: I,
                                        soundshare_session: this.soundshareStats.getStats().soundshare_last_session,
                                        picker_type_used:
                                            null != this.analyticsContext.nativePickerStyleUsed ? "native" : "internal",
                                        duration: this.analyticsContext.getDuration(),
                                        share_game_name: b,
                                        share_game_id: D,
                                        share_game_exe: v,
                                        share_game_distributor: P,
                                        hdr_frames_capable: T,
                                        hdr_frames: S,
                                        discord_is_elevated: x.A.getDiscordIsElevated(),
                                        target_window_elevated: N,
                                        pipewire_frames: C,
                                        x11_frames: O,
                                        videohook_backend: y,
                                        ...R,
                                    });
                                });
                            },
                        ),
                        this._connection?.on(d.yq.SoundshareAttached, () => {
                            let e = P.Ay.getGoLiveSource();
                            e?.desktopSource != null &&
                                G.default.track(F.HAw.SOUNDSHARE_ATTACHED, {
                                    ...(0, W.A)(e?.desktopSource),
                                    ...this.getSoundshareAnalyticsProperties(),
                                });
                        }),
                        this._connection?.on(d.yq.SoundshareFailed, (e) => {
                            let { failureCode: t, failureReason: n, willRetry: i } = e,
                                r = P.Ay.getGoLiveSource();
                            this.reportSoundshareFailure(r?.desktopSource, t, n, i);
                        }),
                        this._connection?.on(d.yq.SoundshareSpeaking, () => {
                            let e = P.Ay.getGoLiveSource();
                            e?.desktopSource != null &&
                                (G.default.track(F.HAw.SOUNDSHARE_TRANSMITTING, {
                                    ...(0, W.A)(e?.desktopSource),
                                    ...this.getSoundshareAnalyticsProperties(),
                                }),
                                null != v.A.getHookError(F.LU7.SOUND) &&
                                    u.h.dispatch({ type: "MEDIA_ENGINE_SOUNDSHARE_TRANSMITTING" }));
                        }),
                        this._connection?.on(d.yq.SoundshareTrace, (e) => {
                            let t = P.Ay.getGoLiveSource();
                            switch ((this.soundshareStats.traceEvent(t?.desktopSource?.soundshareSession, e), e.type)) {
                                case "soundshare_attach_requested":
                                    this.errorTimer.start($, () => {
                                        u.h.dispatch({
                                            type: "MEDIA_ENGINE_SOUNDSHARE_FAILED",
                                            errorMessage: "Sound Hook Failed",
                                        });
                                    });
                                    break;
                                case "soundshare_recv_failed":
                                    let n = e.reason,
                                        i = e.code,
                                        r = e.retry;
                                    t?.desktopSource != null &&
                                        (this.reportSoundshareFailure(t?.desktopSource, i, n, r),
                                        r ||
                                            (this.errorTimer.stop(),
                                            u.h.dispatch({
                                                type: "MEDIA_ENGINE_SOUNDSHARE_FAILED",
                                                errorMessage: n,
                                                errorCode: i,
                                            })));
                                    break;
                                case "soundshare_state_transition":
                                    4 === e.newState &&
                                        (this.errorTimer.stop(),
                                        u.h.dispatch({ type: "MEDIA_ENGINE_SOUNDSHARE_TRANSMITTING" }));
                            }
                        }),
                        this._connection?.on(d.yq.FirstFrameStats, (e) => {
                            if (this._firstFrameDelivered) return;
                            this._firstFrameDelivered = !0;
                            let t = this.getStreamAnalyticsProperties();
                            G.default.track(F.HAw.RECEIVER_FIRST_FRAME_DELIVERED, {
                                guild_id: t.guild_id,
                                channel_id: t.channel_id,
                                rtc_connection_id: t.rtc_connection_id,
                                media_session_id: t.media_session_id,
                                parent_media_session_id: t.parent_media_session_id,
                                num_viewers: this.analyticsContext.numViewers,
                                time_connected_to_first_frame_delivered: this.getDuration(),
                                time_total_to_first_frame: (0, _.tB)() - this.getCreatedTime(),
                                time_remote_user_to_video_stream_created:
                                    void 0 !== e.remoteVideoStreamCreatedTimestamp &&
                                    void 0 !== e.remoteUserCreatedTimestamp
                                        ? Number(e.remoteVideoStreamCreatedTimestamp - e.remoteUserCreatedTimestamp)
                                        : null,
                                time_video_stream_created_to_video_data_received:
                                    void 0 !== e.videoDataReceivedTimestamp &&
                                    void 0 !== e.remoteVideoStreamCreatedTimestamp
                                        ? Number(e.videoDataReceivedTimestamp - e.remoteVideoStreamCreatedTimestamp)
                                        : null,
                                time_video_data_received_to_video_source_delivered_frame:
                                    void 0 !== e.videoSourceDeliveredFrameTimestamp &&
                                    void 0 !== e.videoDataReceivedTimestamp
                                        ? Number(e.videoSourceDeliveredFrameTimestamp - e.videoDataReceivedTimestamp)
                                        : null,
                                time_remote_user_to_mls_external_sender_updated:
                                    void 0 !== e.updateMLSExternalSenderTimestamp &&
                                    void 0 !== e.remoteUserCreatedTimestamp
                                        ? Number(e.updateMLSExternalSenderTimestamp - e.remoteUserCreatedTimestamp)
                                        : null,
                                time_remote_user_to_secure_frame_remote_key_ratchet_set:
                                    void 0 !== e.setRemoteSecureFrameKeyRatchetTimestamp &&
                                    void 0 !== e.remoteUserCreatedTimestamp
                                        ? Number(
                                              e.setRemoteSecureFrameKeyRatchetTimestamp - e.remoteUserCreatedTimestamp,
                                          )
                                        : null,
                                time_remote_user_to_secure_frame_local_key_ratchet_set:
                                    void 0 !== e.setLocalSecureFrameKeyRatchetTimestamp &&
                                    void 0 !== e.remoteUserCreatedTimestamp
                                        ? Number(
                                              e.setLocalSecureFrameKeyRatchetTimestamp - e.remoteUserCreatedTimestamp,
                                          )
                                        : null,
                                time_remote_user_to_first_frame_decrypted:
                                    void 0 !== e.firstFrameDecryptedTimestamp && void 0 !== e.remoteUserCreatedTimestamp
                                        ? Number(e.firstFrameDecryptedTimestamp - e.remoteUserCreatedTimestamp)
                                        : null,
                            });
                        }),
                        this._connection?.on(d.yq.FirstFrameEncryptedStats, (e) => {
                            let t = this.getStreamAnalyticsProperties();
                            G.default.track(F.HAw.STREAMER_FIRST_FRAME_ENCRYPTED, {
                                guild_id: t.guild_id,
                                channel_id: t.channel_id,
                                rtc_connection_id: t.rtc_connection_id,
                                media_session_id: t.media_session_id,
                                parent_media_session_id: t.parent_media_session_id,
                                time_local_user_to_video_receivers_set:
                                    void 0 !== e.videoReceiversSetTimestamp && void 0 !== e.localUserCreatedTimestamp
                                        ? Number(e.videoReceiversSetTimestamp - e.localUserCreatedTimestamp)
                                        : null,
                                time_local_user_to_mls_external_sender_updated:
                                    void 0 !== e.updateMLSExternalSenderTimestamp &&
                                    void 0 !== e.localUserCreatedTimestamp
                                        ? Number(e.updateMLSExternalSenderTimestamp - e.localUserCreatedTimestamp)
                                        : null,
                                time_local_user_to_secure_frame_remote_key_ratchet_set:
                                    void 0 !== e.setRemoteSecureFrameKeyRatchetTimestamp &&
                                    void 0 !== e.localUserCreatedTimestamp
                                        ? Number(
                                              e.setRemoteSecureFrameKeyRatchetTimestamp - e.localUserCreatedTimestamp,
                                          )
                                        : null,
                                time_local_user_to_secure_frame_local_key_ratchet_set:
                                    void 0 !== e.setLocalSecureFrameKeyRatchetTimestamp &&
                                    void 0 !== e.localUserCreatedTimestamp
                                        ? Number(e.setLocalSecureFrameKeyRatchetTimestamp - e.localUserCreatedTimestamp)
                                        : null,
                                time_local_user_to_first_frame_encrypted:
                                    void 0 !== e.firstFrameEncryptedTimestamp && void 0 !== e.localUserCreatedTimestamp
                                        ? Number(e.firstFrameEncryptedTimestamp - e.localUserCreatedTimestamp)
                                        : null,
                            });
                        }),
                        this._connection?.on(d.yq.Destroy, () => {
                            this.errorTimer.stop();
                        })));
            }),
            this.on(A.q.Video, (t, n, i, r, a) => {
                let s = (0, H.Iy)(this.streamKey);
                s.guildId === t &&
                    s.channelId === n &&
                    s.ownerId === i &&
                    (null == this.getMediaSessionId() || e || (this.trackVideoStartStats(), (e = !0)),
                    this.updateVideoStreamId(r, a));
            }),
            this.on(A.q.VideoSourceQualityChanged, (e, t, n, i, r, a) => {
                let s = n === b.default.getId();
                u.h.dispatch({
                    type: "MEDIA_ENGINE_VIDEO_SOURCE_QUALITY_CHANGED",
                    guildId: e,
                    channelId: t,
                    senderUserId: n,
                    maxResolution: s ? (0, j.A)("StreamRTCConnection", e, i, r) : i,
                    maxFrameRate: r,
                    context: a,
                });
            }),
            this.on(A.q.SecureFramesUpdate, () => {
                u.h.dispatch({ type: "RTC_CONNECTION_SECURE_FRAMES_UPDATE" });
            }),
            this.on(A.q.RosterMapUpdate, (e) => {
                u.h.dispatch({ type: "RTC_CONNECTION_ROSTER_MAP_UPDATE", userIds: e });
            }));
    }
    reportSoundshareFailure(e, t, n, i) {
        let r = e?.soundshareSession ?? "";
        null == this.soundshareFailuresReported[r] && (this.soundshareFailuresReported[r] = new Set());
        let a = null != t && !this.soundshareFailuresReported[r].has(t);
        (a && this.soundshareFailuresReported[r].add(t),
            (null == t || a) &&
                G.default.track(F.HAw.SOUNDSHARE_FAILED, {
                    soundshare_failure_code: t,
                    soundshare_failure_reason: n,
                    soundshare_failure_will_retry: i,
                    ...(0, W.A)(e),
                    ...this.getSoundshareAnalyticsProperties(),
                }));
    }
    getStreamAnalyticsProperties() {
        let { streamRegion: e, streamApplication: t, streamSourceType: n, actionContext: i } = this.analyticsContext,
            { ownerId: r, guildId: a } = this.streamContext,
            s = w.A.getRegion(U.A.getHostname()),
            { gameName: l, gameId: o, exe: d, distributor: u, sku: c, gameMetadata: _ } = (0, g.wH)(t);
        return {
            channel_id: this.channelId,
            rtc_connection_id: this.getRTCConnectionId(),
            media_session_id: this.getMediaSessionId(),
            parent_media_session_id: this.parentMediaSessionId,
            sender_user_id: r,
            context: K.x.STREAM,
            guild_id: a,
            stream_region: e,
            stream_source_type: n,
            guild_region: s,
            participant_type: this.isOwner ? "streamer" : "receiver",
            share_application_name: l,
            share_application_id: o,
            share_application_executable: d,
            share_application_distributor: u,
            share_application_distributor_game_id: c,
            share_application_game_metadata: _,
            video_layout: this.videoStreamStats.getLayout(),
            client_event_source: i,
            voice_backend_version: this.voiceVersion,
            rtc_worker_backend_version: this.rtcWorkerVersion,
        };
    }
    getSoundshareAnalyticsProperties() {
        return {
            rtc_connection_id: this.getRTCConnectionId(),
            soundshare_experimental: P.Ay.getExperimentalSoundshare(),
        };
    }
    trackVideoStartStats() {
        let e = this.isOwner ? Y() : null;
        G.default.track(F.HAw.VIDEO_STREAM_STARTED, {
            ...this.getStreamAnalyticsProperties(),
            ...e,
            connection_type: M.A.getType(),
            effective_connection_speed: M.A.getEffectiveConnectionSpeed(),
            service_provider: M.A.getServiceProvider(),
            duration_go_live_modal: this.analyticsContext.goLiveModalDurationMs,
            source_location_stack: this.analyticsContext.analyticsLocations,
        });
    }
    _collectVideoStreamEndedEvents(e) {
        let t = { senders: [], receivers: new Map(), callEnded: null },
            n = D.A.getChannel(this.channelId),
            i = null != n ? n.type : null,
            { ownerId: r } = this.streamContext,
            a = e.getNetworkStats(),
            s = this.isOwner ? e.getCodecUsageStats("streamer", this.userId) : e.getCodecUsageStats("receiver", r),
            l = I.Ay.getSettings(),
            o = this.isOwner ? { clips_enabled: (0, p.T)(), clips_buffer_length: l.clipsLength } : {},
            d = this.isOwner ? { bandwidth_estimation_experiment: this.getBandwidthEstimationExperiment() } : {};
        return (
            e.getOutboundStats().forEach((e) => {
                (e.num_frames ?? 0) > 0 &&
                    t.senders.push({
                        ...s,
                        ...a,
                        ...null,
                        ...this.videoStreamStats.getStats(),
                        ...e,
                        ...this.soundshareStats.getStats(),
                        ...this.getStreamAnalyticsProperties(),
                        ...o,
                        ...d,
                        app_hardware_acceleration_enabled: x.A.getAppHardwareAccelerationEnabled(),
                        channel_type: i,
                        max_viewers: this.analyticsContext.maxViewers,
                        hostname: this.hostname,
                        hardware_enabled: P.Ay.getHardwareEncoding(),
                        device_performance_class: this.isOwner ? (0, m.A)() : null,
                        soundshare_experimental: P.Ay.getExperimentalSoundshare(),
                        quality_preset: y.A.getState().preset,
                        discord_is_elevated: x.A.getDiscordIsElevated(),
                    });
            }),
            e.getInboundParticipants().forEach((n) => {
                let r = e.getInboundStats(n);
                (r?.num_frames ?? 0) > 0 &&
                    t.receivers.set(n, {
                        ...s,
                        ...a,
                        ...null,
                        ...this.videoStreamStats.getStats(),
                        ...r,
                        ...this.soundshareStats.getStats(),
                        ...this.getStreamAnalyticsProperties(),
                        ...o,
                        ...d,
                        app_hardware_acceleration_enabled: x.A.getAppHardwareAccelerationEnabled(),
                        channel_type: i,
                        max_viewers: this.analyticsContext.maxViewers,
                        hostname: this.hostname,
                        hardware_enabled: P.Ay.getHardwareEncoding(),
                        device_performance_class: this.isOwner ? (0, m.A)() : null,
                    });
            }),
            t
        );
    }
    getExtraConnectionOptions() {
        return { streamUserId: (0, H.Iy)(this.streamKey).ownerId };
    }
    configureMediaConnection(e) {
        if (!this.isOwner) return;
        let t = O.getConfig({ location: "RTCConnection" }).enabled,
            { dtxEnabled: n } = C(this.guildId, "RTCConnection");
        e.setExperimentFlag(K.fd.STREAM_OPUS_DTX, t || n);
    }
    applyReceiverAvSync() {
        if (this.isOwner) return;
        let { avSyncDisabled: e } = C(this.guildId, "StreamRTCConnection");
        e && this.setAvSyncEnabled(this.streamContext.ownerId, !1);
    }
    getMediaStreamKey() {
        return this.streamKey;
    }
    isStreamSender() {
        return this.isOwner;
    }
    sendVideo(e, t, n, i) {
        super.sendVideo(
            e,
            t,
            n,
            i.map((e) =>
                null != e.maxResolution && null != e.maxFrameRate
                    ? {
                          ...e,
                          maxResolution: (0, j.A)("StreamRTCConnection", this.guildId, e.maxResolution, e.maxFrameRate),
                      }
                    : e,
            ),
        );
    }
}
var q = n(834757),
    Q = n(254057),
    J = n(723702),
    Z = n(290863),
    ee = n(55010);
let et = {},
    en = {},
    ei = {},
    er = {},
    ea = {},
    es = {},
    el = F.SO9.THEATRE,
    eo = {};
function ed() {
    l().forEach(eo, (e, t) => {
        (e.destroy(e.isOwner ? "sender-disconnect" : "receiver-disconnect"), delete eo[t], delete es[t]);
    });
}
function eu() {
    return !0;
}
class ec extends o.Ay.Store {
    initialize() {
        this.waitFor(b.default, P.Ay, U.A, c.Ay);
    }
    static displayName = "StreamRTCConnectionStore";
    getRTCConnections() {
        return eo;
    }
    getAllActiveStreamKeys() {
        return Object.keys(eo);
    }
    getRTCConnection(e) {
        return eo[e];
    }
    getQuality(e) {
        return (0, Q.A)(P.Ay) && null != e ? (eo[e]?.quality ?? F.bFR.UNKNOWN) : F.bFR.UNKNOWN;
    }
    getMediaSessionId(e) {
        if (null == e) return null;
        let t = eo[e];
        if (null != t) return null != t ? t.getMediaSessionId() : null;
    }
    getRtcConnectionId(e) {
        if (null == e) return null;
        let t = eo[e];
        if (null != t) return null != t ? t.getRTCConnectionId() : null;
    }
    getVideoStats(e) {
        if (null == e) return null;
        let t = eo[e];
        return null != t ? t.getVideoStats() : null;
    }
    getHostname(e) {
        if (null == e) return "";
        let t = eo[e];
        return null != t && null != t.hostname ? t.hostname : "";
    }
    getRegion(e) {
        if (null == e) return null;
        let t = eo[e];
        return null != t ? t.getRegion() : null;
    }
    getMaxViewers(e) {
        if (null == e) return null;
        let t = eo[e];
        return null != t ? t.getMaxViewers() : null;
    }
    getStreamSourceId(e) {
        return er[e];
    }
    getLastNonZeroRemoteVideoSinkWantsTime(e) {
        return es[e];
    }
    getUserIds(e) {
        let t = eo[e];
        return t?.getUserIds();
    }
    isUserConnected(e, t) {
        let n = eo[e];
        return n?.getIsUserConnected(t);
    }
    getSecureFramesState(e) {
        let t = eo[e];
        return t?.getSecureFramesState();
    }
    getSecureFramesRosterMapEntry(e, t) {
        let n = eo[e],
            i = n?.getSecureFramesRosterMap();
        return i?.get(t);
    }
    getStreamPid(e) {
        return ei[e];
    }
}
let e_ = new ec(
    u.h,
    !P.Ay.isSupported() || __OVERLAY__
        ? {}
        : {
              CONNECTION_OPEN: function (e) {
                  ((i = e.sessionId), ed());
              },
              CONNECTION_CLOSED: function () {
                  ((i = null), ed());
              },
              RTC_CONNECTION_STATE: eu,
              RTC_CONNECTION_PING: eu,
              RTC_CONNECTION_LOSS_RATE: eu,
              RTC_CONNECTION_UPDATE_ID: function (e) {
                  return l().some(eo, (t) => t === e.connection);
              },
              RTC_CONNECTION_SECURE_FRAMES_UPDATE: eu,
              RTC_CONNECTION_REMOTE_VIDEO_SINK_WANTS: function (e) {
                  let { context: t, wants: n, userId: i, guildId: r, channelId: a } = e,
                      s = (0, H._z)({
                          streamType: null == r ? ee.U4.CALL : ee.U4.GUILD,
                          guildId: r,
                          channelId: a,
                          ownerId: i,
                      });
                  if (
                      t !== d.x.STREAM ||
                      null == eo[s] ||
                      !Object.entries(n).some((e) => {
                          let [t, n] = e;
                          return "any" !== t && 0 !== n;
                      })
                  )
                      return !1;
                  es[s] = performance.now();
              },
              STREAM_START: function (e) {
                  let {
                          streamType: t,
                          guildId: n,
                          channelId: i,
                          appContext: r,
                          pid: a,
                          sourceId: s,
                          sourcePid: o,
                          nativePickerStyleUsed: d,
                          goLiveModalDurationMs: u,
                          analyticsLocations: _,
                      } = e,
                      E = (0, H._z)({ streamType: t, guildId: n, channelId: i, ownerId: b.default.getId() });
                  if (
                      ((et[E] = { appContext: r, analyticsLocations: _ }),
                      l().forEach(eo, (e) => {
                          let { analyticsContext: t, isOwner: n } = e;
                          (t.setActionContext(r), t.setNativePickerStyleUsed(d), n && t.trackStart());
                      }),
                      null == a && (a = o),
                      (er[E] = s),
                      (ei[E] = a),
                      null != a)
                  ) {
                      let e = c.Ay.getGameForPID(a);
                      (null != e &&
                          (en[E] = {
                              name: e.name,
                              id: e.id,
                              exe: e.exeName,
                              distributor: e.distributor,
                              sku: e.sku,
                              gameMetadata: e.gameMetadata,
                          }),
                          eo[E]?.analyticsContext.updateStreamApplication(en[E]));
                  } else eo[E]?.analyticsContext.updateStreamApplication(null);
                  null != u ? (ea[E] = u) : delete ea[E];
              },
              STREAM_STOP: function (e) {
                  let { appContext: t, streamKey: n } = e;
                  ((et[n] = { appContext: t, analyticsLocations: void 0 }),
                      l().forEach(eo, (e) => {
                          let { analyticsContext: n, isOwner: i } = e;
                          (n.setActionContext(t), i && n.trackEnd());
                      }),
                      (er[n] = null),
                      (ei[n] = null),
                      delete ea[n]);
              },
              STREAM_WATCH: function (e) {
                  let { streamKey: t, analyticsLocations: n } = e;
                  return (
                      (0, H.Iy)(t).ownerId !== b.default.getId() &&
                      ((et[t] = { appContext: et[t]?.appContext, analyticsLocations: n }), !1)
                  );
              },
              STREAM_CREATE: function (e) {
                  let { streamKey: t, rtcServerId: n, rtcChannelId: r, region: s, viewerIds: l } = e,
                      o = eo[t],
                      d = (0, H.Iy)(t);
                  if (null == o && null != n) {
                      (null == ei[t] && (en[t] = null), null == en[t] && null == er[t] && (en[t] = (0, q.Ee)(d, Z.A)));
                      let e = new z({
                          streamRegion: s,
                          streamApplication: en[t],
                          streamSourceType: (function (e) {
                              if (null == e) return "unknown";
                              if (J.isPlatformEmbedded || platform?.name === "Chrome") {
                                  if (e.startsWith("web-contents-media-stream:")) return "tab";
                                  else if (e.startsWith("window:")) return "window";
                                  else if (e.startsWith("screen:")) return "screen";
                                  else if (e.startsWith("activity:")) return "activity";
                              } else if (platform?.name === "Firefox")
                                  if ("" !== e) return "window";
                                  else return "screen";
                              else if (platform?.name === "Safari") return "window";
                              return "unknown";
                          })(er[t]),
                          actionContext: et[t]?.appContext,
                          numViewers: null != l ? l.length : 0,
                          goLiveModalDurationMs: ea[t],
                          analyticsLocations: et[t]?.analyticsLocations,
                      });
                      (a()(null != i, "Creating RTCConnection without session."),
                          (o = new X({
                              sessionId: i,
                              streamKey: t,
                              serverId: n,
                              channelId: r,
                              initialLayout: el,
                              analyticsContext: e,
                              parentMediaSessionId: U.A.getMediaSessionId(),
                          })),
                          (eo[t] = o));
                  }
                  (delete es[t],
                      u.h.dispatch({
                          type: "MEDIA_ENGINE_CONNECTION_STATS_HISTORY_RESET",
                          mediaEngineConnectionId: o.getMediaEngineConnectionId(),
                      }));
              },
              STREAM_SERVER_UPDATE: function (e) {
                  let t = eo[e.streamKey];
                  if (null == t) return !1;
                  t.connect(e.endpoint, e.token);
              },
              STREAM_UPDATE: function (e) {
                  let { streamKey: t, viewerIds: n, paused: i } = e,
                      r = eo[t];
                  if (null == r) return !1;
                  (null != n && r.analyticsContext.trackViewerCount(n.length), r.streamUpdate(i));
              },
              STREAM_DELETE: function (e) {
                  let { streamKey: t } = e,
                      n = eo[t];
                  if (null == n) return !1;
                  (u.h.dispatch({
                      type: "MEDIA_ENGINE_CONNECTION_STATS_HISTORY_RESET",
                      mediaEngineConnectionId: n.getMediaEngineConnectionId(),
                  }),
                      n.destroy("stream-end"),
                      delete eo[t]);
              },
              STREAM_LAYOUT_UPDATE: function (e) {
                  let { layout: t } = e;
                  ((el = t), Object.values(eo).forEach((e) => e.layoutChange(t)));
              },
              VIDEO_SIZE_UPDATE: function (e) {
                  let { streamId: t, dimensions: n, zoom: i } = e;
                  l().forEach(eo, (e) => {
                      e?.setVideoSize(t, n, i);
                  });
              },
          },
);
