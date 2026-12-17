n.d(t, { A: () => eo });
var i = n(451988),
    r = n(858899),
    a = n(176781),
    s = n(73153),
    l = n(77729),
    o = n(627363),
    d = n(598476),
    c = n(454908),
    u = n(652896),
    _ = n(324029),
    E = n(72611),
    A = n(616356),
    f = n(46653),
    h = n(24898),
    I = n(741394),
    p = n(312809),
    m = n(734066),
    g = n(205693),
    T = n(439372),
    S = n(967347),
    N = n(253932),
    C = n(617617),
    O = n(734057),
    R = n(495867),
    y = n(86596),
    L = n(287809),
    b = n(129230);
let D = (0, n(945810).mj)({
    kind: "user",
    name: "2026-10-clips-default-on-geo",
    defaultConfig: { allowDefaultOn: !1 },
    variations: { 1: { allowDefaultOn: !0 } },
});
var v = n(419490),
    P = n(696016);
let M = "1002",
    U = "8086",
    w = { "10de": "Nvidia/NVENC", [M]: "AMD/AMF", [U]: "Intel/QSV" },
    G = new Set([M, U]);
function x(e) {
    return e.includes("H.264") && e.endsWith("(HW)");
}
function k(e, t) {
    let n = w[e.vendor_id];
    return null != n && t.some((e) => e.startsWith(n));
}
var F = n(572164),
    B = n(713355),
    V = n(652215),
    H = n(55010),
    j = n(731854);
