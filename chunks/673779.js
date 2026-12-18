(n.d(t, { C: () => no, A: () => nf }), n(321073));
var i,
    r,
    a,
    s,
    l,
    o,
    d,
    u,
    c,
    _ = n(824120),
    E = n.n(_),
    f = n(732787),
    A = n.n(f),
    h = n(353005),
    I = n.n(h),
    p = n(181370),
    m = n.n(p),
    g = n(115560),
    T = n(158390),
    S = n(517846),
    N = n(665260),
    C = n(972347),
    O = n(205693),
    R = n(499979),
    y = n(73153),
    L = n(157559),
    b = n(894539),
    D = n(124838);
let v = (0, n(400845).Ay)({
    kind: "user",
    name: "2026-05-ios-video-stabilization",
    defaultConfig: { mode: "off" },
    variations: { 1: { mode: "standard" }, 2: { mode: "low_latency" } },
});
var P = n(626584),
    M = n(444431),
    U = n(655087),
    w = n(680725),
    G = n(487329),
    x = n(451988),
    k =
        (((i = {}).RequestedSSRCsUpdate = "requested-ssrcs-update"),
        (i.RequestedStreamsUpdate = "requested-streams-update"),
        i);
class F extends C.A {
    logger;
    userId;
    streamId = null;
    resolutionWidth = 0;
    resolutionHeight = 0;
    zoom = 1;
    videoStream;
    audioSSRC = 0;
    incomingVideoEnabled = !0;
    delayedCall;
    constructor() {
        (super(),
            (this.logger = new P.A("GoLiveQualityManager")),
            this.logger.enableNativeLogger(!0),
            (this.delayedCall = new x.J_(500, () => {
                this.update();
            })));
    }
    delayedUpdate = () => {
        this.delayedCall.delay();
    };
    setUserID(e) {
        this.userId = e;
    }
    getUserID() {
        return this.userId;
    }
    updateAudioAndVideoStreamInfo(e, t) {
        this.audioSSRC = e;
        let n = t.find((e) => e.active);
        ((this.videoStream = n), this.update());
    }
    onIncomingVideoEnabled(e) {
        this.incomingVideoEnabled !== e &&
            (this.logger.info("onIncomingVideoEnabled", e), (this.incomingVideoEnabled = e), this.update());
    }
    update() {
        null != this.userId &&
            null != this.videoStream &&
            (this.incomingVideoEnabled ? this.requestStream() : this.stopStream());
    }
    requestStream() {
        null != this.videoStream && this.request({ [this.videoStream.ssrc]: 100 }, [this.videoStream.ssrc]);
    }
    stopStream() {
        null != this.videoStream && this.request({ [this.videoStream.ssrc]: 0 }, []);
    }
    request(e, t) {
        void 0 !== this.userId &&
            (t.forEach((t) => {
                (null == e.pixelCounts && (e.pixelCounts = {}),
                    e[t] > 0 &&
                        (e.pixelCounts[t] = Math.floor(
                            this.resolutionWidth * this.resolutionHeight * this.zoom * this.zoom,
                        )));
            }),
            this.emit("requested-ssrcs-update", this.userId, this.audioSSRC, t),
            this.emit("requested-streams-update", e));
    }
    setVideoSize(e, t, n) {
        this.streamId === e &&
            (null != t && ((this.resolutionWidth = t.width), (this.resolutionHeight = t.height)),
            null != n && (this.zoom = n),
            this.delayedUpdate());
    }
    setStreamId(e) {
        this.streamId !== e &&
            ((this.streamId = e),
            (this.resolutionWidth = 0),
            (this.resolutionHeight = 0),
            (this.zoom = 1),
            this.delayedUpdate());
    }
}
var B = n(474626),
    V = n(945810);
let H = (0, V.mj)({
        name: "2026-05-av1-bitrate-tuning",
        kind: "user",
        defaultConfig: { bitrate: 35e5 },
        variations: { 1: { bitrate: 3e6 }, 2: { bitrate: 25e5 } },
    }),
    j = (0, V.mj)({
        name: "2026-10-avx512-entropy-histogram",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    }),
    W = (0, n(600975).C)({
        kind: "user",
        id: "2024-06_rtc_pacer__simulcast",
        label: "RTC Pacer & Golive Simulcast",
        defaultConfig: {
            enabled: !0,
            fullname: "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/",
            simulcastEnabled: !1,
        },
        treatments: [
            {
                id: 1,
                label: "Golive Simulcast without prober 720p@500k",
                config: {
                    enabled: !0,
                    fullname: "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/",
                    simulcastEnabled: !0,
                },
            },
            {
                id: 2,
                label: "Golive Simulcast 720p@500k",
                config: {
                    enabled: !0,
                    fullname:
                        "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/worker-pacer,worker-pacer-probe",
                    simulcastEnabled: !0,
                },
            },
            {
                id: 3,
                label: "Golive with pacing",
                config: {
                    enabled: !0,
                    fullname: "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/worker-pacer",
                    simulcastEnabled: !1,
                },
            },
            {
                id: 4,
                label: "Golive with pacing and probing",
                config: {
                    enabled: !0,
                    fullname:
                        "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/worker-pacer,worker-pacer-probe",
                    simulcastEnabled: !1,
                },
            },
            {
                id: 5,
                label: "Golive Simulcast 720p@750k",
                config: {
                    enabled: !0,
                    fullname:
                        "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/worker-pacer-probe,worker-lq-floor-750k",
                    simulcastEnabled: !0,
                },
            },
            {
                id: 6,
                label: "Golive Simulcast 720p@1000k",
                config: {
                    enabled: !0,
                    fullname:
                        "bandwidth_estimation/trendline-window-duration-3750,robust-estimator/worker-pacer-probe,worker-lq-floor-1000k",
                    simulcastEnabled: !0,
                },
            },
        ],
    }),
    Y = {
        getConfig(e, t) {
            let n = W.getCurrentConfig({ location: "e1c55b_1" }, { autoTrackExposure: e });
            return (this.supportsBandwidthEstimationExperimentFullname(n.fullname, t) || (n.enabled = !1), n);
        },
        supportsBandwidthEstimationExperimentFullname(e, t) {
            let n = this.getMediaEngineExperiments(e);
            if (null === n) return !1;
            for (let e of n) if (!t.includes(e)) return !1;
            return !0;
        },
        getMediaEngineExperiments(e) {
            let t = e.split("/");
            return 3 !== t.length || "bandwidth_estimation" !== t[0]
                ? null
                : t[1].split(",").filter((e) => 0 !== e.length);
        },
    },
    K = (0, V.mj)({
        name: "2026-04-browser-transceiver-padding-removal",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    });
