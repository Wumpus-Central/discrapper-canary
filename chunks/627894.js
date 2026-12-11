(n.d(t, {
    ef: () => ey,
    TE: () => em,
    Su: () => eg,
    Ts: () => eB,
    l0: () => eH,
    oH: () => eM,
    ep: () => ep,
    $N: () => eV,
    VO: () => ew,
    t9: () => eL,
    EM: () => ev,
    _o: () => eN,
    Zw: () => en,
    Fb: () => eO,
    Wm: () => eh,
    K7: () => eR,
    YK: () => eT,
    yd: () => e_,
    yT: () => eE,
    h5: () => eD,
    mN: () => ex,
    jE: () => ek,
    H1: () => eG,
    XK: () => ef,
    eQ: () => ee,
    j1: () => es,
    Yy: () => eA,
    yO: () => et,
    h$: () => ec,
    GS: () => ed,
    HU: () => eo,
    YP: () => ei,
    uL: () => eF,
    Mt: () => er,
    Uh: () => ea,
}),
    n(321073));
var i = n(517846),
    r = n(620632),
    a = n(73153),
    s = n(77729),
    l = n(350835),
    o = n(253932),
    d = n(994500),
    c = n(894768),
    u = n(787763),
    _ = n(97770),
    E = n(886705),
    A = n(669700),
    f = n(400492),
    h = n(616356),
    I = n(46653),
    p = n(131319),
    m = n(734057),
    g = n(24898),
    T = n(495867),
    S = n(129230),
    N = n(723702),
    C = n(856383),
    O = n(53677),
    R = n(734066),
    y = n(457538),
    L = n(486925),
    b = n(419490),
    D = n(458977),
    v = n(572164);
let P = ["filepath", "sizeBytes"];
function M(e) {
    return JSON.stringify(
        (function (e) {
            let t = { ...e };
            for (let e of P) delete t[e];
            return t;
        })(e),
    );
}
var U = n(115560),
    w = n(661191),
    G = n(696016);
function x(e) {
    e?.type === "yelling" && (e.type = G.Gy.SHOUTING);
}
let k = [
        (e) => {
            let { gameName: t, ...n } = e;
            return { ...n, version: 1, applicationName: t, applicationId: void 0 };
        },
        (e) => ({ ...e, version: 2, name: e.name.startsWith("Clip - ") ? void 0 : e.name }),
        (e) => ({ ...e, version: 3, name: "" === e.name ? void 0 : e.name }),
        (e) => {
            let t = e.filepath.endsWith(".jpeg") || e.filepath.endsWith(".jpg");
            return { ...e, version: 4, timeline: [], type: t ? G.nQ.SCREENSHOT : G.nQ.CLIP };
        },
        (e) => ({ ...e, version: 5, id: (0, U.A)(), createdAt: w.default.extractTimestamp(e.id) }),
        (e) => {
            let t = { ...e, version: 6 };
            return (x(t?.decision?.signal), Array.isArray(t?.timeline) && t.timeline.forEach((e) => x(e?.signal)), t);
        },
    ],
    F = null;
