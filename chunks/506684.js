n.d(t, { A: () => el });
var i = n(451988),
    r = n(858899),
    a = n(176781),
    s = n(73153),
    l = n(77729),
    o = n(627363),
    d = n(340344),
    c = n(787763),
    u = n(454908),
    _ = n(652896),
    E = n(324029),
    A = n(72611),
    f = n(616356),
    h = n(46653),
    I = n(24898),
    p = n(741394),
    m = n(312809),
    g = n(734066),
    T = n(205693),
    S = n(439372),
    N = n(967347),
    C = n(253932),
    O = n(617617),
    R = n(734057),
    y = n(495867),
    L = n(753181),
    b = n(287809),
    D = n(129230);
let v = (0, n(945810).mj)({
    kind: "user",
    name: "2026-10-clips-default-on-geo",
    defaultConfig: { allowDefaultOn: !1 },
    variations: { 1: { allowDefaultOn: !0 } },
});
var P = n(419490),
    M = n(696016);
let U = "1002",
    w = "8086",
    G = { "10de": "Nvidia/NVENC", [U]: "AMD/AMF", [w]: "Intel/QSV" },
    x = new Set([U, w]);
function k(e) {
    return e.includes("H.264") && e.endsWith("(HW)");
}
function F(e, t) {
    let n = G[e.vendor_id];
    return null != n && t.some((e) => e.startsWith(n));
}
var B = n(572164),
    V = n(652215),
    H = n(55010),
    j = n(731854);