var $ = n(835498);
let z = (0, V.mj)({
        name: "2026-10-e2e-latency-measurement",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    X = (0, V.mj)({
        kind: "user",
        name: "2026-09-linux-gpu-decode",
        defaultConfig: { mode: "all" },
        variations: { 0: { mode: "all" }, 1: { mode: "disable_nvidia" }, 2: { mode: "disable_all" } },
    });
var q = n(624694),
    Q = n(731854);
let J = (0, V.mj)({
        name: "2026-02-process-boost-on-voice",
        kind: "user",
        defaultConfig: { processPriority: Q.E6.HIGH, threadPriorityConfiguration: 0 },
        variations: {
            1: { processPriority: Q.E6.NORMAL, threadPriorityConfiguration: 0 },
            2: { processPriority: Q.E6.NORMAL, threadPriorityConfiguration: 1 },
            3: { processPriority: Q.E6.NORMAL, threadPriorityConfiguration: 2 },
            4: { processPriority: Q.E6.NORMAL, threadPriorityConfiguration: 3 },
        },
    }),
    Z = (0, V.mj)({
        name: "2026-06-server-ladder",
        kind: "user",
        defaultConfig: { bitrate: 9e6, enabled: !1 },
        variations: { 1: { bitrate: 35e5, enabled: !0 } },
    }),
    ee = (0, V.mj)({
        name: "2026-09-single-cpu-copy",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    et = (0, V.mj)({
        name: "2026-10-voice-quality-scoring",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    en = (0, V.mj)({
        name: "2026-10-web-screen-share-audio",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    ei = (0, V.mj)({
        name: "2026-10-web-streaming-optimizations",
        kind: "user",
        defaultConfig: { degradationPreference: "default", motionContentHint: !1, cpuFallback: !1 },
        variations: {
            1: { degradationPreference: "maintain-framerate", motionContentHint: !1, cpuFallback: !1 },
            2: { degradationPreference: "default", motionContentHint: !0, cpuFallback: !1 },
            3: { degradationPreference: "maintain-framerate", motionContentHint: !0, cpuFallback: !1 },
            4: { degradationPreference: "balanced", motionContentHint: !1, cpuFallback: !1 },
            5: { degradationPreference: "maintain-resolution", motionContentHint: !0, cpuFallback: !1 },
            6: { degradationPreference: "maintain-resolution", motionContentHint: !0, cpuFallback: !0 },
        },
    });
var er = n(747016),
    ea = n(559633),
    es = n(669700);
class el {
    createdTime;
    timestampProducer;
    pending = !1;
    aloneSince;
    aloneWaitDuration = 0;
    joinTransitionId;
    joinIsGroupCreation = !1;
    joinedTime;
    reported = !1;
    constructor(e, t = R.TF) {
        ((this.createdTime = e), (this.timestampProducer = t));
    }
    start(e) {
        (this.clearJoin(), (this.pending = !0), e && (this.aloneSince ??= this.timestampProducer.now()));
    }
    clientDisconnected(e) {
        e <= 1 && this.pending && (this.aloneSince ??= this.timestampProducer.now());
    }
    proposalsReceived(e) {
        e > 1 && this.closeAlonePeriod();
    }
    socketLost() {
        (this.closeAlonePeriod(), this.end());
    }
    joinSucceeded(e, t) {
        this.pending &&
            null == this.joinTransitionId &&
            ((this.joinTransitionId = e),
            (this.joinIsGroupCreation = t),
            t && (this.joinedTime = this.timestampProducer.now()));
    }
    executed(e, t) {
        e !== this.joinTransitionId ||
            this.joinIsGroupCreation ||
            t ||
            (this.joinedTime = this.timestampProducer.now());
    }
    report(e) {
        if (e !== this.joinTransitionId) return {};
        let t = {};
        return (
            null == this.joinedTime ||
                this.reported ||
                ((this.reported = !0),
                (t = {
                    timeToDaveGroup: this.joinedTime - this.createdTime - this.aloneWaitDuration,
                    aloneWaitDuration: this.aloneWaitDuration,
                })),
            this.end(),
            t
        );
    }
    closeAlonePeriod() {
        null != this.aloneSince &&
            ((this.aloneWaitDuration += Math.max(0, this.timestampProducer.now() - this.aloneSince)),
            (this.aloneSince = void 0));
    }
    clearJoin() {
        ((this.joinTransitionId = void 0), (this.joinIsGroupCreation = !1), (this.joinedTime = void 0));
    }
    end() {
        ((this.pending = !1),
            this.clearJoin(),
            this.reported && ((this.aloneSince = void 0), (this.aloneWaitDuration = 0)));
    }
}
let eo = new Set();
function ed() {
    return { count: 0, totalDuration: 0, maxDuration: 0 };
}
class eu {
    timestampProducer;
    keyHolders = eo;
    inCall = eo;
    everInCall = new Set();
    open = new Map();
    summary = { beforeJoin: ed(), afterLeave: ed() };
    constructor(e = R.TF) {
        this.timestampProducer = e;
    }
    keyHoldersChanged(e) {
        ((this.keyHolders = e), this.update());
    }
    inCallUsersChanged(e) {
        ((this.inCall = new Set(e)), this.inCall.forEach((e) => this.everInCall.add(e)), this.update());
    }
    finish() {
        let e = this.timestampProducer.now();
        return (this.open.forEach((t, n) => this.close(n, t, e)), this.summary);
    }
    update() {
        let e = this.timestampProducer.now();
        (this.open.forEach((t, n) => {
            (!this.keyHolders.has(n) || this.inCall.has(n)) && this.close(n, t, e);
        }),
            this.keyHolders.forEach((t) => {
                this.inCall.has(t) ||
                    this.open.has(t) ||
                    this.open.set(t, { start: e, afterLeave: this.everInCall.has(t) });
            }));
    }
    close(e, t, n) {
        this.open.delete(e);
        let i = t.afterLeave ? this.summary.afterLeave : this.summary.beforeJoin,
            r = n - t.start;
        (i.count++, (i.totalDuration += r), (i.maxDuration = Math.max(i.maxDuration, r)));
    }
}
n(775443);
let ec = new Set();
class e_ {
    lastSeq = 0;
    groups = [{ seq: 0, members: ec }];
    pendingExecutes = new Set();
    installedSeq = 0;
    keyHolders = ec;
    mlsReset() {
        return (this.addGroup(++this.lastSeq, ec), this.recomputeKeyHolders());
    }
    mlsMessageSubmitted() {
        return { seq: ++this.lastSeq };
    }
    mlsMessageProcessed(e, t, n) {
        return (this.addGroup(n.seq, new Set(t)), 0 === e && this.install(n.seq), this.recomputeKeyHolders());
    }
    executeSubmitted() {
        let e = { seq: ++this.lastSeq };
        return (this.pendingExecutes.add(e), e);
    }
    executeAnswered(e, t, n) {
        return (
            !!this.pendingExecutes.delete(n) &&
            (0 !== e && "ignored" !== t && this.install(n.seq), this.recomputeKeyHolders())
        );
    }
    transitionPrepareSubmitted() {
        return { seq: ++this.lastSeq };
    }
    transitionPrepared(e, t) {
        return 0 === e && (this.install(t.seq), this.recomputeKeyHolders());
    }
    reset() {
        return (
            this.addGroup(++this.lastSeq, ec),
            this.install(this.lastSeq),
            this.pendingExecutes.clear(),
            this.recomputeKeyHolders()
        );
    }
    getInstalledUsers() {
        return this.keyAt(this.installedSeq);
    }
    getKeyHolders() {
        return this.keyHolders;
    }
    addGroup(e, t) {
        if (e < this.groups[0].seq) return;
        let n = this.groups.findIndex((t) => t.seq >= e);
        -1 === n
            ? this.groups.push({ seq: e, members: t })
            : this.groups.splice(n, +(this.groups[n].seq === e), { seq: e, members: t });
    }
    install(e) {
        ((this.installedSeq = Math.max(this.installedSeq, e)), this.prune());
    }
    keyAt(e) {
        return this.groups.findLast((t) => t.seq <= e)?.members ?? ec;
    }
    upcomingExecutes() {
        return [...this.pendingExecutes].filter((e) => e.seq > this.installedSeq);
    }
    prune() {
        let e = Math.min(this.installedSeq, ...this.upcomingExecutes().map((e) => e.seq)),
            t = this.groups.findLast((t) => t.seq <= e)?.seq ?? 0;
        this.groups = this.groups.filter((e) => e.seq >= t);
    }
    recomputeKeyHolders() {
        let e = new Set(this.getInstalledUsers());
        for (let t of this.upcomingExecutes()) this.keyAt(t.seq).forEach((t) => e.add(t));
        this.keyAt(this.lastSeq).forEach((t) => e.add(t));
        let t = this.keyHolders;
        return !(e.size === t.size && [...e].every((e) => t.has(e))) && ((this.keyHolders = 0 === e.size ? ec : e), !0);
    }
}
var eE = (((r = {}).INIT = "init"), (r.EPOCH = "epoch"), (r.TRANSITION = "transition"), r);
function ef(e) {
    return "number" == typeof e && Number.isInteger(e) && e >= 0 && e <= 65535 ? e : null;
}
function eA(e, t) {
    return e.length < t + 2 ? null : (e[t] << 8) | e[t + 1];
}
function eh(e) {
    return "object" != typeof e || null == e || Array.isArray(e) ? null : e;
}
function eI(e) {
    let t = eA(e, 0);
    return null == t ? null : { transitionId: t, message: e.slice(2) };
}
class ep {
    timestampProducer;
    mode = "none";
    modeSince = 0;
    summary = {
        encryptedDuration: 0,
        mirrorUncertainCount: 0,
        lingerCount: 0,
        lingerTotalDuration: 0,
        lingerMaxDuration: 0,
        lingerMaxCause: void 0,
    };
    hasGroup = !1;
    recipients = new Set();
    newestRoster = new Set();
    resetSinceInstall = !1;
    voiceStateUsers = new Set();
    connectedUsers = new Set();
    everPresent = new Set();
    openLingers = new Map();
    prepared = new Map();
    prepareSeq = 0;
    submitted = [];
    earlyExecutes = new Set();
    constructor(e = R.TF) {
        this.timestampProducer = e;
    }
    mlsInit() {
        ((this.hasGroup = !1), "encrypted" === this.mode && (this.resetSinceInstall = !0), this.update());
    }
    mlsMessageSubmitted(e) {
        this.submitted.push(e);
    }
    mlsMessageProcessed(e, t, n, i) {
        let r = this.submitted.indexOf(e);
        if ((this.submitted.splice(0, r + 1), !t)) {
            (this.earlyExecutes.delete(e), this.update());
            return;
        }
        ((this.hasGroup = !0),
            (this.newestRoster = new Set(i)),
            this.prepare(e, n),
            0 === e ? this.execute(e, !1) : this.earlyExecutes.delete(e) && this.execute(e, !0),
            this.update());
    }
    transitionPrepared(e, t) {
        (0 === e && this.prepared.forEach((e) => (e.stale = !0)),
            this.prepare(e, t),
            0 === e && this.execute(e, !1),
            this.update());
    }
    transitionExecuted(e) {
        if (!this.prepared.has(e)) {
            this.submitted.includes(e) && this.earlyExecutes.add(e);
            return;
        }
        (this.execute(e, !1), this.update());
    }
    voiceStateUsersChanged(e) {
        ((this.voiceStateUsers = new Set(e)),
            this.voiceStateUsers.forEach((e) => this.everPresent.add(e)),
            this.update());
    }
    connectedUsersChanged(e) {
        ((this.connectedUsers = new Set(e)),
            this.connectedUsers.forEach((e) => this.everPresent.add(e)),
            this.update());
    }
    finish() {
        if ("none" === this.mode) return;
        let e = this.timestampProducer.now();
        return (this.openLingers.forEach((t, n) => this.closeLinger(n, t, !1, e)), this.setMode("none"), this.summary);
    }
    isPresent(e) {
        return this.voiceStateUsers.has(e) || this.connectedUsers.has(e);
    }
    prepare(e, t) {
        let n = this.prepared.get(e),
            i = null != n && (n.uncertain || n.protocolVersion !== t);
        this.prepared.set(e, { protocolVersion: t, prepareSeq: ++this.prepareSeq, stale: !1, uncertain: i });
    }
    execute(e, t) {
        let n = this.prepared.get(e);
        if (null != n) {
            if ((this.prepared.delete(e), n.stale)) return void this.summary.mirrorUncertainCount++;
            (this.prepared.forEach((t) => {
                (0 === e || t.prepareSeq < n.prepareSeq) && (t.stale = !0);
            }),
                (t || n.uncertain || this.submitted.length > 0) && this.summary.mirrorUncertainCount++,
                0 === n.protocolVersion
                    ? ((this.hasGroup = !1), (this.recipients = new Set()), this.setMode("passthrough"))
                    : this.hasGroup
                      ? ((this.recipients = new Set(this.newestRoster)), this.setMode("encrypted"))
                      : ((this.recipients = new Set()), this.setMode("no_key")),
                (this.resetSinceInstall = !1));
        }
    }
    setMode(e) {
        let t = this.timestampProducer.now();
        ("encrypted" === this.mode && (this.summary.encryptedDuration += t - this.modeSince),
            (this.mode = e),
            (this.modeSince = t));
    }
    update() {
        let e = this.timestampProducer.now(),
            t = "encrypted" === this.mode;
        (this.openLingers.forEach((n, i) => {
            t && this.recipients.has(i) && !this.isPresent(i)
                ? ((n.removed ||= !this.newestRoster.has(i)), (n.resetDuring ||= this.resetSinceInstall))
                : this.closeLinger(i, n, this.isPresent(i), e);
        }),
            t &&
                this.recipients.forEach((t) => {
                    this.isPresent(t) ||
                        this.openLingers.has(t) ||
                        this.openLingers.set(t, {
                            start: e,
                            wasPresentAtStart: this.everPresent.has(t),
                            removed: !this.newestRoster.has(t),
                            resetDuring: this.resetSinceInstall,
                        });
                }));
    }
    closeLinger(e, t, n, i) {
        let r;
        (this.openLingers.delete(e),
            (r = t.wasPresentAtStart
                ? t.resetDuring
                    ? "reset_gap"
                    : t.removed
                      ? "pending_execute"
                      : "not_removed"
                : n
                  ? "join_lead"
                  : "ghost"));
        let a = i - t.start,
            s = this.summary;
        (s.lingerCount++,
            (s.lingerTotalDuration += a),
            (null == s.lingerMaxCause || a > s.lingerMaxDuration) &&
                ((s.lingerMaxDuration = a), (s.lingerMaxCause = r)));
    }
}
var em = n(714763),
    eg = n(58663),
    eT = n(598476),
    eS = n(265813),
    eN =
        (((a = {}).HEADPHONES = "headphones"),
        (a.SPEAKERS = "speakers"),
        (a.BLUETOOTH_UNKNOWN = "bluetooth_unknown"),
        (a.BUILTIN_AMBIGUOUS = "builtin_ambiguous"),
        (a.UNKNOWN = "unknown"),
        a),
    eC = n(738566),
    eO = n(46653),
    eR = n(24898),
    ey = n(833473),
    eL = n(829997);
let eb = {
        off_unsupported: "duration_off_unsupported_ms",
        off_experiment: "duration_off_experiment_ms",
        off_user: "duration_off_user_ms",
        off_override: "duration_off_override_ms",
        idle: "duration_idle_ms",
        active: "duration_active_ms",
        active_mono: "duration_active_mono_ms",
        failed_init: "duration_failed_init_ms",
        failed_hrtf: "duration_failed_hrtf_ms",
        failed_mix_timeout: "duration_failed_mix_timeout_ms",
    },
    eD = Object.values(eN),
    ev = {
        mixUs: "mix_us",
        positioningUs: "positioning_us",
        renderUs: "render_us",
        reflectionsSimUs: "reflections_sim_us",
    },
    eP = ["mean", "p75", "p95", "p99", "max"];
function eM() {
    let e = eC.A.getConfig({ location: "SpatialAudioSessionStats" }, { autoTrackExposure: !1 }),
        t = eO.default.getId(),
        n = null != t ? eT.A.getAssignment("user", t, eC.A.definition.name) : void 0;
    return {
        enabled: e.enabled,
        positioningModel: e.positioningModel,
        variantId: null == n || n.useAsEligibility ? null : n.variantId,
    };
}
function eU() {
    return {
        status: ey.A.getSpatialAudioStatus(),
        outputDeviceId: eR.Ay.getOutputDeviceId(),
        outputDevices: eR.Ay.getOutputDevices(),
        overrideSource: ey.A.getSpatialAudioOverrideSource(),
        isSpatial: ey.A.getSpatialAudioOverrides().isSpatial,
        userSetting: ey.A.getUserAgnosticState().enabled,
        userEnabled: ey.A.isSpatialAudioEnabled(),
        supported: eR.Ay.supports(Q.O5.SPATIAL_AUDIO),
    };
}
function ew(e, t) {
    return {
        ...e,
        state: (function (e, t) {
            if (!(e.isSpatial ?? (t && e.userEnabled)))
                return !1 === e.isSpatial ? "off_override" : t ? "off_user" : "off_experiment";
            if (!e.supported) return "off_unsupported";
            switch (e.status) {
                case Q.D1.ACTIVE:
                    return "active";
                case Q.D1.MONO_OUTPUT:
                    return "active_mono";
                case Q.D1.INIT_FAILED:
                    return "failed_init";
                case Q.D1.HRTF_FAILED:
                    return "failed_hrtf";
                case Q.D1.MIX_TIMEOUT:
                    return "failed_mix_timeout";
                default:
                    return "idle";
            }
        })(e, t),
        outputClass: (function (e) {
            if (null == e || e.disabled || e.id === Q.dx) return "unknown";
            switch (e.windowsEndpointFormFactor) {
                case "Headphones":
                case "Headset":
                    return "headphones";
                case "Speakers":
                case "DigitalAudioDisplayDevice":
                case "SPDIF":
                    return "speakers";
            }
            if ((0, eS.A)(e.hardwareId)) return "bluetooth_unknown";
            switch (e.macosTransportType) {
                case "bluetooth":
                case "bluetoothle":
                    return "bluetooth_unknown";
                case "hdmi":
                case "displayport":
                case "airplay":
                    return "speakers";
                case "builtin":
                    return "builtin_ambiguous";
            }
            return "unknown";
        })(e.outputDevices[e.outputDeviceId]),
    };
}
class eG {
    timestampProducer;
    experiment = eM();
    current = ew(eU(), this.experiment.enabled);
    lastTimestamp;
    frozen = !1;
    durations = new Map();
    lastOverrideSource = eL.u.NONE;
    anyOverride = !1;
    outputClassAtStart = eN.UNKNOWN;
    numOutputClassChanges = 0;
    numStatusChanges = 0;
    numMonoTransitions = 0;
    numUserToggles = 0;
    firstFailureStatus = null;
    maxRemoteAudioSources = 0;
    nativeWindowIsWhole = Promise.resolve(!1);
    constructor(e = R.TF) {
        ((this.timestampProducer = e), (this.lastTimestamp = this.timestampProducer.now()), this.resetCounters());
    }
    start() {
        (ey.A.addChangeListener(this.handleStoreChange),
            eR.Ay.addChangeListener(this.handleStoreChange),
            eT.A.addChangeListener(this.refreshExperiment),
            this.resetNativeStats());
    }
    stop() {
        (ey.A.removeChangeListener(this.handleStoreChange),
            eR.Ay.removeChangeListener(this.handleStoreChange),
            eT.A.removeChangeListener(this.refreshExperiment));
    }
    freeze() {
        (this.accrue(), (this.frozen = !0));
    }
    restartForFragment(e) {
        (this.refreshExperiment(),
            this.durations.clear(),
            this.resetCounters(),
            (this.maxRemoteAudioSources = e),
            (this.frozen = !1),
            (this.lastTimestamp = this.timestampProducer.now()));
    }
    setRemoteAudioSourceCount(e) {
        this.maxRemoteAudioSources = Math.max(this.maxRemoteAudioSources, e);
    }
    shouldReport() {
        return (
            this.refreshExperiment(), this.current.supported && (null != this.experiment.variantId || this.anyOverride)
        );
    }
    getStats() {
        this.refreshExperiment();
        let { enabled: e, positioningModel: t, variantId: n } = this.experiment,
            i = this.current.userSetting,
            r = {
                experiment_variant_id: n,
                experiment_enabled: e,
                positioning_model_experiment: "" !== t ? t : "ahead",
                mixer_override_source: this.lastOverrideSource,
                any_non_experiment_override: this.anyOverride,
                user_setting: null == i ? "unset" : i ? "on" : "off",
                num_user_toggles: this.numUserToggles,
                spatial_supported: this.current.supported,
                duration_connected_ms: Object.values(eb).reduce((e, t) => e + (this.durations.get(t) ?? 0), 0),
                num_status_changes: this.numStatusChanges,
                num_mono_transitions: this.numMonoTransitions,
                first_failure_status: this.firstFailureStatus,
                output_class_at_start: this.outputClassAtStart,
                num_output_class_changes: this.numOutputClassChanges,
                output_device_is_default: this.current.outputDeviceId === Q.dx,
                max_remote_audio_sources: this.maxRemoteAudioSources,
            };
        for (let e of Object.values(eb)) r[e] = this.durations.get(e) ?? 0;
        for (let e of eD)
            for (let t of [`duration_output_${e}_ms`, `duration_active_output_${e}_ms`])
                r[t] = this.durations.get(t) ?? 0;
        return r;
    }
    async takeNativeStats() {
        let e = this.nativeWindowIsWhole,
            t = this.resetNativeStats(),
            [n, { stats: i }] = await Promise.all([e, t]);
        return (function (e) {
            let t = {
                mix_frames: e?.mixFrames ?? null,
                mix_frames_over_budget: e?.mixFramesOverBudget ?? null,
                reflections_sim_runs: e?.reflectionsSimRuns ?? null,
                max_sources: e?.maxSources ?? null,
                max_audible_sources: e?.maxAudibleSources ?? null,
                max_pinned_sources: e?.maxPinnedSources ?? null,
                positioning_model_effective: e?.positioningModel ?? null,
                mix_call_us_max: e?.mixCallUsMax ?? null,
                mix_calls_over_10ms: e?.mixCallsOver10Ms ?? null,
                mix_calls_over_100ms: e?.mixCallsOver100Ms ?? null,
            };
            for (let n of Object.keys(ev)) {
                let i = ev[n],
                    r = e?.[n];
                for (let e of eP) t[`${i}_${e}`] = null != r ? Math.round(r[e]) : null;
            }
            return t;
        })(n ? i : null);
    }
    dropNativeStats() {
        this.resetNativeStats();
    }
    resetNativeStats() {
        let e = (async function () {
            let e,
                t = new Promise((t) => {
                    e = setTimeout(() => t({ stats: null, answeredInTime: !1 }), 1e3);
                });
            try {
                return await Promise.race([
                    (async function () {
                        return { stats: await eR.Ay.getMediaEngine().getSpatialAudioStats(!0), answeredInTime: !0 };
                    })(),
                    t,
                ]);
            } catch {
                return { stats: null, answeredInTime: !1 };
            } finally {
                clearTimeout(e);
            }
        })();
        return (
            (this.nativeWindowIsWhole = (async function (e) {
                return (await e).answeredInTime;
            })(e)),
            e
        );
    }
    resetCounters() {
        ((this.lastOverrideSource = this.current.overrideSource),
            (this.anyOverride = this.current.overrideSource !== eL.u.NONE),
            (this.outputClassAtStart = this.current.outputClass),
            (this.numOutputClassChanges = 0),
            (this.numStatusChanges = 0),
            (this.numMonoTransitions = 0),
            (this.numUserToggles = 0),
            (this.firstFailureStatus = this.isFailure(this.current.state) ? this.current.state : null));
    }
    isFailure(e) {
        return "failed_init" === e || "failed_hrtf" === e || "failed_mix_timeout" === e;
    }
    add(e, t) {
        this.durations.set(e, (this.durations.get(e) ?? 0) + t);
    }
    accrue() {
        let e = this.timestampProducer.now(),
            t = Math.max(0, e - this.lastTimestamp);
        if (((this.lastTimestamp = e), this.frozen || 0 === t)) return;
        let { state: n, outputClass: i } = this.current;
        (this.add(eb[n], t),
            this.add(`duration_output_${i}_ms`, t),
            "active" === n && this.add(`duration_active_output_${i}_ms`, t));
    }
    handleStoreChange = () => {
        var e;
        let t = eU();
        ((e = this.current),
            (t.status !== e.status ||
                t.outputDeviceId !== e.outputDeviceId ||
                t.outputDevices !== e.outputDevices ||
                t.overrideSource !== e.overrideSource ||
                t.isSpatial !== e.isSpatial ||
                t.userSetting !== e.userSetting ||
                t.userEnabled !== e.userEnabled ||
                t.supported !== e.supported) &&
                this.update(t));
    };
    refreshExperiment = () => {
        ((this.experiment = eM()), this.update(eU()));
    };
    update(e) {
        this.accrue();
        let t = this.current,
            n = ew(e, this.experiment.enabled);
        ((this.current = n),
            n.status !== t.status &&
                (this.numStatusChanges++, n.status === Q.D1.MONO_OUTPUT && this.numMonoTransitions++),
            null == this.firstFailureStatus && this.isFailure(n.state) && (this.firstFailureStatus = n.state),
            n.outputClass !== t.outputClass && this.numOutputClassChanges++,
            n.userSetting !== t.userSetting && this.numUserToggles++,
            n.overrideSource !== eL.u.NONE && ((this.lastOverrideSource = n.overrideSource), (this.anyOverride = !0)));
    }
}
var ex = n(967347),
    ek =
        (((s = {}).Fma = "fma"),
        (s.Aes = "aes"),
        (s.Sha = "sha"),
        (s.AvxIfma = "avxifma"),
        (s.AvxVnni = "avxvnni"),
        (s.Avx2 = "avx2"),
        (s.Avx512icl = "avx512icl"),
        (s.NeonDotprod = "neondotprod"),
        s);
n(855986);
let eF = "2026-03-surface-direct-renderer",
    eB = (0, V.mj)({
        kind: "user",
        name: eF,
        defaultConfig: { enableSurfaceDirectRenderer: !1 },
        variations: { 1: { enableSurfaceDirectRenderer: !0 } },
    });
var eV = n(446685),
    eH = n(734057),
    ej = n(71393),
    eW = n(495867),
    eY = n(412780),
    eK = n(873985),
    e$ = n(287809),
    ez = n(977997),
    eX = n(129230),
    eq = n(353835),
    eQ = n(209489),
    eJ = n(723702),
    eZ = n(927578),
    e0 = n(856383),
    e1 = n(998218),
    e2 = n(77729),
    e3 = n(435558),
    e6 = n.n(e3);
let e8 = [];
class e5 {
    bytes = {};
    static create() {
        let e = new e5();
        return (e8.push(e), e.record);
    }
    record = (e) => {
        if (null != e) {
            for (let t in e.rtp.inbound)
                for (let n of e.rtp.inbound[t]) {
                    let e = `inbound-${t}-${n.type}`;
                    (e in this.bytes || (this.bytes[e] = 0), (this.bytes[e] = n.bytesReceived));
                }
            for (let t of e.rtp.outbound) {
                let e = `outbound-${t.type}`;
                (e in this.bytes || (this.bytes[e] = 0), (this.bytes[e] = t.bytesSent));
            }
        }
    };
    getTotalBytes() {
        return e6().sum(Object.values(this.bytes));
    }
}
var e4 = n(507821),
    e7 = n(652215);
class e9 {
    current = null;
    history = [];
    constructor(e, t) {
        null != e && this.update(e, t);
    }
    reset(e) {
        ((this.current = null), (this.history = []), null != e && this.update(e));
    }
    update(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, R.tB)();
        this.current !== e && ((this.current = e), this.history.push({ state: e, startTime: t }));
    }
    getVoiceConnectionSuccessStats() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, R.tB)(),
            t = this.getStateDurations(e);
        function n(e) {
            return e6().sumBy(t, (t) => (t.state === e ? t.durationMs : 0));
        }
        return {
            state_awaiting_endpoint_ms: n(e7.S7L.AWAITING_ENDPOINT),
            state_authenticating_ms: n(e7.S7L.AUTHENTICATING),
            state_connecting_ms: n(e7.S7L.CONNECTING),
            state_disconnected_ms: n(e7.S7L.DISCONNECTED),
            state_ice_checking_ms: n(e7.S7L.ICE_CHECKING),
            state_no_route_ms: n(e7.S7L.NO_ROUTE),
            state_rtc_connecting_ms: n(e7.S7L.RTC_CONNECTING),
            state_rtc_disconnected_ms: n(e7.S7L.RTC_DISCONNECTED),
        };
    }
    getStateDurations(e) {
        if (0 === this.history.length) return [];
        let t = (function (e, t) {
                if (e.length < 2) return [];
                let n = [],
                    i = e[0];
                for (let r = 1; r < e.length; r++) {
                    let a = e[r];
                    (n.push(t(i, a)), (i = a));
                }
                return n;
            })(this.history, (e, t) => ({ state: e.state, durationMs: t.startTime - e.startTime })),
            n = () => {
                let t = e6().last(this.history);
                return { state: t.state, durationMs: e - t.startTime };
            };
        return (t.push(n()), t);
    }
}
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162), n(938796), n(508300));
var te = n(284009),
    tt = n.n(te);
let tn = (0, V.mj)({
    name: "2026-04-voice-gateway-protocol-version",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var ti = n(111162),
    tr = n(927813);
function ta() {}
var ts =
    (((l = {})[(l.AUTHENTICATION_FAILED = 4004)] = "AUTHENTICATION_FAILED"),
    (l[(l.INVALID_SESSION = 4006)] = "INVALID_SESSION"),
    (l[(l.SERVER_NOT_FOUND = 4011)] = "SERVER_NOT_FOUND"),
    (l[(l.SERVER_CRASH = 4015)] = "SERVER_CRASH"),
    (l[(l.CANCELED = 4016)] = "CANCELED"),
    (l[(l.HEARTBEAT_TIMEOUT = 4800)] = "HEARTBEAT_TIMEOUT"),
    (l[(l.UNRESUMABLE = 4801)] = "UNRESUMABLE"),
    (l[(l.RESET_BACKOFF = 4802)] = "RESET_BACKOFF"),
    (l[(l.REPEATED_MLS_INVALID_MESSAGES = 4803)] = "REPEATED_MLS_INVALID_MESSAGES"),
    (l[(l.DAVE_DOWNGRADE_REFUSED = 4804)] = "DAVE_DOWNGRADE_REFUSED"),
    (l[(l.DAVE_INVALID_MESSAGE = 4805)] = "DAVE_INVALID_MESSAGE"),
    l);
let tl = 20 * tr.A.Millis.SECOND,
    to = +tr.A.Millis.MINUTE,
    td = 5 * tr.A.Millis.SECOND;
function tu(e) {
    return e.map((e) => ({
        name: e.name,
        type: e.type,
        priority: 1e3 * e.priority,
        payload_type: e.payloadType,
        rtx_payload_type: e.rtxPayloadType,
        encode: e.encode,
        decode: e.decode,
    }));
}
function tc(e) {
    return e?.map((e) => ({
        type: e.type,
        rid: e.rid,
        ssrc: e.ssrc,
        active: e.active,
        quality: e.quality,
        rtx_ssrc: e.rtxSsrc,
        max_bitrate: e.maxBitrate,
        max_framerate: e.maxFrameRate,
        max_resolution:
            null != e.maxResolution
                ? { type: e.maxResolution.type, width: e.maxResolution.width, height: e.maxResolution.height }
                : void 0,
    }));
}
function t_(e) {
    return (
        e?.map((e) => {
            var t;
            return {
                type:
                    "audio" === (t = e.type)
                        ? Q.mI.AUDIO
                        : "test" === t
                          ? Q.mI.TEST
                          : "screen" === t
                            ? Q.mI.SCREEN
                            : Q.mI.VIDEO,
                rid: e.rid,
                ssrc: e.ssrc,
                rtxSsrc: e.rtx_ssrc,
                active: e.active,
                quality: e.quality,
                maxBitrate: e.max_bitrate,
                maxFrameRate: e.max_framerate,
                maxResolution:
                    null != e.max_resolution
                        ? {
                              type: e.max_resolution.type,
                              width: e.max_resolution.width,
                              height: e.max_resolution.height,
                          }
                        : void 0,
            };
        }) ?? []
    );
}
var tE =
    (((o = {}).Connecting = "connecting"),
    (o.Connect = "connect"),
    (o.Disconnect = "disconnect"),
    (o.Resuming = "resuming"),
    (o.Ready = "ready"),
    (o.SelectProtocolAck = "select-protocol-ack"),
    (o.SfuUpdate = "sfu-update"),
    (o.Speaking = "speaking"),
    (o.Video = "video"),
    (o.Ping = "ping"),
    (o.ClientConnect = "client-connect"),
    (o.ClientDisconnect = "client-disconnect"),
    (o.Codecs = "codecs"),
    (o.MediaSessionId = "media-session-id"),
    (o.MediaSinkWants = "media-sink-wants"),
    (o.VoiceBackendVersion = "voice-backend-version"),
    (o.KeyframeInterval = "keyframe-interval"),
    (o.ChannelOptionsUpdateSecureFramesProtocol = "update-secure-frames-protocol"),
    (o.Flags = "flags"),
    (o.Platform = "platform"),
    (o.SDP = "sdp"),
    (o.Encryption = "encryption"),
    (o.BandwidthEstimationExperiment = "bandwidth-estimation-experiment"),
    (o.SecureFramesInit = "secure-frames-init"),
    (o.SecureFramesPrepareTransition = "secure-frames-prepare-transition"),
    (o.SecureFramesExecuteTransition = "secure-frames-execute-transition"),
    (o.SecureFramesPrepareEpoch = "secure-frames-prepare-epoch"),
    (o.MLSExternalSenderPackage = "mls-external-sender-package"),
    (o.MLSProposals = "mls-proposals"),
    (o.MLSPrepareCommitTransition = "mls-prepare-commit-transition"),
    (o.MLSWelcome = "mls-welcome"),
    (o.ReceiveMessage = "receive-message"),
    (o.SendMessage = "send-message"),
    (o.WebTransportAck = "web-transport-ack"),
    o);
class tf extends C.A {
    url;
    logger;
    backoff = new T.A(1e3, 5e3);
    webSocket;
    connectionState;
    heartbeatInterval;
    helloTimeout;
    heartbeater;
    lastHeartbeatAckTime;
    expeditedHeartbeatTimeout;
    heartbeatAck;
    heartbeatIntervalModifier;
    connectionStartTime;
    lastRecvSeqNum;
    sessionId;
    serverId;
    channelId;
    token;
    resumable;
    serverVersion = 0;
    constructor(e, t = Q.x.DEFAULT) {
        (super(),
            (this.url = e),
            (this.logger = new P.A(`RTCControlSocket(${t})`)),
            this.logger.enableNativeLogger(!0),
            (this.webSocket = null),
            (this.connectionState = 0),
            (this.helloTimeout = null),
            (this.lastHeartbeatAckTime = null),
            (this.heartbeatInterval = null),
            (this.heartbeater = null),
            (this.heartbeatAck = !0),
            (this.expeditedHeartbeatTimeout = null),
            (this.heartbeatIntervalModifier = 1),
            (this.connectionStartTime = 0),
            (this.lastRecvSeqNum = null),
            (this.sessionId = null),
            (this.serverId = null),
            (this.channelId = null),
            (this.token = null),
            (this.resumable = !1));
    }
    createWebSocket() {
        (this.logger.info(`[CONNECT] ${this.url}`),
            null !== this.webSocket &&
                (this.logger.error("Connect called with already existing websocket"),
                this.cleanupWebSocket((e) => e.close(4e3))),
            (this.connectionStartTime = (0, R.tB)()),
            (this.helloTimeout = setTimeout(() => {
                let e = (0, R.tB)() - this.connectionStartTime;
                this.handleClose(!1, 0, `The connection timed out after ${e} ms - did not receive OP_HELLO in time.`);
            }, tl)));
        let e = (function (e) {
                let { location: t, supportsSfuUpdate: n } = e;
                return n && tn.getConfig({ location: t }).enabled ? 10 : 9;
            })({ location: "RTCControlSocket", supportsSfuUpdate: eR.Ay.supports(Q.O5.UDP_ENDPOINT_UPDATE) }),
            t = (this.webSocket = new WebSocket(`${this.url}?v=${e}`));
        ((t.binaryType = "arraybuffer"),
            (t.onopen = () => {
                (1 === this.connectionState
                    ? this.emit("connect")
                    : 5 === this.connectionState && this.doResumeOrClose(),
                    (this.connectionState = 4));
                let e = (0, R.tB)() - this.connectionStartTime;
                (this.logger.info(`[CONNECTED] ${this.url} in ${e} ms`), this.emit("ping", Math.round(e / 2)));
            }),
            (t.onmessage = (e) => {
                let t, n;
                if (e.data instanceof ArrayBuffer) {
                    if (null == (t = this.parseBinaryMessage(e.data)))
                        return void this.disconnectForInvalidDaveMessage("binary frame shorter than its header");
                } else t = JSON.parse(e.data);
                let { op: i, seq: r, d: a } = t;
                if (
                    (this.emit("receive-message", i, a),
                    r && (this.lastRecvSeqNum = r),
                    ti.default.isLoggingGatewayEvents)
                )
                    if (a instanceof Uint8Array) {
                        let e = [...a].map((e) => e.toString(16).padStart(2, "0")).join("");
                        this.logger.info(`~> ${i}: 0x${e}`);
                    } else this.logger.info(`~> ${i}: ${JSON.stringify(a)}`);
                switch (i) {
                    case 8:
                        (this.clearHelloTimeout(), this.handleHello(a));
                        break;
                    case 2:
                        this.handleReady(a);
                        break;
                    case 33:
                        this.emit("sfu-update", a);
                        break;
                    case 9:
                        this.handleResumed(a);
                        break;
                    case 4:
                        (this.emit("select-protocol-ack"),
                            a.bandwidth_estimation_experiment &&
                                this.emit("bandwidth-estimation-experiment", a.bandwidth_estimation_experiment),
                            this.emit("codecs", a.audio_codec, a.video_codec),
                            a.media_session_id && this.emit("media-session-id", a.media_session_id),
                            a.sdp ? this.emit("sdp", a.sdp) : a.mode && this.emit("encryption", a.mode, a.secret_key),
                            a.keyframe_interval && this.emit("keyframe-interval", a.keyframe_interval));
                        let s = null == (n = eh(a)) ? null : ef(n.dave_protocol_version);
                        if (null == s) {
                            this.disconnectForInvalidDaveMessage(`op ${i} dave_protocol_version`);
                            break;
                        }
                        (this.emit("secure-frames-init", s), (this.resumable = !0));
                        break;
                    case 5:
                        let l = a.speaking;
                        ("boolean" == typeof l && (l = l ? Q.ME.VOICE : Q.ME.NONE),
                            this.emit("speaking", a.user_id, a.ssrc, l));
                        break;
                    case 3:
                        this.sendHeartbeat();
                        break;
                    case 6:
                        this.handleHeartbeatAck(a);
                        break;
                    case 12:
                        this.emit("video", a.user_id, a.audio_ssrc, a.video_ssrc, t_(a.streams));
                        break;
                    case 11:
                        this.emit("client-connect", a.user_ids);
                        break;
                    case 13:
                        this.emit("client-disconnect", a.user_id);
                        break;
                    case 14:
                        ((null != a.audio_codec || null != a.video_codec) &&
                            this.emit("codecs", a.audio_codec, a.video_codec),
                            null != a.media_session_id && this.emit("media-session-id", a.media_session_id),
                            a.keyframe_interval && this.emit("keyframe-interval", a.keyframe_interval));
                        break;
                    case 15:
                        this.emit("media-sink-wants", a);
                        break;
                    case 16:
                        null != a.voice &&
                            null != a.rtc_worker &&
                            this.emit("voice-backend-version", a.voice, a.rtc_worker);
                        break;
                    case 18:
                        null != a.flags && null != a.user_id && this.emit("flags", a.user_id, a.flags);
                        break;
                    case 20:
                        null != a.platform && null != a.user_id && this.emit("platform", a.user_id, a.platform);
                        break;
                    case 21: {
                        let e = (function (e) {
                            let t = eh(e);
                            if (null == t) return null;
                            let n = ef(t.transition_id),
                                i = ef(t.protocol_version);
                            return null == n || null == i ? null : { transitionId: n, protocolVersion: i };
                        })(a);
                        if (null == e) {
                            this.disconnectForInvalidDaveMessage(`op ${i}`);
                            break;
                        }
                        this.emit("secure-frames-prepare-transition", e.transitionId, e.protocolVersion);
                        break;
                    }
                    case 22: {
                        let e,
                            t = null == (e = eh(a)) ? null : ef(e.transition_id);
                        if (null == t) {
                            this.disconnectForInvalidDaveMessage(`op ${i}`);
                            break;
                        }
                        this.emit("secure-frames-execute-transition", t);
                        break;
                    }
                    case 24: {
                        let e = (function (e) {
                            let t = eh(e);
                            if (null == t) return null;
                            let { epoch: n } = t;
                            if ("number" != typeof n || !Number.isSafeInteger(n) || n < 0) return null;
                            let i = ef(t.protocol_version);
                            return null == i ? null : { epoch: String(n), protocolVersion: i };
                        })(a);
                        if (null == e) {
                            this.disconnectForInvalidDaveMessage(`op ${i}`);
                            break;
                        }
                        this.emit("secure-frames-prepare-epoch", e.epoch, e.protocolVersion);
                        break;
                    }
                    case 25:
                        this.emit("mls-external-sender-package", a);
                        break;
                    case 27:
                        this.emit("mls-proposals", a);
                        break;
                    case 29: {
                        let e = eI(a);
                        if (null == e) {
                            this.disconnectForInvalidDaveMessage(`op ${i}`);
                            break;
                        }
                        this.emit("mls-prepare-commit-transition", e.transitionId, e.message);
                        break;
                    }
                    case 30: {
                        let e = eI(a);
                        if (null == e) {
                            this.disconnectForInvalidDaveMessage(`op ${i}`);
                            break;
                        }
                        this.emit("mls-welcome", e.transitionId, e.message);
                        break;
                    }
                    case 35:
                        if (null != a.certificates && null != a.token) {
                            let e = [];
                            for (let t of a.certificates)
                                null != t.algorithm &&
                                    null != t.hash &&
                                    e.push({
                                        algorithm: t.algorithm,
                                        value: Uint8Array.from(atob(t.hash), (e) => e.charCodeAt(0)),
                                    });
                            this.emit("web-transport-ack", a.token, e);
                        }
                        break;
                    default:
                        this.logger.info(`Unhandled op ${i}`);
                }
            }),
            (t.onerror = () => this.handleClose(!1, 0, "An error with the websocket occurred")),
            (t.onclose = (e) => {
                let { wasClean: t, code: n, reason: i } = e;
                return this.handleClose(t, n, i);
            }));
    }
    send(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
            n = this.webSocket;
        if (null == n || n.readyState !== WebSocket.OPEN) return;
        let i = JSON.stringify({ op: e, d: t });
        (ti.default.isLoggingGatewayEvents && this.logger.info(`<~ ${i}`), this.emit("send-message", e, t));
        try {
            n.send(i);
        } catch (e) {}
    }
    sendBinary(e, t) {
        let n = this.webSocket;
        if (null == n || n.readyState !== WebSocket.OPEN) return;
        let i = new Uint8Array(t.byteLength + 1);
        ((i[0] = e), i.set(t, 1));
        try {
            n.send(i.buffer);
        } catch (e) {}
    }
    doResumeOrClose() {
        let e = (0, R.tB)();
        null !== this.serverId &&
        null !== this.channelId &&
        null !== this.token &&
        null !== this.sessionId &&
        this.resumable &&
        (null == this.lastHeartbeatAckTime || e - this.lastHeartbeatAckTime <= to)
            ? (this.doResume(), (this.lastHeartbeatAckTime = e))
            : this.disconnect(!1, 4801, "Cannot resume connection.");
    }
    doResume() {
        let e = this.lastRecvSeqNum ?? -1;
        (this.logger.info(
            `[RESUME] resuming session. serverId=${this.serverId ?? ""} channelId=${this.channelId ?? ""} sessionId=${this.sessionId ?? ""} seqAck=${e}`,
        ),
            this.emit("resuming"),
            (this.connectionState = 3),
            this.send(7, {
                token: this.token,
                session_id: this.sessionId,
                server_id: this.serverId,
                channel_id: this.channelId,
                seq_ack: e,
            }));
    }
    handleHello(e) {
        if (((this.serverVersion = e.v ?? 3), this.serverVersion <= 3)) {
            let t = eJ.isPlatformEmbedded ? 0.25 : 0.1;
            this.heartbeatInterval = e.heartbeat_interval * t;
        } else
            ((this.heartbeatInterval = e.heartbeat_interval * this.heartbeatIntervalModifier),
                eJ.isPlatformEmbedded || (this.heartbeatInterval = Math.min(td, this.heartbeatInterval ?? 0 / 0)));
        let t = (0, R.tB)() - this.connectionStartTime;
        (this.logger.info(
            `[HELLO] heartbeat interval: ${this.heartbeatInterval ?? "??"}, version: ${this.serverVersion}, took ${t} ms`,
        ),
            this.startHeartbeater());
    }
    handleReady(e) {
        this.backoff.succeed();
        let t = (0, R.tB)() - this.connectionStartTime;
        (this.logger.info(`[READY] took ${t} ms`),
            this.serverVersion >= 6 && this.send(16, {}),
            this.emit("ready", e.ip, e.port, e.modes, e.ssrc, t_(e.streams), e.experiments));
    }
    supportsSfuUpdate() {
        return this.serverVersion >= 10;
    }
    handleResumed(e) {
        this.backoff.succeed();
    }
    handleClose(e, t, n) {
        if (
            ((this.connectionState = 0),
            (e = e || !1),
            this.cleanupWebSocket(),
            4004 === t || 4015 === t || 4011 === t || 4006 === t)
        )
            return this.disconnect(e, t, n);
        if (this.backoff.fails > 3)
            (this.logger.warn("[WS CLOSED] Backoff exceed. Resetting."), this.disconnect(e, t, n));
        else {
            let i = this.backoff.fail(() => this.reconnect(e, t, n));
            this.logger.warn(
                `[WS CLOSED] (clean: ${e.toString()}, code: ${t}, reason: ${n}) retrying in ${(i / 1e3).toFixed(2)} seconds.`,
            );
        }
    }
    disconnect(e, t, n) {
        (this.logger.warn(`[DISCONNECT] (${e.toString()}, ${t}, ${n})`),
            this.cleanupWebSocket(),
            this.cleanupState(),
            (this.connectionState = 0),
            this.emit("disconnect", e, t, n));
    }
    reconnect(e, t, n) {
        (this.logger.info(`[RECONNECT] wasClean=${e.toString()} code=${t} reason=${n}`),
            this.cleanupWebSocket((e) => e.close(4e3)),
            (this.connectionState = 5),
            this.createWebSocket());
    }
    cleanupWebSocket(e) {
        (this.stopHeartbeater(), this.clearHelloTimeout());
        let t = this.webSocket;
        ((this.webSocket = null),
            null != t && ((t.onopen = ta), (t.onmessage = ta), (t.onerror = ta), (t.onclose = ta), e?.(t)),
            this.backoff.cancel());
    }
    cleanupState() {
        ((this.serverId = null),
            (this.channelId = null),
            (this.sessionId = null),
            (this.token = null),
            (this.resumable = !1),
            (this.lastRecvSeqNum = null));
    }
    parseBinaryMessage(e) {
        var t, n;
        let i,
            r =
                ((t = new Uint8Array(e)),
                (i = 2 * !!(n = this.serverVersion >= 8)),
                t.length < i + 1
                    ? null
                    : { sequenceNumber: n ? eA(t, 0) : null, opcode: t[i], payload: t.subarray(i + 1) });
        return null == r ? null : { op: r.opcode, seq: r.sequenceNumber, d: r.payload };
    }
    disconnectForInvalidDaveMessage(e) {
        (this.logger.error(`[DAVE] Invalid message: ${e}.`),
            this.cleanupWebSocket((e) => e.close(4805)),
            this.disconnect(!1, 4805, "Invalid DAVE message."));
    }
    clearHelloTimeout() {
        null != this.helloTimeout && (clearTimeout(this.helloTimeout), (this.helloTimeout = null));
    }
    handleHeartbeatAck(e) {
        this.logger.info("Heartbeat ACK received");
        let t = null;
        ((t = this.serverVersion >= 8 ? e.t : e),
            this.emit("ping", (0, R.tB)() - t),
            (this.lastHeartbeatAckTime = (0, R.tB)()),
            (this.heartbeatAck = !0),
            null !== this.expeditedHeartbeatTimeout &&
                (clearTimeout(this.expeditedHeartbeatTimeout),
                (this.expeditedHeartbeatTimeout = null),
                this.logger.info("Expedited heartbeat succeeded")));
    }
    handleHeartbeatTimeout() {
        this.cleanupWebSocket((e) => e.close(4e3));
        let e = this.backoff.fail(() => this.reconnect(!1, 4800, "Heartbeat timeout."));
        this.logger.warn(`[HEARTBEAT ACK TIMEOUT] reconnecting in ${(e / 1e3).toFixed(2)} seconds.`);
    }
    startHeartbeater() {
        (tt()(null != this.heartbeatInterval, "RTCControlSocket: Heartbeat interval should never null here."),
            this.logger.info(`Starting heartbeat with interval: ${this.heartbeatInterval}`),
            null !== this.heartbeater && clearInterval(this.heartbeater),
            (this.heartbeatAck = !0),
            (this.heartbeater = setInterval(() => {
                this.heartbeatAck
                    ? ((this.heartbeatAck = !1), this.sendHeartbeat())
                    : null === this.expeditedHeartbeatTimeout && this.handleHeartbeatTimeout();
            }, this.heartbeatInterval)));
    }
    sendHeartbeat() {
        if (this.serverVersion >= 8) {
            let e = this.lastRecvSeqNum ?? -1;
            (this.logger.info(`Sending heartbeat with last received sequence number: ${e}`),
                this.send(3, { t: (0, R.tB)(), seq_ack: e }));
        } else (this.logger.info("Sending heartbeat"), this.send(3, (0, R.tB)()));
    }
    stopHeartbeater() {
        (null !== this.heartbeater && (clearInterval(this.heartbeater), (this.heartbeater = null)),
            null !== this.expeditedHeartbeatTimeout &&
                (clearTimeout(this.expeditedHeartbeatTimeout), (this.expeditedHeartbeatTimeout = null)));
    }
    connect() {
        return 0 !== this.connectionState
            ? (this.logger.error("Cannot start a new connection, connection state is not disconnected"), !1)
            : ((this.connectionState = 1), this.createWebSocket(), this.emit("connecting"), !0);
    }
    identify(e) {
        let {
            serverId: t,
            channelId: n,
            userId: i,
            sessionId: r,
            token: a,
            maxDaveProtocolVersion: s,
            video: l = !1,
            streamParameters: o,
        } = e;
        ((this.serverId = t),
            (this.channelId = n),
            (this.sessionId = r),
            (this.token = a),
            (this.connectionState = 2),
            this.send(0, {
                server_id: t,
                channel_id: n,
                user_id: i,
                session_id: r,
                token: a,
                max_dave_protocol_version: s,
                video: l,
                streams: tc(o),
            }));
    }
    expeditedHeartbeat(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
            n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
        if (null != this.webSocket)
            (this.logger.info(`Performing an expedited heartbeat ${"" !== t ? "reason: " + t : ""}`),
                (this.heartbeatAck = !1),
                this.sendHeartbeat(),
                null !== this.expeditedHeartbeatTimeout && clearTimeout(this.expeditedHeartbeatTimeout),
                (this.expeditedHeartbeatTimeout = setTimeout(() => {
                    ((this.expeditedHeartbeatTimeout = null),
                        !1 === this.heartbeatAck && this.handleHeartbeatTimeout());
                }, e)));
        else {
            if (n) return this.resetBackoff(t);
            this.logger.info(
                `Expedited heartbeat requested, but is disconnected and a reset was not requested ${"" !== t ? "reason: " + t : ""}`,
            );
        }
        return !1;
    }
    resetBackoff() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        return (
            this.backoff.fails > 0 &&
            null == this.webSocket &&
            (this.logger.info(`Connection backoff reset ${"" !== e ? "for reason: " + e : ""}`),
            this.backoff.succeed(),
            this.reconnect(!1, 4802, "Reset backoff."),
            !0)
        );
    }
    close() {
        (this.logger.info("CLOSE"),
            this.cleanupWebSocket((e) => e.close(4e3)),
            this.cleanupState(),
            (this.connectionState = 0),
            this.emit("disconnect", !0, 1e3, "Force Close"));
    }
    destroy() {
        this.close();
    }
    selectProtocol(e, t, n, i) {
        let r,
            a = {};
        (null == n
            ? (r = null)
            : "sdp" in n && null != n.sdp && "" !== n.sdp
              ? ((r = n.sdp), (a = { ...n, codecs: tu(n.codecs), rtc_connection_id: t }))
              : "address" in n &&
                null != n.address &&
                "" !== n.address &&
                n.port &&
                null != n.mode &&
                "" !== n.mode &&
                ((r = { address: n.address, port: n.port, mode: n.mode }),
                (a = { ...n, codecs: tu(n.codecs), rtc_connection_id: t, experiments: i })),
            this.send(1, { protocol: e, data: r, ...a }));
    }
    updateSession(e) {
        this.send(14, { codecs: tu(e.codecs) });
    }
    speaking(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.send(5, { speaking: this.serverVersion <= 3 ? !!e : e, delay: t, ssrc: n });
    }
    video(e, t, n, i) {
        this.send(12, { audio_ssrc: e, video_ssrc: t, rtx_ssrc: n, streams: tc(i) });
    }
    mediaSinkWants(e) {
        this.serverVersion >= 5 && this.send(15, e);
    }
    secureFramesReadyForTransition(e) {
        this.send(23, { transition_id: e });
    }
    sendMLSKeyPackage(e) {
        (this.logger.info("Sending MLS key package"), this.sendBinary(26, new Uint8Array(e)));
    }
    sendMLSCommitWelcome(e) {
        (this.logger.info("Sending MLS commit + welcome message"), this.sendBinary(28, new Uint8Array(e)));
    }
    flagMLSInvalidCommitWelcome(e) {
        this.send(31, { transition_id: e });
    }
    disconnectForRepeatedMLSInvalidMessages(e) {
        (this.logger.warn(`[MLS] ${e} consecutive invalid commit/welcome messages.`),
            this.cleanupWebSocket((e) => e.close(4803)),
            this.disconnect(!1, 4803, "Repeated invalid MLS commit/welcome messages."));
    }
    disconnectForRefusedDaveDowngrade(e) {
        (this.logger.warn(`[DAVE] Refused protocol downgrade to version 0 at ${e}.`),
            this.cleanupWebSocket((e) => e.close(4804)),
            this.disconnect(!1, 4804, "Refused DAVE protocol downgrade."));
    }
    noRoute() {
        this.send(32, {});
    }
    setHeartbeatIntervalModifier(e) {
        this.heartbeatIntervalModifier = e;
    }
    startWebTransport() {
        this.send(34, {});
    }
}
var tA = n(4511),
    th = n(52133),
    tI = n(676279),
    tp = n(661191),
    tm = n(590087);
let tg = { any: 100 },
    tT = { any: 0 },
    tS = 30 * tr.A.Millis.SECOND,
    tN = 120 * tr.A.Millis.SECOND,
    tC = -1 !== (0, tI.EL)();
var tO = (((d = {}).UserSSRCUpdate = "user-ssrc-update"), (d.Update = "update"), d);
function tR(e) {
    return (0, eJ.HZ)() ? { ...tT } : { any: e };
}
class ty extends C.A {
    userId;
    isStageChannel;
    supportsSeamless;
    ladder;
    connection = null;
    audioSsrcs = {};
    videoSsrcs = {};
    remoteVideoSsrcs = {};
    framesReceived = {};
    streamIds = {};
    offscreenUsers = {};
    offscreenDisabledUsers = {};
    streamPixelCounts = {};
    latestWants = tR(100);
    participants = new Set();
    selectedParticipantId = null;
    delayedCall;
    offscreenTimeout;
    pipOpen = !1;
    simulcastDebugOverrides = new Map();
    videoHealthManager = null;
    otherUsers = new Set();
    constructor(e, t, n, i = new tA.r()) {
        (super(),
            (this.userId = e),
            (this.isStageChannel = t),
            (this.supportsSeamless = n),
            (this.ladder = i),
            (this.delayedCall = new x.J_(100, this.update)),
            (this.offscreenTimeout = new x.Ep()),
            tm.X.on(tm.N.IncomingVideoEnabledChanged, this.incomingVideoEnabledChanged));
    }
    getWantsLevel() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            t = this.getVideoParticipantCount();
        return this.ladder.getMaxSinkValue(t, e);
    }
    delayedUpdate = () => {
        this.delayedCall.delay();
    };
    userVideoDisabled(e) {
        return this.offscreenDisabledUsers[e];
    }
    isOneToOneCall() {
        return 1 === this.otherUsers.size;
    }
    updateCallUserIds(e) {
        ((this.otherUsers = new Set(e)), this.otherUsers.delete(eO.default.getId()), this.update());
    }
    shouldReceiveFromUser(e) {
        let t = !(
            this.connection?.getLocalVideoDisabled(e) ||
            (this.userVideoDisabled(e) &&
                this.videoHealthManager?.getCurrentVideoToggleState(e) !== e7.bb8.AUTO_PROBING)
        );
        return tm.X.isIncomingVideoEnabled() && t;
    }
    addLru = (e, t, n) => {
        if ((n.push(e), n.length <= 3)) return;
        let i = -1,
            r = -1;
        for (let e = 0; e < n.length; e++) {
            let a = n[e],
                s = t - this.offscreenUsers[a];
            s > i && ((i = s), (r = e));
        }
        ((this.offscreenDisabledUsers[n[r]] = !0), n.splice(r, 1));
    };
    updateOffscreenUsers = () => {
        if (!this.connection?.getActiveOutputSinkTrackingEnabled()) return;
        let e = Date.now(),
            t = [];
        for (let [n, i] of tp.default.entries(this.streamIds))
            null != i &&
                (this.connection?.getHasActiveVideoOutputSink(i)
                    ? (delete this.offscreenUsers[n], delete this.offscreenDisabledUsers[n])
                    : null == this.offscreenUsers[n]
                      ? ((this.offscreenUsers[n] = e), this.addLru(n, e, t))
                      : this.offscreenDisabledUsers[n] ||
                        (e - this.offscreenUsers[n] >= this.getOffscreenTimeoutMs()
                            ? (this.offscreenDisabledUsers[n] = !0)
                            : this.addLru(n, e, t)));
        if (t.length > 0) {
            let n = e + this.getOffscreenTimeoutMs();
            for (let e of t) n = Math.min(n, this.offscreenUsers[e] + this.getOffscreenTimeoutMs());
            this.offscreenTimeout.start(n - e, this.update);
        } else this.offscreenTimeout.stop();
    };
    handleLocalVideoDisabled = (e, t) => {
        this.update();
    };
    handleLocalMute = (e, t) => {
        this.update();
    };
    invertWants(e, t) {
        for (let n of Object.values(this.videoSsrcs)) {
            if (!tC) {
                for (let i of n) e[i.ssrc] = t;
                continue;
            }
            let i = e6().minBy(n, (e) => e.quality);
            for (let t of n) e[t.ssrc] = 100 * (t.ssrc === i?.ssrc);
        }
        for (let t of Object.values(this.audioSsrcs)) e[t] = 100;
    }
    update = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
                n = e.getWantsLevel(),
                i = tR(n),
                r = i;
            ((0, eJ.HZ)() && (e.invertWants(i, n), tC && (r = { ...i })), e.updateOffscreenUsers());
            let a = (0, eJ.xl)() && e.isOneToOneCall() && !e.isStageChannel;
            for (let [r, s] of tp.default.entries(e.videoSsrcs)) {
                let l = [],
                    o = !1,
                    d = e.streamPixelCounts[e.streamIds[r]] ?? 0,
                    u = e.getWantsLevel(d),
                    c = s[0].ssrc;
                if (e.shouldReceiveFromUser(r)) {
                    let t = r === e.selectedParticipantId && 100 !== n && !e.pipOpen;
                    if (s.length > 1) {
                        for (let e of s)
                            100 === e.quality
                                ? t
                                    ? ((i[e.ssrc] = 100), (c = e.ssrc))
                                    : (i[e.ssrc] = 0)
                                : t
                                  ? (i[e.ssrc] = 0)
                                  : (a && (i[e.ssrc] = u), (c = e.ssrc));
                        if (e.supportsSeamless && !e.framesReceived[c])
                            for (let t of ((o = !0), (l = [c]), s))
                                t.ssrc !== c &&
                                    e.framesReceived[t.ssrc] &&
                                    (100 === t.quality ? (i[t.ssrc] = 100) : (i[t.ssrc] = a ? u : n), l.push(t.ssrc));
                    } else t ? (i[c] = 100) : a && (i[c] = u);
                } else for (let e of s) i[e.ssrc] = 0;
                let _ = e.getSimulcastOverrideQuality(r);
                for (let t of (_ === Q.r8.HIGH ? (i[c] = 100) : _ === Q.r8.LOW && (i[c] = 50),
                (e.supportsSeamless && o) || (l = [c]),
                s))
                    l.includes(t.ssrc) || delete e.framesReceived[t.ssrc];
                (t.includes(r) || (void 0 !== e.remoteVideoSsrcs[r] && !(0, th.A)(e.remoteVideoSsrcs[r], l))) &&
                    ((e.remoteVideoSsrcs[r] = [...l]), e.emit("user-ssrc-update", r, e.audioSsrcs[r], l));
            }
            let s = tC ? r : i;
            for (let [t, n] of Object.entries(e.audioSsrcs)) e.connection?.getLocalMute(t) && (s[n] = 0);
            return (
                null == e.connection || e6().isEqual(e.latestWants, s) || ((e.latestWants = s), e.emit("update", s)), s
            );
        };
    })();
    getAudioSSRCs() {
        return this.audioSsrcs;
    }
    setConnection(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        (this.connection?.removeListener(O.yq.LocalVideoDisabled, this.handleLocalVideoDisabled),
            this.connection?.removeListener(O.yq.LocalMute, this.handleLocalMute),
            this.connection?.removeListener(O.yq.ActiveSinksChange, this.delayedUpdate),
            (this.connection = e),
            this.connection?.addListener(O.yq.LocalVideoDisabled, this.handleLocalVideoDisabled),
            this.connection?.addListener(O.yq.LocalMute, this.handleLocalMute),
            this.connection?.addListener(O.yq.ActiveSinksChange, this.delayedUpdate),
            t && this.update());
    }
    setAudioSSRC(e, t) {
        return (t > 0 ? (this.audioSsrcs[e] = t) : delete this.audioSsrcs[e], this.update());
    }
    setVideoSSRCs(e, t) {
        let n = t
            .filter((e) => e.active && (e.ssrc ?? 0) > 0)
            .map((e) => ({ quality: e.quality ?? 100, ssrc: e.ssrc }));
        if (n.length > 0) ((this.videoSsrcs[e] = n), this.participants.add(e));
        else {
            if (void 0 !== this.videoSsrcs[e])
                for (let { ssrc: t } of this.videoSsrcs[e]) delete this.framesReceived[t];
            (delete this.remoteVideoSsrcs[e],
                delete this.videoSsrcs[e],
                this.participants.delete(e),
                this.emit("user-ssrc-update", e, this.audioSsrcs[e], []));
        }
        return this.update(Array.from(this.participants));
    }
    setFirstFrameReceived(e) {
        return ((this.framesReceived[e] = !0), this.update());
    }
    setStreamId(e, t) {
        return (
            null != t
                ? (this.streamIds[e] = t)
                : (e in this.streamIds && delete this.streamPixelCounts[this.streamIds[e]], delete this.streamIds[e]),
            this.update()
        );
    }
    destroyUser(e) {
        return (
            delete this.audioSsrcs[e],
            delete this.videoSsrcs[e],
            this.participants.delete(e),
            delete this.streamPixelCounts[this.streamIds[e]],
            delete this.streamIds[e],
            this.update(Array.from(this.participants))
        );
    }
    reset() {
        (this.setConnection(null, !1),
            (this.audioSsrcs = {}),
            (this.videoSsrcs = {}),
            (this.remoteVideoSsrcs = {}),
            (this.framesReceived = {}),
            (this.streamIds = {}),
            (this.streamPixelCounts = {}),
            (this.latestWants = tR(100)),
            tm.X.off(tm.N.IncomingVideoEnabledChanged, this.incomingVideoEnabledChanged));
    }
    setSelectedParticipant(e) {
        if (e === this.selectedParticipantId) return this.latestWants;
        let t = [];
        if (
            (null != this.selectedParticipantId &&
                this.selectedParticipantId !== this.userId &&
                t.push(this.selectedParticipantId),
            null != e)
        )
            if (this.participants.has(e)) ((this.selectedParticipantId = e), t.push(e));
            else {
                if (this.userId !== e) return (console.warn(`Participant not found: ${e}`), this.latestWants);
                this.selectedParticipantId = e;
            }
        else this.selectedParticipantId = null;
        return this.update(t.filter((e) => this.videoSsrcs[e]?.length > 1));
    }
    setPipOpen(e) {
        return ((this.pipOpen = e), null != this.selectedParticipantId)
            ? this.update([this.selectedParticipantId])
            : this.latestWants;
    }
    getOffscreenDisabledUsers() {
        return this.offscreenDisabledUsers;
    }
    setSimulcastDebugOverride(e, t) {
        (this.simulcastDebugOverrides.set(e, t), this.update());
    }
    setVideoSize(e, t) {
        (t > 0 ? (this.streamPixelCounts[e] = t) : delete this.streamPixelCounts[e], this.delayedUpdate());
    }
    getVideoParticipantCount() {
        let e = 0;
        for (let t of Object.keys(this.videoSsrcs)) !this.connection?.getLocalVideoDisabled(t) && e++;
        return e;
    }
    getOffscreenTimeoutMs() {
        return this.isStageChannel ? tN : tS;
    }
    getSimulcastOverrideQuality(e) {
        return this.simulcastDebugOverrides.has(e) ? this.simulcastDebugOverrides.get(e) : Q.r8.NO_OVERRIDE;
    }
    incomingVideoEnabledChanged = () => {
        this.update();
    };
}
var tL = n(23845),
    tb = n(687658);