function W() {
    return h.Ay.getMediaEngine().supports(j.O5.UNIFIED_CAPTURE_BROKER);
}
class Y extends T.A {
    classifyHardwarePromise = null;
    actions = {
        POST_CONNECTION_OPEN: (e) => this.handlePostConnectionOpen(),
        RTC_CONNECTION_FLAGS: (e) => this.handleRTCConnectionFlags(e),
        RTC_CONNECTION_USERS_MERGED: (e) => this.handleRTCUsersUpdate(e),
        CLIPS_INIT_FAILURE: (e) => this.handleClipsInitFailure(e),
        CLIPS_SETTINGS_UPDATE: (e) => this.applyNativeClipsSettings(e),
        CLIPS_ALLOW_VOICE_RECORDING_UPDATE: () => this.handleClipsAllowVoiceRecordingUpdate(),
        STREAM_START: () => {
            W() || this.applyNativeClipsSettings();
        },
        STREAM_DELETE: (e) => {
            W() || this.handleStreamEnded(e);
        },
        STREAM_CLOSE: (e) => {
            W() || this.handleStreamEnded(e);
        },
        RUNNING_GAME_TOGGLE_DETECTION: (e) => this.handleClipsInitOnToggleDetection(e),
        RUNNING_GAMES_CHANGE: (e) => this.handleClipsInitOnGamesChange(e),
        CLIPS_RESTART: () => this.fireClipsInitEvent(!0),
        RTC_CONNECTION_VIDEO: (e) => this.handleRTCConnectionVideo(e),
        RTC_CONNECTION_STATE: (e) => this.handleRTCConnectionState(e),
    };
    handleRTCConnectionState(e) {
        let { context: t, state: n, streamKey: i } = e;
        if (!(0, m.Pm)() || n !== V.S7L.RTC_CONNECTED) return;
        let r = f.default.getId();
        switch (t) {
            case g.x.DEFAULT:
                (this.applyUserVoiceRecording(r), this.applyUserSoundboardRecording(r));
                break;
            case g.x.STREAM: {
                if (null == i) return;
                let { ownerId: e } = (0, u.Iy)(i);
                if (e !== r) return;
                let t = y.A.getRTCConnection(i);
                if (null == t) return;
                this.applyStreamRecording(r, t);
            }
        }
    }
    handleRTCUsersUpdate(e) {
        let { userIds: t, context: n } = e;
        n === g.x.DEFAULT &&
            t.forEach((e) => {
                (this.applyUserVoiceRecording(e), this.applyUserSoundboardRecording(e));
            });
    }
    handleRTCConnectionFlags(e) {
        let { userId: t, channelId: n, guildId: i } = e;
        (this.maybeShowClipsWarning(t), this.applyUserVoiceRecording(t), this.applyUserSoundboardRecording(t));
        let r = y.A.getRTCConnection(
            u._z({ streamType: null != i ? H.U4.GUILD : H.U4.CALL, ownerId: t, channelId: n, guildId: i }),
        );
        null != r && this.applyStreamRecording(t, r);
    }
    handleClipsInitFailure(e) {
        let { applicationName: t, errMsg: n } = e;
        b.default.track(V.HAw.CLIPS_INIT_FAILURE, { application_name: t, error_message: n, clip_runtime: "v3" });
    }
    maybeShowClipsWarning(e) {
        let t = R.A.getChannelId();
        if (
            null == t ||
            O.A.getChannel(t)?.isGuildStageVoice() ||
            v.Ay.getClipsWarningShown(t) ||
            e === f.default.getId() ||
            !v.Ay.isClipsEnabledForUser(e)
        )
            return;
        let n = this.shouldUseClipsInUseNotice();
        (n || N.Q$.getSetting()) &&
            (s.h.dispatch({ type: "CLIPS_SHOW_CALL_WARNING", channelId: t }), n || this.showClipsToast());
    }
    shouldUseClipsInUseNotice() {
        return !1;
    }
    handleClipsAllowVoiceRecordingUpdate() {
        R.A.getUserIds()?.forEach((e) => this.maybeShowClipsWarning(e));
    }
    handlePostConnectionOpen() {
        (0, m.ri)(h.Ay) &&
            ((this.applyNativeClipsSettings(), (0, m.Pm)())
                ? (this.loadClipsFromStorage(), this.maybeStartNtpClock(), this.updateHardwareClassification())
                : s.h.dispatch({ type: "CLIPS_APPLY_DEFAULT_SETTINGS_COMPLETE" }));
    }
    async applyClipsDefaultSettings(e, t) {
        let n = v.Ay.getState().clipsSettings.clipsEnabled,
            i = v.Ay.getClipsDefaultSettingsState().clipsEnabledSource,
            r = v.Ay.getEnableAutoclipping(),
            a = null != v.Ay.getHardwareClassification();
        if (
            (await s.h.dispatch({ type: "CLIPS_APPLY_DEFAULT_SETTINGS", classification: e, decision: t }),
            this.applyNativeClipsSettings(),
            null == t)
        )
            return;
        let l = N.Q$.getSetting(),
            o = C.A.settings.clips?.allowVoiceRecording == null && !t.allowVoiceRecording;
        (o && this.updateAllowVoiceRecordingDefault(!1),
            b.default.track(V.HAw.CLIPS_DEFAULT_SETTINGS_APPLIED, {
                hardware_classification: e,
                was_hardware_classified: a,
                nsfw_allowed: t.nsfwAllowed,
                geo_allowed: t.geoAllowed,
                default_clips_enabled: t.clipsEnabled,
                version: 1,
                previous_clips_enabled: n,
                previous_clips_enabled_source: i,
                actual_clips_enabled: v.Ay.getState().clipsSettings.clipsEnabled,
                clips_enabled_source: v.Ay.getClipsDefaultSettingsState().clipsEnabledSource,
                default_autoclipping_enabled: t.enableAutoclipping,
                previous_autoclipping_enabled: r,
                actual_autoclipping_enabled: v.Ay.getEnableAutoclipping(),
                default_allow_voice_recording: t.allowVoiceRecording,
                previous_allow_voice_recording: l,
                actual_allow_voice_recording: l && !o,
                clip_runtime: "v3",
            }));
    }
    async updateAllowVoiceRecordingDefault(e) {
        (await N.Q$.updateSetting(e), s.h.dispatch({ type: "CLIPS_ALLOW_VOICE_RECORDING_UPDATE" }));
    }
    getClipsDefaultSettingsDecision(e) {
        if (e === P.k9.UNKNOWN || v.Ay.getClipsDefaultSettingsState().version >= 1) return null;
        let t = L.default.getCurrentUser();
        if (!(0, m.qj)(t) || !p.A.getConfig({ location: "getClipsDefaultSettingsDecision" }).enabled) return null;
        let n = t?.nsfwAllowed ?? null,
            i = !0 === n && e === P.k9.MEETS_AUTO_ENABLE,
            r = !0 === n ? D.getConfig({ location: "getClipsDefaultSettingsDecision" }).allowDefaultOn : null;
        return {
            clipsEnabled: i,
            enableAutoclipping: i && !0 === r,
            allowVoiceRecording: !0 === r,
            nsfwAllowed: n,
            geoAllowed: r,
        };
    }
    loadClipsFromStorage() {}
    handleRTCConnectionVideo(e) {
        let { userId: t, context: n, channelId: i, guildId: r } = e;
        if (n !== g.x.STREAM || !(0, m.ri)(h.Ay)) return;
        let a = y.A.getRTCConnection(
            u._z({ streamType: null != r ? H.U4.GUILD : H.U4.CALL, ownerId: t, channelId: i, guildId: r }),
        );
        null != a && this.applyStreamRecording(t, a);
    }
    async updateHardwareClassification() {
        ((this.classifyHardwarePromise ??= this.classifyHardware()), await this.classifyHardwarePromise);
        let e = v.Ay.getHardwareClassification(),
            t = null != e ? this.getClipsDefaultSettingsDecision(e) : null;
        if (null != e && null != t)
            try {
                await this.applyClipsDefaultSettings(e, t);
            } catch (e) {
                P.GU.error("Failed to apply clips default settings", e);
            }
        s.h.dispatch({ type: "CLIPS_APPLY_DEFAULT_SETTINGS_COMPLETE" });
    }
    async classifyHardware() {
        try {
            await this.classifyAndApplyHardware();
        } catch (e) {
            P.GU.error("Failed to classify hardware", e);
        }
    }
    async classifyAndApplyHardware() {
        let {
                classification: e,
                gpuModels: t,
                videoEncoders: n,
            } = await (async function () {
                let e,
                    [t, n] = await Promise.all([
                        (async function () {
                            try {
                                return JSON.parse(await h.Ay.getMediaEngine().getCodecSurvey());
                            } catch (e) {
                                return (P.GU.warn("Failed to get codec survey", e), null);
                            }
                        })(),
                        (0, S.w)(),
                    ]),
                    i = n?.gpus ?? null,
                    r = (i ?? []).map((e) => e.brand).filter((e) => null != e && "" !== e);
                if (t?.available_video_decoders == null)
                    return { classification: P.k9.UNKNOWN, gpuModels: r, videoEncoders: [] };
                let a = t.available_video_encoders ?? [];
                return {
                    classification:
                        ((e = a.filter(x)),
                        null == i || 0 === i.length
                            ? e.length > 0
                                ? P.k9.MEETS_MINIMUM
                                : P.k9.BELOW_MINIMUM
                            : i.some((t) => !t.is_hybrid_integrated && t.memory >= 6e9 && k(t, e))
                              ? P.k9.MEETS_AUTO_ENABLE
                              : i.some(
                                      (t) =>
                                          k(t, e) ||
                                          (G.has(t.vendor_id) && e.some((e) => e.startsWith("MediaFoundation"))),
                                  )
                                ? P.k9.MEETS_MINIMUM
                                : P.k9.BELOW_MINIMUM),
                    gpuModels: r,
                    videoEncoders: a,
                };
            })(),
            i = v.Ay.getHardwareClassification();
        (e === P.k9.UNKNOWN && null != i && i !== P.k9.UNKNOWN) ||
            ((e !== i || 3 !== v.Ay.getHardwareClassificationVersion()) &&
                (b.default.track(V.HAw.CLIPS_HARDWARE_CLASSIFICATION, {
                    classification: e,
                    version: 3,
                    gpu_models: t,
                    video_encoders: n,
                    clip_runtime: "v3",
                }),
                await this.applyClipsDefaultSettings(e, this.getClipsDefaultSettingsDecision(e))));
    }
    applyUserVoiceRecording(e) {
        if (!(0, m.ri)(h.Ay)) return;
        let t = R.A.getRTCConnection();
        if (null != t) {
            if (O.A.getChannel(R.A.getChannelId())?.isGuildStageVoice())
                return void t.setClipRecordUser(e, "audio", !1);
            t.setClipRecordUser(e, "audio", (0, B.S)(e));
        }
    }
    applyUserSoundboardRecording(e) {
        if (!(0, m.ri)(h.Ay)) return;
        let t = R.A.getRTCConnection();
        null != t && t.setClipRecordUser(e, "soundboard", (0, F.T)());
    }
    applyStreamRecording(e, t) {
        if ((0, m.ri)(h.Ay) && f.default.getId() === e) {
            let n = (0, F.T)();
            (t.setClipRecordUser(e, "audio", n), t.setClipRecordUser(e, "video", n));
            return;
        }
    }
}
var K = n(341923),
    $ = n(775363),
    z = n(415132),
    X = n(424739),
    q = n(121862);