function W() {
    return I.Ay.getMediaEngine().supports(j.O5.UNIFIED_CAPTURE_BROKER);
}
class Y extends S.A {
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
        if (!(0, g.Pm)() || n !== V.S7L.RTC_CONNECTED) return;
        let r = h.default.getId();
        switch (t) {
            case T.x.DEFAULT:
                (this.applyUserVoiceRecording(r), this.applyUserSoundboardRecording(r));
                break;
            case T.x.STREAM: {
                if (null == i) return;
                let { ownerId: e } = (0, _.Iy)(i);
                if (e !== r) return;
                let t = L.A.getRTCConnection(i);
                if (null == t) return;
                this.applyStreamRecording(r, t);
            }
        }
    }
    handleRTCUsersUpdate(e) {
        let { userIds: t, context: n } = e;
        n === T.x.DEFAULT &&
            t.forEach((e) => {
                (this.applyUserVoiceRecording(e), this.applyUserSoundboardRecording(e));
            });
    }
    handleRTCConnectionFlags(e) {
        let { userId: t, channelId: n, guildId: i } = e;
        (this.maybeShowClipsWarning(t), this.applyUserVoiceRecording(t), this.applyUserSoundboardRecording(t));
        let r = L.A.getRTCConnection(
            _._z({ streamType: null != i ? H.U4.GUILD : H.U4.CALL, ownerId: t, channelId: n, guildId: i }),
        );
        null != r && this.applyStreamRecording(t, r);
    }
    handleClipsInitFailure(e) {
        let { applicationName: t, errMsg: n } = e;
        D.default.track(V.HAw.CLIPS_INIT_FAILURE, { application_name: t, error_message: n, clip_runtime: "v3" });
    }
    maybeShowClipsWarning(e) {
        let t = y.A.getChannelId();
        if (
            null == t ||
            R.A.getChannel(t)?.isGuildStageVoice() ||
            P.Ay.getClipsWarningShown(t) ||
            e === h.default.getId() ||
            !P.Ay.isClipsEnabledForUser(e)
        )
            return;
        let n = this.shouldUseClipsInUseNotice();
        (n || C.Q$.getSetting()) &&
            (s.h.dispatch({ type: "CLIPS_SHOW_CALL_WARNING", channelId: t }), n || this.showClipsToast());
    }
    shouldUseClipsInUseNotice() {
        return !1;
    }
    handleClipsAllowVoiceRecordingUpdate() {
        y.A.getUserIds()?.forEach((e) => this.maybeShowClipsWarning(e));
    }
    handlePostConnectionOpen() {
        (0, g.ri)(I.Ay) &&
            ((this.applyNativeClipsSettings(), (0, g.Pm)())
                ? (this.loadClipsFromStorage(), this.maybeStartNtpClock(), this.updateHardwareClassification())
                : s.h.dispatch({ type: "CLIPS_APPLY_DEFAULT_SETTINGS_COMPLETE" }));
    }
    async applyClipsDefaultSettings(e, t) {
        let n = P.Ay.getState().clipsSettings.clipsEnabled,
            i = P.Ay.getClipsDefaultSettingsState().clipsEnabledSource,
            r = P.Ay.getEnableAutoclipping(),
            a = null != P.Ay.getHardwareClassification();
        if (
            (await s.h.dispatch({ type: "CLIPS_APPLY_DEFAULT_SETTINGS", classification: e, decision: t }),
            this.applyNativeClipsSettings(),
            null == t)
        )
            return;
        let l = C.Q$.getSetting(),
            o = O.A.settings.clips?.allowVoiceRecording == null && !t.allowVoiceRecording;
        (o && this.updateAllowVoiceRecordingDefault(!1),
            D.default.track(V.HAw.CLIPS_DEFAULT_SETTINGS_APPLIED, {
                hardware_classification: e,
                was_hardware_classified: a,
                nsfw_allowed: t.nsfwAllowed,
                geo_allowed: t.geoAllowed,
                default_clips_enabled: t.clipsEnabled,
                version: 1,
                previous_clips_enabled: n,
                previous_clips_enabled_source: i,
                actual_clips_enabled: P.Ay.getState().clipsSettings.clipsEnabled,
                clips_enabled_source: P.Ay.getClipsDefaultSettingsState().clipsEnabledSource,
                default_autoclipping_enabled: t.enableAutoclipping,
                previous_autoclipping_enabled: r,
                actual_autoclipping_enabled: P.Ay.getEnableAutoclipping(),
                default_allow_voice_recording: t.allowVoiceRecording,
                previous_allow_voice_recording: l,
                actual_allow_voice_recording: l && !o,
                clip_runtime: "v3",
            }));
    }
    async updateAllowVoiceRecordingDefault(e) {
        (await C.Q$.updateSetting(e), s.h.dispatch({ type: "CLIPS_ALLOW_VOICE_RECORDING_UPDATE" }));
    }
    getClipsDefaultSettingsDecision(e) {
        if (e === M.k9.UNKNOWN || P.Ay.getClipsDefaultSettingsState().version >= 1) return null;
        let t = b.default.getCurrentUser();
        if (!(0, g.qj)(t) || !m.A.getConfig({ location: "getClipsDefaultSettingsDecision" }).enabled) return null;
        let n = t?.nsfwAllowed ?? null,
            i = !0 === n && e === M.k9.MEETS_AUTO_ENABLE,
            r = !0 === n ? v.getConfig({ location: "getClipsDefaultSettingsDecision" }).allowDefaultOn : null;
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
        if (n !== T.x.STREAM || !(0, g.ri)(I.Ay)) return;
        let a = L.A.getRTCConnection(
            _._z({ streamType: null != r ? H.U4.GUILD : H.U4.CALL, ownerId: t, channelId: i, guildId: r }),
        );
        null != a && this.applyStreamRecording(t, a);
    }
    async updateHardwareClassification() {
        ((this.classifyHardwarePromise ??= this.classifyHardware()), await this.classifyHardwarePromise);
        let e = P.Ay.getHardwareClassification(),
            t = null != e ? this.getClipsDefaultSettingsDecision(e) : null;
        if (null != e && null != t)
            try {
                await this.applyClipsDefaultSettings(e, t);
            } catch (e) {
                M.GU.error("Failed to apply clips default settings", e);
            }
        s.h.dispatch({ type: "CLIPS_APPLY_DEFAULT_SETTINGS_COMPLETE" });
    }
    async classifyHardware() {
        try {
            await this.classifyAndApplyHardware();
        } catch (e) {
            M.GU.error("Failed to classify hardware", e);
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
                                return JSON.parse(await I.Ay.getMediaEngine().getCodecSurvey());
                            } catch (e) {
                                return (M.GU.warn("Failed to get codec survey", e), null);
                            }
                        })(),
                        (0, N.w)(),
                    ]),
                    i = n?.gpus ?? null,
                    r = (i ?? []).map((e) => e.brand).filter((e) => null != e && "" !== e);
                if (t?.available_video_decoders == null)
                    return { classification: M.k9.UNKNOWN, gpuModels: r, videoEncoders: [] };
                let a = t.available_video_encoders ?? [];
                return {
                    classification:
                        ((e = a.filter(k)),
                        null == i || 0 === i.length
                            ? e.length > 0
                                ? M.k9.MEETS_MINIMUM
                                : M.k9.BELOW_MINIMUM
                            : i.some((t) => !t.is_hybrid_integrated && t.memory >= 6e9 && F(t, e))
                              ? M.k9.MEETS_AUTO_ENABLE
                              : i.some(
                                      (t) =>
                                          F(t, e) ||
                                          (x.has(t.vendor_id) && e.some((e) => e.startsWith("MediaFoundation"))),
                                  )
                                ? M.k9.MEETS_MINIMUM
                                : M.k9.BELOW_MINIMUM),
                    gpuModels: r,
                    videoEncoders: a,
                };
            })(),
            i = P.Ay.getHardwareClassification();
        (e === M.k9.UNKNOWN && null != i && i !== M.k9.UNKNOWN) ||
            ((e !== i || 3 !== P.Ay.getHardwareClassificationVersion()) &&
                (D.default.track(V.HAw.CLIPS_HARDWARE_CLASSIFICATION, {
                    classification: e,
                    version: 3,
                    gpu_models: t,
                    video_encoders: n,
                    clip_runtime: "v3",
                }),
                await this.applyClipsDefaultSettings(e, this.getClipsDefaultSettingsDecision(e))));
    }
    applyUserVoiceRecording(e) {
        if (!(0, g.ri)(I.Ay)) return;
        let t = y.A.getRTCConnection();
        if (null == t) return;
        if (R.A.getChannel(y.A.getChannelId())?.isGuildStageVoice()) return void t.setClipRecordUser(e, "audio", !1);
        if (e === h.default.getId()) return void t.setClipRecordUser(e, "audio", (0, B.T)());
        let n = P.Ay.isVoiceRecordingAllowedForUser(e);
        t.setClipRecordUser(e, "audio", n);
    }
    applyUserSoundboardRecording(e) {
        if (!(0, g.ri)(I.Ay)) return;
        let t = y.A.getRTCConnection();
        null != t && t.setClipRecordUser(e, "soundboard", (0, B.T)());
    }
    applyStreamRecording(e, t) {
        if ((0, g.ri)(I.Ay) && h.default.getId() === e) {
            let n = (0, B.T)();
            (t.setClipRecordUser(e, "audio", n), t.setClipRecordUser(e, "video", n));
            return;
        }
    }
}
var K = n(341923),
    $ = n(775363),
    z = n(627894),
    X = n(424739);