class tD {
    connection;
    pttQueueLatencyHistogram;
    constructor(e) {
        ((this.connection = e), (this.pttQueueLatencyHistogram = new tb.d()));
    }
    start() {
        this.connection.on(O.yq.Stats, this.sampleStats);
    }
    stop() {
        this.connection.off(O.yq.Stats, this.sampleStats);
    }
    getPttQueueLatencyStats() {
        let e = this.pttQueueLatencyHistogram.getReport([50, 95]);
        return {
            ptt_queue_latency_max: e.max,
            ptt_queue_latency_mean: e.mean,
            ptt_queue_latency_p50: e.percentiles["50"],
            ptt_queue_latency_p95: e.percentiles["95"],
            ptt_queue_latency_samples: e.samples,
        };
    }
    sampleStats = (e) => {
        null != e &&
            e6().forEach(e.rtp.outbound, (e) => {
                if ("audio" === e.type)
                    for (let t of e.pttQueueLatencyMicrosSamples ?? []) {
                        let e = t / 1e3;
                        this.pttQueueLatencyHistogram.addSample(e);
                    }
            });
    };
}
var tv = n(637936),
    tP = n(357758),
    tM = n(912630),
    tU = n(544180);
function tw(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return null != e ? Math.round(e) : t;
}
class tG {
    _networkStats;
    _lastSampleTimestamp;
    constructor() {
        ((this._networkStats = this._initStats()), (this._lastSampleTimestamp = (0, R.tB)()));
    }
    _initStats() {
        let e = { effectiveConnectionSpeedBuckets: {}, connectionTypeBuckets: {} };
        return (
            Object.values(e7.wY_).forEach((t) => {
                e.connectionTypeBuckets[t] = 0;
            }),
            Object.values(e7.NKC).forEach((t) => {
                e.effectiveConnectionSpeedBuckets[t] = 0;
            }),
            e
        );
    }
    getStats() {
        let { _networkStats: e } = this;
        return {
            duration_connection_type_wifi: tw(e.connectionTypeBuckets[e7.wY_.WIFI]),
            duration_connection_type_cellular: tw(e.connectionTypeBuckets[e7.wY_.CELLULAR]),
            duration_connection_type_ethernet: tw(e.connectionTypeBuckets[e7.wY_.ETHERNET]),
            duration_connection_type_bluetooth: tw(e.connectionTypeBuckets[e7.wY_.BLUETOOTH]),
            duration_connection_type_other: tw(e.connectionTypeBuckets[e7.wY_.OTHER]),
            duration_connection_type_unknown: tw(e.connectionTypeBuckets[e7.wY_.UNKNOWN]),
            duration_connection_type_none: tw(e.connectionTypeBuckets[e7.wY_.NONE]),
            duration_effective_connection_speed_2g: tw(e.effectiveConnectionSpeedBuckets[e7.NKC.TWO_G]),
            duration_effective_connection_speed_3g: tw(e.effectiveConnectionSpeedBuckets[e7.NKC.THREE_G]),
            duration_effective_connection_speed_4g: tw(e.effectiveConnectionSpeedBuckets[e7.NKC.FOUR_G]),
            duration_effective_connection_speed_5g: tw(e.effectiveConnectionSpeedBuckets[e7.NKC.FIVE_G]),
            duration_effective_connection_speed_unknown: tw(e.effectiveConnectionSpeedBuckets[e7.NKC.UNKNOWN]),
        };
    }
    incrementNetworkStats(e) {
        let t = (e - this._lastSampleTimestamp) / 1e3,
            n = tU.A.getEffectiveConnectionSpeed();
        n === e7.NKC.SLOW_TWO_G && (n = e7.NKC.TWO_G);
        let i = tU.A.getType();
        (i === e7.wY_.WIMAX && (i = e7.wY_.WIFI),
            (this._networkStats.effectiveConnectionSpeedBuckets[n] += t),
            (this._networkStats.connectionTypeBuckets[i] += t),
            (this._lastSampleTimestamp = e));
    }
}
var tx = n(166929);
function tk(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
    return null != e ? Math.round(e) : t;
}
var tF = (((u = {}).FpsUpdate = "fps-update"), u);
class tB extends C.A {
    connection;
    timestampProducer;
    networkQuality = new tG();
    paused;
    pausedCount = 0;
    zeroReceivers;
    videoStopped;
    videoEffectDuration;
    hqSimulcastStreamEncoded;
    lqSimulcastStreamEncoded;
    bothSimulcastStreamsEncoded;
    hqSimulcastStreamWatched;
    lqSimulcastStreamWatched;
    hqSimulcastStreamEligible;
    lqSimulcastStreamEligible;
    simulcastQualityChanges = 0;
    cameraToggles = 0;
    callUserIdsCount = 0;
    cameraDuration;
    cameraOpportunityDuration;
    cameraSendDuration;
    videoBackgroundEnabledDuration;
    windowOccluded;
    videoStoppedForOcclusion;
    numWindowOcclusionChanges = 0;
    outboundStats = {};
    inboundStats = {};
    streamStart;
    streamEnd;
    symmetricCodecUpdates = 0;
    asymmetricCodecUpdates = 0;
    bandwidthLimitedFramerate;
    bandwidthLimitedResolution;
    videoEntropy;
    statCollectionPausedUsers = new Set();
    constructor(e, t = R.TF) {
        (super(),
            (this.connection = e),
            (this.timestampProducer = t),
            (this.paused = new R.w6(!1, t)),
            (this.zeroReceivers = new R.w6(!1, t)),
            (this.videoStopped = new R.w6(!1, t)),
            (this.videoEffectDuration = new R.w6(!1, t)),
            (this.hqSimulcastStreamEncoded = new R.w6(!1, t)),
            (this.lqSimulcastStreamEncoded = new R.w6(!1, t)),
            (this.bothSimulcastStreamsEncoded = new R.w6(!1, t)),
            (this.hqSimulcastStreamWatched = new R.w6(!1, t)),
            (this.lqSimulcastStreamWatched = new R.w6(!1, t)),
            (this.hqSimulcastStreamEligible = new R.w6(!1, t)),
            (this.lqSimulcastStreamEligible = new R.w6(!1, t)),
            (this.windowOccluded = new R.w6(!1, t)),
            (this.videoStoppedForOcclusion = new R.w6(!1, t)),
            (this.bandwidthLimitedFramerate = new R.w6(!1, t)),
            (this.bandwidthLimitedResolution = new R.w6(!1, t)),
            (this.cameraDuration = new R.w6(!1, t)),
            (this.cameraOpportunityDuration = new R.w6(!1, t)),
            (this.cameraSendDuration = new R.w6(!1, t)),
            (this.videoBackgroundEnabledDuration = new R.w6(!1, t)),
            (this.videoEntropy = new tb.d()));
    }
    addUserToStatsCollectionPausedSet(e) {
        this.statCollectionPausedUsers.add(e);
    }
    removeUserFromStatsCollectionPausedSet(e) {
        this.statCollectionPausedUsers.delete(e);
    }
    start() {
        ((this.streamStart = this.timestampProducer.now()), this.connection.on(O.yq.Stats, this.sampleStats));
    }
    setOutboundSsrc(e) {
        null == this.outboundStats[e] && (this.outboundStats[e] = new tx.ET(this.timestampProducer));
    }
    getOrCreateInboundStats(e) {
        return (
            null == this.inboundStats[e] && (this.inboundStats[e] = new tx.dg(this.timestampProducer)),
            this.inboundStats[e]
        );
    }
    seedFrom(e) {
        let { continueTimeline: t = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        for (let n of ((this.callUserIdsCount = e.callUserIdsCount),
        (this.statCollectionPausedUsers = new Set(e.statCollectionPausedUsers)),
        Object.keys(e.outboundStats))) {
            this.setOutboundSsrc(parseInt(n));
            let i = e.outboundStats[parseInt(n)];
            (this.outboundStats[parseInt(n)].continueAggregationFrom(i, t),
                i.isVideoStopped && this.outboundStats[parseInt(n)].setVideoStopped(!0, i.videoStoppedReasons));
        }
        for (let n of tp.default.keys(e.inboundStats)) {
            let i = e.inboundStats[n],
                r = this.getOrCreateInboundStats(n);
            (r.continueAggregationFrom(i, t), i.isVideoStopped && r.setVideoStopped(!0, i.videoStoppedReasons));
        }
        ((this.paused.value = e.paused.value),
            (this.zeroReceivers.value = e.zeroReceivers.value),
            (this.videoStopped.value = e.videoStopped.value),
            (this.windowOccluded.value = e.windowOccluded.value),
            (this.videoStoppedForOcclusion.value = e.videoStoppedForOcclusion.value),
            (this.hqSimulcastStreamWatched.value = e.hqSimulcastStreamWatched.value),
            (this.lqSimulcastStreamWatched.value = e.lqSimulcastStreamWatched.value),
            (this.hqSimulcastStreamEligible.value = e.hqSimulcastStreamEligible.value),
            (this.lqSimulcastStreamEligible.value = e.lqSimulcastStreamEligible.value),
            (this.cameraDuration.value = e.cameraDuration.value),
            (this.cameraOpportunityDuration.value = e.cameraOpportunityDuration.value),
            (this.cameraSendDuration.value = e.cameraSendDuration.value),
            (this.videoBackgroundEnabledDuration.value = e.videoBackgroundEnabledDuration.value));
    }
    updateCallUserIdsCount(e) {
        this.callUserIdsCount = e;
    }
    setInboundUser(e, t) {
        this.getOrCreateInboundStats(e).setVideoStopped(0 === t, tx.iF.SenderStopped);
    }
    setUserVideoDisabled(e, t) {
        let n = this.getOrCreateInboundStats(e);
        (n.setVideoStopped(t, tx.iF.ClientSideDisableVideo),
            !t &&
                n.statsWindow.length > 0 &&
                0 === n.statsWindow[0].packets &&
                (n.startTime = this.timestampProducer.now()));
    }
    setOcclusionIncomingVideoEnabled(e) {
        this.videoStoppedForOcclusion.value = !e;
    }
    setWindowOcclusionState(e) {
        (e !== this.windowOccluded.value && this.numWindowOcclusionChanges++, (this.windowOccluded.value = e));
    }
    pause() {
        (!this.paused.value && this.pausedCount++,
            e6().forEach(this.outboundStats, (e) => {
                e.statsWindow = [];
            }),
            e6().forEach(this.inboundStats, (e) => {
                e.statsWindow = [];
            }),
            this.updateSendState({ paused: !0 }));
    }
    resume() {
        this.updateSendState({ paused: !1 });
    }
    stop() {
        (this.connection.off(O.yq.Stats, this.sampleStats),
            (this.streamEnd = this.timestampProducer.now()),
            this.removeAllListeners());
    }
    setViewedSimulcastQuality(e) {
        (e !== this.hqSimulcastStreamWatched.value &&
            (this.hqSimulcastStreamWatched.totalDuration() > 0 || this.lqSimulcastStreamWatched.totalDuration() > 0) &&
            this.simulcastQualityChanges++,
            (this.hqSimulcastStreamWatched.value = e),
            (this.lqSimulcastStreamWatched.value = !e));
    }
    setEligibleSimulcastQuality(e) {
        ((this.hqSimulcastStreamEligible.value = e), (this.lqSimulcastStreamEligible.value = !e));
    }
    getNetworkStats() {
        return this.networkQuality.getStats();
    }
    getEncoderUsageStats() {
        let e = new Map();
        for (let t in this.outboundStats) {
            let n = new Map();
            for (let i of this.outboundStats[t].getCodecsUsed()) {
                let r = i.toUpperCase();
                (n.set(r, tk(this.outboundStats[t].codecBuckets[r])), e.set(parseInt(t), n));
            }
        }
        return e;
    }
    getDecoderUsageStats() {
        let e = new Map();
        for (let t in this.inboundStats) {
            let n = new Map();
            for (let i of this.inboundStats[t].getCodecsUsed()) {
                let r = i.toUpperCase();
                (n.set(r, tk(this.inboundStats[t].codecBuckets[r])), e.set(t, n));
            }
        }
        return e;
    }
    getCodecUsageStats(e, t) {
        let n = this.asymmetricCodecUpdates > this.symmetricCodecUpdates,
            i = new Map();
        if ("sender" === e || "streamer" === e) {
            let e = this.getEncoderUsageStats();
            if (e.size > 0) {
                let t = [...e.keys()].sort()[0];
                i = e.get(t);
            }
            return {
                codec_asymmetric_session: n,
                codec_h264_encode_duration_sec: i.get(tx.Wn.H264) ?? 0,
                codec_h265_encode_duration_sec: i.get(tx.Wn.H265) ?? 0,
                codec_vp8_encode_duration_sec: i.get(tx.Wn.VP8) ?? 0,
                codec_vp9_encode_duration_sec: i.get(tx.Wn.VP9) ?? 0,
                codec_av1_encode_duration_sec: i.get(tx.Wn.AV1) ?? 0,
                codec_unknown_encode_duration_sec: i.get(tx.Wn.UNKNOWN) ?? 0,
            };
        }
        {
            let e = this.getDecoderUsageStats();
            return (
                e.has(t) && (i = e.get(t)),
                {
                    codec_asymmetric_session: n,
                    codec_h264_decode_duration_sec: i.get(tx.Wn.H264) ?? 0,
                    codec_h265_decode_duration_sec: i.get(tx.Wn.H265) ?? 0,
                    codec_vp8_decode_duration_sec: i.get(tx.Wn.VP8) ?? 0,
                    codec_vp9_decode_duration_sec: i.get(tx.Wn.VP9) ?? 0,
                    codec_av1_decode_duration_sec: i.get(tx.Wn.AV1) ?? 0,
                    codec_unknown_decode_duration_sec: i.get(tx.Wn.UNKNOWN) ?? 0,
                }
            );
        }
    }
    getCameraDurationStats() {
        return {
            camera_enabled_duration: Math.round(this.cameraDuration.totalDurationSeconds()),
            camera_send_opportunity_duration: Math.round(this.cameraOpportunityDuration.totalDurationSeconds()),
            camera_send_duration: Math.round(this.cameraSendDuration.totalDurationSeconds()),
            num_camera_on_toggles: this.cameraToggles,
            video_background_enabled_duration: Math.round(this.videoBackgroundEnabledDuration.totalDurationSeconds()),
        };
    }
    getOutboundStats() {
        let e = [];
        return (
            e6().forEach(this.outboundStats, (t, n) => {
                let i,
                    r = this.connection?.getStreamParameters();
                r.length > 1 &&
                    r.forEach((e) => {
                        parseInt(n) === e.ssrc && (i = e.quality ?? 50);
                    });
                let a = [1, 5, 10, 25, 50, 75],
                    s = [1, 5, 10, 25, 50, 75, 99],
                    l = t.vmafHistogram.getReport(a),
                    o = t.psnrHistogram.getReport(a),
                    d = t.targetBitrateHistogram.getReport(s),
                    u = t.outboundBandwidthSurplus.getReport(s),
                    c = this.videoEntropy.getReport(s),
                    _ = t.aggregationDuration / 1e3,
                    E =
                        (0, eJ.HZ)() || (0, eJ.un)() || (0, eJ.m0)()
                            ? t.aggregatedProperties.framesCodec
                            : t.aggregatedProperties.screenshareFramesUnique;
                e.push({
                    ...this.getStats(t),
                    target_fps: _ > 0 ? Math.round((t.targetFrames ?? 0) / _) : 0,
                    unique_captured_fps: this.connection?.context === O.x.STREAM && _ > 0 ? E / _ : null,
                    target_bitrate_network: _ > 0 ? Math.round(((t.targetBytesNetwork ?? 0) * 8) / _) : 0,
                    target_bitrate_network_percentile1: d.count > 0 ? d.percentiles[1] : null,
                    target_bitrate_network_percentile5: d.count > 0 ? d.percentiles[5] : null,
                    target_bitrate_network_percentile10: d.count > 0 ? d.percentiles[10] : null,
                    target_bitrate_network_percentile25: d.count > 0 ? d.percentiles[25] : null,
                    target_bitrate_network_percentile50: d.count > 0 ? d.percentiles[50] : null,
                    target_bitrate_network_percentile75: d.count > 0 ? d.percentiles[75] : null,
                    target_bitrate_network_percentile99: d.count > 0 ? d.percentiles[99] : null,
                    target_bitrate_max: _ > 0 ? Math.round(((t.targetBytesMax ?? 0) * 8) / _) : 0,
                    outbound_bandwidth_estimate: _ > 0 ? Math.round(((t.outboundBytesAvailable ?? 0) * 8) / _) : 0,
                    outbound_bandwidth_surplus_percentile1: u.count > 0 ? u.percentiles[1] : null,
                    outbound_bandwidth_surplus_percentile5: u.count > 0 ? u.percentiles[5] : null,
                    outbound_bandwidth_surplus_percentile10: u.count > 0 ? u.percentiles[10] : null,
                    outbound_bandwidth_surplus_percentile25: u.count > 0 ? u.percentiles[25] : null,
                    outbound_bandwidth_surplus_percentile50: u.count > 0 ? u.percentiles[50] : null,
                    outbound_bandwidth_surplus_percentile75: u.count > 0 ? u.percentiles[75] : null,
                    outbound_bandwidth_surplus_percentile99: u.count > 0 ? u.percentiles[99] : null,
                    duration_encoder_nvidia_cuda: tk(t.encoderBuckets[tx.yo.NVIDIA_CUDA]),
                    duration_encoder_nvidia_direct3d: tk(t.encoderBuckets[tx.yo.NVIDIA_DIRECT_3D]),
                    duration_encoder_nvidia_vulkan: tk(t.encoderBuckets[tx.yo.NVIDIA_VULKAN]),
                    duration_encoder_openh264: tk(t.encoderBuckets[tx.yo.OPENH264]),
                    duration_encoder_videotoolbox: tk(t.encoderBuckets[tx.yo.VIDEOTOOLBOX]),
                    duration_encoder_amd_direct3d: tk(t.encoderBuckets[tx.yo.AMD_DIRECT_3D]),
                    duration_encoder_amd_vaapi: tk(t.encoderBuckets[tx.yo.AMD_VAAPI]),
                    duration_encoder_intel: tk(t.encoderBuckets[tx.yo.INTEL]),
                    duration_encoder_intel_direct3d: tk(t.encoderBuckets[tx.yo.INTEL_DIRECT_3D]),
                    duration_encoder_intel_vaapi: tk(t.encoderBuckets[tx.yo.INTEL_VAAPI]),
                    duration_encoder_vp8_libvpx: tk(t.encoderBuckets[tx.yo.VP8_LIBVPX]),
                    duration_encoder_uncategorized: tk(t.encoderBuckets[tx.yo.UNCATEGORIZED]),
                    duration_encoder_wmf_chrome: tk(t.encoderBuckets[tx.yo.WMF_CHROME]),
                    duration_encoder_unknown: tk(t.encoderBuckets[tx.yo.UNKNOWN]),
                    quality: i,
                    average_encode_time_ms: t.averageEncodeTime,
                    average_encoder_vmaf_score: t.vmafScoreNum > 0 ? t.vmafScoreSum / t.vmafScoreNum : null,
                    encoder_vmaf_score_percentile1: l.count > 0 ? l.percentiles[1] : null,
                    encoder_vmaf_score_percentile5: l.count > 0 ? l.percentiles[5] : null,
                    encoder_vmaf_score_percentile10: l.count > 0 ? l.percentiles[10] : null,
                    encoder_vmaf_score_percentile25: l.count > 0 ? l.percentiles[25] : null,
                    encoder_vmaf_score_percentile50: l.count > 0 ? l.percentiles[50] : null,
                    encoder_vmaf_score_percentile75: l.count > 0 ? l.percentiles[75] : null,
                    average_encoder_psnr_db: t.psnrDbNum > 0 ? t.psnrDbSum / t.psnrDbNum : null,
                    encoder_psnr_db_percentile1: o.count > 0 ? o.percentiles[1] : null,
                    encoder_psnr_db_percentile5: o.count > 0 ? o.percentiles[5] : null,
                    encoder_psnr_db_percentile10: o.count > 0 ? o.percentiles[10] : null,
                    encoder_psnr_db_percentile25: o.count > 0 ? o.percentiles[25] : null,
                    encoder_psnr_db_percentile50: o.count > 0 ? o.percentiles[50] : null,
                    encoder_psnr_db_percentile75: o.count > 0 ? o.percentiles[75] : null,
                    average_outbound_want:
                        t.outboundSinkWantNum > 0 ? t.outboundSinkWantSum / t.outboundSinkWantNum : null,
                    frames_dropped_rate_limiter: t.framesDroppedRateLimiter,
                    frames_dropped_encoder_queue: t.framesDroppedEncoderQueue,
                    frames_dropped_congestion_window: t.framesDroppedCongestionWindow,
                    frames_dropped_encoder: t.framesDroppedEncoder,
                    duration_hq_simulcast_stream_encoded: tk(this.hqSimulcastStreamEncoded.totalDurationSeconds()),
                    duration_lq_simulcast_stream_encoded: tk(this.lqSimulcastStreamEncoded.totalDurationSeconds()),
                    duration_both_simulcast_streams_encoded: tk(
                        this.bothSimulcastStreamsEncoded.totalDurationSeconds(),
                    ),
                    duration_fps_bandwidth_limited: tk(this.bandwidthLimitedFramerate.totalDurationSeconds()),
                    duration_resolution_bandwidth_limited: tk(this.bandwidthLimitedResolution.totalDurationSeconds()),
                    video_entropy_percentile1: c.count > 0 ? c.percentiles[1] : null,
                    video_entropy_percentile5: c.count > 0 ? c.percentiles[5] : null,
                    video_entropy_percentile10: c.count > 0 ? c.percentiles[10] : null,
                    video_entropy_percentile25: c.count > 0 ? c.percentiles[25] : null,
                    video_entropy_percentile50: c.count > 0 ? c.percentiles[50] : null,
                    video_entropy_percentile75: c.count > 0 ? c.percentiles[75] : null,
                    video_entropy_percentile99: c.count > 0 ? c.percentiles[99] : null,
                    duration_encoder_exynos: tk(t.encoderBuckets[tx.yo.EXYNOS]),
                    duration_encoder_qualcomm: tk(t.encoderBuckets[tx.yo.QUALCOMM]),
                    duration_encoder_mediatek: tk(t.encoderBuckets[tx.yo.MEDIATEK]),
                    duration_encoder_wmf_sw: tk(t.encoderBuckets[tx.yo.WMF_SW]),
                    duration_encoder_wmf_hw: tk(t.encoderBuckets[tx.yo.WMF_HW]),
                    duration_encoder_wmf_direct3d: tk(t.encoderBuckets[tx.yo.WMF_DIRECT_3D]),
                });
            }),
            e
        );
    }
    getInboundStats(e) {
        return this.getStats(this.inboundStats[e]);
    }
    destroyUser(e) {
        delete this.inboundStats[e];
    }
    getInboundParticipants() {
        return tp.default.keys(this.inboundStats);
    }
    updateSendState(e) {
        (null != e.paused && (this.paused.value = e.paused),
            null != e.receivers && (this.zeroReceivers.value = 0 === e.receivers));
        let t = this.paused.value || this.zeroReceivers.value,
            n = this.videoStopped.value;
        ((this.videoStopped.value = t), t !== n && e6().forEach(this.outboundStats, (e) => (e.statsWindow = [])));
    }
    getStats(e) {
        if (null == e) return null;
        let t = Number(this.streamStart),
            n = null != this.streamEnd ? this.streamEnd - t : this.timestampProducer.now() - t,
            i = Math.max(e.aggregationDuration, 0) / 1e3,
            r = [1, 5, 10, 25, 50, 75],
            a = e.fpsHistogram.getReport(r),
            s = e.bitrateHistogram.getReport([1, 5, 10, 25, 50, 75, 99]),
            l = e.resolutionHistogram.getReport(r),
            o = e.inboundBitrateEstimateHistogram.getReport([1, 5, 10, 25, 50, 75, 99]),
            d = e.localWantHistogram.getReport([1, 5, 10, 25, 50, 75, 90, 95]),
            u = e.systemResources.getStats(),
            c = {
                duration: Math.floor(n / 1e3),
                duration_aggregation: tk(i),
                duration_stopped_receiving: tk(e.videoStoppedDuration.asSeconds()),
                duration_stream_under_8mbps: tk(e.bitrateBuckets[8e6]),
                duration_stream_under_7mbps: tk(e.bitrateBuckets[7e6]),
                duration_stream_under_6mbps: tk(e.bitrateBuckets[6e6]),
                duration_stream_under_5mbps: tk(e.bitrateBuckets[5e6]),
                duration_stream_under_4mbps: tk(e.bitrateBuckets[4e6]),
                duration_stream_under_3mbps: tk(e.bitrateBuckets[3e6]),
                duration_stream_under_2mbps: tk(e.bitrateBuckets[2e6]),
                duration_stream_under_1_5mbps: tk(e.bitrateBuckets[15e5]),
                duration_stream_under_1mbps: tk(e.bitrateBuckets[1e6]),
                duration_stream_under_0_5mbps: tk(e.bitrateBuckets[5e5]),
                duration_stream_at_0mbps: tk(e.bitrateBuckets[0]),
                duration_fps_under_60: tk(e.fpsBuckets[60]),
                duration_fps_under_55: tk(e.fpsBuckets[55]),
                duration_fps_under_50: tk(e.fpsBuckets[50]),
                duration_fps_under_45: tk(e.fpsBuckets[45]),
                duration_fps_under_40: tk(e.fpsBuckets[40]),
                duration_fps_under_35: tk(e.fpsBuckets[35]),
                duration_fps_under_30: tk(e.fpsBuckets[30]),
                duration_fps_under_25: tk(e.fpsBuckets[25]),
                duration_fps_under_20: tk(e.fpsBuckets[20]),
                duration_fps_under_15: tk(e.fpsBuckets[15]),
                duration_fps_under_10: tk(e.fpsBuckets[10]),
                duration_fps_under_5: tk(e.fpsBuckets[5]),
                duration_fps_at_0: tk(e.fpsBuckets[0]),
                avg_resolution: e.intervalTotal > 0 ? Math.round(e.resolutionTotal / e.intervalTotal) : 0,
                avg_minor_resolution: e.intervalTotal > 0 ? Math.round(e.minorResolutionTotal / e.intervalTotal) : 0,
                avg_major_resolution: e.intervalTotal > 0 ? Math.round(e.majorResolutionTotal / e.intervalTotal) : 0,
                min_resolution_width: e.minWidth ?? null,
                min_resolution_height: e.minHeight ?? null,
                duration_resolution_under_720: tk(e.resolutionBuckets[720]),
                duration_resolution_under_480: tk(e.resolutionBuckets[480]),
                duration_resolution_under_360: tk(e.resolutionBuckets[360]),
                num_pauses: this.pausedCount,
                duration_paused: tk(this.paused.totalDuration() / 1e3),
                duration_zero_receivers: tk(this.zeroReceivers.totalDuration() / 1e3),
                duration_video_stopped: tk(this.videoStopped.totalDuration() / 1e3),
                duration_hq_simulcast_stream_watched: tk(this.hqSimulcastStreamWatched.totalDurationSeconds()),
                duration_lq_simulcast_stream_watched: tk(this.lqSimulcastStreamWatched.totalDurationSeconds()),
                duration_hq_simulcast_stream_eligible: tk(this.hqSimulcastStreamEligible.totalDurationSeconds()),
                duration_lq_simulcast_stream_eligible: tk(this.lqSimulcastStreamEligible.totalDurationSeconds()),
                num_quality_changes: this.simulcastQualityChanges,
                duration_window_occluded: tk(this.windowOccluded.totalDurationSeconds()),
                duration_incoming_video_stopped_for_occlusion: tk(this.videoStoppedForOcclusion.totalDurationSeconds()),
                num_window_occlusion_changes: this.numWindowOcclusionChanges,
                fps_percentile1: a.percentiles[1],
                fps_percentile5: a.percentiles[5],
                fps_percentile10: a.percentiles[10],
                fps_percentile25: a.percentiles[25],
                fps_percentile50: a.percentiles[50],
                fps_percentile75: a.percentiles[75],
                bitrate_percentile1: s.percentiles[1],
                bitrate_percentile5: s.percentiles[5],
                bitrate_percentile10: s.percentiles[10],
                bitrate_percentile25: s.percentiles[25],
                bitrate_percentile50: s.percentiles[50],
                bitrate_percentile75: s.percentiles[75],
                bitrate_percentile99: s.percentiles[99],
                resolution_percentile1: l.percentiles[1],
                resolution_percentile5: l.percentiles[5],
                resolution_percentile10: l.percentiles[10],
                resolution_percentile25: l.percentiles[25],
                resolution_percentile50: l.percentiles[50],
                resolution_percentile75: l.percentiles[75],
                inbound_bitrate_estimate_percentile1: o.percentiles[1],
                inbound_bitrate_estimate_percentile5: o.percentiles[5],
                inbound_bitrate_estimate_percentile10: o.percentiles[10],
                inbound_bitrate_estimate_percentile25: o.percentiles[25],
                inbound_bitrate_estimate_percentile50: o.percentiles[50],
                inbound_bitrate_estimate_percentile75: o.percentiles[75],
                inbound_bitrate_estimate_percentile99: o.percentiles[99],
                local_want_percentile1: d.percentiles[1],
                local_want_percentile5: d.percentiles[5],
                local_want_percentile10: d.percentiles[10],
                local_want_percentile25: d.percentiles[25],
                local_want_percentile50: d.percentiles[50],
                local_want_percentile75: d.percentiles[75],
                local_want_percentile90: d.percentiles[90],
                local_want_percentile95: d.percentiles[95],
                average_local_want: d.mean,
                duration_video_effect: tk(this.videoEffectDuration.totalDuration() / 1e3),
                cryptor_max_attempts: e.cryptorMaxAttempts,
                duration_decoder_ffmpeg: tk(e.decoderBuckets[tx.eq.FFMPEG]),
                duration_decoder_dav1d: tk(e.decoderBuckets[tx.eq.DAV1D]),
                duration_decoder_vp8_libvpx: tk(e.decoderBuckets[tx.eq.VP8_LIBVPX]),
                duration_decoder_electron: tk(e.decoderBuckets[tx.eq.ELECTRON]),
                duration_decoder_videotoolbox: tk(e.decoderBuckets[tx.eq.VIDEOTOOLBOX]),
                duration_decoder_uncategorized: tk(e.decoderBuckets[tx.eq.UNCATEGORIZED]),
                duration_decoder_unknown: tk(e.decoderBuckets[tx.eq.UNKNOWN]),
                duration_decoder_exynos: tk(e.decoderBuckets[tx.eq.EXYNOS]),
                duration_decoder_webrtc: tk(e.decoderBuckets[tx.eq.WEBRTC]),
                duration_decoder_qualcomm: tk(e.decoderBuckets[tx.eq.QUALCOMM]),
                duration_decoder_mediatek: tk(e.decoderBuckets[tx.eq.MEDIATEK]),
                duration_decoder_d3d11videodecoder: tk(e.decoderBuckets[tx.eq.D3D11VIDEODECODER]),
                duration_decoder_android: tk(e.decoderBuckets[tx.eq.ANDROID]),
                ...u,
            },
            {
                bytes: _,
                framesDropped: E,
                networkFramesDropped: f,
                framesCodecError: A,
                framesCodecErrorNoOutput: h,
                framesCodecErrorTimeout: I,
                framesCodecErrorGeneric: p,
                framesCodecErrorFallback: m,
                framesCodecErrorParameter: g,
                framesCodecErrorOther: T,
                framesCodec: S,
                framesNetwork: N,
                packets: C,
                packetsLost: O,
                nackCount: R,
                pliCount: y,
                qpSum: L,
                pauseCount: b,
                freezeCount: D,
                totalPausesDuration: v,
                totalFreezesDuration: P,
                totalFramesDuration: M,
                totalDecodeTime: U,
                keyframes: w,
                passthroughCount: G,
                cryptorSuccessCount: x,
                cryptorFailureCount: k,
                cryptorDuration: F,
                cryptorAttempts: B,
                cryptorMissingKeyCount: V,
                cryptorInvalidNonceCount: H,
                qualityDecodeErrors: j,
                qualityDecoderReboots: W,
                qualityScoreErrors: Y,
                qualityFrameDrops: K,
                qualitySizeMismatches: $,
            } = e.aggregatedProperties,
            z = (k ?? 0) - (e.cryptorFailureBeforeSuccessCount ?? 0);
        return (
            e instanceof tx.ET
                ? ((c.sender_freeze_count = D),
                  (c.sender_total_freezes_duration = P),
                  (c.sender_total_frames_duration = M),
                  (c.consecutive_static_color_frames_max = e.consecutiveStaticColorFramesMax))
                : ((c.receiver_freeze_count = D),
                  (c.receiver_total_freezes_duration = P),
                  (c.receiver_total_frames_duration = M),
                  (c.receiver_pause_count = b),
                  (c.receiver_total_pauses_duration = v),
                  (c.total_decode_time_ms = U),
                  (c.frames_dropped_network = f),
                  (0, eJ.HZ)() || (c.frames_dropped_render = E)),
            {
                ...c,
                avg_bitrate: i > 0 ? Math.round(((_ ?? 0) * 8) / i) : 0,
                avg_fps: i > 0 ? Math.round((S ?? 0) / i) : 0,
                num_bytes: _,
                num_packets_lost: O,
                num_packets: C,
                num_frames: N,
                num_frames_codec_error: A,
                num_frames_codec_error_no_output: h,
                num_frames_codec_error_timeout: I,
                num_frames_codec_error_generic: p,
                num_frames_codec_error_fallback: m,
                num_frames_codec_error_parameter: g,
                num_frames_codec_error_other: T,
                time_to_first_frame_ms: e.timeToFirstFrame,
                num_frames_dropped: E + f,
                num_nacks: R,
                num_plis: y,
                qp_sum: L,
                num_keyframes: w,
                cryptor_passthrough_count: G,
                cryptor_success_count: x,
                cryptor_failure_count: k,
                cryptor_duration: F,
                cryptor_attempts: B,
                cryptor_missing_key_count: V,
                cryptor_invalid_nonce_count: H,
                cryptor_failure_after_success_count: z,
                encoder_quality_decode_errors: j,
                encoder_quality_decoder_reboots: W,
                encoder_quality_score_errors: Y,
                encoder_quality_frame_drops: K,
                encoder_quality_size_mismatches: $,
            }
        );
    }
    receivedStats(e, t, n) {
        let i = t.transport,
            r = (0, eJ.HZ)()
                ? 1
                : i.receiverReports?.some((e) => null == e.ssrc)
                  ? i.receiverReports.length
                  : new Set(
                        i.receiverReports
                            ?.filter((e) => null != e.ssrc && null != this.outboundStats[e.ssrc])
                            .map((e) => e.id),
                    ).size,
            a = new Set(),
            s = new Set();
        this.updateSendState({ receivers: r });
        let l = this.cameraDuration.value;
        ((this.cameraDuration.value = this.connection.context === O.x.DEFAULT && null != t.camera),
            (this.cameraOpportunityDuration.value =
                this.connection.context === O.x.DEFAULT && null != t.camera && this.callUserIdsCount > 1),
            (this.cameraSendDuration.value = this.connection.context === O.x.DEFAULT && null != t.camera && r > 0),
            this.cameraDuration.value && !l && this.cameraToggles++,
            (this.videoBackgroundEnabledDuration.value =
                this.connection.context === O.x.DEFAULT && null != t.camera && tM.A.liveBackgroundEnabled));
        let o = e6().max(n.map((e) => e.quality)),
            d = t.rtp.outbound.filter((e) => "video" === e.type && e?.videoEntropy != null)[0],
            u = d?.videoEntropy;
        (t.rtp.outbound
            .filter((e) => "video" === e.type)
            .forEach((r) => {
                if (null != r) {
                    let _ = r.ssrc,
                        E = this.outboundStats[_];
                    (null == E &&
                        (console.warn(`Unknown outbound video stream with SSRC: ${_}`),
                        (E = new tx.ET(this.timestampProducer)),
                        (this.outboundStats[_] = E)),
                        null == E.timeToFirstFrame &&
                            (r.framesEncoded > 0 || (r.frameRateInput ?? 0) > 0) &&
                            (E.timeToFirstFrame = Math.max(0, e - E.startTime)),
                        null != u && u >= 0 && this.videoEntropy.addSample(u));
                    let f = n.find((e) => e.ssrc === _);
                    var s,
                        l,
                        d = !0;
                    if (this.connection.context === O.x.STREAM) {
                        var c = this.connection.getRemoteVideoSinkWants(_);
                        ((null == c || 0 === c) &&
                            f?.quality === o &&
                            (c = this.connection.getRemoteVideoSinkWants("any")),
                            (d = (c ?? 0) > 0));
                    }
                    let A = this.videoStopped.value || !d;
                    if ((A !== E.isVideoStopped && E.setVideoStopped(A, tx.iF.SenderStopped), !A)) {
                        let n = tx.tH.parseOutboundStats(r, e);
                        (this.connection.context === O.x.STREAM &&
                            ((s = t.screenshare),
                            (l = n.framesCodec),
                            (n.screenshareFramesUnique =
                                null == s
                                    ? l
                                    : null != s.hybridDxgiFramesUnique ||
                                        null != s.hybridGdiBitBltFramesUnique ||
                                        null != s.hybridGdiPrintWindowFramesUnique ||
                                        null != s.hybridVideohookFramesUnique ||
                                        null != s.hybridGraphicsCaptureFramesUnique ||
                                        null != s.hybridExternalFramesUnique
                                      ? (s.hybridDxgiFramesUnique ?? 0) +
                                        (s.hybridGdiBitBltFramesUnique ?? 0) +
                                        (s.hybridGdiPrintWindowFramesUnique ?? 0) +
                                        (s.hybridVideohookFramesUnique ?? 0) +
                                        (s.hybridGraphicsCaptureFramesUnique ?? 0) +
                                        (s.hybridExternalFramesUnique ?? 0)
                                      : (s.screenshareFrames ?? 0) +
                                        (s.videohookFrames ?? 0) +
                                        (s.quartzFrames ?? 0) +
                                        (s.screenCaptureKitFrames ?? 0) +
                                        (s.x11Frames ?? 0) +
                                        (s.pipewireFrames ?? 0) +
                                        (s.activityFrames ?? 0))),
                            E.appendAndIncrementStats(n),
                            null != r.minResolutionWidth &&
                                r.minResolutionWidth > 0 &&
                                (null == E.minWidth || r.minResolutionWidth < E.minWidth) &&
                                (E.minWidth = r.minResolutionWidth),
                            null != r.minResolutionHeight &&
                                r.minResolutionHeight > 0 &&
                                (null == E.minHeight || r.minResolutionHeight < E.minHeight) &&
                                (E.minHeight = r.minResolutionHeight),
                            E.encoderCodec !== tx.Wn.UNKNOWN && a.add(E.encoderCodec));
                        let o = f?.maxBitrate;
                        (E.appendTargetRates(
                            f?.maxFrameRate,
                            r.bitrateTarget ?? Math.min(i.availableOutgoingBitrate ?? 0, o ?? 0),
                            o,
                            i.availableOutgoingBitrate,
                        ),
                            (E.averageEncodeTime = r.averageEncodeTime ?? 0),
                            (E.framesDroppedRateLimiter = r.framesDroppedRateLimiter ?? null),
                            (E.framesDroppedEncoderQueue = r.framesDroppedEncoderQueue ?? null),
                            (E.framesDroppedCongestionWindow = r.framesDroppedCongestionWindow ?? null),
                            (E.framesDroppedEncoder = r.framesDroppedEncoder ?? null),
                            (this.hqSimulcastStreamEncoded.value = r.hqSimulcastStreamEncoded ?? !1),
                            (this.lqSimulcastStreamEncoded.value = r.lqSimulcastStreamEncoded ?? !1),
                            (this.bothSimulcastStreamsEncoded.value =
                                this.hqSimulcastStreamEncoded.value && this.lqSimulcastStreamEncoded.value),
                            (this.bandwidthLimitedResolution.value = r.bandwidthLimitedResolution ?? !1),
                            (this.bandwidthLimitedFramerate.value = r.bandwidthLimitedFrameRate ?? !1));
                    }
                }
            }),
            this.paused.value ||
                e6().forEach(t.rtp.inbound, (t, n) => {
                    let r = t.find((e) => "video" === e.type);
                    if (null != r) {
                        let t = this.inboundStats[n];
                        null == t &&
                            (console.warn(`Unknown inbound video stream for user: ${n}`),
                            (t = new tx.dg(this.timestampProducer)),
                            (this.inboundStats[n] = t));
                        let a = tx.tH.parseInboundStats(r, e);
                        (this.statCollectionPausedUsers.has(n) ||
                            (t.appendAndIncrementStats(a), t.appendTransportStats(i)),
                            null != r.minResolutionWidth &&
                                r.minResolutionWidth > 0 &&
                                (null == t.minWidth || r.minResolutionWidth < t.minWidth) &&
                                (t.minWidth = r.minResolutionWidth),
                            null != r.minResolutionHeight &&
                                r.minResolutionHeight > 0 &&
                                (null == t.minHeight || r.minResolutionHeight < t.minHeight) &&
                                (t.minHeight = r.minResolutionHeight),
                            a.packets > 0 && this.emit("fps-update", n, a.framesCodec, a.timestamp),
                            t.decoderCodec !== tx.Wn.UNKNOWN && s.add(t.decoderCodec),
                            null == t.timeToFirstFrame &&
                                r.framesDecoded > 0 &&
                                (t.timeToFirstFrame = e - t.startTime));
                    }
                }),
            0 !== a.size &&
                0 !== s.size &&
                ((0, tP._)(a, s) ? this.symmetricCodecUpdates++ : this.asymmetricCodecUpdates++));
    }
    sampleStats = (e) => {
        if (null == e) return;
        let t = this.timestampProducer.now();
        if (
            (this.networkQuality.incrementNetworkStats(t),
            this.updateSystemResourceStats(),
            this.updateVideoEffectStats(e),
            null == e)
        )
            return;
        let n = this.connection.getStreamParameters();
        this.receivedStats(t, e, n);
    };
    updateSystemResourceStats() {
        for (let e in this.outboundStats) this.outboundStats[e].addSystemResources();
        for (let e in this.inboundStats) this.inboundStats[e].addSystemResources();
    }
    updateVideoEffectStats(e) {
        let t = e?.rtp.outbound.find((e) => "video" === e.type);
        this.videoEffectDuration.value = t?.type === "video" && null != t.filter;
    }
}
var tV = n(935172);
let tH = [1, 100, 1e3, 1e4],
    tj = [100, 500, 1e3, 5e3];
class tW {
    userId;
    connection;
    timestampProducer;
    listeningUsers = new Set();
    listening;
    speaking;
    participation;
    connected;
    muted;
    deafened;
    noiseCancellation;
    spatialAudio;
    spatialAudioActive;
    timesUntilSpeakingDurationMilestonesMs = new Map();
    speakingMinimumChunks = new Map();
    speakingMinimumChunkCounts = new Map();
    speechEventCount = 0;
    constructor(e, t, n = R.TF) {
        ((this.userId = e),
            (this.connection = t),
            (this.timestampProducer = n),
            (this.listening = new R.W0(this.timestampProducer)),
            (this.speaking = new R.W0(this.timestampProducer)),
            (this.participation = new R.W0(this.timestampProducer)),
            (this.connected = new R.W0(this.timestampProducer)),
            (this.muted = new R.W0(this.timestampProducer)),
            (this.deafened = new R.W0(this.timestampProducer)),
            (this.noiseCancellation = new R.w6(t.getNoiseCancellation(), this.timestampProducer)),
            (this.spatialAudio = new R.w6(t.getSpatialAudioEnabled(), this.timestampProducer)),
            (this.spatialAudioActive = new R.w6(t.getSpatialAudioActive(), this.timestampProducer)));
    }
    start() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (this.listeningUsers.clear(),
            this.listening.reset(),
            this.speaking.reset(),
            this.participation.reset(),
            this.muted.reset(),
            this.deafened.reset(),
            this.connected.reset(),
            this.noiseCancellation.reset(),
            this.spatialAudio.reset(),
            this.spatialAudioActive.reset(),
            this.timesUntilSpeakingDurationMilestonesMs.clear(),
            this.speakingMinimumChunks.clear(),
            this.speakingMinimumChunkCounts.clear(),
            (this.speechEventCount = 0),
            this.connected.start(),
            this.connection.on(tV.y.Speaking, (e, t, n) => {
                this.userId === e ? this.onSpeaking(0 !== t) : this.onListening(0 !== t, e);
            }),
            this.onMuted(e),
            this.onDeafened(t),
            this.connection.on(tV.y.Mute, (e) => {
                this.onMuted(e);
            }),
            this.connection.on(tV.y.Deafen, (e) => {
                this.onDeafened(e);
            }));
    }
    onSpeaking(e) {
        if (e) (this.speaking.start(), this.participation.start(), this.speechEventCount++);
        else {
            let e = this.connected.lastStartTime,
                t = this.speaking.lastStartTime,
                n = this.speaking.lastElapsed;
            (this.addSpeechChunk(),
                this.speaking.stop(),
                this.listening.isRunning() || this.participation.stop(),
                this.computeSpeakingDurationMilestones(e, t, n));
        }
    }
    onListening(e, t) {
        e
            ? (this.listeningUsers.add(t), this.listening.start(), this.participation.start())
            : this.listeningUsers.delete(t) &&
              0 === this.listeningUsers.size &&
              (this.listening.stop(), this.speaking.isRunning() || this.participation.stop());
    }
    onMuted(e) {
        e ? this.muted.start() : this.muted.stop();
    }
    onDeafened(e) {
        e ? this.deafened.start() : this.deafened.stop();
    }
    computeSpeakingDurationMilestones(e, t, n) {
        if (null == e || null == t) return;
        let i = this.speaking.elapsed().asMilliseconds();
        tH.filter((e) => !this.timesUntilSpeakingDurationMilestonesMs.has(e))
            .filter((e) => i >= e)
            .forEach((i) => {
                this.timesUntilSpeakingDurationMilestonesMs.set(i, t - e + i - n);
            });
    }
    addSpeechChunk() {
        let e = this.speaking.lastStartTime;
        if (null == e) return;
        let t = this.timestampProducer.now() - e;
        tj.filter((e) => t >= e).forEach((e) => {
            let n = this.speakingMinimumChunks.get(e) ?? 0;
            this.speakingMinimumChunks.set(e, n + t);
            let i = this.speakingMinimumChunkCounts.get(e) ?? 0;
            this.speakingMinimumChunkCounts.set(e, i + 1);
        });
    }
    restartForFragment() {
        let e = this.speaking.isRunning(),
            t = this.listening.isRunning(),
            n = this.muted.isRunning(),
            i = this.deafened.isRunning(),
            r = this.noiseCancellation.value,
            a = this.spatialAudio.value,
            s = this.spatialAudioActive.value;
        (this.listening.reset(),
            this.speaking.reset(),
            this.participation.reset(),
            this.connected.reset(),
            this.muted.reset(),
            this.deafened.reset(),
            this.noiseCancellation.reset(),
            this.spatialAudio.reset(),
            this.spatialAudioActive.reset(),
            this.timesUntilSpeakingDurationMilestonesMs.clear(),
            this.speakingMinimumChunks.clear(),
            this.speakingMinimumChunkCounts.clear(),
            (this.speechEventCount = 0),
            this.connected.start(),
            e && (this.speaking.start(), this.speechEventCount++),
            t && this.listening.start(),
            (e || t) && this.participation.start(),
            n && this.muted.start(),
            i && this.deafened.start(),
            (this.noiseCancellation.value = r),
            (this.spatialAudio.value = a),
            (this.spatialAudioActive.value = s));
    }
    setNoiseCancellationEnabled(e) {
        this.noiseCancellation.value = e;
    }
    setSpatialAudioEnabled(e) {
        this.spatialAudio.value = e;
    }
    setSpatialAudioActive(e) {
        this.spatialAudioActive.value = e;
    }
    stop() {
        this.addSpeechChunk();
        let e = this.connected.lastStartTime,
            t = this.speaking.lastStartTime,
            n = this.speaking.lastElapsed;
        (this.speaking.stop(),
            this.listening.stop(),
            this.participation.stop(),
            this.connected.stop(),
            this.muted.stop(),
            (this.noiseCancellation.value = !1),
            (this.spatialAudio.value = !1),
            (this.spatialAudioActive.value = !1),
            this.computeSpeakingDurationMilestones(e, t, n));
    }
    getDeprecatedDurationStats() {
        return {
            duration_listening: Math.round(this.listening.elapsed().asSeconds()),
            duration_speaking: Math.round(this.speaking.elapsed().asSeconds()),
            duration_participation: Math.round(this.participation.elapsed().asSeconds()),
            duration_connected: Math.round(this.connected.elapsed().asSeconds()),
        };
    }
    getDurationStats() {
        let e = this.speaking.lastStartTime,
            t = this.timestampProducer.now(),
            n = null != e ? t - e : 0;
        return (
            this.computeSpeakingDurationMilestones(
                this.connected.lastStartTime,
                this.speaking.lastStartTime,
                this.speaking.lastElapsed,
            ),
            {
                duration_listening_ms: this.listening.elapsed().asMilliseconds(),
                duration_speaking_ms: this.speaking.elapsed().asMilliseconds(),
                duration_participation_ms: this.participation.elapsed().asMilliseconds(),
                duration_connected_ms: this.connected.elapsed().asMilliseconds(),
                duration_muted_ms: this.muted.elapsed().asMilliseconds(),
                duration_deafened_ms: this.deafened.elapsed().asMilliseconds(),
                duration_noise_cancellation_enabled_ms: this.noiseCancellation.totalDuration(),
                duration_spatial_ms: this.spatialAudio.totalDuration(),
                duration_spatial_active_ms: this.spatialAudioActive.totalDuration(),
                speech_event_count: this.speechEventCount,
                ...tH
                    .filter((e) => this.timesUntilSpeakingDurationMilestonesMs.has(e))
                    .reduce(
                        (e, t) => ({
                            ...e,
                            [`time_to_first_${t}ms_speech_ms`]: this.timesUntilSpeakingDurationMilestonesMs.get(t),
                        }),
                        {},
                    ),
                ...tj
                    .filter((e) => this.speakingMinimumChunks.has(e) || n >= e)
                    .reduce(
                        (e, t) => ({
                            ...e,
                            [`duration_speaking_gte_${t}ms_ms`]:
                                (this.speakingMinimumChunks.get(t) ?? 0) + (n >= t ? n : 0),
                            [`speech_event_count_gte_${t}ms`]:
                                (this.speakingMinimumChunkCounts.get(t) ?? 0) + +(n >= t),
                        }),
                        {},
                    ),
            }
        );
    }
}
function tY(e) {
    let t = {};
    for (let n in e) {
        let i = e[n];
        if (i instanceof tb.d) {
            let e = [75, 95, 99],
                r = i.getReport(e);
            ((t[n + "_mean"] = Math.round(r.mean)),
                (t[n + "_p75"] = Math.round(r.percentiles[75])),
                (t[n + "_p95"] = Math.round(r.percentiles[95])),
                (t[n + "_p99"] = Math.round(r.percentiles[99])),
                (t[n + "_max"] = Math.round(r.max)));
        } else
            ((t[n + "_mean"] = null != i ? i.mean : null),
                (t[n + "_p75"] = null != i ? i.p75 : null),
                (t[n + "_p95"] = null != i ? i.p95 : null),
                (t[n + "_p99"] = null != i ? i.p99 : null),
                (t[n + "_max"] = null != i ? i.max : null));
    }
    return t;
}
let tK = [
        "packetsSent",
        "bytesSent",
        "packetsLost",
        "passthroughCount",
        "encryptSuccessCount",
        "encryptFailureCount",
        "encryptDuration",
        "encryptAttempts",
        "encryptMissingKeyCount",
    ],
    t$ = ["packetsSent", "bytesSent"],
    tz = [
        "packetsReceived",
        "bytesReceived",
        "packetsLost",
        "nackCount",
        "fecPacketsReceived",
        "fecPacketsDiscarded",
        "opSilence",
        "opNormal",
        "opMerge",
        "opExpand",
        "opAccelerate",
        "opPreemptiveExpand",
        "opCNG",
        "passthroughCount",
        "decryptSuccessCount",
        "decryptFailureCount",
        "decryptDuration",
        "decryptAttempts",
        "decryptMissingKeyCount",
        "decryptInvalidNonceCount",
    ],
    tX = ["packetsReceived", "bytesReceived"],
    tq = [
        "captureProcessingDelayMs",
        "captureProcessingFrameCount",
        "apmProcessTimeMs",
        "apmFrameCount",
        "sendDelayMs",
        "sendPacketCount",
        "totalPacketSendDelayMs",
        "noiseCancellerProcessTime",
        "noiseCancellerFrames",
    ],
    tQ = ["audioReceiverDelayMs", "audioReceiverPacketCount"],
    tJ = ["transportDelayMs", "transportPacketCount"],
    tZ = ["opSilence", "opNormal", "opMerge", "opExpand", "opAccelerate", "opPreemptiveExpand", "opCNG"];