async function B(e) {
    let t = (await n.e(734188).then(n.t.bind(n, 88137, 23))).default,
        i = (function (e) {
            let t, n, i;
            return null != F
                ? F
                : (F = e
                      .object({
                          id: e.string().required(),
                          version: e.number().positive().integer().min(0).max(6).optional(),
                          name: e.string().when("version", { is: e.number().less(3), then: e.string().allow("") }),
                          gameName: e
                              .string()
                              .when("version", {
                                  is: e.number().greater(0).required(),
                                  then: e.forbidden(),
                                  otherwise: e.required(),
                              }),
                          applicationName: e
                              .string()
                              .when("version", {
                                  is: e.number().greater(0).required(),
                                  then: e.required().allow(""),
                                  otherwise: e.forbidden(),
                              }),
                          applicationId: e.string(),
                          activity: e
                              .object()
                              .keys({
                                  state: e.string(),
                                  details: e.string(),
                                  timestamps: e.object().keys({ start: e.number(), end: e.number() }),
                                  party: e.object().keys({ id: e.string(), size: e.array().items(e.number()) }),
                              }),
                          users: e.array().items(e.string()).required(),
                          filepath: e.string().required(),
                          length: e.number().required(),
                          thumbnail: e.string().required().allow(""),
                          editMetadata: e
                              .object()
                              .keys({
                                  start: e.number(),
                                  end: e.number(),
                                  applicationAudio: e.boolean(),
                                  voiceAudio: e.boolean(),
                                  soundboardAudio: e.boolean(),
                                  speakerVolumes: e.object().pattern(/^\d+$/, e.number().strict().min(0).max(200)),
                                  mutedSpeakerIds: e.array().items(e.string()),
                                  applicationVolume: e.number().strict().min(0).max(200),
                                  soundboardVolume: e.number().strict().min(0).max(200),
                                  crop: e
                                      .object()
                                      .keys({
                                          preset: e.string().allow("original", "9:16", "16:9"),
                                          bounds: e
                                              .object()
                                              .keys({
                                                  x: e.number(),
                                                  y: e.number(),
                                                  width: e.number(),
                                                  height: e.number(),
                                                  aspectRatio: e.number(),
                                              }),
                                      }),
                              }),
                          createdAt: e
                              .number()
                              .when("version", { is: e.number().greater(4).required(), then: e.required() }),
                          type: e
                              .string()
                              .allow(G.nQ.CLIP, G.nQ.SCREENSHOT, G.nQ.VOICE_CLIP)
                              .when("version", {
                                  is: e.number().greater(3).required(),
                                  then: e.required(),
                                  otherwise: e.forbidden(),
                              }),
                          clipMethod: e.string().allow("auto", "manual").required(),
                          guildId: e.string(),
                          channelId: e.string(),
                          isFavorite: e.boolean(),
                          isPosted: e.boolean(),
                          isTemporary: e.boolean(),
                          isCandidate: e.boolean(),
                          isConjureClip: e.boolean(),
                          remoteClipId: e.string(),
                          clipsSessionId: e.string(),
                          gameSessionId: e.string(),
                          decision: e
                              .object()
                              .keys({
                                  reason: e.string(),
                                  clippingPressure: e.number(),
                                  currentThreshold: e.number(),
                                  effectivePressure: e.number(),
                                  timestamp: e.number(),
                                  signal: e.object().required(),
                              }),
                          timeline: e
                              .array()
                              .items(
                                  e
                                      .object()
                                      .keys({ signal: e.object().required(), timestamp: e.number().required() })
                                      .unknown(),
                              )
                              .when("version", {
                                  is: e.number().greater(3).required(),
                                  then: e.required(),
                                  otherwise: e.forbidden(),
                              }),
                          originalStartMs: e.number(),
                          originalEndMs: e.number(),
                          sizeBytes: e.number(),
                          syncTimestamp: e
                              .number()
                              .when("version", {
                                  is: e.number().greater(5).required(),
                                  then: e.optional(),
                                  otherwise: e.forbidden(),
                              }),
                          max_n_participants: e.number().integer().min(0),
                          audioEvents: e
                              .array()
                              .items(
                                  e
                                      .object()
                                      .keys({
                                          type: e.string().valid("laughter", "shouting").required(),
                                          userId: e.string().required(),
                                          startMs: e.number().required(),
                                          endMs: e.number().required(),
                                          peakMs: e.number().required(),
                                          peakConfidence: e.number().required(),
                                      })
                                      .unknown(),
                              )
                              .when("version", {
                                  is: e.number().greater(5).required(),
                                  then: e.optional(),
                                  otherwise: e.forbidden(),
                              }),
                          tracks: e
                              .array()
                              .items(
                                  ((t = e
                                      .object()
                                      .keys({ x: e.number().required(), y: e.number().required() })
                                      .required()),
                                  (n = e
                                      .object()
                                      .keys({
                                          id: e.string().required(),
                                          type: e.string().valid(G.Me.TEXT).required(),
                                          startSec: e.number().required(),
                                          endSec: e.number().required(),
                                          data: e
                                              .object()
                                              .keys({
                                                  text: e.string().required().allow(""),
                                                  style: e
                                                      .object()
                                                      .keys({
                                                          fontSize: e.number().required(),
                                                          color: e.string().required(),
                                                          strokeWidth: e
                                                              .string()
                                                              .valid(...Object.values(G.UY))
                                                              .required(),
                                                          strokeColor: e.string().required(),
                                                      })
                                                      .required(),
                                                  position: t,
                                                  rotationDeg: e.number(),
                                              })
                                              .required(),
                                      })
                                      .unknown()),
                                  (i = e
                                      .object()
                                      .keys({
                                          id: e.string().required(),
                                          type: e.string().valid(G.Me.IMAGE).required(),
                                          startSec: e.number().required(),
                                          endSec: e.number().required(),
                                          data: e
                                              .object()
                                              .keys({
                                                  src: e.string().required(),
                                                  mimeType: e.string().required(),
                                                  fileName: e.string().required().allow(""),
                                                  naturalWidth: e.number().required(),
                                                  naturalHeight: e.number().required(),
                                                  position: t,
                                                  widthFraction: e.number().required(),
                                                  rotationDeg: e.number().required(),
                                                  shadow: e.string().valid(...Object.values(G.Hz)),
                                                  shadowColor: e.string(),
                                              })
                                              .required(),
                                      })
                                      .unknown()),
                                  e.alternatives().try(n, i)),
                              )
                              .when("version", {
                                  is: e.number().greater(5).required(),
                                  then: e.optional(),
                                  otherwise: e.forbidden(),
                              }),
                      })
                      .unknown()
                      .required());
        })(t);
    try {
        (delete e.eventTimeline,
            delete e.eventTimelineReferenceTimestamp,
            delete e.autoclipData,
            delete e.emotionHistory,
            null != e.decision && delete e.decision.emotionHistory);
        let n = e?.editMetadata;
        for (let e of (n?.speakerVolumes != null && (n.speakerVolumes = (0, y.ud)(n.speakerVolumes)),
        ["applicationVolume", "soundboardVolume"]))
            n?.[e] != null && ("number" == typeof n[e] ? (n[e] = (0, y.pX)(n[e])) : delete n[e]);
        return (t.assert(e, i), null == e.version && (e.version = 0), k.slice(e.version).reduce((e, t) => t(e), e));
    } catch (e) {
        return null;
    }
}
var V = n(395378),
    H = n(538724),
    j = n(31048),
    W = n(997649),
    Y = n(649223);