n(684486);
var q = n(160759),
    Q = n(564973),
    J = n(409067),
    Z = n(731821),
    ee = n(923566),
    et = n(227628),
    en = n(468550),
    ei = n(171251),
    er = n(826685),
    ea = n(190443),
    es = n(792996);
let el = new (class extends Y {
    constructor() {
        (super(),
            Object.assign(this.actions, {
                CLIPS_SAVE_CLIP: (e) => {
                    let { clip: t } = e;
                    (t.isCandidate || this.maybeOpenQuickBar(),
                        "auto" === t.clipMethod && ((0, en.Ht)(!1), (0, en.RL)()));
                },
                CLIPS_SAVE_CLIP_NO_OP: (e) => {
                    let { clipMethod: t, reason: n } = e;
                    "auto" !== t ||
                        n !== M.RC.INSUFFICIENT_DISK_SPACE ||
                        (0, en.fk)() ||
                        ((0, en.Ht)(!0), (0, en.XD)());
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
                    null != t ? this.handleClipsReminder(t) : ((0, en.Ht)(!1), (0, en.kF)(), (0, en.RL)());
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
            this.largeLibraryPromptTimeout.start(M.f0, () => this.maybeShowLargeLibraryPrompt()));
    }
    maybeShowLargeLibraryPrompt() {
        let e = (0, Z.A)();
        null != e && (0, en.Vr)(e);
    }
    syncAutoDeleteInterval() {
        __OVERLAY__ || !P.Ay.getSettings().autoDeleteEnabled
            ? this.autoDeleteInterval.stop()
            : this.autoDeleteInterval.isStarted() ||
              this.autoDeleteInterval.start(M.HR, () => this.deleteExpiredClips());
    }
    handlePostConnectionOpen() {
        (super.handlePostConnectionOpen(), this.installGameEventIntegrations());
    }
    async deleteExpiredClips() {
        if (!__OVERLAY__ && P.Ay.getSettings().autoDeleteEnabled)
            try {
                await z.ep();
            } catch (e) {
                M.GU.error("Failed to auto delete expired clips", e);
            }
    }
    async installGameEventIntegrations() {
        (0, K.s)() && (await Q.b.fetchMany([ei.w], [er.b], [ea.e]));
        let e = (0, B.T)() && P.Ay.getEnableAutoclipping();
        ((0, E.se)(e), (0, A.eZ)(e), (0, $.B)(e));
    }
    maybeFetchAutoclipsCapabilities(e) {
        let { force: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        null == e || ((0, K.s)() && P.Ay.getEnableAutoclipping() && (t ? Q.b.refetchMany([e]) : Q.b.fetchMany([e])));
    }
    stores = new Map().set(d.A, () => this.applyNativeClipsSettings());
    maybeOpenQuickBar() {
        if (!P.Ay.canShowReminders()) return;
        let e = c.Ay.getVisibleGame();
        null == e || (0 !== P.Ay.getGameClipIds(e).length && (et.MZ.getState().isOpen || (0, et.w9)()));
    }
    handleClipsReminder(e) {
        let t = (0, en.fk)();
        if (((0, en.Ht)(!1), null == e || !P.Ay.canShowReminders())) return;
        let n = P.Ay.getLastClipsSession();
        if (null == n || !n.hasClips) return;
        let i = !P.Ay.getSettings().showPovClipsInGallery;
        n.clipIds.some((t) => {
            let n = P.Ay.getClipById(t);
            return null != n && n.applicationId === e && (!i || !(0, J.kD)(n));
        }) && ((0, en.M8)(e, { showDiskSpaceNotice: t }), t && (0, en.RL)());
    }
    maybeOfferAutoclipsEaUpsell(e) {
        let { games: t, removed: n } = e;
        if (t.length > 0) return void (0, ee.eM)();
        let i = n.map((e) => e.id).find((e) => null != e);
        null == i ||
            (!(0, g.qj)(b.default.getCurrentUser()) &&
                (0, X.o)("autoclips_ea:post_session_nitro_offer") &&
                (0, ee.OT)(i));
    }
    shouldUseClipsInUseNotice() {
        return m.A.getConfig({ location: "autoclips_ea:in_call_clips_notice" }).marketingEnabled;
    }
    showClipsToast() {
        (0, r.P0)({ text: es.intl.string(es.t["d+41qJ"]), icon: a.ClipsIcon, duration: M.Vi });
    }
    applyNativeClipsSettings(e) {
        if (
            ((e?.settings.clipsEnabled != null || e?.settings.enableAutoclipping != null) &&
                this.installGameEventIntegrations(),
            (e?.settings.autoDeleteEnabled != null ||
                e?.settings.autoDeleteScope != null ||
                e?.settings.autoDeleteAfterDays != null) &&
                (this.syncAutoDeleteInterval(), this.deleteExpiredClips()),
            !(0, g.ri)(I.Ay))
        )
            return;
        (0, q.mj)();
        let t = I.Ay.getMediaEngine(),
            n = () => {
                let n = P.Ay.getSettings(),
                    i = (0, B.T)();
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
        (0, B.T)() ? ((0, q.t_)() ? n() : (0, q.so)().then(n)) : n();
    }
    handleClipsInitOnToggleDetection(e) {
        let t = c.Ay.getVisibleGame();
        null != t &&
            t.id === e.game.id &&
            (this.prefetchRichPresenceData(t.id),
            this.maybeFetchAutoclipsCapabilities(t.id, { force: !0 }),
            this.fireClipsInitEvent());
    }
    handleClipsInitOnGamesChange(e) {
        let t = c.Ay.getVisibleGame();
        if (((0, et.yj)(), this.maybeOfferAutoclipsEaUpsell(e), null == t)) return;
        this.prefetchRichPresenceData(t.id);
        let n = !!e.added.find((e) => e.pid === t.pid);
        (this.maybeFetchAutoclipsCapabilities(t.id, { force: n }),
            n ? setTimeout(() => this.fireClipsInitEvent(), 3e4) : this.fireClipsInitEvent(),
            this.maybeOpenQuickBar());
    }
    prefetchRichPresenceData(e) {
        (u.I.fetchMany([e]), o.YY.fetchMany([e]));
    }
    handleStreamEnded(e) {
        if (!(0, B.T)()) return;
        let { ownerId: t } = (0, _.Iy)(e.streamKey);
        t === h.default.getId() && this.fireClipsInitEvent();
    }
    fireClipsInitEvent() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (
            !(0, g.ri)(I.Ay) ||
            !(0, B.T)() ||
            (!e &&
                !I.Ay.getMediaEngine().supports(j.O5.UNIFIED_CAPTURE_BROKER) &&
                null != f.A.getCurrentUserActiveStream())
        )
            return;
        let t = c.Ay.getVisibleGame();
        if (t?.pid == null || t?.windowHandle == null || null == t.name || "" === t.name) return;
        if (!(0, q.t_)())
            return void (0, q.so)().then(() => {
                (0, q.t_)() && this.fireClipsInitEvent(e);
            });
        let n = P.Ay.getSettings();
        s.h.dispatch({
            type: "CLIPS_INIT",
            sourceId: `window:${t?.windowHandle}`,
            applicationName: t.name,
            quality: n.clipsQuality,
        });
    }
    loadClipsFromStorage() {
        let { storageLocation: e } = P.Ay.getSettings();
        "" !== e &&
            e !== P.he &&
            z
                .Fb(e)
                .then(() =>
                    (async function () {
                        if (P.Ay.hasClips() || null == l.A || null == l.A.app) return;
                        let e = await l.A.app.getPath("documents");
                        if (P.Ay.getSettings().storageLocation === e)
                            try {
                                let e = await l.A.app.getPath("videos");
                                z.HU((0, p.CN)(e, P._c));
                            } catch (e) {
                                M.GU.error("Failed to resolve videos path for old default storage migration", e);
                            }
                    })(),
                )
                .catch((e) => {
                    M.GU.error("Failed to load clips directory on connection open", e);
                });
    }
    maybeStartNtpClock() {
        l.A?.ntpClock?.start().catch(() => {});
    }
})();