function t0(e) {
    return Object.fromEntries(e.map((e) => [e, 0]));
}
function t1(e) {
    return { baseline: t0(e), lastRaw: t0(e) };
}
function t2(e) {
    return Object.fromEntries(e.map((e) => [e, { baseline: 0, lastRaw: 0 }]));
}
function t3(e) {
    return { baseline: e.lastRaw, lastRaw: e.lastRaw };
}
function t6(e, t, n, i) {
    (t.some((e) => i[e] < n.lastRaw[e]) && (n.baseline = t0(e)), (n.lastRaw = i));
    let r = {};
    for (let t of e) r[t] = i[t] - n.baseline[t];
    return r;
}
function t8(e, t) {
    return (t < e.lastRaw && (e.baseline = 0), (e.lastRaw = t), t - e.baseline);
}
function t5(e, t) {
    return null == t ? ((e.baseline = 0), (e.lastRaw = 0), t) : t8(e, t);
}
function t4(e, t, n, i) {
    let r = {};
    for (let a of e) {
        let e = n[a];
        r[a] = null == e ? i?.[a] : t8(t[a], e);
    }
    return r;
}
function t7(e) {
    return {
        restartCount: null == e.restartCount ? void 0 : { accumulated: 0, lastValue: e.restartCount.lastValue },
        bufferViolations:
            null == e.bufferViolations ? void 0 : { accumulated: 0, lastValue: e.bufferViolations.lastValue },
        sessionSampleRate: e.sessionSampleRate,
    };
}
var t9 = (((c = {}).InputDeviceSampleRateChanged = "input-device-sample-rate-changed"), c);
class ne extends C.A {
    connection;
    inboundStats;
    outboundStats;
    transportStats;
    networkQuality;
    systemResources;
    periodicInboundStats;
    inputDeviceStats;
    outputDeviceStats;
    outboundBaseline;
    outboundLatencyBaseline;
    transportBaseline;
    inboundBaselines;
    inboundLatencyBaselines;
    constructor(e) {
        (super(),
            (this.connection = e),
            (this.networkQuality = new tG()),
            (this.systemResources = new tL.A()),
            (this.inboundStats = {}),
            (this.outboundStats = {
                packetsSent: 0,
                bytesSent: 0,
                packetsLost: 0,
                passthroughCount: 0,
                encryptSuccessCount: 0,
                encryptFailureCount: 0,
                encryptDuration: 0,
                encryptAttempts: 0,
                encryptMaxAttempts: 0,
                encryptMissingKeyCount: 0,
                bytesAvailable: 0,
                bytesTarget: 0,
                previousTimestampMs: 0,
                aggregationDurationMs: 0,
                speakingAudioLevel: new tb.d(),
            }),
            (this.transportStats = {}),
            (this.periodicInboundStats = {}),
            (this.inputDeviceStats = {}),
            (this.outputDeviceStats = {}),
            (this.outboundBaseline = t1(tK)),
            (this.outboundLatencyBaseline = t2(tq)),
            (this.transportBaseline = t2(["decryptionFailures", "routingFailures", ...tJ])),
            (this.inboundBaselines = {}),
            (this.inboundLatencyBaselines = {}));
    }
    seedFrom(e) {
        ((this.outboundBaseline = t3(e.outboundBaseline)),
            (this.outboundLatencyBaseline = e6().mapValues(e.outboundLatencyBaseline, (e) => t3(e))),
            (this.transportBaseline = e6().mapValues(e.transportBaseline, (e) => t3(e))),
            (this.inboundBaselines = e6().mapValues(e.inboundBaselines, (e) => t3(e))),
            (this.inboundLatencyBaselines = e6().mapValues(e.inboundLatencyBaselines, (e) =>
                e6().mapValues(e, (e) => t3(e)),
            )),
            (this.inputDeviceStats = t7(e.inputDeviceStats)),
            (this.outputDeviceStats = t7(e.outputDeviceStats)));
    }
    start() {
        this.connection.on(O.yq.Stats, this.sampleStats);
    }
    stop() {
        this.connection.off(O.yq.Stats, this.sampleStats);
    }
    getPacketStats() {
        let e = e6().reduce(
            this.inboundStats,
            (e, t) => (
                (e.packetsReceived += t.packetsReceived),
                (e.packetsReceivedLost += t.packetsLost),
                (e.nackCount += t.nackCount),
                (e.fecPacketsReceived += t.fecPacketsReceived),
                (e.fecPacketsDiscarded += t.fecPacketsDiscarded),
                e
            ),
            { packetsReceived: 0, packetsReceivedLost: 0, nackCount: 0, fecPacketsReceived: 0, fecPacketsDiscarded: 0 },
        );
        return {
            packets_sent: this.outboundStats.packetsSent,
            packets_sent_lost: this.outboundStats.packetsLost,
            packets_received: e.packetsReceived,
            packets_received_lost: e.packetsReceivedLost,
            num_nacks_sent: e.nackCount,
            fec_packets_received: e.fecPacketsReceived,
            fec_packets_discarded: e.fecPacketsDiscarded,
        };
    }
    getInboundPacketsStats(e) {
        let t = this.inboundStats[e];
        return null == t ? {} : { num_packets: t.packetsReceived, num_packets_lost: t.packetsLost };
    }
    getOutboundPacketsStats() {
        return { num_packets: this.outboundStats.packetsSent, num_packets_lost: this.outboundStats.packetsLost };
    }
    getBytesStats() {
        let e = e6().reduce(this.inboundStats, (e, t) => e + t.bytesReceived, 0),
            t = this.outboundStats.aggregationDurationMs / 1e3;
        return {
            bytes_sent: this.outboundStats.bytesSent,
            bytes_received: e,
            outbound_bandwidth_estimate: t > 0 ? Math.round((8 * this.outboundStats.bytesAvailable) / t) : 0,
            audio_target_bitrate: t > 0 ? Math.round((8 * this.outboundStats.bytesTarget) / t) : 0,
        };
    }
    getInboundBytesStats(e) {
        let t = this.inboundStats[e];
        return null == t ? {} : { num_bytes: t.bytesReceived };
    }
    getOutboundBytesStats() {
        return { num_bytes: this.outboundStats.bytesSent };
    }
    getOutboundLatencyStats() {
        return {
            capture_processing_delay_ms: this.outboundStats.captureProcessingDelayMs,
            capture_processing_frame_count: this.outboundStats.captureProcessingFrameCount,
            apm_process_time_ms: this.outboundStats.apmProcessTimeMs,
            apm_frame_count: this.outboundStats.apmFrameCount,
            send_delay_ms: this.outboundStats.sendDelayMs,
            send_packet_count: this.outboundStats.sendPacketCount,
            total_packet_send_delay_ms: this.outboundStats.totalPacketSendDelayMs,
            noise_canceller_process_time_ms: this.outboundStats.noiseCancellerProcessTime,
            noise_canceller_frame_count: this.outboundStats.noiseCancellerFrames,
        };
    }
    getInboundDurationStats(e) {
        let t = this.inboundStats[e];
        return null == t
            ? {}
            : { duration_connected_ms: Math.round((t.disconnectedAtMs ?? performance.now()) - t.connectedAtMs) };
    }
    getInboundLatencyStats(e) {
        let t = this.inboundStats[e];
        return null == t
            ? {}
            : {
                  audio_receiver_delay_ms: t.audioReceiverDelayMs,
                  audio_receiver_packet_count: t.audioReceiverPacketCount,
              };
    }
    getInboundVoiceQualityStats(e) {
        let t = this.inboundStats[e]?.voiceQuality;
        return null == t
            ? {}
            : {
                  voice_quality_scored_count: t.scoredCount,
                  voice_quality_failed_count: t.failedCount,
                  voice_quality_mos_mean: t.mosMean,
                  voice_quality_mos_min: t.mosMin,
                  voice_quality_mos_max: t.mosMax,
                  voice_quality_mos_variance_mean: t.mosVarianceMean,
              };
    }
    getInboundJitterStats(e) {
        let t = this.inboundStats[e];
        return null == t
            ? {}
            : tY({
                  audio_jitter_buffer:
                      t.bufferStats.audioJitterBufferHistogram.getSamples() > 0
                          ? t.bufferStats.audioJitterBufferHistogram
                          : t.bufferStats.audioJitterBuffer,
                  audio_jitter_delay:
                      t.bufferStats.audioJitterDelayHistogram.getSamples() > 0
                          ? t.bufferStats.audioJitterDelayHistogram
                          : t.bufferStats.audioJitterDelay,
                  audio_jitter_target:
                      t.bufferStats.audioJitterTargetHistogram.getSamples() > 0
                          ? t.bufferStats.audioJitterTargetHistogram
                          : t.bufferStats.audioJitterTarget,
              });
    }
    getNetworkStats() {
        return this.networkQuality.getStats();
    }
    getSystemResourceStats() {
        return this.systemResources.getStats();
    }
    getBufferStats() {
        let e = e6().reduce(
                this.inboundStats,
                (e, t) => {
                    let n = null;
                    t.bufferStats.audioJitterBufferHistogram.getSamples() > 0
                        ? (n = t.bufferStats.audioJitterBufferHistogram.getPercentile(75))
                        : null != t.bufferStats.audioJitterBuffer && (n = t.bufferStats.audioJitterBuffer.p75);
                    let i = null;
                    return (
                        null == e
                            ? (i = null)
                            : e.audioJitterBufferHistogram.getSamples() > 0
                              ? (i = e.audioJitterBufferHistogram.getPercentile(75))
                              : null != e.audioJitterBuffer && (i = e.audioJitterBuffer.p75),
                        (null == e || null == i || (null != n && n > i)) && (e = t.bufferStats),
                        e
                    );
                },
                null,
            ),
            t = null;
        null != e &&
            (e.audioJitterBufferHistogram.getSamples() > 0
                ? (t = e.audioJitterBufferHistogram)
                : null != e.audioJitterBuffer && (t = e.audioJitterBuffer));
        let n = null;
        null != e &&
            (e.audioJitterTargetHistogram.getSamples() > 0
                ? (n = e.audioJitterTargetHistogram)
                : null != e.audioJitterTarget && (n = e.audioJitterTarget));
        let i = null;
        return (
            null != e &&
                (e.audioJitterDelayHistogram.getSamples() > 0
                    ? (i = e.audioJitterDelayHistogram)
                    : null != e.audioJitterDelay && (i = e.audioJitterDelay)),
            {
                ...tY({
                    audio_jitter_buffer: t,
                    audio_jitter_target: n,
                    audio_jitter_delay: i,
                    relative_reception_delay: e?.relativeReceptionDelay ?? null,
                    relative_playout_delay: e?.relativePlayoutDelay ?? null,
                }),
            }
        );
    }
    getFrameOpStats() {
        let e = e6().reduce(
            this.inboundStats,
            (e, t) => (
                null != t.frameOpStats.silent && (e.silent += t.frameOpStats.silent),
                null != t.frameOpStats.normal && (e.normal += t.frameOpStats.normal),
                null != t.frameOpStats.merged && (e.merged += t.frameOpStats.merged),
                null != t.frameOpStats.expanded && (e.expanded += t.frameOpStats.expanded),
                null != t.frameOpStats.accelerated && (e.accelerated += t.frameOpStats.accelerated),
                null != t.frameOpStats.preemptiveExpanded &&
                    (e.preemptiveExpanded += t.frameOpStats.preemptiveExpanded),
                null != t.frameOpStats.cng && (e.cng += t.frameOpStats.cng),
                e
            ),
            { silent: 0, normal: 0, merged: 0, expanded: 0, accelerated: 0, preemptiveExpanded: 0, cng: 0 },
        );
        return {
            frame_op_silent: e.silent,
            frame_op_normal: e.normal,
            frame_op_merged: e.merged,
            frame_op_expanded: e.expanded,
            frame_op_accelerated: e.accelerated,
            frame_op_preemptive_expanded: e.preemptiveExpanded,
            frame_op_cng: e.cng,
        };
    }
    getTransportStats() {
        return {
            decryption_failures: this.transportStats.decryptionFailures,
            routing_failures: this.transportStats.routingFailures,
            transport_delay_ms: this.transportStats.transportDelayMs,
            transport_packet_count: this.transportStats.transportPacketCount,
        };
    }
    getE2EEStats() {
        let e = e6().reduce(
            this.inboundStats,
            (e, t) => (
                (e.passthroughCount += t.passthroughCount ?? 0),
                (e.decryptSuccessCount += t.decryptSuccessCount ?? 0),
                (e.decryptFailureCount += t.decryptFailureCount ?? 0),
                (e.decryptDuration += t.decryptDuration ?? 0),
                (e.decryptAttempts += t.decryptAttempts ?? 0),
                (e.decryptMissingKeyCount += t.decryptMissingKeyCount ?? 0),
                (e.decryptInvalidNonceCount += t.decryptInvalidNonceCount ?? 0),
                (e.decryptFailureAfterSuccessCount +=
                    (t.decryptFailureCount ?? 0) - (t.decryptFailureBeforeSuccessCount ?? 0)),
                e
            ),
            {
                passthroughCount: 0,
                decryptSuccessCount: 0,
                decryptFailureCount: 0,
                decryptDuration: 0,
                decryptAttempts: 0,
                decryptMissingKeyCount: 0,
                decryptInvalidNonceCount: 0,
                decryptFailureAfterSuccessCount: 0,
            },
        );
        return {
            decrypt_passthrough_count: e.passthroughCount,
            decrypt_success_count: e.decryptSuccessCount,
            decrypt_failure_count: e.decryptFailureCount,
            decrypt_duration: e.decryptDuration,
            decrypt_attempts: e.decryptAttempts,
            decrypt_missing_key_count: e.decryptMissingKeyCount,
            decrypt_invalid_nonce_count: e.decryptInvalidNonceCount,
            decrypt_failure_after_success_count: e.decryptFailureAfterSuccessCount,
            encrypt_passthrough_count: this.outboundStats.passthroughCount,
            encrypt_success_count: this.outboundStats.encryptSuccessCount,
            encrypt_failure_count: this.outboundStats.encryptFailureCount,
            encrypt_duration: this.outboundStats.encryptDuration,
            encrypt_attempts: this.outboundStats.encryptAttempts,
            encrypt_max_attempts: this.outboundStats.encryptMaxAttempts,
            encrypt_missing_key_count: this.outboundStats.encryptMissingKeyCount,
        };
    }
    getAudioDeviceStats() {
        return {
            input_device_restart_count: this.inputDeviceStats.restartCount?.accumulated,
            output_device_restart_count: this.outputDeviceStats.restartCount?.accumulated,
            input_device_time_to_first_audio: this.inputDeviceStats.timeToFirstCallbackMs,
            output_device_time_to_first_audio: this.outputDeviceStats.timeToFirstCallbackMs,
            input_device_buffer_overfull_count: this.inputDeviceStats.bufferViolations?.accumulated,
            output_device_buffer_underrun_count: this.outputDeviceStats.bufferViolations?.accumulated,
            input_device_buffer_size: this.inputDeviceStats.bufferSize,
            input_device_buffer_occupied_size_mean: this.inputDeviceStats.bufferOccupiedSizeMean,
            input_device_session_sample_rate: this.inputDeviceStats.sessionSampleRate,
            output_device_session_sample_rate: this.outputDeviceStats.sessionSampleRate,
            input_device_time_from_connect_to_first_audio_ms: this.inputDeviceStats.timeFromConnectToFirstCallbackMs,
            output_device_time_from_connect_to_first_audio_ms: this.outputDeviceStats.timeFromConnectToFirstCallbackMs,
            audio_device_delay_ms: this.outputDeviceStats.delayMs,
            audio_device_total_delay_ms: this.inputDeviceStats.totalDelayMs,
        };
    }
    getAudioLevelStats() {
        let e = this.outboundStats.speakingAudioLevel.getReport([1, 5, 10, 25, 50, 75, 90, 95, 99]);
        return {
            outbound_audio_level_db_p1: e.percentiles[1],
            outbound_audio_level_db_p5: e.percentiles[5],
            outbound_audio_level_db_p10: e.percentiles[10],
            outbound_audio_level_db_p25: e.percentiles[25],
            outbound_audio_level_db_p50: e.percentiles[50],
            outbound_audio_level_db_p75: e.percentiles[75],
            outbound_audio_level_db_p90: e.percentiles[90],
            outbound_audio_level_db_p95: e.percentiles[95],
            outbound_audio_level_db_p99: e.percentiles[99],
            outbound_audio_level_db_max: e.max,
            outbound_audio_level_db_mean: e.mean,
        };
    }
    getPeriodicStats() {
        let e = [];
        for (let [t, n] of Object.entries(this.periodicInboundStats)) {
            let { previous: i, current: r, currentTimestampMs: a, previousTimestampMs: s, numRateSamples: l } = n;
            if (void 0 !== s && a > s) {
                let o = a - s,
                    d = {
                        userId: t,
                        silent: r.silent ?? 0 - (i.silent ?? 0),
                        normal: r.normal ?? 0 - (i.normal ?? 0),
                        merged: r.merged ?? 0 - (i.merged ?? 0),
                        expanded: r.expanded ?? 0 - (i.expanded ?? 0),
                        accelerated: r.accelerated ?? 0 - (i.accelerated ?? 0),
                        preemptiveExpanded: r.preemptiveExpanded ?? 0 - (i.preemptiveExpanded ?? 0),
                        cng: r.cng ?? 0 - (i.cng ?? 0),
                        accelerateRate: n.accelerateRateSum / l,
                        expandRate: n.expandRateSum / l,
                        preemptiveExpandRate: n.preemptiveExpandRateSum / l,
                        speechExpandRate: n.speechExpandRateSum / l,
                        durationMs: o,
                    };
                d.normal + d.merged + d.expanded + d.accelerated + d.preemptiveExpanded > 0 && e.push(d);
            }
            ((this.periodicInboundStats[t].accelerateRateSum = 0),
                (this.periodicInboundStats[t].expandRateSum = 0),
                (this.periodicInboundStats[t].preemptiveExpandRateSum = 0),
                (this.periodicInboundStats[t].speechExpandRateSum = 0),
                (this.periodicInboundStats[t].numRateSamples = 0),
                (this.periodicInboundStats[t].previous = r),
                (this.periodicInboundStats[t].previousTimestampMs = a));
        }
        return e;
    }
    markUserDisconnected(e) {
        let t = this.inboundStats[e];
        null != t && (t.disconnectedAtMs = performance.now());
    }
    getInboundParticipants() {
        return tp.default.keys(this.inboundStats);
    }
    sampleAudioDevice = (e, t) => {
        void 0 !== e &&
            (void 0 !== e.restartCount && (t.restartCount = nt(e.restartCount, t.restartCount)),
            void 0 !== e.bufferViolations && (t.bufferViolations = nt(e.bufferViolations, t.bufferViolations)),
            (e.bufferSize ?? 0) !== 0 && (t.bufferSize = e.bufferSize),
            (e.bufferOccupiedSizeMean ?? 0) !== 0 && (t.bufferOccupiedSizeMean = e.bufferOccupiedSizeMean),
            (e.timeToFirstCallbackMs ?? 0) !== 0 &&
                void 0 === t.timeToFirstCallbackMs &&
                (t.timeToFirstCallbackMs = e.timeToFirstCallbackMs),
            (e.sessionSampleRate ?? 0) !== 0 &&
                (t.sessionSampleRate !== e.sessionSampleRate &&
                    this.emit("input-device-sample-rate-changed", e.sessionSampleRate ?? 0),
                (t.sessionSampleRate = e.sessionSampleRate)),
            void 0 !== e.timeFromConnectToFirstCallbackMs &&
                void 0 === t.timeFromConnectToFirstCallbackMs &&
                (t.timeFromConnectToFirstCallbackMs = e.timeFromConnectToFirstCallbackMs),
            void 0 !== e.delayMs && (t.delayMs = e.delayMs),
            void 0 !== e.totalDelayMs && (t.totalDelayMs = e.totalDelayMs));
    };
    appendTargetRates = function (e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (0 === e.previousTimestampMs) {
            e.previousTimestampMs = performance.now();
            return;
        }
        let i = performance.now();
        e.aggregationDurationMs += i - e.previousTimestampMs;
        let r = (i - e.previousTimestampMs) / 1e3;
        ((e.bytesAvailable += (t / 8) * r), (e.bytesTarget += (n / 8) * r), (e.previousTimestampMs = i));
    };
    sampleStats = (e) => {
        if (null == e) return;
        (this.networkQuality.incrementNetworkStats((0, R.tB)()), this.systemResources.takeSample());
        let t = 0;
        (e6().forEach(e.rtp.outbound, (e) => {
            if ("audio" === e.type) {
                t = e.bitrateTarget ?? 0;
                let n = {
                    packetsSent: e.packetsSent,
                    bytesSent: e.bytesSent,
                    packetsLost: e.packetsLost ?? 0,
                    passthroughCount: e.passthroughCount ?? 0,
                    encryptSuccessCount: e.encryptSuccessCount ?? 0,
                    encryptFailureCount: e.encryptFailureCount ?? 0,
                    encryptDuration: e.encryptDuration ?? 0,
                    encryptAttempts: e.encryptAttempts ?? 0,
                    encryptMissingKeyCount: e.encryptMissingKeyCount ?? 0,
                };
                ((this.outboundStats = {
                    ...this.outboundStats,
                    ...t6(tK, t$, this.outboundBaseline, n),
                    ...t4(tq, this.outboundLatencyBaseline, e, this.outboundStats),
                    encryptMaxAttempts: e.encryptMaxAttempts ?? 0,
                }),
                    !0 == !!e.audioDetected &&
                        null != e.audioLevel &&
                        this.outboundStats.speakingAudioLevel.addSample(20 * Math.log(e.audioLevel)));
            }
        }),
            (this.transportStats = {
                decryptionFailures: t5(this.transportBaseline.decryptionFailures, e.transport.decryptionFailures),
                routingFailures: t5(this.transportBaseline.routingFailures, e.transport.routingFailures),
                ...t4(tJ, this.transportBaseline, e.transport, this.transportStats),
            }),
            this.appendTargetRates(this.outboundStats, e.transport.availableOutgoingBitrate, t),
            e6().forEach(e.rtp.inbound, (e, t) => {
                e6().forEach(e, (e) => {
                    if ("audio" === e.type) {
                        let n = this.inboundStats[t],
                            i = (this.inboundBaselines[t] ??= t1(tz)),
                            r = (this.inboundLatencyBaselines[t] ??= t2(tQ)),
                            a = i.lastRaw,
                            s = {
                                packetsReceived: e.packetsReceived,
                                bytesReceived: e.bytesReceived,
                                packetsLost: e.packetsLost,
                                nackCount: e.nackCount ?? 0,
                                fecPacketsReceived: e.fecPacketsReceived ?? 0,
                                fecPacketsDiscarded: e.fecPacketsDiscarded ?? 0,
                                opSilence: e.opSilence ?? 0,
                                opNormal: e.opNormal ?? 0,
                                opMerge: e.opMerge ?? 0,
                                opExpand: e.opExpand ?? 0,
                                opAccelerate: e.opAccelerate ?? 0,
                                opPreemptiveExpand: e.opPreemptiveExpand ?? 0,
                                opCNG: e.opCNG ?? 0,
                                passthroughCount: e.passthroughCount ?? 0,
                                decryptSuccessCount: e.decryptSuccessCount ?? 0,
                                decryptFailureCount: e.decryptFailureCount ?? 0,
                                decryptDuration: e.decryptDuration ?? 0,
                                decryptAttempts: e.decryptAttempts ?? 0,
                                decryptMissingKeyCount: e.decryptMissingKeyCount ?? 0,
                                decryptInvalidNonceCount: e.decryptInvalidNonceCount ?? 0,
                            },
                            l = t6(tz, tX, i, s),
                            o = {
                                silent: null == e.opSilence ? void 0 : l.opSilence,
                                normal: null == e.opNormal ? void 0 : l.opNormal,
                                merged: null == e.opMerge ? void 0 : l.opMerge,
                                expanded: null == e.opExpand ? void 0 : l.opExpand,
                                accelerated: null == e.opAccelerate ? void 0 : l.opAccelerate,
                                preemptiveExpanded: null == e.opPreemptiveExpand ? void 0 : l.opPreemptiveExpand,
                                cng: null == e.opCNG ? void 0 : l.opCNG,
                            },
                            d = t4(tQ, r, e, n),
                            u = {
                                audioJitterBuffer: e.audioJitterBuffer,
                                audioJitterBufferHistogram: n?.bufferStats.audioJitterBufferHistogram ?? new tb.d(),
                                audioJitterTarget: e.audioJitterTarget,
                                audioJitterTargetHistogram: n?.bufferStats.audioJitterTargetHistogram ?? new tb.d(),
                                audioJitterDelay: e.audioJitterDelay,
                                audioJitterDelayHistogram: n?.bufferStats.audioJitterDelayHistogram ?? new tb.d(),
                                relativeReceptionDelay: e.relativeReceptionDelay,
                                relativePlayoutDelay: e.relativePlayoutDelay,
                            };
                        (u.audioJitterBufferHistogram.addSamples(e.audioJitterBufferSamples ?? []),
                            u.audioJitterDelayHistogram.addSamples(e.audioJitterDelaySamples ?? []),
                            u.audioJitterTargetHistogram.addSamples(e.audioJitterTargetSamples ?? []));
                        let c = null != n && s.packetsReceived < a.packetsReceived;
                        this.inboundStats[t] = {
                            ...e6().omit(l, tZ),
                            ...d,
                            connectedAtMs: null == n || c ? performance.now() : n.connectedAtMs,
                            disconnectedAtMs: c ? void 0 : n?.disconnectedAtMs,
                            bufferStats: u,
                            frameOpStats: o,
                            decryptFailureBeforeSuccessCount:
                                null == n || c
                                    ? void 0
                                    : (n.decryptFailureBeforeSuccessCount ??
                                      (l.decryptSuccessCount > 0 ? l.decryptFailureCount : void 0)),
                            voiceQuality: e.voiceQuality ?? n?.voiceQuality,
                        };
                        let _ = this.periodicInboundStats[t];
                        this.periodicInboundStats[t] = {
                            previousTimestampMs: _?.previousTimestampMs ?? performance.now(),
                            previous: _?.previous ?? o,
                            currentTimestampMs: performance.now(),
                            current: o,
                            accelerateRateSum: (_?.accelerateRateSum ?? 0) + (e.accelerateRate ?? 0),
                            expandRateSum: (_?.expandRateSum ?? 0) + (e.expandRate ?? 0),
                            preemptiveExpandRateSum: (_?.preemptiveExpandRateSum ?? 0) + (e.preemptiveExpandRate ?? 0),
                            speechExpandRateSum: (_?.speechExpandRateSum ?? 0) + (e.speechExpandRate ?? 0),
                            numRateSamples: (_?.numRateSamples ?? 0) + 1,
                        };
                    }
                });
            }),
            void 0 !== e.audioDevice &&
                (this.sampleAudioDevice(e.audioDevice.input, this.inputDeviceStats),
                this.sampleAudioDevice(e.audioDevice.output, this.outputDeviceStats)));
    };
}
function nt(e, t) {
    let { accumulated: n, lastValue: i } = t ?? { accumulated: 0, lastValue: 0 };
    return { accumulated: i > e ? n + e : n + (e - i), lastValue: e };
}
var nn = n(753070),
    ni = n(396574),
    nr = n(146587);