n(776114);
var Q = n(160759),
    J = n(564973),
    Z = n(409067),
    ee = n(731821),
    et = n(923566),
    en = n(227628),
    ei = n(468550),
    er = n(171251),
    ea = n(826685),
    es = n(190443),
    el = n(146587);
let eo = new (class extends Y {
    constructor() {
        (super(),
            Object.assign(this.actions, {
                CLIPS_SAVE_CLIP: (e) => {
                    let { clip: t, freeBytes: n } = e;
                    (t.isCandidate || this.maybeOpenQuickBar(),
                        "auto" === t.clipMethod && (0, ei.RJ)(t.clipsSessionId, n));
                },
                CLIPS_SAVE_CLIP_NO_OP: (e) => {
                    let { clipMethod: t, reason: n, clipsSessionId: i, freeBytes: r } = e;
                    "auto" === t && n === P.RC.INSUFFICIENT_DISK_SPACE && (0, ei.jd)(i, r) && (0, ei.XD)();
                },
                CLIPS_PROMOTE_CLIP_CANDIDATE: (e) => this.maybeOpenQuickBar(),
                CLIPS_SESSION_STOP: (e) => {
                    let { gameId: t } = e;
                    (this.handleClipsReminder(t ?? void 0), this.deleteExpiredClips());
                },
                CLIPS_LOAD_DIRECTORY_SUCCESS: (e) => {
                    (this.deleteExpiredClips(), this.scheduleLargeLibraryPrompt());
                },
                CLIPS_POSTED: (e) => {
                    let { clipIds: t } = e;
                    __OVERLAY__ || z.Wm(t);
                },
                CLIPS_SESSION_START: (e) => {
                    let { previousGameId: t } = e;
                    null != t ? this.handleClipsReminder(t) : ((0, ei.HQ)(), (0, ei.kF)(), (0, ei.RL)());
                },
                RPC_SERVER_READY: () => this.installGameEventIntegrations(),
                CLIPS_APPLY_DEFAULT_SETTINGS: (e) => {
                    let { decision: t } = e;
                    null != t && this.installGameEventIntegrations();
                },
            }));
    }
    autoDeleteInterval = new i.IX();
    largeLibraryPromptTimeout = new i.Ep();
    hasScheduledLargeLibraryPrompt = !1;
    _initialize() {
        this.syncAutoDeleteInterval();
    }
    _terminate() {
        (this.autoDeleteInterval.stop(),
            this.largeLibraryPromptTimeout.stop(),
            (this.hasScheduledLargeLibraryPrompt = !1));
    }
    scheduleLargeLibraryPrompt() {
        __OVERLAY__ ||
            this.hasScheduledLargeLibraryPrompt ||
            ((this.hasScheduledLargeLibraryPrompt = !0),
            this.largeLibraryPromptTimeout.start(P.f0, () => this.maybeShowLargeLibraryPrompt()));
    }
    maybeShowLargeLibraryPrompt() {
        let e = (0, ee.A)();
        null != e && (0, ei.Vr)(e);
    }
    syncAutoDeleteInterval() {
        __OVERLAY__ || !v.Ay.getSettings().autoDeleteEnabled
            ? this.autoDeleteInterval.stop()
            : this.autoDeleteInterval.isStarted() ||
              this.autoDeleteInterval.start(P.HR, () => this.deleteExpiredClips());
    }
    handlePostConnectionOpen() {
        (super.handlePostConnectionOpen(), this.installGameEventIntegrations());
    }
    async deleteExpiredClips() {
        if (!__OVERLAY__ && v.Ay.getSettings().autoDeleteEnabled)
            try {
                await z.ep();
            } catch (e) {
                P.GU.error("Failed to auto delete expired clips", e);
            }
    }
    async installGameEventIntegrations() {
        (0, K.s)() && (await J.b.fetchMany([er.w], [ea.b], [es.e]));
        let e = (0, F.T)() && v.Ay.getEnableAutoclipping();
        ((0, _.se)(e), (0, E.eZ)(e), (0, $.B)(e));
    }
    maybeFetchAutoclipsCapabilities(e) {
        let { force: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        null == e || ((0, K.s)() && v.Ay.getEnableAutoclipping() && (t ? J.b.refetchMany([e]) : J.b.fetchMany([e])));
    }
    stores = new Map().set(d.A, () => this.applyNativeClipsSettings());
    maybeOpenQuickBar() {
        if (!v.Ay.canShowReminders()) return;
        let e = (0, q.av)();
        null == e || (0 !== v.Ay.getGameClipIds(e).length && (en.MZ.getState().isOpen || (0, en.w9)()));
    }
    handleClipsReminder(e) {
        let t = (0, ei.fk)() ? "free_space" : null;
        if (((0, ei.HQ)(), null == e || !v.Ay.canShowReminders())) return;
        let n = v.Ay.getLastClipsSession();
        if (null == n || !n.hasClips) return;
        let i = !v.Ay.getSettings().showPovClipsInGallery;
        n.clipIds.some((t) => {
            let n = v.Ay.getClipById(t);
            return null != n && n.applicationId === e && (!i || !(0, Z.kD)(n));
        }) && ((0, ei.M8)(e, { storageNoticeTrigger: t }), null != t && (0, ei.RL)());
    }
    maybeOfferAutoclipsEaUpsell(e) {
        let { games: t, removed: n } = e;
        if (t.some((e) => !(0, q.SN)(e.id))) return void (0, et.eM)();
        let i = n.map((e) => e.id).find((e) => null != e && !(0, q.SN)(e));
        null == i ||
            (!(0, m.qj)(L.default.getCurrentUser()) &&
                (0, X.o)("autoclips_ea:post_session_nitro_offer") &&
                (0, et.OT)(i));
    }
    shouldUseClipsInUseNotice() {
        return p.A.getConfig({ location: "autoclips_ea:in_call_clips_notice" }).marketingEnabled;
    }
    showClipsToast() {
        (0, r.P0)({ text: el.intl.string(el.t["d+41qJ"]), icon: a.ClipsIcon, duration: P.Vi });
    }
    applyNativeClipsSettings(e) {
        if (
            ((e?.settings.clipsEnabled != null || e?.settings.enableAutoclipping != null) &&
                this.installGameEventIntegrations(),
            (e?.settings.autoDeleteEnabled != null ||
                e?.settings.autoDeleteScope != null ||
                e?.settings.autoDeleteAfterDays != null) &&
                (this.syncAutoDeleteInterval(), this.deleteExpiredClips()),
            !(0, m.ri)(h.Ay))
        )
            return;
        (0, Q.mj)();
        let t = h.Ay.getMediaEngine(),
            n = () => {
                let n = v.Ay.getSettings(),
                    i = (0, F.T)();
                t.setClipsRecordingEnabled(i);
                let r = !i && !t.supports(j.O5.UNIFIED_CAPTURE_BROKER);
                if (
                    (t.setClipBufferLength(r ? 0 : n.clipsLength / 1e3),
                    e?.settings.clipsEnabled === !0 && this.fireClipsInitEvent(),
                    null == e || e?.settings.clipsQuality != null)
                ) {
                    let { frameRate: i, resolution: r, bitratePercent: a } = n.clipsQuality;
                    t.setClipsQualitySettings(r <= 480 ? (r / 3) * 4 : (r / 9) * 16, r, i, a) ||
                        null == e ||
                        this.fireClipsInitEvent();
                }
            };
        (0, F.T)() ? ((0, Q.t_)() ? n() : (0, Q.so)().then(n)) : n();
    }
    handleClipsInitOnToggleDetection(e) {
        let t = (0, q.av)();
        null != t &&
            t.id === e.game.id &&
            (this.prefetchRichPresenceData(t.id),
            this.maybeFetchAutoclipsCapabilities(t.id, { force: !0 }),
            this.fireClipsInitEvent());
    }
    handleClipsInitOnGamesChange(e) {
        let t = (0, q.av)();
        if (((0, en.yj)(), this.maybeOfferAutoclipsEaUpsell(e), null == t)) return;
        this.prefetchRichPresenceData(t.id);
        let n = !!e.added.find((e) => e.pid === t.pid);
        (this.maybeFetchAutoclipsCapabilities(t.id, { force: n }),
            n ? setTimeout(() => this.fireClipsInitEvent(), 3e4) : this.fireClipsInitEvent(),
            this.maybeOpenQuickBar());
    }
    prefetchRichPresenceData(e) {
        (c.I.fetchMany([e]), o.YY.fetchMany([e]));
    }
    handleStreamEnded(e) {
        if (!(0, F.T)()) return;
        let { ownerId: t } = (0, u.Iy)(e.streamKey);
        t === f.default.getId() && this.fireClipsInitEvent();
    }
    fireClipsInitEvent() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (
            !(0, m.ri)(h.Ay) ||
            !(0, F.T)() ||
            (!e &&
                !h.Ay.getMediaEngine().supports(j.O5.UNIFIED_CAPTURE_BROKER) &&
                null != A.A.getCurrentUserActiveStream())
        )
            return;
        let t = (0, q.av)();
        if (t?.pid == null || t?.windowHandle == null || null == t.name || "" === t.name) return;
        if (!(0, Q.t_)())
            return void (0, Q.so)().then(() => {
                (0, Q.t_)() && this.fireClipsInitEvent(e);
            });
        let n = v.Ay.getSettings();
        s.h.dispatch({
            type: "CLIPS_INIT",
            sourceId: `window:${t?.windowHandle}`,
            applicationName: t.name,
            quality: n.clipsQuality,
        });
    }
    loadClipsFromStorage() {
        let { storageLocation: e } = v.Ay.getSettings();
        "" !== e &&
            e !== v.he &&
            z
                .Fb(e)
                .then(() =>
                    (async function () {
                        if (v.Ay.hasClips() || null == l.A || null == l.A.app) return;
                        let e = await l.A.app.getPath("documents");
                        if (v.Ay.getSettings().storageLocation === e)
                            try {
                                let e = await l.A.app.getPath("videos");
                                z.HU((0, I.CN)(e, v._c));
                            } catch (e) {
                                P.GU.error("Failed to resolve videos path for old default storage migration", e);
                            }
                    })(),
                )
                .catch((e) => {
                    P.GU.error("Failed to load clips directory on connection open", e);
                });
    }
    maybeStartNtpClock() {
        l.A?.ntpClock?.start().catch(() => {});
    }
})();