function K(e, t, n) {
    return e
        .map((e) => ({
            track: e,
            start_ms: Math.round((Math.max(e.startSec, t) - t) * 1e3),
            end_ms: Math.round((Math.min(e.endSec, n) - t) * 1e3),
        }))
        .filter((e) => {
            let { start_ms: t, end_ms: n } = e;
            return n > t;
        });
}
(n(323874), n(14289), n(35956), n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
var $ = n(284009),
    z = n.n($),
    X = n(956050),
    q = n(160330),
    Q = n(160759),
    Z = n(253116),
    J = n(652215);
async function ee(e) {
    let { allowVoiceRecording: t, analyticsLocation: n } = e;
    (await o.Q$.updateSetting(t),
        S.default.track(J.HAw.CLIPS_SETTINGS_UPDATED, { location: n, ...O.lc(), allow_voice_recording: t }),
        a.h.dispatch({ type: "CLIPS_ALLOW_VOICE_RECORDING_UPDATE" }));
}
async function et(e) {
    let { clipsEnabled: t, guildId: n, trackAnalytics: i = !1, analyticsLocation: r, skipOptOutSurvey: s = !1 } = e,
        l = b.Ay.getState().clipsSettings.clipsEnabled;
    (await a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { clipsEnabled: t } }),
        i && S.default.track(J.HAw.CLIPS_SETTINGS_UPDATED, { location: r, ...O.lc(), clips_enabled: t, guild_id: n }),
        !l || t || s || en());
}
function en() {
    A.Ay.fireSurveyAction(i.w.CLIPS_OPT_OUT);
}
function ei(e) {
    a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { debugTooltipsEnabled: e } });
}
function er(e) {
    (a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { remindersEnabled: e } }),
        S.default.track(J.HAw.CLIPS_SETTINGS_UPDATED, { ...O.lc(), reminders_enabled: e }));
}
function ea(e) {
    a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { showPovClipsInGallery: e } });
}
function es(e) {
    let t = b.Ay.getSettings().autoDeleteEnabled;
    (a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: e }),
        e.autoDeleteEnabled !== t &&
            S.default.track(J.HAw.CLIPS_SETTINGS_UPDATED, { ...O.lc(), auto_delete_enabled: e.autoDeleteEnabled }));
}
async function el(e, t) {
    try {
        await eO(e);
    } catch (e) {
        G.GU.error(t, e);
    }
}
function eo(e) {
    (a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { storageLocation: e } }),
        el(e, "Failed to load clips directory after storage location change"));
}
function ed(e) {
    a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { clipsQuality: e } });
}
function ec(e) {
    a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { clipsLength: e } });
}
function eu(e) {
    return "string" == typeof e
        ? { errorMessage: e }
        : null != e && "object" == typeof e
          ? {
                errorMessage:
                    "string" == typeof e.errorMessage
                        ? e.errorMessage
                        : "string" == typeof e.message
                          ? e.message
                          : void 0,
                errorAt: "string" == typeof e.errorAt ? e.errorAt : void 0,
            }
          : {};
}
async function e_(e) {
    let {
        clipMethod: t,
        request: n,
        timeline: i,
        decision: A,
        isCandidate: N,
        session: C,
        decisionSignals: R,
        onCandidateSaved: y,
    } = e;
    if (b.Ay.getIsAtMaxSaveClipOperations())
        return void a.h.dispatch({ type: "CLIPS_SAVE_CLIP_NO_OP", clipMethod: t, reason: G.RC.MAX_CONCURRENT_SAVES });
    if (!(0, Q.t_)()) {
        (G.GU.warn("Save clip ignored: discord_clips module not loaded yet"),
            a.h.dispatch({ type: "CLIPS_SAVE_CLIP_NO_OP", clipMethod: t, reason: G.RC.MODULE_NOT_LOADED }));
        return;
    }
    let P = (0, v.T)(),
        M = h.A.getCurrentUserActiveStream(),
        U = null != M,
        w = u.Ay.getVisibleGame()?.windowHandle != null,
        x = g.Ay.hasClipsSource(),
        k = P && U,
        F = P && w && x;
    if (!k && !F)
        return void a.h.dispatch({
            type: "CLIPS_SAVE_CLIP_NO_OP",
            clipMethod: t,
            reason: G.RC.NO_ELIGIBLE_SOURCE,
            sourceChecks: { clipsEnabled: P, hasActiveStream: U, hasVisibleGameWindow: w, hasClipsSource: x },
        });
    if (g.Ay.isClipsRecordingReadySignalSupported() && !g.Ay.isClipsRecordingReady()) {
        (G.GU.warn("Save clip ignored: clips recorder not ready (still starting up or idle shut down)"),
            a.h.dispatch({ type: "CLIPS_SAVE_CLIP_NO_OP", clipMethod: t, reason: G.RC.RECORDING_NOT_READY }));
        return;
    }
    let B = (() => {
        if (null != M) return G.Fv.STREAMER;
        if (F) return G.Fv.DECOUPLED;
        throw Error("No clip type available");
    })();
    a.h.dispatch({ type: "CLIPS_SAVE_CLIP_START", clipType: B, clipMethod: t, signal: A?.signal });
    let H = "manual" === t ? (0, f.Ak)("clip_save", 0.5) : null,
        Y = performance.now(),
        K = setTimeout(() => {
            (G.GU.warn(`Clip save still pending after ${G.ut}ms \u{2014} native callback may have stalled`),
                a.h.dispatch({ type: "CLIPS_SAVE_CLIP_TIMEOUT", clipMethod: t, elapsedMs: G.ut }));
        }, G.ut);
    try {
        let { clip: e, freeBytes: u } = await (async function (e) {
                let t,
                    n,
                    {
                        clipMethod: i,
                        request: r,
                        timeline: a,
                        decision: l,
                        isCandidate: o,
                        clipsSessionId: d,
                        decisionSignals: c,
                    } = e,
                    u = b.Ay.getSettings(),
                    A = (0, L.C5)(i),
                    f = A ? (0, L.xT)(u.storageLocation) : u.storageLocation,
                    m = (0, q.A)(i, G.nQ.CLIP, a, l, d),
                    T = null != m.syncTimestamp ? m.syncTimestamp - m.createdAt : void 0,
                    N = (0, j.p)(T);
                m.isCandidate = o ?? !1;
                let C = `${(0, _.A)(m.applicationName.substring(0, 20))}_${m.id}.mp4`,
                    R = s.A.fileManager.join(f, C),
                    y = g.Ay.getMediaEngine(),
                    D = JSON.stringify(m),
                    v = O.TX(m),
                    P =
                        ((t = g.Ay.getNoiseCancellation()),
                        (n = g.Ay.getSystemMicrophoneMode()),
                        {
                            noise_cancellation: t,
                            effective_noise_cancellation: (0, E.A)(t, n),
                            noise_suppression: g.Ay.getNoiseSuppression(),
                            bypass_system_input_processing: g.Ay.getBypassSystemInputProcessing(),
                            system_microphone_mode: n ?? null,
                            audio_bitrate: p.A.bitrate,
                        }),
                    { startMs: M, endMs: U, trimStartMs: w, trimEndMs: x } = r;
                try {
                    let e, t;
                    null != s.A.fileManager.createDirectoryIfNotExists &&
                        (await s.A.fileManager.createDirectoryIfNotExists(f, A));
                    let {
                        duration: n,
                        clipStats: a,
                        thumbnail: l,
                        metadata: d,
                    } = await y.saveClipEx({
                        filepath: R,
                        metadata: D,
                        thumbnailMs: w,
                        startMs: M,
                        endMs: U,
                        trimStartMs: w,
                        trimEndMs: x,
                        userId: null != h.A.getCurrentUserActiveStream() ? I.default.getId() : void 0,
                        freeSpaceRequiredBytes: "auto" === i ? 5 * G.cF : 0,
                    });
                    if (o && null != c && b.Ay.getEnableAutoclipping())
                        try {
                            e = (function (e, t, n, i, r) {
                                let a = e.applicationId,
                                    s = 1e3 * Math.floor(t.startMs / 1e3),
                                    l = Math.floor((t.endMs - s) / 1e3) + 1,
                                    o = s + (l - 1) * 1e3,
                                    d = n.audioModelDataPerUser[I.default.getId()];
                                function c() {
                                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                                    return (0, V.lq)((0, V.Tv)(e, s, o), s, l).map((e) => e.value);
                                }
                                let u = (0, V.Q4)(a, n.gameEventData),
                                    _ = (0, W.pY)(n.gameEventData, s, o).filter((e) =>
                                        Number.isFinite(e.timestamp_ms + r),
                                    );
                                return {
                                    game_events_supported: (0, V.GC)(a),
                                    created_at_ms: e.createdAt,
                                    window_start_ms: s + r,
                                    window_end_ms: o + r,
                                    trim_start_ms: Math.round(t.trimStartMs + r),
                                    trim_end_ms: Math.round(t.trimEndMs + r),
                                    in_game: u?.getInGameState?.(s, o) ?? [],
                                    game_event_ts_ms: _.map((e) => Math.round(e.timestamp_ms + r)),
                                    game_event_weight: _.map((e) => e.score ?? 0),
                                    game_event_name: _.map((e) => e.eventName ?? ""),
                                    ...i,
                                    laughter: c(d?.laughterData),
                                    shouting: c(d?.shoutingData),
                                    rms: c(d?.rmsData),
                                };
                            })(m, r, c, P, N);
                        } catch (e) {
                            G.GU.warn("Failed to build candidate clip analytics; emitting clip_saved without them:", e);
                        }
                    let u = O.u2(v, a, m, e);
                    if (null != d) t = JSON.parse(d);
                    else {
                        if (((m.length = n), void 0 !== l)) m.thumbnail = l;
                        else {
                            let e = "";
                            try {
                                e = await (0, X.m)(s.A.clips.getClipProtocolURLFromPath(R), 0);
                            } catch (e) {
                                G.GU.warn("Failed to generate clip thumbnail:", e);
                            }
                            ((m.thumbnail = e), await y.updateClipMetadata(R, JSON.stringify(m)));
                        }
                        t = m;
                    }
                    return (
                        S.default.track(J.HAw.CLIP_SAVED, u),
                        G.GU.info(
                            `Clip save succeeded with ${n}ms and thumbnail ${t.thumbnail.length} bytes thumbnail.`,
                        ),
                        { clip: { ...t, filepath: R, sizeBytes: a.clipSizeBytes }, freeBytes: a.freeBytes }
                    );
                } catch (e) {
                    if (!("errorMessage" in e))
                        throw (S.default.track(J.HAw.CLIP_SAVE_FAILURE, { ...O.lc(), ...v }), e);
                    if (
                        e.errorAt !== G.RC.BUFFER_WARMING_UP &&
                        e.errorAt !== G.RC.BRIDGE_SHUTDOWN &&
                        e.errorAt !== G.RC.INSUFFICIENT_DISK_SPACE
                    ) {
                        let t = O.WR(v, e);
                        S.default.track(J.HAw.CLIP_SAVE_FAILURE, t);
                    }
                    throw e;
                }
            })({
                clipMethod: t,
                request: n,
                timeline: i,
                decision: A,
                isCandidate: N,
                clipsSessionId: C?.id,
                decisionSignals: R,
            }),
            f = performance.now();
        if (N && null != C && !C.isActive) {
            (a.h.dispatch({ type: "CLIPS_SAVE_CLIP_ERROR", clipMethod: t }), eM(e, !0, "session_end"));
            return;
        }
        (N && y?.(e),
            a.h.dispatch({ type: "CLIPS_SAVE_CLIP", clip: e, freeBytes: u, session: C }),
            N && null != R && (await C?.scoreCandidateLive(e, R, n, f)),
            (0, L.C5)(t) &&
                (await (async function (e) {
                    let { storageLocation: t } = b.Ay.getSettings(),
                        n = [...Object.values(b.Ay.getClips()), ...b.Ay.getClipCandidates()].filter((e) =>
                            (0, L.Fk)(e.filepath, t),
                        );
                    for (let t of (0, L.SF)(n, G.CN, e))
                        try {
                            await eM(t, !1, void 0, "storage-budget");
                        } catch (e) {
                            G.GU.error("Failed to evict transient clip", e);
                        }
                })(e.id),
                C?.recordLiveStorage("budget-settled", e.id)),
            (async function (e) {
                if (
                    !D.A.getConfig({ location: "maybeSendRemoteClipTrigger" }).enableDistributedClips ||
                    e.isCandidate ||
                    null == e.applicationId ||
                    e.decision?.signal.type !== G.Gy.MANUAL
                )
                    return;
                let t = T.A.getChannelId(),
                    n = m.A.getChannel(t);
                if (
                    null != n &&
                    (function (e) {
                        if (!c.A.getActivities(!1).some((e) => e.type === l.$.PLAYING)) return !1;
                        if (e.isPrivate()) return e.recipients.every((e) => d.A.isFriend(e));
                        if (e.isGuildVocalOrThread()) {
                            let t = e.guild_id;
                            return !o.JG.getSetting().includes(t);
                        }
                        return !1;
                    })(n)
                )
                    try {
                        let {
                            body: { remote_clip_id: t },
                        } = await r.Bo.post({
                            url: J.Rsh.SEND_CLIPS_REMOTE_TRIGGER(n.id),
                            body: { application_id: e.applicationId },
                            rejectWithError: !0,
                        });
                        (null != t && (await eA(e.id, { remoteClipId: t }, !1)),
                            S.default.track(J.HAw.CLIP_REMOTE_TRIGGER_SENT, {
                                ...O.lc(),
                                remote_clip_id: t,
                                clip_trigger_type: e.decision?.signal.type,
                                num_clip_participants: e.users.length,
                                application_id: e.applicationId,
                            }));
                    } catch (e) {
                        G.GU.warn("Failed to send remote clip trigger", e);
                    }
            })(e));
    } catch (r) {
        let { errorAt: e, errorMessage: n } = eu(r),
            i =
                e === G.RC.BUFFER_WARMING_UP
                    ? G.RC.BUFFER_WARMING_UP
                    : e === G.RC.BRIDGE_SHUTDOWN
                      ? G.RC.BRIDGE_SHUTDOWN
                      : e === G.RC.INSUFFICIENT_DISK_SPACE
                        ? G.RC.INSUFFICIENT_DISK_SPACE
                        : null;
        null != i
            ? (G.GU.warn(`Clip save no-op (${i}): ${n ?? i}`),
              H?.stop(),
              a.h.dispatch({
                  type: "CLIPS_SAVE_CLIP_NO_OP",
                  clipMethod: t,
                  reason: i,
                  clipsSessionId: C?.id,
                  freeBytes: r.freeBytes,
              }))
            : (G.GU.error("Clip Failed to Save", r),
              H?.stop(),
              N || (0, f.Ak)("clip_error", 0.5),
              a.h.dispatch({ type: "CLIPS_SAVE_CLIP_ERROR", clipMethod: t, errorAt: e, errorMessage: n }));
    } finally {
        clearTimeout(K);
    }
    G.GU.info(`${b.Ay.getSettings().clipsLength / 1e3}s clip save took ${Math.round(performance.now() - Y)}ms`);
}
async function eE(e) {
    let t, n;
    if (b.Ay.getIsAtMaxSaveClipOperations()) return;
    if (!(0, Q.t_)()) return void G.GU.warn("Screenshot ignored: discord_clips module not loaded yet");
    let i = b.Ay.getActiveClipsSession(),
        r = g.Ay.getMediaEngine(),
        l = (0, q.A)(e, G.nQ.SCREENSHOT),
        o = b.Ay.getSettings().storageLocation,
        d = `${(0, _.A)(l.applicationName.substring(0, 20))}_${l.id}.jpeg`,
        c = s.A.fileManager.join(o, d);
    if (
        (null != l.applicationId &&
            null != (n = u.Ay.getRunningGames().find((e) => e.id === l.applicationId)) &&
            G.GU.log("Matched application ID to running game:", l.applicationId, n.name),
        null == n &&
            null != l.applicationName &&
            null != (n = u.Ay.getRunningGames().find((e) => e.name === l.applicationName)) &&
            G.GU.log("Matched application name to running game:", l.applicationName),
        null == n && null != (n = u.Ay.getVisibleGame()) && G.GU.log("Using visible game for screenshot:", n.name),
        n?.windowHandle != null)
    )
        ((t = parseInt(n.windowHandle, 10)), G.GU.log("Using window handle for full resolution screenshot:", t));
    else {
        (G.GU.error("Failed to save screenshot: No window handle available"), (0, f.Ak)("clip_error", 0.5));
        return;
    }
    a.h.dispatch({ type: "CLIPS_SAVE_CLIP_START", clipType: G.Fv.STREAMER, clipMethod: e ?? "manual" });
    let E = (0, f.Ak)("clip_save", 0.5),
        A = performance.now();
    try {
        null != s.A.fileManager.createDirectoryIfNotExists && (await s.A.fileManager.createDirectoryIfNotExists(o, !1));
        let e = { ...l, filepath: c, length: 0, thumbnail: "" },
            n = M(e),
            d = (await r.saveScreenshot(c, n, 90, void 0, t)).toString("base64");
        ((e.thumbnail = `data:image/jpeg;base64,${d}`),
            a.h.dispatch({ type: "CLIPS_SAVE_CLIP", clip: e, session: i }),
            G.GU.info(`Screenshot save took ${Math.round(performance.now() - A)}ms`),
            G.GU.log("Successfully saved screenshot to:", c));
    } catch (t) {
        throw (
            G.GU.error("Failed to save screenshot:", t),
            E?.stop(),
            (0, f.Ak)("clip_error", 0.5),
            a.h.dispatch({ type: "CLIPS_SAVE_CLIP_ERROR", clipMethod: e ?? "manual", ...eu(t) }),
            t
        );
    }
}
async function eA(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        i = b.Ay.getClipById(e);
    if (null == i) return;
    let r = { ...i, ...t };
    if (null == (await B(r))) return;
    let l = s.A?.clips?.updateClipMetadata;
    if (r.type === G.nQ.CLIP && null != l) await l(r.filepath, M(r));
    else {
        if (!(0, R.ri)(g.Ay)) return;
        await g.Ay.getMediaEngine().updateClipMetadata(r.filepath, M(r));
    }
    (n && O.PQ(i, t), a.h.dispatch({ type: "CLIPS_UPDATE_METADATA", clip: r }));
}
async function ef(e) {
    await eA(e.id, { isFavorite: !e.isFavorite }, !0);
}
async function eh(e) {
    for (let t of new Set(e)) {
        let e = b.Ay.getClipById(t);
        if (null != e && !0 !== e.isPosted)
            try {
                await eA(t, { isPosted: !0 });
            } catch (e) {
                G.GU.error(`Failed to mark clip ${t} as posted`, e);
            }
    }
}
let eI = null;
function ep() {
    return (eI ??= (async function () {
        try {
            await (async function () {
                let e = b.Ay.getSettings();
                if (!e.autoDeleteEnabled) return;
                let t = (0, L.rG)(e);
                if (0 === t.length) return;
                let n = new Map((await eS(b.Ay.getSettings().storageLocation)).map((e) => [e.filepath, e]));
                for (let e of t) {
                    let t = b.Ay.getClipById(e.id);
                    if (null == t || !0 === t.isFavorite || !1 !== t.isPosted || b.Ay.isClipExporting(e.id)) continue;
                    let i = n.get(t.filepath);
                    if (null != i && !0 !== i.isFavorite && !1 === i.isPosted)
                        try {
                            await eM(t, !0, "auto_delete");
                        } catch (t) {
                            G.GU.error(`Failed to auto delete clip ${e.id}`, t);
                        }
                }
            })();
        } finally {
            eI = null;
        }
    })());
}
function em() {
    a.h.dispatch({ type: "CLIPS_CLEAR_LAST_CLIPS_SESSION" });
}
function eg() {
    a.h.dispatch({ type: "CLIPS_CLEAR_NEW_CLIP_IDS" });
}
function eT(e) {
    a.h.dispatch({ type: "CLIPS_REMOVE_SINGLE_NEW_CLIP_ID", clipId: e });
}
async function eS(e) {
    let t = await s.A.clips.loadClipsDirectory(e),
        n = [];
    for (let e of t) {
        let t = await B({ ...e.metadata, filepath: e.filepath, sizeBytes: e.sizeBytes });
        null != t && n.push(t);
    }
    return n;
}
function eN() {
    Object.keys(b.Ay.getClips()).length > 0 && A.Ay.fireSurveyAction(i.w.POPULATED_CLIP_GALLERY_CLOSED);
}
let eC = !1;
async function eO(e) {
    if (!(0, N.xl)() || s.A.clips?.loadClipsDirectory == null) return;
    let t = await eS(e);
    if (!eC) {
        eC = !0;
        let t = [];
        if ((0, L.C5)("auto")) {
            let n = (0, L.xT)(e);
            t = (await eS(n)).filter((e) => e.isCandidate);
        }
        t.forEach(async (e) => {
            try {
                await eP(e);
            } catch (t) {
                G.GU.error(`Failed to cleanup old clip candidate ${e.id}`, t);
            }
        });
    }
    a.h.dispatch({ type: "CLIPS_LOAD_DIRECTORY_SUCCESS", clips: t });
}
async function eR(e, t, n, i) {
    let r = e,
        l = { isCandidate: !1, audioEvents: i, max_n_participants: e.max_n_participants },
        { storageLocation: o } = b.Ay.getSettings();
    if ((0, L.rX)() && (0, L.Fk)(e.filepath, o))
        try {
            let t = await (async function (e) {
                let { storageLocation: t } = b.Ay.getSettings(),
                    n = s.A.fileManager.join(t, s.A.fileManager.basename(e.filepath));
                return (await s.A.clips.moveClip(e.filepath, n), n);
            })(e);
            r = { ...e, filepath: t };
        } catch (e) {
            return (G.GU.error("Clip promotion failed: failed to move the clip out of transient storage", e), null);
        }
    await a.h.dispatch({ type: "CLIPS_PROMOTE_CLIP_CANDIDATE", clip: { ...r, ...l }, session: n });
    try {
        await eA(r.id, { ...l, filepath: r.filepath });
    } catch (e) {
        G.GU.error("Clip promotion failed: failed to update clip metadata", e);
    }
    return (
        S.default.track(J.HAw.CLIP_PROMOTED, { ...O.lc(), ...O.Zy(e), clip_uuid: e.id, clip_auto_clip_score: t }),
        { ...r, ...l }
    );
}
function ey(e) {
    a.h.dispatch({ type: "CLIPS_MONTAGE_RENDER_START", clip: e });
}
async function eL(e) {
    a.h.dispatch({ type: "CLIPS_MONTAGE_RENDER_ERROR", clipId: e.id });
    try {
        let t = await s.A.clips.deleteClip(e.filepath);
        null == t ||
            t.ok ||
            "ENOENT" === t.reason ||
            G.GU.warn(`failMontagePlaceholder: could not delete orphaned montage file ${e.filepath} (${t.reason})`);
    } catch (t) {
        G.GU.warn(`failMontagePlaceholder: could not delete orphaned montage file ${e.filepath}`, t);
    }
}
function eb(e) {
    let t = { ...e };
    return (delete t.pending, t);
}
function eD(e) {
    return M(eb(e));
}
async function ev(e, t) {
    let n = eb(e);
    try {
        ((n.thumbnail = await (0, X.m)(s.A.clips.getClipProtocolURLFromPath(n.filepath), 0)),
            await s.A.clips.updateClipMetadata(n.filepath, M(n)));
    } catch (e) {
        G.GU.warn("finalizeMontageClip: failed to generate montage thumbnail:", e);
    }
    a.h.dispatch({ type: "CLIPS_MONTAGE_RENDER_DONE", clip: n, session: t });
}
async function eP(e) {
    if (!(0, N.xl)() || s.A.clips?.deleteClip == null) return !1;
    let { filepath: t, id: n } = e,
        i = (await s.A.clips.deleteClip(t)) ?? { ok: !0 };
    if (!i.ok) {
        let { reason: e, recoverable: t } = i;
        if ((C.A.captureException(Error(`deleteClip failed (${e})`)), !t))
            return (G.GU.warn(`deleteClip: dropping unrecoverable clip record ${n} (${e})`), !1);
        throw Error(`deleteClip failed for ${n} (${e})`);
    }
    return !0;
}
async function eM(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "user",
        i = arguments.length > 3 ? arguments[3] : void 0;
    if (!(0, N.xl)() || s.A.clips?.deleteClip == null) return;
    let { filepath: r, id: l } = e;
    (await eP(e))
        ? (a.h.dispatch({ type: "CLIPS_DELETE_CLIP", id: l, filepath: r, ...(null == i ? {} : { source: i }) }),
          t &&
              S.default.track(J.HAw.CLIP_DELETED, {
                  ...O.lc(),
                  ...O.Zy(e),
                  application_name: e.applicationName,
                  application_id: e.applicationId,
                  clip_uuid: e.id,
                  reason: n,
              }))
        : a.h.dispatch({ type: "CLIPS_DELETE_CLIP", id: l, filepath: r, ...(null == i ? {} : { source: i }) });
}
let eU = Promise.resolve();
async function ew() {
    let e;
    for (var t = arguments.length, i = Array(t), r = 0; r < t; r++) i[r] = arguments[r];
    let a = eU;
    ((eU = new Promise((t) => {
        e = t;
    })),
        await a);
    try {
        return await (async function (e, t) {
            let { analyticsLocations: i, watermark: r, isTemporaryEdit: a = !1, skipComposition: l = !1 } = t;
            if (!(0, R.ri)(g.Ay)) throw Error("Clips export is not supported on this platform");
            let o = performance.now();
            try {
                eG([e.id]);
                let t = g.Ay.getMediaEngine();
                if (!(0, Q.t_)() && (await (0, Q.so)(), !(0, Q.t_)()))
                    throw Error("discord_clips module failed to load");
                let { filepath: i, ...o } = e;
                a || (await eA(e.id, o));
                let d = l ? null : (0, G._1)(e.editMetadata?.crop),
                    c = e.editMetadata?.start ?? 0,
                    u = e.editMetadata?.end ?? e.length / 1e3,
                    _ = null;
                if (r && !l && e.type === G.nQ.CLIP)
                    try {
                        _ = await (0, Z.e8)();
                    } catch (e) {
                        throw (G.GU.error("Failed to load the clip share watermark; aborting export", e), e);
                    }
                let E = {
                        ...(e.editMetadata ?? {
                            start: 0,
                            end: e.length / 1e3,
                            applicationAudio: !0,
                            voiceAudio: !0,
                            soundboardAudio: !0,
                            mutedSpeakerIds: [],
                        }),
                        trackVolumes: (0, y.hT)(e.editMetadata),
                        crop: d ?? void 0,
                        tracks: l
                            ? []
                            : await (async function (e, t, i) {
                                  let {
                                      trimStartSec: r = 0,
                                      trimEndSec: a = 1 / 0,
                                      watermark: s = null,
                                  } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
                                  if (null != s && !Number.isFinite(a))
                                      throw Error("buildExportOverlayTracks: a watermark requires a finite trimEndSec");
                                  let l = K(e, r, a);
                                  if (0 === l.length && null == s) return [];
                                  let { width: o, height: d } = await (async function (e, t) {
                                      let { width: n, height: i } = await (0, Y.N)(e);
                                      if (t?.width != null && t?.height != null)
                                          return { width: Math.round(n * t.width), height: Math.round(i * t.height) };
                                      if (t?.aspectRatio != null) {
                                          var r;
                                          let e;
                                          return (
                                              (e = Math.min(n, i * (r = t.aspectRatio))),
                                              { width: Math.round(e), height: Math.round(e / r) }
                                          );
                                      }
                                      return { width: n, height: i };
                                  })(i, t);
                                  if (null != s) {
                                      let e,
                                          t,
                                          n,
                                          i,
                                          c =
                                              ((e = d > o),
                                              (t = Math.min(o, d)),
                                              (n = (e ? G.Qh : G.Yj) * t),
                                              (i = (e ? G.DX : G.b1) * t),
                                              {
                                                  id: G.I4,
                                                  type: G.Me.IMAGE,
                                                  startSec: r,
                                                  endSec: a,
                                                  data: {
                                                      ...s,
                                                      position: { x: (i + n / 2) / o, y: 0.75 },
                                                      widthFraction: n / o,
                                                      rotationDeg: 0,
                                                      shadow: "small",
                                                      shadowColor: G.xv,
                                                  },
                                              });
                                      l.push(...K([c], r, a));
                                  }
                                  let c = await (async function (e, t, i) {
                                      if (0 === e.length) return [];
                                      let r = getComputedStyle(document.body).fontFamily,
                                          a = "" === r ? "sans-serif" : r,
                                          s = new Worker(new URL("/assets/" + n.u(922518), n.b));
                                      try {
                                          return await new Promise((n, r) => {
                                              (s.addEventListener(
                                                  "message",
                                                  (e) => {
                                                      let {
                                                          data: { results: t, error: i },
                                                      } = e;
                                                      null != i ? r(Error(i)) : n(t ?? []);
                                                  },
                                                  { once: !0 },
                                              ),
                                                  s.addEventListener("error", (e) => r(Error(e.message)), { once: !0 }),
                                                  s.postMessage({
                                                      tracks: e,
                                                      canvasWidth: t,
                                                      canvasHeight: i,
                                                      fontFamily: a,
                                                  }));
                                          });
                                      } finally {
                                          s.terminate();
                                      }
                                  })(
                                      l.map((e) => {
                                          let { track: t } = e;
                                          return t;
                                      }),
                                      o,
                                      d,
                                  );
                                  return [
                                      {
                                          segments: l.map((e, t) => {
                                              let { track: n, start_ms: i, end_ms: r } = e,
                                                  { pngBase64: a, x: s, y: l, width: o, height: d } = c[t];
                                              return {
                                                  start_ms: i,
                                                  end_ms: r,
                                                  x: s,
                                                  y: l,
                                                  width: o,
                                                  height: d,
                                                  opacity: n.id === G.I4 ? 0.65 : 1,
                                                  kind: "bitmap",
                                                  png: a,
                                              };
                                          }),
                                      },
                                  ];
                              })(e.tracks ?? [], d, s.A.clips.getClipProtocolURLFromPath(e.filepath), {
                                  trimStartSec: c,
                                  trimEndSec: u,
                                  watermark: _,
                              }),
                    },
                    A = await s.A.app.getPath("temp"),
                    f = s.A.fileManager.join(A, "Discord Clips"),
                    h = `${crypto.randomUUID()}-${Date.now()}.mp4`,
                    I = s.A.fileManager.join(f, h),
                    { filepath: p, formattedForUpload: m } = await t.exportClipToFile(e.filepath, I, E);
                try {
                    let t = await s.A.clips.loadClip(p),
                        i = new Blob([t.data], { type: "video/mp4" });
                    if (e.type === G.nQ.SCREENSHOT || m) return i;
                    return (async function (e) {
                        let t,
                            { default: i } = await n.e(25777).then(n.t.bind(n, 293384, 19)),
                            r = i.createFile(!1),
                            a = new Promise((e) => {
                                r.onReady = e;
                            }),
                            s = await e.arrayBuffer();
                        for (let e of ((s.fileStart = 0),
                        r.appendBuffer(s),
                        r.flush(),
                        await a,
                        z()(null != r.boxes, "mp4boxInputFile.boxes should not be null after parsing"),
                        r.boxes))
                            "uuid" === e.type && (t = e.start);
                        let l = e.slice(0, t, e.type),
                            o = e.slice(t + 4, t + 8 + 16, e.type);
                        return new Blob([l, new Uint8Array([0, 0, 0, 24]), o], { type: e.type });
                    })(i);
                } finally {
                    await (async function (e) {
                        if ((0, N.xl)())
                            try {
                                await s.A.clips.deleteClip(e);
                            } catch {}
                    })(p);
                }
            } finally {
                eG(null);
                let t = performance.now();
                S.default.track(J.HAw.CLIP_EXPORTED, {
                    ...O.lc(),
                    ...O.Zy(e),
                    location_stack: i,
                    export_duration: t - o,
                });
            }
        })(...i);
    } finally {
        e();
    }
}
function eG(e) {
    (0, H.T)(e);
}
function ex(e) {
    a.h.dispatch({ type: "CLIPS_SET_AUTO_STASH_ENABLED", enabled: e });
}
function ek(e) {
    a.h.dispatch({ type: "CLIPS_AUTOCLIPS_STAFF_BYPASS_OVERRIDE", disabled: e });
}
function eF(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        n = arguments.length > 2 ? arguments[2] : void 0,
        i = (0, L.C5)("auto");
    if (
        (a.h.dispatch({ type: "CLIPS_SETTINGS_UPDATE", settings: { enableAutoclipping: e } }), !i && (0, L.C5)("auto"))
    ) {
        let { storageLocation: e } = b.Ay.getSettings();
        el(e, "Failed to reload clips after enabling autoclipping");
    }
    t && S.default.track(J.HAw.CLIPS_SETTINGS_UPDATED, { ...O.lc(), autoclips_enabled: e, location: n });
}
function eB(e, t) {
    a.h.dispatch({ type: "CLIPS_SIGNAL_CREATED", signal: e, timestamp: t });
}
function eV(e) {
    a.h.dispatch({ type: "CLIPS_ML_DETECTION", detections: e });
}
function eH() {
    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
    eB({ type: G.Gy.MANUAL, ...e });
}