let na = /^https/.test("https:") ? "wss:" : "ws:",
    ns = null;
function nl() {
    return new T.A(1e3, 1e4);
}
function no(e) {
    return e;
}
function nd(e, t) {
    return null != e && e.address === t.address && e.port === t.port;
}
let nu = 0,
    nc = [];
function n_() {
    let e = [],
        t = (0, R.tB)();
    for (let n of nc) e.push({ ...n, t: t - n.t });
    return JSON.stringify(e);
}
let nE = null;
class nf extends C.A {
    context;
    userId;
    sessionId;
    guildId;
    parentMediaSessionId;
    hostname;
    state;
    _videoQuality;
    _earlierFragmentVideoQualities;
    logger;
    streamServerId;
    streamChannelId;
    _channelId;
    _nextChannelId;
    joinVoiceId;
    channelIds;
    _endpoint;
    port;
    address;
    token;
    protocol;
    voiceVersion;
    rtcWorkerVersion;
    _socket;
    _backoff;
    _mlsFailureReconnectBackoff;
    _destroyed;
    _pings;
    _pingBadCount;
    _pingTimeouts;
    _mediaSessionId;
    _voiceQuality;
    _voiceQualityPeriodicStatsInterval;
    _voiceQualityPeriodicStatsSequenceId;
    _systemResponsiveness;
    _systemResources;
    _noiseCancellationError;
    _voiceDuration;
    _spatialAudioSessionStats = null;
    _videoHealthManager;
    _sentVideo;
    _videoEncoderFallbackSuppressed;
    _videoDecoderFallbackSuppressed;
    _outboundLossRate;
    _recordingEnabled;
    _selectedExperiments;
    _localMediaSinkWantsManager;
    _goLiveQualityManager;
    _remoteVideoSinkWants;
    _connection;
    _videoEncoderLatencyProfile = Q.$o.DEFAULT;
    _hasCodecs;
    _mediaEngineConnectionId;
    _readyData;
    _sfuEndpoint;
    _sfuEndpointBeforeLoss;
    _sfuFragmentStartTime;
    _sfuFragmentPrecedingGapMs;
    _sfuEndpointLossAt;
    _sfuFragmentStatsAtLoss;
    _sfuSpatialNativeStatsAtLoss;
    _sfuVideoEventsAtLoss;
    _sfuVoiceEventsAtLoss;
    _sfuBatteryAtLoss;
    _fastUdpReconnectsAtFragmentStart;
    _numSfuMigrations;
    _createdTime;
    _connectStartTime;
    _connectCompletedTime;
    _rtcConnectionId;
    _connectCount;
    _connectionSerial;
    _isStageChannel = null;
    _hasEverConnected;
    _connecting;
    _voiceConnectionSuccessTracked;
    _mediaEngineConnectDuration;
    _selectProtocolSentAt;
    _selectProtocolAckAt;
    _encountered_socket_failure;
    _inputDetected;
    _inputCurrentlyDetected;
    _encryptionMode;
    stateHistory;
    _supportedBandwidthEstimationExperiments;
    _bandwidthEstimationExperiment;
    _secureFramesState;
    _userIds;
    _secureFramesRosterMap = new Map();
    reconnecting = !1;
    _nextFailureId = 0;
    _mlsFailures = [];
    _secureFramesTransitionStates = new Map();
    _secureFramesNextTransitionState;
    _secureFramesLastExecutedTransitionId;
    _secureFramesMaxConcurrentTransitions = 0;
    _secureFramesTransitionPrepareCount = 0;
    _secureFramesTransitionExecuteCount = 0;
    _secureFramesLastBecameAloneTime;
    _mlsSessionResetStartTime;
    _mlsInitReceivedTime;
    _daveJoinTimer;
    _daveRecipientTracker;
    _daveKeyHolderRoster = new e_();
    _daveKeyHolderLingerTracker = new eu();
    _davePassthroughInit = !1;
    _daveRecipientsActive = !1;
    _consecutiveMLSInvalidMessages = 0;
    _numNoiseCancellationChanges = 0;
    _fetchAsyncResourcesPromise;
    _lastSentSpeakingStatus;
    _lastSentSSRC;
    powerMonitorListener;
    constructor({
        userId: e,
        sessionId: t,
        guildId: n,
        channelId: i,
        context: r = Q.x.DEFAULT,
        streamServerId: a,
        streamChannelId: s,
        parentMediaSessionId: l,
        joinVoiceId: o,
        createdTime: d,
    }) {
        (super(),
            (this.context = r),
            this.recordEvent({ c: 0 }),
            (this._fetchAsyncResourcesPromise = eR.Ay.fetchAsyncResources().catch((e) => {
                e0.A.captureException(e);
            })),
            (this.userId = e),
            (this.sessionId = t),
            (this.guildId = n),
            (this._channelId = i),
            (this.channelIds = new Set([i])),
            this._latchIsStageChannel(),
            (this.streamServerId = a),
            (this.streamChannelId = s),
            (this.parentMediaSessionId = l),
            (this.joinVoiceId = o),
            (this._connectionSerial = nu++),
            (this.logger = new P.A(`RTCConnection(${this.trueServerId}, ${this.context})`)),
            this.logger.enableNativeLogger(!0),
            (this._endpoint = null),
            (this.hostname = null),
            (this.port = null),
            (this.token = null),
            (this.protocol = null),
            (this.voiceVersion = null),
            (this.rtcWorkerVersion = null),
            (this._createdTime = d ?? (0, R.tB)()),
            (this._daveJoinTimer = new el(this._createdTime)),
            (this._daveRecipientTracker = new ep()),
            ez.A.addChangeListener(this._handleDaveVoiceStatesChange),
            (this.state = e7.S7L.AWAITING_ENDPOINT),
            (this.stateHistory = new e9(this.state, this._createdTime)),
            (this._socket = null),
            (this._backoff = nl()),
            (this._mlsFailureReconnectBackoff = nl()),
            (this._destroyed = !1),
            (this._pings = []),
            (this._pingBadCount = 0),
            (this._pingTimeouts = []),
            (this._mediaSessionId = null),
            (this._voiceQuality = null),
            (this._voiceQualityPeriodicStatsInterval = null),
            (this._voiceQualityPeriodicStatsSequenceId = 0),
            (this._systemResponsiveness = null),
            (this._noiseCancellationError = 0),
            (this._voiceDuration = null),
            (this._videoQuality = null),
            (this._videoHealthManager = null),
            (this._sentVideo = !1),
            (this._videoEncoderFallbackSuppressed = !1),
            (this._videoDecoderFallbackSuppressed = !1),
            (this._outboundLossRate = null),
            (this._connectStartTime = 0),
            (this._connectCompletedTime = 0),
            (this._rtcConnectionId = (0, g.A)()),
            (this._connectCount = 0),
            (this._hasEverConnected = !1),
            (this._connecting = !1),
            (this._voiceConnectionSuccessTracked = !1),
            (this._hasCodecs = !1),
            (this._mediaEngineConnectDuration = 0),
            (this._selectProtocolSentAt = null),
            (this._selectProtocolAckAt = null),
            (this._encountered_socket_failure = !1),
            (this._inputDetected = !1),
            (this._inputCurrentlyDetected = !1),
            (this._selectedExperiments = []),
            (this._secureFramesState = null),
            (this._userIds = new Set([e])),
            this._secureFramesRosterMap.clear(),
            (this._mlsFailures = []),
            (this._consecutiveMLSInvalidMessages = 0),
            (this._nextFailureId = 0),
            (this._mediaEngineConnectionId = null),
            (this._readyData = null),
            (this._sfuEndpoint = null),
            (this._sfuEndpointBeforeLoss = null),
            (this._sfuFragmentStartTime = 0),
            (this._sfuFragmentPrecedingGapMs = 0),
            (this._sfuEndpointLossAt = null),
            (this._sfuFragmentStatsAtLoss = null),
            (this._sfuSpatialNativeStatsAtLoss = null),
            (this._sfuVideoEventsAtLoss = null),
            (this._sfuVoiceEventsAtLoss = null),
            (this._sfuBatteryAtLoss = null),
            (this._fastUdpReconnectsAtFragmentStart = 0),
            (this._numSfuMigrations = 0),
            (this._earlierFragmentVideoQualities = []),
            (this.reconnecting = !1),
            (this._lastSentSpeakingStatus = 0),
            (this._lastSentSSRC = void 0));
        let u = eR.Ay.supports(Q.O5.FIRST_FRAME_CALLBACK) && eR.Ay.supports(Q.O5.REMOTE_USER_MULTI_STREAM);
        switch (r) {
            case Q.x.DEFAULT: {
                let t = eH.A.getChannel(this.channelId)?.type === e7.rbe.GUILD_STAGE_VOICE;
                ((this._localMediaSinkWantsManager = new ty(e, t, u)),
                    this._localMediaSinkWantsManager.on(tO.Update, (e) => {
                        this.state === e7.S7L.RTC_CONNECTED &&
                            null != this._socket &&
                            (this.logger.info(`Media sink wants: ${JSON.stringify(e)}`),
                            this._socket.mediaSinkWants(e),
                            this._connection?.setLocalVideoSinkWants(e));
                    }),
                    this._localMediaSinkWantsManager.on(tO.UserSSRCUpdate, (e, t, n) => {
                        this._connection?.createUser(e, t, n);
                    }));
                break;
            }
            case Q.x.STREAM:
                ((this._goLiveQualityManager = new F()),
                    this._goLiveQualityManager.on(k.RequestedSSRCsUpdate, (e, t, n) => {
                        this._connection?.createUser(e, t, n);
                    }),
                    this._goLiveQualityManager.on(k.RequestedStreamsUpdate, (e) => {
                        this.state === e7.S7L.RTC_CONNECTED &&
                            null != this._socket &&
                            (this.logger.info(`Go Live Media sink wants: ${JSON.stringify(e)}`),
                            this._socket.mediaSinkWants(e),
                            this._connection?.setLocalVideoSinkWants(e));
                    }));
        }
        ((this._remoteVideoSinkWants = tg),
            tm.X.on(tm.N.IncomingVideoEnabledChanged, this.incomingVideoEnabledChanged),
            tm.X.on(tm.N.WindowVisibilityChanged, this.windowVisibilityChanged),
            eY.Ay.shouldRecordNextConnection()
                ? ((this._recordingEnabled = !0), (0, eg.A)(!1))
                : (this._recordingEnabled = !1),
            eQ.A.addOnlineCallback(this._handleNetworkOnline),
            eQ.A.addOfflineCallback(this._handleNetworkOffline),
            (0, eJ.xl)() && (this.powerMonitorListener = e2.A.powerMonitor.on("resume", this._handlePowerResume)),
            (this._supportedBandwidthEstimationExperiments = []),
            (this._bandwidthEstimationExperiment = null),
            eR.Ay.getMediaEngine().getSupportedBandwidthEstimationExperiments((e) => {
                this._supportedBandwidthEstimationExperiments = e;
            }));
    }
    recordEvent(e) {
        for (nc.push({ ...e, t: (0, R.tB)(), n: this._connectionSerial }); nc.length > 50;) nc.shift();
    }
    get quality() {
        let e = this.getLastPing();
        return this.state !== e7.S7L.RTC_CONNECTED || void 0 === e
            ? e7.bFR.UNKNOWN
            : e > 500 || (null != this._outboundLossRate && this._outboundLossRate > 10)
              ? e7.bFR.BAD
              : e > 250 || (null != this._outboundLossRate && this._outboundLossRate > 5)
                ? e7.bFR.AVERAGE
                : e7.bFR.FINE;
    }
    get endpoint() {
        return this._endpoint;
    }
    set endpoint(e) {
        if ((this.recordEvent({ c: 6, e: null != e }), null == e)) ((this._endpoint = null), (this.hostname = null));
        else {
            e = `${na}//${e}`;
            let { hostname: t, port: n } = e1.A.toURLSafe(e) ?? {},
                i = null != n ? parseInt(n) : 0 / 0;
            (null != t && (80 === i || 443 === i) && (e = `${na}//${t}`),
                (this._endpoint = e + "/"),
                (this.hostname = t));
        }
    }
    connect(e, t) {
        if (this._destroyed) throw Error("RTCConnection.connect(...): Attempting to connect on destroyed instance.");
        (this.recordEvent({ c: 2, e: null != e, h: null != t }), this._cancelReconnect());
        let { endpoint: n, token: i } = this;
        if (
            ((this.endpoint = e),
            (this.token = t),
            (n !== this.endpoint || i !== t) &&
                (this._cleanupSocket(),
                (this._mediaSessionId = null),
                null != n &&
                    ((this._rtcConnectionId = (0, g.A)()),
                    y.h.dispatch({ type: "RTC_CONNECTION_UPDATE_ID", connection: this }))),
            null == this.endpoint)
        )
            return void this.setState(e7.S7L.AWAITING_ENDPOINT);
        let r = this._socket;
        (null != r && this._cleanupSocket(),
            null != this._nextChannelId &&
                ((this._channelId = this._nextChannelId),
                (this._nextChannelId = void 0),
                (this._isStageChannel = null),
                this._latchIsStageChannel()),
            (r = this._socket = new tf(this.endpoint, this.context)).on(
                tE.Connecting,
                this._handleConnecting.bind(this, r),
            ),
            r.on(tE.Connect, this._handleConnect.bind(this, r)),
            r.on(tE.Disconnect, this._handleDisconnect.bind(this, r)),
            r.on(tE.Resuming, this._handleResuming.bind(this, r)),
            r.on(tE.Ready, this._handleReady.bind(this, r)),
            r.on(tE.SelectProtocolAck, this._handleSelectProtocolAck.bind(this)),
            r.on(tE.SfuUpdate, this._handleSfuUpdate.bind(this, r)),
            r.on(tE.Speaking, this._handleSpeaking.bind(this, r)),
            r.on(tE.Video, this._handleVideo.bind(this, r)),
            r.on(tE.Ping, this._handleControlPing.bind(this)),
            r.on(tE.ClientDisconnect, this._handleClientDisconnect.bind(this)),
            r.on(tE.ClientConnect, this._handleClientConnect.bind(this)),
            r.on(tE.Codecs, this._handleCodecs.bind(this)),
            r.on(tE.MediaSessionId, this._handleMediaSessionId.bind(this)),
            r.on(tE.MediaSinkWants, this._handleMediaSinkWants.bind(this)),
            r.on(tE.VoiceBackendVersion, this._handleCodeVersion.bind(this)),
            r.on(tE.KeyframeInterval, this._handleKeyframeInterval.bind(this)),
            r.on(tE.Flags, this.handleFlags.bind(this)),
            r.on(tE.Platform, this.handlePlatform.bind(this)),
            r.on(tE.BandwidthEstimationExperiment, this._handleBandwidthEstimationExperiment.bind(this)),
            r.on(tE.SecureFramesInit, this._handleSecureFramesInit.bind(this)),
            r.on(tE.SecureFramesPrepareTransition, this._handleSecureFramesPrepareTransition.bind(this)),
            r.on(tE.SecureFramesPrepareEpoch, this._handleSecureFramesPrepareEpoch.bind(this)),
            r.on(tE.SecureFramesExecuteTransition, this._handleSecureFramesExecuteTransition.bind(this)),
            r.on(tE.MLSExternalSenderPackage, this._handleMLSExternalSenderPackage.bind(this)),
            r.on(tE.MLSProposals, this._handleMLSProposals.bind(this, r)),
            r.on(tE.MLSPrepareCommitTransition, this._handleMLSPrepareCommitTransition.bind(this)),
            r.on(tE.MLSWelcome, this._handleMLSWelcome.bind(this)),
            r.on(tE.WebTransportAck, this._handlWebTransportAck.bind(this)),
            r.on(tE.ReceiveMessage, this._recordMessageEvent.bind(this, 4)),
            r.on(tE.SendMessage, this._recordMessageEvent.bind(this, 5)),
            (this._connectStartTime = (0, R.tB)()),
            this._connectCount++,
            (this._connecting = !0),
            (this._voiceConnectionSuccessTracked = !1),
            null != r &&
                this._socket === r &&
                (this._trackVoiceConnectionConnecting(), (this._encountered_socket_failure = !1), r.connect()));
    }
    _recordMessageEvent(e, t) {
        this.recordEvent({ c: e, o: t });
    }
    _scheduleReconnect() {
        return (this._mlsFailureReconnectBackoff.cancel(), this._backoff.fail(this.reconnect));
    }
    _scheduleMLSFailureReconnect() {
        return (this._backoff.cancel(), this._mlsFailureReconnectBackoff.fail(this.reconnect));
    }
    _cancelReconnect() {
        (this._backoff.cancel(), this._mlsFailureReconnectBackoff.cancel());
    }
    reconnect = () => {
        this.recordEvent({ c: 7 });
        let e = this._socket;
        null != e &&
            (this._hasEverConnected && (this._connectStartTime = (0, R.tB)()),
            this._connecting ||
                (this._trackVoiceConnectionConnecting(),
                (this._connecting = !0),
                (this._encountered_socket_failure = !1),
                (this._voiceConnectionSuccessTracked = !1)),
            this._connectCount++,
            (this.reconnecting = !0),
            e.close(),
            e.connect());
    };
    destroy() {
        if (
            (this.logger.info("Destroy RTCConnection"),
            ez.A.removeChangeListener(this._handleDaveVoiceStatesChange),
            eQ.A.removeOnlineCallback(this._handleNetworkOnline),
            eQ.A.removeOfflineCallback(this._handleNetworkOffline),
            (0, eJ.xl)() && this.powerMonitorListener?.(),
            this.recordEvent({ c: 1 }),
            tm.X.off(tm.N.IncomingVideoEnabledChanged, this.incomingVideoEnabledChanged),
            tm.X.off(tm.N.WindowVisibilityChanged, this.windowVisibilityChanged),
            this._cancelReconnect(),
            this._cleanupSocket(),
            this._voiceQuality?.stop(),
            this._voiceQuality?.removeAllListeners(),
            (this._voiceQuality = null),
            clearInterval(this._voiceQualityPeriodicStatsInterval),
            (this._voiceQualityPeriodicStatsInterval = null),
            (this._voiceQualityPeriodicStatsSequenceId = 0),
            this._systemResponsiveness?.stop(),
            (this._systemResponsiveness = null),
            (this._noiseCancellationError = 0),
            this._voiceDuration?.stop(),
            (this._voiceDuration = null),
            this._spatialAudioSessionStats?.stop(),
            (this._spatialAudioSessionStats = null),
            this._videoQuality?.stop(),
            (this._videoQuality = null),
            (this._videoHealthManager = null),
            (this._secureFramesState = null),
            this._localMediaSinkWantsManager?.reset(),
            null != this._connection)
        ) {
            let e = this._connection;
            ((this._connection = null), e.destroy());
        }
        (this.removeAllListeners(), (this._destroyed = !0));
    }
    shouldSendSpeaking(e, t) {
        if ((0, eJ.HZ)()) return !0;
        let n = (0, N.Lt)(e, Q.ME.PRIORITY),
            i = (0, N.Lt)(this._lastSentSpeakingStatus, Q.ME.PRIORITY);
        return (
            (this._lastSentSSRC !== t || n !== i) &&
            (void 0 !== this._lastSentSSRC || e !== Q.ME.NONE) &&
            (this._lastSentSSRC === t || e !== Q.ME.NONE) &&
            ((this._lastSentSpeakingStatus = e), (this._lastSentSSRC = t), !0)
        );
    }
    sendSpeaking(e, t) {
        let n = this._socket;
        if (null == n || !this.shouldSendSpeaking(e, t)) return;
        let i = eR.Ay.getPacketDelay(this.context);
        n.speaking(e, i, t);
    }
    sendVideo(e, t, n, i) {
        let r = this._socket;
        null != r && (0 !== t && (this._sentVideo = !0), this._sentVideo && r.video(e, t, n, i));
    }
    getPings() {
        return this._pings;
    }
    getAveragePing() {
        let e = this._pings.slice(0, Math.min(this._pings.length, 20));
        return 0 === e.length || null == this._socket ? 0 : e.reduce((e, t) => e + t.value, 0) / e.length;
    }
    getLastPing() {
        return this._pings[this._pings.length - 1]?.value;
    }
    getOutboundLossRate() {
        return this._outboundLossRate;
    }
    getMediaSessionId() {
        return this._mediaSessionId;
    }
    getVoiceParticipantType() {}
    getRTCConnectionId() {
        return this._rtcConnectionId;
    }
    getMediaEngineConnectionId() {
        return this._mediaEngineConnectionId;
    }
    getVoiceVersion() {
        return this.voiceVersion;
    }
    getRtcWorkerVersion() {
        return this.rtcWorkerVersion;
    }
    getDuration() {
        let e = this._connectCompletedTime > 0 ? (0, R.tB)() - this._connectCompletedTime : 0;
        return e > 0 ? e : 0;
    }
    getDurationSeconds() {
        return this.getDuration() / 1e3;
    }
    getVoiceDurationStats() {
        return this._voiceDuration?.getDurationStats() ?? null;
    }
    getPacketStats() {
        return this._voiceQuality?.getPacketStats();
    }
    getCreatedTime() {
        return this._createdTime;
    }
    getSecureFramesState() {
        return this._secureFramesState;
    }
    getSecureFramesRosterMap() {
        return this._secureFramesRosterMap;
    }
    getUserIds() {
        return this._userIds;
    }
    getIsUserConnected(e) {
        return this._userIds.has(e);
    }
    getVideoHealthManager() {
        return this._videoHealthManager;
    }
    getBandwidthEstimationExperiment() {
        return this._bandwidthEstimationExperiment;
    }
    hasActiveRemoteWants() {
        return Object.entries(this._remoteVideoSinkWants).some((e) => {
            let [t, n] = e;
            return Number.isInteger(t)
                ? 0 !== n
                : "any" !== t && ("pixelCounts" === t ? Object.values(n).some((e) => 0 !== e) : void 0);
        });
    }
    pauseStatsCollectionForUser(e, t) {
        let n = this.getOrCreateVideoQuality();
        null == n
            ? this.logger.error("pauseStatsCollectionForUser: Unable to create videoQuality.")
            : t
              ? n.addUserToStatsCollectionPausedSet(e)
              : n.removeUserFromStatsCollectionPausedSet(e);
    }
    getOutboundStats() {
        let e = this.getOrCreateVideoQuality();
        return null != e ? e.getOutboundStats() : null;
    }
    getInboundStats(e) {
        let t = this.getOrCreateVideoQuality();
        return null != t ? t.getInboundStats(e) : null;
    }
    setState(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        (this.recordEvent({ c: 8, s: e }),
            this.logger.info(`RTC connection state: ${this.state} => ${e}`),
            (this.state = e),
            this.stateHistory.update(this.state),
            this.emit(
                e4.q.State,
                e,
                { hostname: this.hostname, channelId: this.trueChannelId, context: this.context },
                t,
            ));
    }
    expeditedHeartbeat(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
            n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
            i = this._socket;
        null != i && i.expeditedHeartbeat(e, t, n) && this._cancelReconnect();
    }
    resetBackoff() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
            t = this._socket;
        null != t && t.resetBackoff(e) && this._cancelReconnect();
    }
    setSelectedParticipant(e) {
        this._localMediaSinkWantsManager?.setSelectedParticipant(e);
    }
    setPipOpen(e) {
        this._localMediaSinkWantsManager?.setPipOpen(e);
    }
    setClipRecordUser(e, t, n) {
        this._connection?.setClipRecordUser?.(e, t, n);
    }
    setNoiseCancellationEnabled(e) {
        (this._numNoiseCancellationChanges++, this._voiceDuration?.setNoiseCancellationEnabled(e));
    }
    setSpatialAudioEnabled(e) {
        this._voiceDuration?.setSpatialAudioEnabled(e);
    }
    setSpatialAudioActive(e) {
        this._voiceDuration?.setSpatialAudioActive(e);
    }
    setAvSyncEnabled(e, t) {
        this._connection?.setAvSyncEnabled(e, t);
    }
    setVideoEncoderLatencyProfile(e) {
        ((this._videoEncoderLatencyProfile = e), this._connection?.setVideoEncoderLatencyProfile(e));
    }
    setSimulcastDebugOverride(e, t, n) {
        t === this.context && t === Q.x.DEFAULT && this._localMediaSinkWantsManager?.setSimulcastDebugOverride(e, n);
    }
    setVideoSize(e, t, n) {
        (null == t ||
            (0, eJ.m0)() ||
            (0, eJ.un)() ||
            this._localMediaSinkWantsManager?.setVideoSize(e, t.width * t.height),
            this._goLiveQualityManager?.setVideoSize(e, t, n));
    }
    clearJoinVoiceId() {
        this.joinVoiceId = null;
    }
    setNextChannelId(e) {
        this.recordEvent({ c: 9 });
        let t = eH.A.getChannel(this.channelId),
            n = t?.type;
        (this.logger.info(`Updating channel: ${e}(${n})`), (this._nextChannelId = e), this.channelIds.add(e));
    }
    getNextChannelId() {
        return this._nextChannelId ?? this._channelId;
    }
    get channelId() {
        return this._channelId;
    }
    get trueServerId() {
        return this.streamServerId ?? this.guildId ?? this.channelId;
    }
    get trueChannelId() {
        return null == this.streamServerId
            ? this.channelId
            : null != this.streamChannelId
              ? this.streamChannelId
              : E()(this.streamServerId).prev().toString();
    }
    _cleanupSocket() {
        let e = this._socket;
        (null != e && (e.close(), e.removeAllListeners(), (this._socket = null)),
            (this._readyData = null),
            (this._sfuEndpoint = null));
    }
    _chooseExperiments(e) {
        let t = [];
        if ((0, eJ.xl)() && this.context === Q.x.DEFAULT) {
            let { skipSilentDelayEstimatorFfts: e } = (0, M.L)("capture_processing_delay_estimator");
            e && t.push("skip_silent_delay_estimator_ffts");
        }
        (this._recordingEnabled && t.push("connection_log"),
            eR.Ay.supports(Q.O5.FIXED_KEYFRAME_INTERVAL) && t.push("fixed_keyframe_interval"));
        let { enabled: n, dontEmitVolumeOnlySpeakingEvents: i } = D.A.getConfig({ location: "_chooseExperiments" });
        if (
            (n && t.push("should_analyze_user_voice_volume"),
            i && t.push("dont_emit_volume_only_speaking_events"),
            et.getConfig({ location: "_chooseExperiments" }).enabled && t.push("voice_quality_scoring"),
            (0, eJ.HZ)() &&
                K.getConfig({ location: "RTCConnection" }).enabled &&
                t.push("browser_transceiver_padding_removal"),
            (0, eJ.HZ)() &&
                this.context === Q.x.STREAM &&
                en.getConfig({ location: "RTCConnection" }).enabled &&
                t.push("web_screen_share_audio"),
            (0, eJ.HZ)() && this.context === Q.x.STREAM && this.isStreamSender())
        ) {
            let {
                degradationPreference: e,
                motionContentHint: n,
                cpuFallback: i,
            } = ei.getConfig({ location: "RTCConnection" });
            ("maintain-framerate" === e
                ? t.push("web_streaming_maintain_framerate")
                : "balanced" === e
                  ? t.push("web_streaming_balanced")
                  : "maintain-resolution" === e &&
                    (t.push("web_streaming_maintain_resolution"), i && t.push("web_streaming_cpu_fallback")),
                n && t.push("web_streaming_motion_content_hint"));
        }
        if ((0, eJ.un)()) {
            let { mode: e } = v.getConfig({ location: "_chooseExperiments" });
            "standard" === e
                ? t.push("ios_video_stabilization_standard")
                : "low_latency" === e && t.push("ios_video_stabilization_low_latency");
        }
        if (
            ((0, eJ.m0)() &&
                eB.getConfig({ location: "RTCConnection_media_engine_connect" }).enableSurfaceDirectRenderer &&
                t.push(eF),
            (0, eJ.j9)())
        ) {
            let { mode: e } = X.getConfig({ location: "_chooseExperiments" });
            ("disable_all" === e || ("disable_nvidia" === e && eR.Ay.getHasNvidiaGpu())) &&
                t.push("disable_electron_decode");
        }
        this._selectedExperiments = t;
    }
    _handleConnecting(e) {
        if (null != this.endpoint) {
            let e = eH.A.getChannel(this.channelId),
                t = e?.type;
            this.logger.info(
                `Connecting to RTC server ${this.endpoint}, rtc-connection-id: ${this.getRTCConnectionId()}, channel: ${this.channelId}(${t})`,
            );
        }
        this.setState(e7.S7L.CONNECTING);
    }
    _handleConnect(e) {
        let t = this.token;
        if (((this.reconnecting = !1), null == t)) throw Error("RTCConnection._handleConnect(...): Token is missing.");
        (this.logger.info("Connected to RTC server."),
            this._fetchAsyncResourcesPromise.finally(() => {
                (e.identify({
                    serverId: this.trueServerId,
                    channelId: this.trueChannelId,
                    userId: this.userId,
                    sessionId: this.sessionId,
                    token: t,
                    maxDaveProtocolVersion: eR.Ay.getSupportedSecureFramesProtocolVersion(),
                    video: eR.Ay.supports(Q.O5.VIDEO),
                    streamParameters: eR.Ay.getVideoStreamParameters(this.context),
                }),
                    this.setState(e7.S7L.AUTHENTICATING));
            }));
    }
    _handleDisconnect(e, t, n, i) {
        (this.logger.info(`Disconnected from RTC server, clean: ${t}, code: ${n}, reason: ${i}, state: ${this.state}`),
            t ||
                !this._connecting ||
                this._encountered_socket_failure ||
                (eX.default.track(e7.HAw.VOICE_CONNECTION_SOCKET_FAILURE, {
                    ...this._getAnalyticsProperties(),
                    hostname: this.hostname,
                    connect_count: this._connectCount,
                    code: n,
                    reason: i,
                }),
                (this._encountered_socket_failure = !0)),
            eW.A.getRemoteDisconnectVoiceChannelId() === this.channelId && this._connection?.wasRemoteDisconnected());
        let r = "Force Close" !== i;
        if (r) {
            let e =
                n === ts.REPEATED_MLS_INVALID_MESSAGES ||
                n === ts.DAVE_DOWNGRADE_REFUSED ||
                n === ts.DAVE_INVALID_MESSAGE
                    ? this._scheduleMLSFailureReconnect()
                    : this._scheduleReconnect();
            this.logger.warn(`Disconnect was not clean! reason=${i}. Reconnecting in ${(e / 1e3).toFixed(2)} seconds.`);
        }
        if (this.state !== e7.S7L.DISCONNECTED) {
            let e = this._sfuEndpoint ?? this._sfuEndpointBeforeLoss;
            (this._flushVideoStreamEndedEvents(i, { sfuMigration: !1, sfuEndpoint: e }),
                this._flushVoiceStreamEndedEvents());
            let t = this.getMediaSessionId();
            (eR.Ay.getMediaEngine()
                .getCodecSurvey()
                .then((e) => {
                    let n = JSON.parse(e);
                    if (null == n || null == n.available_video_encoders || null == n.available_video_decoders)
                        throw Error("codec survey is not available");
                    eX.default.track(e7.HAw.VOICE_CODEC_DETECTED, {
                        ...n,
                        rtc_connection_id: this.getRTCConnectionId(),
                        media_session_id: t,
                    });
                })
                .catch((e) => {
                    this.logger.warn(e);
                }),
                this._trackMLSFailures({ recovered: !1, downgraded: !1 }),
                this._trackVoiceDisconnect({
                    reason: i,
                    reconnect: r,
                    duration: this._getSfuFragmentDuration(),
                    sfuMigration: !1,
                    sfuEndpoint: e,
                    sfuTrailingGapMs: null != this._sfuEndpointLossAt ? (0, R.tB)() - this._sfuEndpointLossAt : 0,
                }),
                this._trackSpatialAudioSessionEnded({ sfuMigration: !1 }),
                this._trackRemainingSecureFrameTransitions(),
                this._trackDaveRecipientSummary());
        }
        if (
            (this._resetPerConnectionAnalyticsState(),
            (this._inputCurrentlyDetected = !1),
            (this._connectCompletedTime = 0),
            (this._mediaSessionId = null),
            (this._sfuFragmentStartTime = 0),
            (this._sfuFragmentPrecedingGapMs = 0),
            (this._sfuEndpointLossAt = null),
            (this._sfuFragmentStatsAtLoss = null),
            (this._sfuSpatialNativeStatsAtLoss = null),
            (this._sfuVideoEventsAtLoss = null),
            (this._sfuVoiceEventsAtLoss = null),
            (this._sfuBatteryAtLoss = null),
            (this._fastUdpReconnectsAtFragmentStart = 0),
            (this._sfuEndpointBeforeLoss = null),
            (this._numSfuMigrations = 0),
            (this._earlierFragmentVideoQualities = []),
            this._voiceQuality?.stop(),
            (this._voiceQuality = null),
            clearInterval(this._voiceQualityPeriodicStatsInterval),
            (this._voiceQualityPeriodicStatsInterval = null),
            (this._voiceQualityPeriodicStatsSequenceId = 0),
            this._voiceDuration?.stop(),
            (this._voiceDuration = null),
            this._spatialAudioSessionStats?.stop(),
            (this._spatialAudioSessionStats = null),
            this._videoQuality?.stop(),
            (this._videoQuality = null),
            (this._videoHealthManager = null),
            this._localMediaSinkWantsManager?.reset(),
            (this._secureFramesState = null),
            (this._userIds = new Set([this.userId])),
            this._secureFramesRosterMap.clear(),
            (this._consecutiveMLSInvalidMessages = 0),
            this._secureFramesTransitionStates.clear(),
            (this._secureFramesNextTransitionState = void 0),
            (this._secureFramesLastExecutedTransitionId = void 0),
            this._daveJoinTimer.socketLost(),
            (this._daveRecipientTracker = new ep()),
            (this._daveKeyHolderLingerTracker = new eu()),
            (this._davePassthroughInit = !1),
            (this._daveRecipientsActive = !1),
            this._updateDaveKeyHolders(this._daveKeyHolderRoster.reset()),
            null != this._connection)
        ) {
            let e = this._connection;
            ((this._connection = null), (this._hasCodecs = !1), e.destroy(this.reconnecting || r));
        }
        ((this.protocol = null),
            (this._readyData = null),
            (this._sfuEndpoint = null),
            this.setState(e7.S7L.DISCONNECTED, { willReconnect: r }));
    }
    _flushVideoStreamEndedEvents(e, t) {
        let { sfuMigration: n, sfuEndpoint: i } = t,
            r = this._videoQuality;
        if (null == r) return void this._stopFragmentAnalytics(!1);
        let a = this._sfuVideoEventsAtLoss ?? this._captureVideoStreamEndedEvents(r),
            s = this._getSfuFragmentAnalyticsProperties({ sfuMigration: n, sfuEndpoint: i });
        for (let t of a.senders) eX.default.track(e7.HAw.VIDEO_STREAM_ENDED, { ...t, reason: e, ...s });
        for (let t of (null != a.callEnded && eX.default.track(e7.HAw.VIDEO_CALL_ENDED, a.callEnded),
        a.receivers.values()))
            eX.default.track(e7.HAw.VIDEO_STREAM_ENDED, { ...t, reason: e, ...s });
    }
    _captureVideoStreamEndedEvents(e) {
        e.stop();
        let t = this._collectVideoStreamEndedEvents(e);
        return (this._stopFragmentAnalytics(t.senders.length > 0 || t.receivers.size > 0), t);
    }
    _flushFinalVideoStreamEndedEvents(e) {
        (this._flushVideoStreamEndedEvents(e, {
            sfuMigration: !1,
            sfuEndpoint: this._sfuEndpoint ?? this._sfuEndpointBeforeLoss,
        }),
            (this._videoQuality = null));
    }
    _collectVideoStreamEndedEvents(e) {
        let t = { senders: [], receivers: new Map(), callEnded: null },
            n = {
                ...this._getAnalyticsProperties(),
                app_hardware_acceleration_enabled: eq.A.getAppHardwareAccelerationEnabled(),
                media_session_id: this.getMediaSessionId(),
                guild_region: eK.A.getRegion(this.hostname),
                hostname: this.hostname,
                hardware_enabled: eR.Ay.getHardwareEncoding(),
            };
        if (this._sentVideo) {
            for (let i of e.getOutboundStats())
                (i.num_frames ?? 0) > 0 &&
                    t.senders.push({
                        ...n,
                        sender_user_id: this.userId,
                        participant_type: "sender",
                        ...i,
                        ...e.getNetworkStats(),
                        ...e.getCodecUsageStats("sender", this.userId),
                        device_performance_class: (0, w.A)(),
                    });
            let i = e.getCameraDurationStats();
            null != i &&
                i.camera_enabled_duration > 0 &&
                (t.callEnded = {
                    ...i,
                    media_session_id: this.getMediaSessionId(),
                    rtc_connection_id: this.getRTCConnectionId(),
                    connect_count: this._connectCount,
                });
        }
        for (let i of e.getInboundParticipants()) {
            let r = e.getInboundStats(i);
            (r?.num_frames ?? 0) > 0 &&
                t.receivers.set(i, {
                    ...n,
                    sender_user_id: i,
                    participant_type: "receiver",
                    ...r,
                    ...e.getNetworkStats(),
                    ...e.getCodecUsageStats("receiver", i),
                });
        }
        return t;
    }
    _flushVoiceStreamEndedEvents() {
        for (let e of this._sfuVoiceEventsAtLoss ?? this._collectVoiceStreamEndedEvents())
            eX.default.track(e7.HAw.VOICE_STREAM_ENDED, e);
    }
    _collectVoiceStreamEndedEvents() {
        let e = this._voiceQuality;
        if (null == e || !this.shouldReport()) return [];
        let t = [],
            n = e.getOutboundPacketsStats(),
            i = e.getOutboundBytesStats(),
            r = e.getOutboundLatencyStats(),
            a = I()(e.getTransportStats(), ["transport_delay_ms", "transport_packet_count"]),
            s = I()(e.getAudioDeviceStats(), ["audio_device_delay_ms", "audio_device_total_delay_ms"]),
            l =
                null != this._voiceDuration
                    ? I()(this._voiceDuration.getDurationStats(), ["duration_connected_ms", "duration_speaking_ms"])
                    : void 0,
            o = Math.round(this.getAveragePing());
        return (
            (n.num_packets ?? 0) > 0 &&
                t.push({
                    ...this._getAnalyticsProperties(),
                    media_session_id: this.getMediaSessionId(),
                    parent_media_session_id: this.parentMediaSessionId,
                    sender_user_id: this.userId,
                    participant_type: this.context === Q.x.DEFAULT ? "sender" : "streamer",
                    ...n,
                    ...i,
                    ...r,
                    ...a,
                    ...s,
                    ...l,
                    ping_average: o,
                    connect_count: this._connectCount,
                }),
            e.getInboundParticipants().forEach((n) => {
                let i = e.getInboundPacketsStats(n);
                (i.num_packets ?? 0) > 0 &&
                    t.push({
                        ...this._getAnalyticsProperties(),
                        media_session_id: this.getMediaSessionId(),
                        parent_media_session_id: this.parentMediaSessionId,
                        sender_user_id: n,
                        participant_type: "receiver",
                        ...i,
                        ...e.getInboundBytesStats(n),
                        ...e.getInboundDurationStats(n),
                        ...e.getInboundJitterStats(n),
                        ...e.getInboundLatencyStats(n),
                        ...e.getInboundVoiceQualityStats(n),
                        ...s,
                        ping_average: o,
                        connect_count: this._connectCount,
                    });
            }),
            t
        );
    }
    _getSfuFragmentAnalyticsProperties(e) {
        let { sfuMigration: t, sfuEndpoint: n } = e;
        return {
            sfu_migration: t,
            sfu_gap_ms: this._sfuFragmentPrecedingGapMs,
            num_sfu_migrations: this._numSfuMigrations,
            sfu_address: n?.address,
            sfu_unique_id: n?.uniqueId,
        };
    }
    _getRemoteAudioSourceCount() {
        return Object.keys(this._localMediaSinkWantsManager?.getAudioSSRCs() ?? {}).filter((e) => e !== this.userId)
            .length;
    }
    async _trackSpatialAudioSessionEnded(e) {
        let { sfuMigration: t } = e,
            n = this._spatialAudioSessionStats;
        if (null == n) return;
        let i = this._sfuSpatialNativeStatsAtLoss;
        this._sfuSpatialNativeStatsAtLoss = null;
        let r = i ?? n.takeNativeStats();
        if ((null != i && n.dropNativeStats(), !n.shouldReport())) return;
        let a = eH.A.getChannel(this.channelId),
            s = {
                ...n.getStats(),
                media_session_id: this.getMediaSessionId(),
                rtc_connection_id: this.getRTCConnectionId(),
                sfu_migration: t,
                num_sfu_migrations: this._numSfuMigrations,
                guild_id: this.guildId,
                channel_type: a?.type,
                context: this.context,
                spatial_audio_native_version: eR.Ay.getMediaEngine().getSpatialAudioVersion(),
            },
            l = await r;
        eX.default.track(e7.HAw.SPATIAL_AUDIO_SESSION_ENDED, { ...s, ...l });
    }
    _trackVoiceDisconnect(e) {
        let { reason: t, reconnect: n, duration: i, sfuMigration: r, sfuEndpoint: a, sfuTrailingGapMs: s } = e,
            l = eK.A.shouldIncludePreferredRegion() ? eK.A.getPreferredRegion() : null,
            o = eR.Ay.getSettings(),
            d = eH.A.getChannel(this.channelId),
            u = q.A.getConnectionStats(this.getMediaEngineConnectionId())?.stats.rtp.outbound.find(
                (e) => "audio" === e.type,
            )?.sampleRateMismatchPercent,
            c = this._connection?.getNumFastUdpReconnects(),
            _ =
                null != this._voiceQuality
                    ? I()(this._voiceQuality.getTransportStats(), ["decryption_failures", "routing_failures"])
                    : void 0,
            E =
                null != this._voiceQuality
                    ? I()(this._voiceQuality.getAudioDeviceStats(), [
                          "input_device_restart_count",
                          "output_device_restart_count",
                          "input_device_time_to_first_audio",
                          "output_device_time_to_first_audio",
                          "input_device_buffer_overfull_count",
                          "output_device_buffer_underrun_count",
                          "input_device_buffer_size",
                          "input_device_buffer_occupied_size_mean",
                          "input_device_session_sample_rate",
                          "output_device_session_sample_rate",
                          "input_device_time_from_connect_to_first_audio_ms",
                          "output_device_time_from_connect_to_first_audio_ms",
                      ])
                    : void 0,
            f = {
                ...this._getAnalyticsProperties(),
                hostname: this.hostname,
                port: a?.port ?? this.port,
                protocol: this.protocol,
                reconnect: n,
                reason: t,
                duration: i,
                ...this._getSfuFragmentAnalyticsProperties({ sfuMigration: r, sfuEndpoint: a }),
                sfu_trailing_gap_ms: s,
                ...eW.A.getUserVoiceSettingsStats(eR.Ay.getSettings(this.context)),
                ...this._voiceQuality?.getPacketStats(),
                ...this._voiceQuality?.getBytesStats(),
                ...this._voiceQuality?.getBufferStats(),
                ...this._voiceQuality?.getNetworkStats(),
                ...this._voiceQuality?.getSystemResourceStats(),
                ...this._voiceQuality?.getFrameOpStats(),
                ..._,
                ...this._voiceQuality?.getE2EEStats(),
                ...E,
                ...this._voiceQuality?.getAudioLevelStats(),
                ...this._voiceDuration?.getDurationStats(),
                ...this._voiceDuration?.getDeprecatedDurationStats(),
                ...$.A.getUsageStats(),
                ...this.getAudioDeviceStates(),
                ...this._systemResponsiveness?.getPttQueueLatencyStats(),
                num_noise_cancellation_changes: this._numNoiseCancellationChanges,
                media_session_id: this.getMediaSessionId(),
                channel_bitrate: null != d ? d.bitrate : null,
                cloudflare_best_region: l,
                connect_count: this._connectCount,
                ping_average: Math.round(this.getAveragePing()),
                ping_bad_count: this._pingBadCount,
                ping_timeout: this._pingTimeouts.length,
                input_detected: this._inputDetected,
                no_input_detected_notice: eR.Ay.getNoInputDetectedNotice(),
                audio_input_mode: o.mode,
                automatic_audio_input_sensitivity_enabled: o.modeOptions.autoThreshold,
                audio_input_sensitivity: o.modeOptions.threshold,
                echo_cancellation_enabled: o.echoCancellation,
                sidechain_compression_enabled: o.sidechainCompression,
                noise_suppression_enabled: o.noiseSuppression,
                noise_cancellation_enabled: o.noiseCancellation,
                noise_canceller_error: this._noiseCancellationError,
                automatic_gain_control_enabled: o.automaticGainControl,
                voice_output_volume: o.outputVolume,
                voice_input_volume: o.inputVolume,
                encryption_mode: this._encryptionMode,
                channel_count: this.channelIds.size,
                device_performance_class: (0, w.A)(),
                num_fast_udp_reconnects: null != c ? c - this._fastUdpReconnectsAtFragmentStart : null,
                parent_media_session_id: this.parentMediaSessionId,
                audio_subsystem: eR.Ay.getMediaEngine().getAudioSubsystem(),
                audio_layer: eR.Ay.getMediaEngine().getAudioLayer(),
                automatic_audio_subsystem: o.automaticAudioSubsystem,
                participant_type: this.getVoiceParticipantType(),
                audio_capture_sample_rate_mismatch_percent: u,
                krisp_sdk_version: eR.Ay.getState().krispVersion,
                secure_frames_max_concurrent_transitions: this._secureFramesMaxConcurrentTransitions,
                secure_frames_transition_prepare_count: this._secureFramesTransitionPrepareCount,
                secure_frames_transition_execute_count: this._secureFramesTransitionExecuteCount,
                vad_use_advanced_voice_activity: o.modeOptions.vadUseKrisp,
                soundshare_experimental: eR.Ay.getExperimentalSoundshare(),
                join_voice_id: this.joinVoiceId,
                bypass_system_input_processing: o.bypassSystemInputProcessing,
                system_microphone_mode: eR.Ay.getSystemMicrophoneMode(),
                output_audio_route_type: eV.A.getCurrentRouteType(),
                ...this._sfuFragmentStatsAtLoss,
            },
            A = this._sfuBatteryAtLoss;
        Promise.all([
            (async () =>
                (await (A ?? this._systemResources?.getBatteryLevelStats())) ?? { batteryUsageRounded: null })(),
            ea.A.getKrispModel(),
            eR.Ay.getKrispEnableStats() ? eR.Ay.getMediaEngine().getNoiseCancellationStats() : Promise.resolve(null),
        ]).then((e) => {
            let [{ batteryUsageRounded: t }, n, i] = e;
            (this.logger.log(`[VOICE_DISCONNECT] krisp_nc_model: ${n ?? "null"}`),
                eX.default.track(e7.HAw.VOICE_DISCONNECT, {
                    ...f,
                    battery_usage: t,
                    krisp_nc_model: n,
                    duration_low_noise_detected_ms: i?.lowNoiseMs,
                    duration_medium_noise_detected_ms: i?.mediumNoiseMs,
                    duration_high_noise_detected_ms: i?.highNoiseMs,
                    duration_noise_cancellation_voice_detected_ms: i?.talkTimeMs,
                }));
        });
    }
    _endSfuMigrationFragment(e, t) {
        return (
            0 !== this._sfuFragmentStartTime &&
            (this._flushVideoStreamEndedEvents("sfu-migration", { sfuMigration: !0, sfuEndpoint: e }),
            this._flushVoiceStreamEndedEvents(),
            this._trackVoiceDisconnect({
                reason: "sfu-migration",
                reconnect: !0,
                duration: Math.max(0, t - this._sfuFragmentStartTime),
                sfuMigration: !0,
                sfuEndpoint: e,
                sfuTrailingGapMs: 0,
            }),
            this._trackSpatialAudioSessionEnded({ sfuMigration: !0 }),
            this._spatialAudioSessionStats?.freeze(),
            this._numSfuMigrations++,
            this._voiceQuality?.stop(),
            this._voiceQuality?.removeAllListeners(),
            this._resetPerConnectionAnalyticsState(),
            (this._rtcConnectionId = (0, g.A)()),
            y.h.dispatch({ type: "RTC_CONNECTION_UPDATE_ID", connection: this }),
            (this._sfuFragmentStartTime = 0),
            (this._sfuFragmentStatsAtLoss = null),
            (this._sfuSpatialNativeStatsAtLoss = null),
            (this._sfuVideoEventsAtLoss = null),
            (this._sfuVoiceEventsAtLoss = null),
            (this._sfuBatteryAtLoss = null),
            !0)
        );
    }
    _startSfuMigrationFragment(e, t) {
        this._connectCount++;
        let n = this._connection;
        if (null != n) {
            (this._startPerConnectionCollectors(n, this._voiceQuality),
                this._voiceDuration?.restartForFragment(),
                this._spatialAudioSessionStats?.restartForFragment(this._getRemoteAudioSourceCount()),
                (this._inputDetected = this._inputCurrentlyDetected),
                (this._fastUdpReconnectsAtFragmentStart = n.getNumFastUdpReconnects() ?? 0));
            let e = this._videoQuality;
            null != e &&
                (this._earlierFragmentVideoQualities.push(e),
                (this._videoQuality = null),
                this.getOrCreateVideoQuality()?.seedFrom(e, { continueTimeline: 0 === t }));
        }
        ((this._sfuFragmentStartTime = e), (this._sfuFragmentPrecedingGapMs = t));
    }
    _stopFragmentAnalytics(e) {}
    _restartFragmentAnalytics() {}
    _resetPerConnectionAnalyticsState() {
        ((this._pings = []),
            (this._pingTimeouts = []),
            (this._pingBadCount = 0),
            (this._inputDetected = !1),
            (this._noiseCancellationError = 0),
            (this._numNoiseCancellationChanges = 0),
            (this._secureFramesMaxConcurrentTransitions = 0),
            (this._secureFramesTransitionPrepareCount = 0),
            (this._secureFramesTransitionExecuteCount = 0));
    }
    _startPerConnectionCollectors(e, t) {
        ((this._voiceQuality = new ne(e)),
            null != t && this._voiceQuality.seedFrom(t),
            this._voiceQuality.start(),
            this._voiceQuality.on(t9.InputDeviceSampleRateChanged, (e) => {
                y.h.dispatch({ type: "AUDIO_INPUT_DEVICE_SAMPLE_RATE_CHANGED", sampleRate: e });
            }),
            this._systemResponsiveness?.stop(),
            (this._systemResponsiveness = new tD(e)),
            this._systemResponsiveness.start(),
            (this._systemResources = new tL.A()),
            this._systemResources.setLastBattery());
    }
    _getSfuFragmentDuration() {
        return 0 === this._sfuFragmentStartTime
            ? this.getDuration()
            : Math.max(0, (this._sfuEndpointLossAt ?? (0, R.tB)()) - this._sfuFragmentStartTime);
    }
    _freezeSfuFragmentAtEndpointLoss() {
        ((this._sfuEndpointLossAt = (0, R.tB)()),
            this._stopFragmentAnalytics(!1),
            this._spatialAudioSessionStats?.freeze(),
            (this._sfuSpatialNativeStatsAtLoss = this._spatialAudioSessionStats?.takeNativeStats() ?? null),
            this._voiceQuality?.stop(),
            this._systemResponsiveness?.stop());
        let e = this._videoQuality;
        (null != e && (this._sfuVideoEventsAtLoss = this._captureVideoStreamEndedEvents(e)),
            (this._sfuVoiceEventsAtLoss = this._collectVoiceStreamEndedEvents()),
            (this._sfuFragmentStatsAtLoss = {
                ...this._voiceQuality?.getNetworkStats(),
                ...this._voiceQuality?.getSystemResourceStats(),
                ...this._voiceDuration?.getDurationStats(),
                ...this._voiceDuration?.getDeprecatedDurationStats(),
                ...this._systemResponsiveness?.getPttQueueLatencyStats(),
                ping_average: Math.round(this.getAveragePing()),
                ping_bad_count: this._pingBadCount,
                ping_timeout: this._pingTimeouts.length,
                input_detected: this._inputDetected,
            }),
            (this._sfuBatteryAtLoss = this._systemResources?.getBatteryLevelStats() ?? null));
    }
    _handleResuming(e) {
        (this._connection?.fastUdpReconnect(), this._connection?.clearAllSpeaking());
    }
    async _setAvx512EntropyHistogramIfSupported(e) {
        (await (ns ??= (async function () {
            let e = await (0, ex.w)();
            return e?.cpu_features?.includes(ek.Avx512icl) === !0;
        })())) &&
            this._connection === e &&
            e.setAvx512EntropyHistogram(j.getConfig({ location: "RTCConnection" }).enabled);
    }
    _handleSelectProtocolAck() {
        this._selectProtocolAckAt = performance.now();
    }
    _handleReady(e, t, n, i, r, a, s) {
        (this._chooseExperiments(s ?? []),
            0 === a.length &&
                a.push({ type: Q.mI.VIDEO, rid: "100", ssrc: r + 1, rtxSsrc: r + 2, quality: 100, active: !1 }));
        let l = { socket: e, ssrc: r, streamParameters: a };
        this._readyData = l;
        let o = (null == t || null == n || null == i ? null : { address: t, port: n, modes: i }) ?? this._sfuEndpoint;
        if (null == o) {
            ((this.port = null),
                this.logger.info(
                    `READY did not include an SFU endpoint; waiting for sfu_update. supportsSfuUpdate=${e.supportsSfuUpdate()}`,
                ),
                this.setState(e7.S7L.AWAITING_ENDPOINT));
            return;
        }
        this._connectMediaEngineWithEndpoint(o, l);
    }
    _connectMediaEngineWithEndpoint(e, t) {
        let { socket: n, ssrc: i, streamParameters: r } = t;
        ((this._sfuEndpoint = e), (this.protocol = null), this.setState(e7.S7L.RTC_CONNECTING), (this.port = e.port));
        let { processPriority: a, threadPriorityConfiguration: s } = J.getConfig({ location: "media_engine_connect" }),
            l = eR.Ay.getMediaEngine(),
            o = em.A.getPersistentCodesEnabled(),
            d = eO.default.getStaticAuthSessionId() ?? void 0,
            u = (0, R.tB)(),
            c = l.connect(this.context, this.userId, {
                ssrc: i,
                address: e.address,
                port: e.port,
                modes: e.modes,
                experiments: this._selectedExperiments,
                streamParameters: r,
                videoSupported: eR.Ay.supports(Q.O5.VIDEO),
                qosEnabled: eR.Ay.getQoS(),
                signingKeyId: o ? d : void 0,
                processPriority: a,
                threadPriorityConfiguration: s,
                ...this.getExtraConnectionOptions(),
            });
        ((this._mediaEngineConnectDuration = (0, R.tB)() - u),
            (0, eJ.HZ)() && !ni.PF && e0.A.captureMessage("Browser does not support Unified Plan"),
            c.setUseElectronVideo(l.supports(Q.O5.ELECTRON_VIDEO)),
            this.configureMediaConnection(c));
        let _ = null != this.guildId ? ej.A.getGuild(this.guildId) : null,
            E = _?.premiumTier === e7.TVA.TIER_1,
            f = eZ.Ay.canStreamQuality(eZ.Ay.StreamQuality.MID, e$.default.getCurrentUser());
        if (
            (c.setCalcMaxBitrateFunc((e) => {
                let { height: t, framerate: n, videoCodec: i } = e,
                    r = t > 0 && t <= 720,
                    a = n <= 30;
                if (t === nn.on.RESOLUTION_1080 && n === nn.kn.FPS_30) {
                    let e = (0, B.A)("RTCConnection", e$.default.getCurrentUser(), this.guildId);
                    if (e?.maxBitrate != null) return e.maxBitrate;
                }
                if (E && !f && r && !a) {
                    let { bitrate: e } = Z.getConfig({ location: "RTCConnection" });
                    return e;
                }
                return "AV1" === i && ((0 === t && n < 10) || (r && a))
                    ? H.getConfig({ location: "RTCConnection" }).bitrate
                    : null;
            }),
            this.context === Q.x.STREAM && "streamer" === this.getVoiceParticipantType())
        ) {
            let e = (0, B.A)("RTCConnection", e$.default.getCurrentUser(), this.guildId);
            c.setFakeGoLiveEncodePixelCount(e?.maxResolution === nn.on.RESOLUTION_1080 ? 921600 : null);
        }
        if (eR.Ay.supports(Q.O5.IMAGE_QUALITY_MEASUREMENT)) {
            let { enabled: e } = ee.getConfig({ location: "RTCConnection" }),
                t = "imageQualityWebrtcPsnrDb:5000,imageQualityVmaf_v061:5000,hwdec";
            (e && (t += ",singleCpuCopy"),
                c.setVideoQualityMeasurement(t),
                c.setSingleCpuCopy(e),
                this._setAvx512EntropyHistogramIfSupported(c));
        }
        (c.setVideoEncoderExperiments(eR.Ay.getVideoEncoderExperiments(this.context, this.getVoiceParticipantType())),
            c.setVideoEncoderLatencyProfile(this._videoEncoderLatencyProfile),
            c.on(O.yq.Speaking, (e, t, n) => {
                (this.userId === e && this.sendSpeaking(t, n), this.emit(e4.q.Speaking, no(e), t));
            }),
            c.on(O.yq.NativeMuteChanged, (e) => {
                this.context === Q.x.DEFAULT && b.A.nativeMuteChanged(e);
            }),
            c.on(O.yq.Video, (e, t, n, i, r, a) => {
                (this._handleVideoStreamId({
                    userId: no(e),
                    streamId: t,
                    audioSsrc: n,
                    videoSsrc: i ?? 0,
                    rtxSsrc: r,
                    videoStreamParameters: a,
                }),
                    this.userId === e &&
                        (this.sendVideo(n ?? 0, i ?? 0, r ?? 0, a),
                        a?.forEach((t) => {
                            100 === t.quality &&
                                this.emit(
                                    e4.q.VideoSourceQualityChanged,
                                    this.guildId,
                                    this.channelId,
                                    no(e),
                                    t.maxResolution,
                                    t.maxFrameRate,
                                    this.context,
                                );
                        })));
            }),
            c.on(O.yq.FirstFrame, (e, t, n) => {
                (null != this._localMediaSinkWantsManager &&
                    (this._localMediaSinkWantsManager.setFirstFrameReceived(t),
                    this.emit(e4.q.Video, this.guildId, this.channelId, no(e), n, this.streamServerId)),
                    null != this._goLiveQualityManager &&
                        this.emit(e4.q.Video, this.guildId, this.channelId, no(e), n, this.streamServerId));
            }),
            c.on(O.yq.Silence, (e) => {
                ((this._inputCurrentlyDetected = !e), (this._inputDetected = this._inputDetected || !e));
            }),
            c.on(O.yq.Connected, (t, i) => {
                if (
                    (this.logger.info(`RTC connected to media server: ${e.address}:${e.port}`),
                    n !== this._socket || c !== this._connection)
                )
                    return void this.logger.warn("Ignoring connected event from stale RTC connection.");
                switch (
                    (this._startPerConnectionCollectors(c),
                    (this._voiceQualityPeriodicStatsSequenceId = 0),
                    (this._voiceQualityPeriodicStatsInterval = setInterval(
                        this._handleVoiceQualityPeriodicsStats,
                        3e5,
                    )),
                    (this._noiseCancellationError = 0),
                    (this._voiceDuration = new tW(this.userId, c)),
                    this._voiceDuration.start(c.getSelfMute(), c.getSelfDeaf()),
                    this._spatialAudioSessionStats?.stop(),
                    (this._spatialAudioSessionStats = null),
                    this.context === Q.x.DEFAULT &&
                        ((this._spatialAudioSessionStats = new eG()),
                        this._spatialAudioSessionStats.setRemoteAudioSourceCount(this._getRemoteAudioSourceCount()),
                        this._spatialAudioSessionStats.start()),
                    (this.protocol = t),
                    t)
                ) {
                    case "udp":
                        (this.logger.info("Sending UDP info to RTC server.", i, this._selectedExperiments),
                            null == this._sfuEndpoint
                                ? (this.logger.info("Clearing SFU endpoint before SELECT_PROTOCOL."),
                                  c.setUdpEndpoint(null))
                                : nd(e, this._sfuEndpoint) ||
                                  (this.logger.info(
                                      `Retargeting SFU endpoint to ${this._sfuEndpoint.address}:${this._sfuEndpoint.port}`,
                                  ),
                                  c.setUdpEndpoint({
                                      address: this._sfuEndpoint.address,
                                      port: this._sfuEndpoint.port,
                                  })),
                            n.once(tE.Encryption, (e, t) => {
                                c === this._connection && (c.setEncryption(e, t), (this._encryptionMode = e));
                            }),
                            (this._selectProtocolAckAt = null),
                            (this._selectProtocolSentAt = performance.now()),
                            n.selectProtocol(t, this.getRTCConnectionId(), i, this._selectedExperiments));
                        break;
                    case "webrtc":
                        (this.logger.info("Sending local SDP to RTC server."),
                            n.once(tE.SDP, this._handleSDP.bind(this)),
                            (this._selectProtocolAckAt = null),
                            (this._selectProtocolSentAt = performance.now()),
                            n.selectProtocol(t, this.getRTCConnectionId(), i));
                        break;
                    default:
                        this.logger.error("Unable to determine protocol.");
                        return;
                }
                this._backoff.succeed();
            }),
            c.on(O.yq.VideoEncoderFallback, (e) => {
                let t = eH.A.getChannel(this.channelId);
                if (t?.type === e7.rbe.GUILD_STAGE_VOICE) {
                    this._videoEncoderFallbackSuppressed ||
                        (this.logger.info("Suppressing video encoder fallback: stage channel"),
                        (this._videoEncoderFallbackSuppressed = !0));
                    return;
                }
                let i = e
                    .filter((e) => "video" === e.type)
                    .map((e) => e.name)
                    .join(",");
                (this.logger.info(
                    `The originally selected video encoder is not working, fallback to the other available encoders: ${i}`,
                ),
                    n.updateSession({ codecs: e }));
            }),
            c.on(O.yq.VideoDecoderFallback, (e) => {
                let t = eH.A.getChannel(this.channelId);
                if (t?.type === e7.rbe.GUILD_STAGE_VOICE) {
                    this._videoDecoderFallbackSuppressed ||
                        (this.logger.info("Suppressing video decoder fallback: stage channel"),
                        (this._videoDecoderFallbackSuppressed = !0));
                    return;
                }
                let i = e
                    .filter((e) => "video" === e.type)
                    .map((e) => e.name)
                    .join(",");
                (this.logger.info(
                    `The originally selected video decoder is not working, fallback to the other available decoders: ${i}`,
                ),
                    n.updateSession({ codecs: e }));
            }),
            c.on(O.yq.VideoCodecError, (e) => {
                let t = {
                    videoCodec: e.codecStandard,
                    errorMessage: e.message,
                    mediaContext: this.context,
                    mediaSessionId: this._mediaSessionId ?? void 0,
                    streamKey: this.getMediaStreamKey(),
                };
                (0, G.QW)(
                    "encode" === e.mode
                        ? { type: G.iy.VIDEO_ENCODE_ERROR, ...t, videoEncoder: e.implName }
                        : { type: G.iy.VIDEO_DECODE_ERROR, ...t, videoDecoder: e.implName },
                );
            }),
            c.on(O.yq.Error, (e) => {
                if (n !== this._socket) return;
                let t = eK.A.shouldIncludePreferredRegion() ? eK.A.getPreferredRegion() : null;
                (this.logger.error(`Error occurred while connecting to RTC server: ${e}`),
                    eX.default.track(e7.HAw.VOICE_CONNECTION_FAILURE, {
                        ...this._getAnalyticsProperties(),
                        hostname: this.hostname,
                        port: this.port,
                        protocol: this.protocol,
                        error: e,
                        cloudflare_best_region: t,
                        connect_count: this._connectCount,
                        join_voice_id: this.joinVoiceId,
                    }));
            }),
            c.on(O.yq.ConnectionStateChange, (e) => {
                if ((this.logger.info(`RTC media connection state change: ${this.state} => ${e}`), n !== this._socket))
                    return;
                let t = this.state;
                switch (e) {
                    case Q.$I.DISCONNECTED:
                        this.setState(e7.S7L.RTC_DISCONNECTED);
                        break;
                    case Q.$I.CONNECTING:
                        this.setState(e7.S7L.RTC_CONNECTING);
                        break;
                    case Q.$I.CONNECTED:
                        this.setState(e7.S7L.RTC_CONNECTED);
                        break;
                    case Q.$I.NO_ROUTE:
                        this.setState(e7.S7L.NO_ROUTE);
                        break;
                    case Q.$I.ICE_CHECKING:
                        this.setState(e7.S7L.ICE_CHECKING);
                        break;
                    case Q.$I.DTLS_CONNECTING:
                        this.setState(e7.S7L.DTLS_CONNECTING);
                }
                (t === e7.S7L.RTC_CONNECTING && this.state === e7.S7L.RTC_DISCONNECTED
                    ? this.reconnect()
                    : this.state === e7.S7L.NO_ROUTE &&
                      (0 === this._backoff.fails && this._handleNoRoute(), this._scheduleReconnect()),
                    this.state === e7.S7L.RTC_CONNECTED
                        ? (this._localMediaSinkWantsManager?.setConnection(c),
                          this._goLiveQualityManager?.update(),
                          (this._connectCompletedTime = (0, R.tB)()),
                          (this._sfuFragmentStartTime = this._connectCompletedTime),
                          (this._hasEverConnected = !0),
                          (this._connecting = !1),
                          (this._encountered_socket_failure = !1),
                          this._trackVoiceConnectionSuccess(c))
                        : t === e7.S7L.RTC_CONNECTED && this.stateHistory.reset(this.state));
            }),
            c.on(O.yq.SecureFramesUpdate, (e) => {
                ((this._secureFramesState = e), this.emit(e4.q.SecureFramesUpdate));
            }),
            c.on(O.yq.Ping, this._handlePing.bind(this)),
            c.on(O.yq.PingTimeout, this._handlePingTimeout.bind(this)),
            c.on(O.yq.OutboundLossRate, this._handleOutboundLossRate.bind(this)),
            c.on(O.yq.LocalVideoDisabled, this._handleLocalVideoDisabled.bind(this)),
            c.on(O.yq.Stats, e5.create()),
            c.on(O.yq.RemoteStreamsReady, this._handleRemoteStreamsReady.bind(this)),
            c.on(O.yq.UsersMerged, this.handleUsersMerged.bind(this)),
            c.on(O.yq.NoiseCancellationError, (e) => {
                this._noiseCancellationError = e;
            }),
            c.on(O.yq.MLSFailure, this._handleMLSFailure.bind(this)),
            c.setRemoteVideoSinkWants(this._remoteVideoSinkWants),
            this._updateDaveKeyHolders(this._daveKeyHolderRoster.reset()),
            (this._connection = c),
            (this._hasCodecs = !1),
            (this._mediaEngineConnectionId = c.mediaEngineConnectionId));
    }
    _handleSfuUpdate(e, t) {
        if (e !== this._socket) return void this.logger.warn("Received sfu_update from stale socket.");
        let n = t?.primary;
        if (null == n) {
            (this.logger.info("Clearing SFU endpoint."),
                null != this._sfuEndpoint &&
                    ((this._sfuEndpointBeforeLoss = this._sfuEndpoint),
                    null != this._connection &&
                        "udp" === this.protocol &&
                        0 !== this._sfuFragmentStartTime &&
                        null == this._sfuEndpointLossAt &&
                        this._freezeSfuFragmentAtEndpointLoss()),
                (this._sfuEndpoint = null),
                (this.port = null));
            let e = this._connection;
            null == e
                ? this.setState(e7.S7L.AWAITING_ENDPOINT)
                : null == this.protocol
                  ? this.logger.info("Received sfu_update before media protocol was selected; endpoint clear cached.")
                  : "udp" !== this.protocol
                    ? this.logger.warn(`Ignoring sfu_update for non-UDP protocol: ${this.protocol}`)
                    : e.setUdpEndpoint(null);
            return;
        }
        let i = { address: n.ip, port: n.port, modes: n.modes, uniqueId: n.unique_id ?? void 0 };
        if (nd(this._sfuEndpoint, i) && null != this._connection) {
            ((this._sfuEndpoint = i), (this.port = i.port));
            return;
        }
        let r = this._sfuEndpoint ?? this._sfuEndpointBeforeLoss;
        ((this._sfuEndpoint = i), (this.port = i.port));
        let a = this._connection;
        if (null != a) {
            if (null == this.protocol) {
                (this.logger.info("Received sfu_update before media protocol was selected; endpoint cached."),
                    (this._sfuEndpointBeforeLoss = null),
                    (this._sfuEndpointLossAt = null));
                return;
            }
            if ("udp" !== this.protocol) {
                (this.logger.warn(`Ignoring sfu_update for non-UDP protocol: ${this.protocol}`),
                    (this._sfuEndpointBeforeLoss = null),
                    (this._sfuEndpointLossAt = null));
                return;
            }
            this.logger.info(`Retargeting SFU endpoint to ${i.address}:${i.port}`);
            let e = (0, R.tB)(),
                t = null != this._sfuEndpointLossAt ? e - this._sfuEndpointLossAt : 0,
                n = this._endSfuMigrationFragment(r, this._sfuEndpointLossAt ?? e);
            (a.setUdpEndpoint({ address: i.address, port: i.port }),
                n && this._startSfuMigrationFragment(e, t),
                (this._sfuEndpointBeforeLoss = null),
                (this._sfuEndpointLossAt = null));
            return;
        }
        let s = this._readyData;
        null == s
            ? this.logger.warn("Received unexpected SFU_UPDATE before READY.")
            : s.socket !== e
              ? this.logger.warn("sfu_update socket does not match READY socket.")
              : this._connectMediaEngineWithEndpoint(i, s);
    }
    _shouldDropMediaEventForUser(e, t) {
        return (
            !this._userIds.has(e) &&
            !1 === this._latchIsStageChannel() &&
            (this.logger.warn(`Dropping ${t} for user ${e} before CLIENTS_CONNECT.`), !0)
        );
    }
    _handleSpeaking(e, t, n, i) {
        if (this._shouldDropMediaEventForUser(t, "SPEAKING")) return;
        let r = this._connection;
        null != r &&
            this.userId !== t &&
            (i !== Q.ME.NONE && r.createUser(t, n),
            this._localMediaSinkWantsManager?.setAudioSSRC(t, n),
            this._spatialAudioSessionStats?.setRemoteAudioSourceCount(this._getRemoteAudioSourceCount()));
    }
    handleFlags(e, t) {
        this.emit(e4.q.Flags, e, t);
    }
    handlePlatform(e, t) {
        this.emit(e4.q.Platform, e, t, this.channelId);
    }
    handleUsersMerged(e) {
        this.emit(
            e4.q.UsersMerged,
            e.map((e) => e.id),
            this.context,
        );
    }
    getOrCreateVideoQuality() {
        if (null != this._connection && null == this._videoQuality) {
            ((this._videoQuality = new tB(this._connection)),
                this._videoQuality.updateCallUserIdsCount(this._userIds.size),
                this._videoQuality.start(),
                this._restartFragmentAnalytics());
            let {
                featureEnabled: e,
                windowLength: t,
                allowedPoorFpsRatio: n,
                fpsThreshold: i,
                backoffTimeSec: r,
            } = tv.V.defaultConfig;
            if (e) {
                (null == this._videoHealthManager && (this._videoHealthManager = new tv.V(t, n, i, r)),
                    null != this._localMediaSinkWantsManager &&
                        (this._localMediaSinkWantsManager.videoHealthManager = this._videoHealthManager));
                let e = (e, t, n) => {
                    this._localMediaSinkWantsManager?.shouldReceiveFromUser(e) &&
                        this._videoHealthManager?.updateFps(e, t, n);
                };
                this._videoQuality.on(tF.FpsUpdate, e);
            }
        }
        return this._videoQuality;
    }
    _handleVideoStreamId(e) {
        let { userId: t, streamId: n, videoSsrc: i, videoStreamParameters: r } = e;
        (this.emit(e4.q.Video, this.guildId, this.channelId, t, n, this.streamServerId),
            null != n &&
                null == this.getOrCreateVideoQuality() &&
                this.logger.error("_handleVideoStreamId: Unable to create videoQuality."),
            null != this._videoQuality &&
                this.userId === t &&
                r.forEach((e) => {
                    let t = e.ssrc ?? 0;
                    t > 0 && !0 === e.active && this._videoQuality?.setOutboundSsrc(t);
                }),
            this.userId !== t &&
                (0 !== i || null !== n || this._videoQuality?.getInboundParticipants().includes(t)) &&
                (this._videoQuality?.setInboundUser(t, i), this._videoHealthManager?.createUser(t)),
            null != this._connection &&
                this.userId !== t &&
                (null != this._localMediaSinkWantsManager
                    ? this._localMediaSinkWantsManager.setStreamId(t, n)
                    : null != this._goLiveQualityManager &&
                      this._goLiveQualityManager.getUserID() === t &&
                      this._goLiveQualityManager?.setStreamId(n)));
    }
    _handleLocalVideoDisabled(e, t) {
        if (this.userId !== e) {
            let n = this.getOrCreateVideoQuality();
            if (null == n) return void this.logger.error("_handleLocalVideoDisabled: Unable to create videoQuality.");
            n.setUserVideoDisabled(no(e), t);
        }
    }
    _handleRemoteStreamsReady(e) {
        let t = (0, R.tB)() - this._connectStartTime;
        eX.default.track(e7.HAw.VOICE_CONNECTION_REMOTE_STREAMS_CREATED, {
            ...this._getAnalyticsProperties(),
            number_of_users: e,
            duration_ms: t,
        });
    }
    _handleVideo(e, t, n, i, r) {
        if (
            !(!eR.Ay.supports(Q.O5.VIDEO) || this._shouldDropMediaEventForUser(t, "VIDEO")) &&
            null != this._connection &&
            this.userId !== t
        ) {
            if (null != this._localMediaSinkWantsManager) {
                (this._localMediaSinkWantsManager.setAudioSSRC(t, n),
                    this._spatialAudioSessionStats?.setRemoteAudioSourceCount(this._getRemoteAudioSourceCount()));
                let e = r.map((e) => ({
                    type: Q.mI.VIDEO,
                    rid: e.rid,
                    ssrc: e.ssrc,
                    rtxSsrc: e.rtxSsrc,
                    quality: e.quality,
                    active: i > 0,
                }));
                (0 === e.length &&
                    e.push({ type: Q.mI.VIDEO, rid: "100", ssrc: i, rtxSsrc: i + 1, quality: 100, active: i > 0 }),
                    this._localMediaSinkWantsManager.setVideoSSRCs(t, e));
            } else {
                let e = [];
                for (let t of r)
                    null != t.ssrc &&
                        null != t.quality &&
                        e.push({ ssrc: t.ssrc, quality: t.quality, active: t.active ?? !0 });
                (this._goLiveQualityManager?.setUserID(t),
                    this._goLiveQualityManager?.updateAudioAndVideoStreamInfo(n, e));
            }
            r?.forEach((e) => {
                100 === e.quality &&
                    this.emit(
                        e4.q.VideoSourceQualityChanged,
                        this.guildId,
                        this.channelId,
                        t,
                        e.maxResolution,
                        e.maxFrameRate,
                        this.context,
                    );
            });
        }
    }
    _handleControlPing(e) {
        eR.Ay.supports(Q.O5.NATIVE_PING) || this._handlePing(e);
    }
    _handlePing(e) {
        if (void 0 !== e) {
            for (this._pings.push({ time: Date.now(), value: e }); this._pings.length >= 200;) this._pings.shift();
            (e > 500 && this._pingBadCount++, this.emit(e4.q.Ping, this._pings, this.quality));
        }
    }
    _handlePingTimeout(e, t) {
        this._pingTimeouts.push(e);
        let n = this._pingTimeouts.length;
        n >= 3 &&
            this._pingTimeouts[n - 1] === this._pingTimeouts[n - 2] + 1 &&
            this._pingTimeouts[n - 2] === this._pingTimeouts[n - 3] + 1 &&
            this._handlePing(t);
    }
    _handleOutboundLossRate(e) {
        ((this._outboundLossRate = e), this.emit(e4.q.OutboundLossRate, e));
    }
    _getAnalyticsProperties() {
        let e = eH.A.getChannel(this.channelId),
            t = e?.type;
        return {
            guild_id: this.guildId,
            channel_id: this.channelId,
            channel_type: t,
            rtc_connection_id: this.getRTCConnectionId(),
            context: this.context,
            voice_backend_version: this.voiceVersion,
            rtc_worker_backend_version: this.rtcWorkerVersion,
        };
    }
    _handleClientConnect(e) {
        let t = e.filter((e) => e !== this.userId);
        (t.forEach((e) => {
            (this._userIds.add(e), this._connection?.createUser(e, 0));
        }),
            this.emit(e4.q.ClientConnect, t),
            this._updateDaveRtcMembers(),
            this._videoQuality?.updateCallUserIdsCount(this._userIds.size),
            this._localMediaSinkWantsManager?.updateCallUserIds(this._userIds));
    }
    _handleClientDisconnect(e) {
        let t = this._videoQuality,
            n = this._sfuVideoEventsAtLoss;
        if (null != t && null != n && this.context === Q.x.DEFAULT) {
            let i = n.receivers.get(e);
            null != i &&
                (n.receivers.delete(e),
                eX.default.track(e7.HAw.VIDEO_STREAM_ENDED, {
                    ...i,
                    reason: "User disconnected",
                    ...this._getSfuFragmentAnalyticsProperties({
                        sfuMigration: !1,
                        sfuEndpoint: this._sfuEndpoint ?? this._sfuEndpointBeforeLoss,
                    }),
                }),
                t.destroyUser(e),
                this._videoHealthManager?.deleteUser(e));
        } else if (null != t && this.context === Q.x.DEFAULT) {
            let n = t.getInboundStats(e),
                i = n?.num_frames ?? 0;
            null != n &&
                i > 0 &&
                (eX.default.track(e7.HAw.VIDEO_STREAM_ENDED, {
                    ...this._getAnalyticsProperties(),
                    app_hardware_acceleration_enabled: eq.A.getAppHardwareAccelerationEnabled(),
                    media_session_id: this.getMediaSessionId(),
                    sender_user_id: e,
                    reason: "User disconnected",
                    participant_type: "receiver",
                    guild_region: eK.A.getRegion(this.hostname),
                    hostname: this.hostname,
                    hardware_enabled: eR.Ay.getHardwareEncoding(),
                    ...n,
                    ...t.getNetworkStats(),
                    ...t.getCodecUsageStats("receiver", e),
                    ...this._getSfuFragmentAnalyticsProperties({
                        sfuMigration: !1,
                        sfuEndpoint: this._sfuEndpoint ?? this._sfuEndpointBeforeLoss,
                    }),
                }),
                t.destroyUser(e),
                this._videoHealthManager?.deleteUser(e));
        }
        let i = this._voiceQuality;
        null != i && i.markUserDisconnected(e);
        let r = this._connection;
        (null != r && r.destroyUser(e),
            this._localMediaSinkWantsManager?.destroyUser(e),
            this._userIds.delete(e),
            this.emit(e4.q.ClientDisconnect, e),
            this._localMediaSinkWantsManager?.updateCallUserIds(this._userIds),
            this._videoQuality?.updateCallUserIdsCount(this._userIds.size),
            this._daveJoinTimer.clientDisconnected(this._userIds.size),
            this._updateDaveRtcMembers(),
            1 === this._userIds.size && (this._secureFramesLastBecameAloneTime = (0, R.tB)()));
    }
    _handleCodecs(e, t) {
        let n = this._connection;
        null != n && null != this.protocol
            ? (n.setCodecs(null != e && "" !== e ? e : Q.UK.OPUS, null != t && "" !== t ? t : Q.UK.H264, this.context),
              (this._hasCodecs = !0),
              this._trackVoiceConnectionSuccess(n))
            : this.logger.warn("Cannot set codecs on connection with protocol:", this.protocol);
    }
    _trackVoiceConnectionSuccess(e) {
        if (this._voiceConnectionSuccessTracked || this.state !== e7.S7L.RTC_CONNECTED || !this._hasCodecs) return;
        this._voiceConnectionSuccessTracked = !0;
        let t = eK.A.shouldIncludePreferredRegion() ? eK.A.getPreferredRegion() : null,
            n = 1 === this._connectCount,
            i = null == this.guildId ? null : ej.A.getGuild(this.guildId);
        n &&
            this.context === Q.x.DEFAULT &&
            null != this.joinVoiceId &&
            this.joinVoiceId !== nE &&
            i?.afkChannelId !== this.channelId &&
            ((nE = this.joinVoiceId), (0, es.hs)(S.w.VOICE_CONNECTED));
        let r = eR.Ay.getSettings(),
            a = this._getAnalyticsProperties(),
            s = (function (e) {
                if (null != e && "" !== e) {
                    if (e.includes(":")) return "ipv6";
                    if (e.includes(".")) return "ipv4";
                }
            })(e.transportInfo?.address);
        eX.default.track(e7.HAw.VOICE_CONNECTION_SUCCESS, {
            ...a,
            hostname: this.hostname,
            port: this.port,
            protocol: this.protocol,
            address_family: s,
            cloudflare_best_region: t,
            connect_time: (0, R.tB)() - (n ? this._createdTime : this._connectStartTime),
            connect_count: this._connectCount,
            audio_subsystem: eR.Ay.getMediaEngine().getAudioSubsystem(),
            audio_layer: eR.Ay.getMediaEngine().getAudioLayer(),
            automatic_audio_subsystem: r.automaticAudioSubsystem,
            media_session_id: this.getMediaSessionId(),
            participant_type: this.getVoiceParticipantType(),
            join_voice_id: this.joinVoiceId,
            is_camera_enabled: eR.Ay.getMediaEngine().getVideoInputDeviceId() !== Q.qe && e.context === Q.x.DEFAULT,
            video_supported: eR.Ay.supports(Q.O5.VIDEO),
            ...this.stateHistory.getVoiceConnectionSuccessStats(),
        });
        let l = performance.now();
        function o(e, t) {
            return null == e || null == t ? null : e - t;
        }
        eX.default.track(e7.HAw.VOICE_CONNECTION_TTC_COLLECTED, {
            rtc_connection_id: a.rtc_connection_id,
            hostname: this.hostname,
            address_family: s,
            time_1_creation_to_connect: this._connectStartTime - this._createdTime,
            time_2_media_engine_connect: this._mediaEngineConnectDuration,
            time_3_media_engine_create_native_connection: e.transportInfo?.createConnectionTime,
            time_4_media_engine_connect_to_socket: e.transportInfo?.connectTime,
            time_5_scheduling_connected_callback: o(e.onConnectCallbackAt, e.transportInfo?.connectCallbackScheduledMs),
            time_6_state_connected_to_end_measure: o(l, e.onConnectCallbackAt),
            connect_count: this._connectCount,
            rtc_connecting_native_connect: o(e.onConnectCallbackAt, e.beginInitializeAt),
            rtc_connecting_native_codecs: o(e.onVideoCodecsCallbackAt, e.onConnectCallbackAt),
            rtc_connecting_native_crypto_modes: o(e.onEncryptionModesCallbackAt, e.onVideoCodecsCallbackAt),
            select_protocol_duration_ms: o(this._selectProtocolAckAt, this._selectProtocolSentAt),
        });
    }
    _handleSDP(e) {
        let t = this._connection;
        null != t && null != this.protocol
            ? t.setSDP(e)
            : this.logger.warn("Cannot set SDP on connection with protocol:", this.protocol);
    }
    _handleMediaSessionId(e) {
        if (
            ((this._mediaSessionId = e),
            this.logger.info(`Setting media-session-id: ${e} for rtc-connection-id: ${this.getRTCConnectionId()}`),
            this.shouldReport())
        ) {
            let e = this._connection;
            null != e && e.setAudioLatencyMeasurement(!0);
        }
        let t = U.A.getRawThermalState();
        (eX.default.track(e7.HAw.MEDIA_SESSION_JOINED, {
            ...this._getAnalyticsProperties(),
            media_session_id: this.getMediaSessionId(),
            parent_media_session_id: this.parentMediaSessionId,
            raw_thermal_state: t,
        }),
            y.h.dispatch({
                type: "MEDIA_SESSION_JOINED",
                mediaSessionId: this.getMediaSessionId(),
                context: this.context,
            }));
    }
    _handleMediaSinkWants(e) {
        let t = this._connection;
        (this.logger.info(`Remote media sink wants: ${JSON.stringify(e)}`),
            (this._remoteVideoSinkWants = e),
            y.h.dispatch({
                type: "RTC_CONNECTION_REMOTE_VIDEO_SINK_WANTS",
                context: this.context,
                wants: e,
                channelId: this.channelId,
                guildId: this.guildId,
                userId: this.userId,
            }),
            t?.setRemoteVideoSinkWants(e));
    }
    _handleCodeVersion(e, t) {
        ((this.voiceVersion = e), (this.rtcWorkerVersion = t));
    }
    _handleKeyframeInterval(e) {
        let t = this._connection;
        null != t && null != this.protocol
            ? t.setKeyframeInterval(e)
            : this.logger.warn("Cannot set keyframe interval on connection with protocol:", this.protocol);
    }
    _handleBandwidthEstimationExperiment(e) {
        this._bandwidthEstimationExperiment = e;
        let t = Y.getMediaEngineExperiments(e);
        null !== t && 0 !== t.length && this._connection?.setBandwidthEstimationExperiments(t);
    }
    _trackSecureFrameTransition(e) {
        let t = this._secureFramesTransitionStates.get(e);
        if (null == t) return;
        let n = this._secureFramesTransitionStates.size;
        function i(e, t) {
            return null != e && null != t ? e - t : void 0;
        }
        this._secureFramesTransitionStates.delete(e);
        let r = this._daveJoinTimer.report(e);
        eX.default.track(e7.HAw.SECURE_FRAMES_TRANSITION, {
            ...this._getAnalyticsProperties(),
            media_session_id: this.getMediaSessionId(),
            parent_media_session_id: this.parentMediaSessionId,
            sender_user_id: this.userId,
            transition_id: e,
            protocol_version: t.protocolVersion,
            start_to_init_duration: i(t.initReceivedTime, this._connectStartTime),
            init_duration: i(t.initFinishedTime, t.initReceivedTime),
            first_proposals_duration: i(t.firstProposalsFinishedTime, t.firstProposalsReceivedTime),
            last_proposals_duration: i(t.lastProposalsFinishedTime, t.lastProposalsReceivedTime),
            duration_between_proposals: i(t.lastProposalsReceivedTime, t.firstProposalsReceivedTime),
            total_proposals_size: t.totalProposalsSize,
            total_commit_welcome_size: t.totalCommitWelcomeSize,
            welcome_wait_duration: i(t.welcomeReceivedTime, t.initFinishedTime),
            welcome_duration: i(t.welcomeFinishedTime, t.welcomeReceivedTime),
            welcome_size: t.welcomeSize,
            welcome_error: t.welcomeError,
            commit_wait_duration: i(t.commitReceivedTime, t.lastProposalsFinishedTime),
            commit_duration: i(t.commitFinishedTime, t.commitReceivedTime),
            commit_size: t.commitSize,
            commit_error: t.commitError,
            prepare_wait_duration: i(t.prepareReceivedTime, this._secureFramesLastBecameAloneTime),
            prepare_duration: i(t.prepareFinishedTime, t.prepareReceivedTime),
            execute_wait_duration: i(t.executeReceivedTime, t.readyTime),
            execute_duration: i(t.executeFinishedTime, t.executeReceivedTime),
            execute_error: t.executeError,
            incomplete: t.incomplete,
            active_transition_count: n,
            time_since_creation: (0, R.tB)() - t.creationTime,
            users_added_count: t.usersAdded,
            users_removed_count: t.usersRemoved,
            roster_size_after: t.rosterSizeAfter,
            init_to_finish_duration: i(t.executeFinishedTime, t.initReceivedTime),
            alone_wait_duration: r.aloneWaitDuration,
            time_to_dave_group_excluding_wait: r.timeToDaveGroup,
        });
    }
    _trackRemainingSecureFrameTransitions() {
        this._secureFramesTransitionStates.forEach((e, t) => {
            ((e.incomplete = !0), this._trackSecureFrameTransition(t));
        });
    }
    _storeSecureFrameNextTransitionData(e) {
        return (
            null == this._secureFramesNextTransitionState &&
                (this._secureFramesNextTransitionState = { creationTime: (0, R.tB)() }),
            (this._secureFramesNextTransitionState = { ...this._secureFramesNextTransitionState, ...e })
        );
    }
    _storeSecureFrameTransitionData(e, t) {
        let n = this._secureFramesTransitionStates.get(e);
        (null == n &&
            ((n = this._storeSecureFrameNextTransitionData({})), (this._secureFramesNextTransitionState = void 0)),
            this._secureFramesTransitionStates.set(e, { ...n, ...t }),
            (this._secureFramesMaxConcurrentTransitions = Math.max(
                this._secureFramesMaxConcurrentTransitions,
                this._secureFramesTransitionStates.size,
            )));
    }
    _handleSecureFramesInit(e) {
        let t = (0, R.tB)();
        (this.recordEvent({ c: 11, v: e }),
            this._ensureDaveProtocolVersionAllowed(eE.INIT, e) &&
                (e > 0
                    ? (this.logger.info(`DAVE protocol init with protocol version: ${e}`),
                      (this._mlsInitReceivedTime = t),
                      this._connection?.prepareSecureFramesEpoch("1", e, this.trueChannelId),
                      this._startDaveRecipientTracking(),
                      this._daveRecipientTracker.mlsInit(),
                      this._updateDaveKeyHolders(this._daveKeyHolderRoster.mlsReset()),
                      this._sendMLSKeyPackage(),
                      this._storeSecureFrameNextTransitionData({
                          initReceivedTime: t,
                          initFinishedTime: (0, R.tB)(),
                          protocolVersion: e,
                      }),
                      this._daveJoinTimer.start(this._userIds.size <= 1),
                      this.recordEvent({ c: 10 }))
                    : ((this._davePassthroughInit = !0),
                      this._updateDaveKeyHolders(this._daveKeyHolderRoster.reset()),
                      this._connection?.prepareSecureFramesTransition(0, e, () => {
                          (this._startDaveRecipientTracking(), this._daveRecipientTracker.transitionPrepared(0, e));
                          let n = !1;
                          try {
                              this._connection?.executeSecureFramesTransition(0);
                          } catch (e) {
                              ((n = !0), e0.A.captureException(e));
                          }
                          (this._storeSecureFrameTransitionData(0, {
                              initReceivedTime: t,
                              initFinishedTime: (0, R.tB)(),
                              protocolVersion: e,
                              executeError: n,
                          }),
                              this._trackSecureFrameTransition(0),
                              this._trackRemainingSecureFrameTransitions());
                      }))));
    }
    _getSecureFramesGroupMembers(e) {
        return e.memberIds?.map(no) ?? this._secureFramesRosterMap.keys();
    }
    _handleSecureFramesRosterChange(e, t, n) {
        let i = e.changes,
            r = [],
            a = 0,
            s = 0;
        (Object.entries(i).forEach((e) => {
            let [t, n] = e;
            (r.push(no(t)),
                null == n || 0 === n.byteLength
                    ? (s++, this._secureFramesRosterMap.delete(no(t)))
                    : (a++, this._secureFramesRosterMap.set(no(t), n)));
        }),
            this._storeSecureFrameTransitionData(t, {
                usersAdded: a,
                usersRemoved: s,
                rosterSizeAfter: this._secureFramesRosterMap.size,
            }),
            this.emit(e4.q.RosterMapUpdate, r),
            this._updateDaveKeyHolders(
                this._daveKeyHolderRoster.mlsMessageProcessed(t, this._getSecureFramesGroupMembers(e), n),
            ));
    }
    _updateDaveKeyHolders(e) {
        e &&
            this._measuresDaveKeyHolderDisplay() &&
            this._daveKeyHolderLingerTracker.keyHoldersChanged(this._daveKeyHolderRoster.getKeyHolders());
    }
    _latchIsStageChannel() {
        if (null == this._isStageChannel) {
            let e = eH.A.getChannel(this._channelId);
            null != e && (this._isStageChannel = e.type === e7.rbe.GUILD_STAGE_VOICE);
        }
        return this._isStageChannel;
    }
    _ensureDaveProtocolVersionAllowed(e, t, n) {
        var i, r, a;
        let s,
            l = this._latchIsStageChannel();
        return (
            (i = e),
            (r = t),
            (a = l),
            (null != (s = ef(r)) && (0 !== s || ("init" === i && !0 === a))) ||
                (this.logger.error(`Refusing DAVE protocol downgrade to version ${t} at ${e}, disconnecting.`),
                this.recordEvent({ c: 12, s: e }),
                eX.default.track(e7.HAw.DAVE_DOWNGRADE_REFUSED, {
                    ...this._getAnalyticsProperties(),
                    media_session_id: this.getMediaSessionId(),
                    parent_media_session_id: this.parentMediaSessionId,
                    refused_at: e,
                    transition_id: n,
                    protocol_version: t,
                    channel_resolved: null != l,
                    event_history: n_(),
                    connection_serial: this._connectionSerial,
                }),
                this._socket?.disconnectForRefusedDaveDowngrade(e),
                !1)
        );
    }
    _handleSecureFramesPrepareTransition(e, t) {
        (this.logger.info(`Preparing DAVE protocol transition: ${e}, protocol version: ${t}`),
            this._secureFramesTransitionPrepareCount++);
        let n = (0, R.tB)();
        if (!this._ensureDaveProtocolVersionAllowed(eE.TRANSITION, t, e)) return;
        let i = this._daveKeyHolderRoster.transitionPrepareSubmitted();
        this._connection?.prepareSecureFramesTransition(e, t, () => {
            (this._daveRecipientTracker.transitionPrepared(e, t),
                this._updateDaveKeyHolders(this._daveKeyHolderRoster.transitionPrepared(e, i)),
                this._maybeSendSecureFramesTransitionReady(e),
                this._storeSecureFrameTransitionData(e, {
                    protocolVersion: t,
                    prepareReceivedTime: n,
                    prepareFinishedTime: (0, R.tB)(),
                }));
        });
    }
    _handleSecureFramesPrepareEpoch(e, t) {
        this.logger.info(`Preparing DAVE protocol epoch: ${e}, protocol version: ${t}`);
        let n = e.toString();
        this._ensureDaveProtocolVersionAllowed(eE.EPOCH, t) &&
            (this._connection?.prepareSecureFramesEpoch(n, t, this.trueChannelId),
            "1" === n &&
                (this._startDaveRecipientTracking(),
                this._daveRecipientTracker.mlsInit(),
                this._updateDaveKeyHolders(this._daveKeyHolderRoster.mlsReset()),
                (this._mlsInitReceivedTime = (0, R.tB)()),
                this._sendMLSKeyPackage(),
                this.recordEvent({ c: 10 })));
    }
    _sendMLSKeyPackage() {
        this._connection?.getMLSKeyPackage((e) => {
            (this.logger.info("Got MLS key package, sending to RTC server"), this._socket?.sendMLSKeyPackage(e));
        });
    }
    _maybeSendSecureFramesTransitionReady(e) {
        0 !== e &&
            (this.logger.info(`Sending DAVE protocol ready for transition ID ${e}`),
            this._socket?.secureFramesReadyForTransition(e),
            this._storeSecureFrameTransitionData(e, { readyTime: (0, R.tB)() }));
    }
    _maybeTrackPreparedTransition(e) {
        e === this._secureFramesLastExecutedTransitionId
            ? (this._daveJoinTimer.executed(e, !1), this._trackSecureFrameTransition(e))
            : 0 === e && this._trackSecureFrameTransition(e);
    }
    _handleSecureFramesExecuteTransition(e) {
        (this.logger.info(`Executing DAVE protocol transition: ${e}`), this._secureFramesTransitionExecuteCount++);
        let t = (0, R.tB)(),
            n = this._connection,
            i = this._daveKeyHolderRoster.executeSubmitted(),
            r = !1;
        try {
            n?.executeSecureFramesTransition(e, (t) => {
                this._updateDaveKeyHolders(this._daveKeyHolderRoster.executeAnswered(e, t, i));
            });
        } catch (e) {
            ((r = !0), e0.A.captureException(e));
        }
        (null == n && this._updateDaveKeyHolders(this._daveKeyHolderRoster.executeAnswered(e, "ignored", i)),
            (this._secureFramesLastExecutedTransitionId = e),
            this._daveJoinTimer.executed(e, r),
            r || this._daveRecipientTracker.transitionExecuted(e),
            this._storeSecureFrameTransitionData(e, {
                executeReceivedTime: t,
                executeFinishedTime: (0, R.tB)(),
                executeError: r,
            }),
            this._trackSecureFrameTransition(e));
    }
    _handleMLSExternalSenderPackage(e) {
        (this.logger.info("Received MLS external sender package"), this._connection?.updateMLSExternalSender(e));
    }
    _handleMLSProposals(e, t) {
        let n = (0, R.tB)();
        (this.logger.info("Received MLS proposals"),
            this._daveJoinTimer.proposalsReceived(this._userIds.size),
            this._connection?.processMLSProposals(t, (i) => {
                let r = (0, R.tB)();
                (this.logger.info("Sending MLS commit welcome message"), e.sendMLSCommitWelcome(i));
                let a =
                    this._secureFramesNextTransitionState ??
                    this._storeSecureFrameNextTransitionData({
                        firstProposalsReceivedTime: n,
                        firstProposalsFinishedTime: r,
                    });
                ((a.lastProposalsReceivedTime = n),
                    (a.lastProposalsFinishedTime = r),
                    (a.totalProposalsSize = (a.totalProposalsSize ?? 0) + t.byteLength),
                    (a.totalCommitWelcomeSize = (a.totalCommitWelcomeSize ?? 0) + i.byteLength));
            }));
    }
    _handleMLSPrepareCommitTransition(e, t) {
        this.logger.info(`Received MLS commit for transition ID ${e}`);
        let n = (0, R.tB)(),
            i = this._connection;
        null != i && this._daveRecipientTracker.mlsMessageSubmitted(e);
        let r = this._daveKeyHolderRoster.mlsMessageSubmitted();
        i?.prepareMLSCommitTransition(e, t, (a, s, l) => {
            i === this._connection &&
                (this._storeSecureFrameTransitionData(e, {
                    protocolVersion: s,
                    commitReceivedTime: n,
                    commitFinishedTime: (0, R.tB)(),
                    commitSize: t.byteLength,
                    commitError: !a,
                }),
                a
                    ? (this._handleMLSSuccess(),
                      this._handleSecureFramesRosterChange(l, e, r),
                      this._daveRecipientTracker.mlsMessageProcessed(e, !0, s, this._getSecureFramesGroupMembers(l)),
                      this._maybeSendSecureFramesTransitionReady(e),
                      this._daveJoinTimer.joinSucceeded(e, 0 === e),
                      this._maybeTrackPreparedTransition(e))
                    : (this.logger.warn(`Failed to process MLS commit for transition ID ${e}`),
                      this._daveRecipientTracker.mlsMessageProcessed(e, !1, s, []),
                      (this._mlsSessionResetStartTime = (0, R.tB)()),
                      this._flagMLSInvalidCommitWelcome(e) && this._handleSecureFramesInit(s)));
        });
    }
    _handleMLSWelcome(e, t) {
        this.logger.info(`Received MLS welcome for transition ID ${e}`);
        let n = (0, R.tB)(),
            i = this._connection;
        null != i && this._daveRecipientTracker.mlsMessageSubmitted(e);
        let r = this._daveKeyHolderRoster.mlsMessageSubmitted();
        i?.processMLSWelcome(e, t, (a, s, l) => {
            i === this._connection &&
                (this._storeSecureFrameTransitionData(e, {
                    protocolVersion: s,
                    welcomeReceivedTime: n,
                    welcomeFinishedTime: (0, R.tB)(),
                    welcomeSize: t.byteLength,
                    welcomeError: !a,
                }),
                a
                    ? (this._handleMLSSuccess(),
                      this._handleSecureFramesRosterChange(l, e, r),
                      this._daveRecipientTracker.mlsMessageProcessed(e, !0, s, this._getSecureFramesGroupMembers(l)),
                      this._maybeSendSecureFramesTransitionReady(e),
                      this._daveJoinTimer.joinSucceeded(e, 0 === e),
                      this._maybeTrackPreparedTransition(e))
                    : (this._daveRecipientTracker.mlsMessageProcessed(e, !1, s, []),
                      (this._mlsSessionResetStartTime = (0, R.tB)()),
                      this._flagMLSInvalidCommitWelcome(e) && this._sendMLSKeyPackage()));
        });
    }
    _getDaveVoiceStateUserIds() {
        return [this.userId, ...Object.keys(ez.A.getVoiceStatesForChannel(this.channelId)).map(no)];
    }
    _measuresDaveKeyHolderDisplay() {
        return !this._davePassthroughInit;
    }
    _handleDaveVoiceStatesChange = () => {
        this._daveRecipientsActive &&
            (this._daveRecipientTracker.voiceStateUsersChanged(this._getDaveVoiceStateUserIds()),
            this._measuresDaveKeyHolderDisplay() &&
                this._daveKeyHolderLingerTracker.inCallUsersChanged([
                    this.userId,
                    ...Object.keys(ez.A.getVoiceStatesForChannel(this.channelId)).map(no),
                ]));
    };
    _updateDaveRtcMembers() {
        this._daveRecipientsActive && this._daveRecipientTracker.connectedUsersChanged(this._userIds);
    }
    _startDaveRecipientTracking() {
        this._daveRecipientsActive ||
            ((this._daveRecipientsActive = !0), this._handleDaveVoiceStatesChange(), this._updateDaveRtcMembers());
    }
    _isDaveStreamOwner() {}
    _trackDaveRecipientSummary() {
        let e = this._daveRecipientTracker.finish(),
            t = this._measuresDaveKeyHolderDisplay() ? this._daveKeyHolderLingerTracker.finish() : void 0,
            n = null != t && t.beforeJoin.count + t.afterLeave.count > 0;
        (null != e || n) &&
            eX.default.track(e7.HAw.DAVE_DECRYPT_GAP_SUMMARY, {
                ...this._getAnalyticsProperties(),
                media_session_id: this.getMediaSessionId(),
                parent_media_session_id: this.parentMediaSessionId,
                connection_serial: this._connectionSerial,
                stream_owner: this._isDaveStreamOwner(),
                encrypted_duration: e?.encryptedDuration,
                mirror_uncertain_count: e?.mirrorUncertainCount,
                linger_count: e?.lingerCount,
                linger_total_duration: e?.lingerTotalDuration,
                linger_max_duration: e?.lingerMaxDuration,
                linger_max_cause: e?.lingerMaxCause,
                display_linger_before_join_count: t?.beforeJoin.count,
                display_linger_before_join_total_duration: t?.beforeJoin.totalDuration,
                display_linger_before_join_max_duration: t?.beforeJoin.maxDuration,
                display_linger_after_leave_count: t?.afterLeave.count,
                display_linger_after_leave_total_duration: t?.afterLeave.totalDuration,
                display_linger_after_leave_max_duration: t?.afterLeave.maxDuration,
            });
    }
    _handleMLSSuccess() {
        (this._trackMLSFailures({ recovered: !0, downgraded: !1 }),
            (this._mlsSessionResetStartTime = void 0),
            (this._consecutiveMLSInvalidMessages = 0),
            this._mlsFailureReconnectBackoff.succeed());
    }
    _flagMLSInvalidCommitWelcome(e) {
        if ((this._consecutiveMLSInvalidMessages++, this._consecutiveMLSInvalidMessages >= 5)) {
            this.logger.error(
                `${this._consecutiveMLSInvalidMessages} consecutive invalid MLS commit/welcome messages, disconnecting.`,
            );
            let e = this._consecutiveMLSInvalidMessages;
            return (
                (this._consecutiveMLSInvalidMessages = 0), this._socket?.disconnectForRepeatedMLSInvalidMessages(e), !1
            );
        }
        return (
            this.logger.info(`Flagging invalid MLS commit/welcome for transition ID ${e}`),
            this._socket?.flagMLSInvalidCommitWelcome(e),
            !0
        );
    }
    _handleMLSFailure(e, t) {
        let n = (0, R.tB)(),
            i = this._nextFailureId++;
        (this.recordEvent({ c: 3, i: i }),
            this._mlsFailures.push({
                id: i,
                source: e,
                reason: t,
                count: 1,
                countDuringReset: +(null != this._mlsSessionResetStartTime),
                firstOccurrence: n,
                timeSinceInit: null != this._mlsInitReceivedTime ? n - this._mlsInitReceivedTime : void 0,
                eventLog: n_(),
            }),
            e.includes("GetPersistedKeyPair")
                ? L.A.show({ title: nr.intl.string(nr.t.fJUioH), body: nr.intl.string(nr.t.CQLWvo) })
                : this._alertMLSFailureDebouced(e, t));
    }
    _trackMLSFailures(e) {
        let { recovered: t, downgraded: n } = e,
            i = (0, R.tB)(),
            r = this.getMediaSessionId(),
            a = null != this._mlsSessionResetStartTime ? i - this._mlsSessionResetStartTime : void 0;
        for (let {
            id: e,
            source: s,
            reason: l,
            count: o,
            countDuringReset: d,
            firstOccurrence: u,
            timeSinceInit: c,
            eventLog: _,
        } of this._mlsFailures)
            eX.default.track(e7.HAw.MLS_FAILURES, {
                ...this._getAnalyticsProperties(),
                media_session_id: r,
                parent_media_session_id: this.parentMediaSessionId,
                failure_id: e,
                failure_time: u - this._createdTime,
                failure_source: s,
                failure_reason: l,
                failure_count: o,
                failure_was_recovered: t,
                failure_cleared_by_downgrade: n,
                time_since_first_occurrence: i - u,
                time_since_last_reset: a,
                failure_count_during_reset: d,
                time_since_init: c,
                event_history: _,
                connection_serial: this._connectionSerial,
            });
        this._mlsFailures = [];
    }
    _alertMLSFailure(e, t) {
        let n = e$.default.getCurrentUser();
        (n?.isStaff() || n?.isStaffPersonal()) &&
            L.A.show({
                title: `MLS Error in ${e}`,
                body: `Error: ${t}! Please upload your logs in A/V settings and ask everyone in the call to do the same, and ping us in #av-e2ee in Core Tech!`,
            });
    }
    _alertMLSFailureDebouced = A()(this._alertMLSFailure, 100);
    _handlWebTransportAck(e, t) {
        this.emit(e4.q.WebTransportAck, e, t);
    }
    _handleNetworkOnline = () => {
        this.expeditedHeartbeat(5e3, "network detected online.");
    };
    _handleNetworkOffline = () => {
        this.expeditedHeartbeat(15e3, "network detected offline.", !1);
    };
    _handleNoRoute = () => {
        this._socket?.noRoute();
    };
    _handlePowerResume = () => {
        this.expeditedHeartbeat(5e3, "power monitor resumed");
    };
    _handleVoiceQualityPeriodicsStats = () => {
        if (null != this._voiceQuality) {
            let e = this._voiceQuality.getPeriodicStats();
            if (this.shouldReportPeriodicStats(e))
                for (let t of e)
                    eX.default.track(e7.HAw.VOICE_QUALITY_PERIODIC_STATS, {
                        ...this._getAnalyticsProperties(),
                        media_session_id: this.getMediaSessionId(),
                        sender_user_id: t.userId,
                        hostname: this.hostname,
                        frame_op_silent: t.silent,
                        frame_op_normal: t.normal,
                        frame_op_merged: t.merged,
                        frame_op_expanded: t.expanded,
                        frame_op_accelerated: t.accelerated,
                        frame_op_preemptive_expanded: t.preemptiveExpanded,
                        frame_op_cng: t.cng,
                        accelerate_rate: t.accelerateRate,
                        expand_rate: t.expandRate,
                        preemptive_expand_rate: t.preemptiveExpandRate,
                        speech_expand_rate: t.speechExpandRate,
                        duration_ms: t.durationMs,
                        sequence_id: this._voiceQualityPeriodicStatsSequenceId,
                        ...I()(this.getAudioDeviceStates(), [
                            "input_device",
                            "input_device_hardware_id",
                            "output_device",
                            "output_device_hardware_id",
                        ]),
                        ping_average: Math.round(this.getAveragePing()),
                        ping_bad_count: this._pingBadCount,
                        parent_media_session_id: this.parentMediaSessionId,
                    });
            this._voiceQualityPeriodicStatsSequenceId++;
        }
    };
    getExtraConnectionOptions() {
        return {};
    }
    configureMediaConnection(e) {}
    getMediaStreamKey() {}
    isStreamSender() {
        return !1;
    }
    getAudioDeviceStates = () => {
        let e = eR.Ay.getInputDevices()[eR.Ay.getInputDeviceId()],
            t = eR.Ay.getOutputDevices()[eR.Ay.getOutputDeviceId()];
        return {
            input_device: e?.name,
            input_device_hardware_id: (0, er.A)(e?.hardwareId),
            input_device_count: Object.keys(eR.Ay.getInputDevices()).length,
            output_device: t?.name,
            output_device_hardware_id: (0, er.A)(t?.hardwareId),
            output_device_count: Object.keys(eR.Ay.getOutputDevices()).length,
        };
    };
    getVideoDeviceStates = () => ({
        camera_device: this.getVideoDeviceName(),
        camera_device_count: Object.keys(eR.Ay.getVideoDevices()).length,
    });
    _trackVoiceConnectionConnecting = () => {
        let e = eH.A.getChannel(this.channelId),
            t = e?.type;
        eX.default.track(e7.HAw.VOICE_CONNECTION_CONNECTING, {
            ...this.getAudioDeviceStates(),
            ...this.getVideoDeviceStates(),
            guild_id: this.guildId,
            channel_id: this.channelId,
            rtc_connection_id: this.getRTCConnectionId(),
            hostname: this.hostname,
            connect_count: this._connectCount,
            context: this.context,
            channel_type: t,
            participant_type: this.getVoiceParticipantType(),
            is_muted: eR.Ay.isMute(),
            join_voice_id: this.joinVoiceId,
            connection_serial: this._connectionSerial,
        });
    };
    shouldReport() {
        let e = e$.default.getCurrentUser();
        if (e?.isStaff() || e?.isStaffPersonal()) return !0;
        let { enabled: t } = z.getConfig({ location: "RTCConnection" });
        if (t) return !0;
        let n =
            this.context === Q.x.STREAM && null != this.parentMediaSessionId
                ? this.parentMediaSessionId
                : this.getMediaSessionId();
        return null != n && m().v3(n) % 100 < 5;
    }
    shouldReportPeriodicStats(e) {
        return !(e.length > 10) && this.shouldReport();
    }
    getVideoDeviceName() {
        let e = eR.Ay.getVideoDeviceId();
        return eR.Ay.getVideoDevices()[e]?.name;
    }
    getInputDeviceSampleRate() {
        return this._voiceQuality?.getAudioDeviceStats().input_device_session_sample_rate ?? null;
    }
    incomingVideoEnabledChanged = (e) => {
        (this._goLiveQualityManager?.onIncomingVideoEnabled(e),
            this._videoQuality?.setOcclusionIncomingVideoEnabled(e));
    };
    windowVisibilityChanged = (e) => {
        this._videoQuality?.setWindowOcclusionState(!e);
    };
    startWebTransport() {
        null != this._socket && this._socket.startWebTransport();
    }
    getVoiceAddress() {
        return null == this._connection || null == this._sfuEndpoint || null == this.port
            ? null
            : { address: this._sfuEndpoint.address, port: this.port };
    }
}
