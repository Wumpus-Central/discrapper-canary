let i;
n.d(t, { A: () => tr });
var r,
    a,
    s,
    l,
    o,
    d,
    u,
    c,
    _ = n(477900),
    E = n(214958),
    f = n.n(E);
((window.AudioContext = window.AudioContext ?? window.webkitAudioContext),
    null != window.RTCPeerConnection &&
        "Chrome" === f().name &&
        52 > ("u" < typeof platform ? 0 : parseInt(platform?.version ?? "0", 10)) &&
        ["createOffer", "createAnswer"].forEach((e) => {
            let t = RTCPeerConnection.prototype[e];
            RTCPeerConnection.prototype[e] = function () {
                for (var e = arguments.length, n = Array(e), i = 0; i < e; i++) n[i] = arguments[i];
                let r = this;
                if (n.length < 1 || (1 === n.length && "object" == typeof n[0])) {
                    let e = 1 === n.length ? n[0] : void 0;
                    return (
                        null != e &&
                            (e = {
                                mandatory: {
                                    OfferToReceiveAudio: e.offerToReceiveAudio || !1,
                                    OfferToReceiveVideo: e.offerToReceiveVideo || !1,
                                },
                                optional: [
                                    { VoiceActivityDetection: e.voiceActivityDetection || !1 },
                                    { IceRestart: e.iceRestart || !1 },
                                ],
                            }),
                        new Promise((n, i) => t.apply(r, [n, i, e]))
                    );
                }
                return t.apply(this, n);
            };
        }));
var A = n(582128),
    h = n(284009),
    I = n.n(h),
    p = n(972347),
    m = n(738239),
    g = n.n(m),
    T = n(611599),
    S = n(904986),
    N = n(651139),
    C = n(70909),
    O = n(782425),
    R = n(143236),
    y = n(231332),
    L = n.n(y),
    b = n(731854);
let D = null != navigator.mediaDevices && null != navigator.mediaDevices.enumerateDevices,
    v = D && "setSinkId" in HTMLAudioElement.prototype;
function P(e) {
    return { id: b.dx, type: e, index: 0, name: "Default" };
}
function M() {
    return {
        [b.oh.AUDIO_INPUT]: [P(b.oh.AUDIO_INPUT)],
        [b.oh.AUDIO_OUTPUT]: [P(b.oh.AUDIO_OUTPUT)],
        [b.oh.VIDEO_INPUT]: [P(b.oh.VIDEO_INPUT)],
    };
}
function U(e, t) {
    return {
        id: e.deviceId,
        type: e.kind,
        index: t,
        name: null != e.label && "" !== e.label ? e.label : 0 === t ? "Default" : `Device ${t}`,
    };
}
async function w() {
    if (!D) return M();
    try {
        let e = await navigator.mediaDevices.enumerateDevices(),
            { [b.oh.AUDIO_INPUT]: t = [], [b.oh.AUDIO_OUTPUT]: n = [], [b.oh.VIDEO_INPUT]: i = [] } = L()(e, "kind"),
            [r, a, s] = [t, n, i].map((e) => e.map(U));
        return { [b.oh.AUDIO_INPUT]: r, [b.oh.AUDIO_OUTPUT]: v ? a : [P(b.oh.AUDIO_OUTPUT)], [b.oh.VIDEO_INPUT]: s };
    } catch {
        return M();
    }
}
async function G() {
    return (await w())[b.oh.AUDIO_INPUT];
}
async function x() {
    return (await w())[b.oh.VIDEO_INPUT];
}
class k {
    acquire(e) {
        return navigator.mediaDevices.getUserMedia(e);
    }
    release(e) {
        e.getTracks().forEach((e) => {
            ((e.onended = function () {}), e.stop());
        });
    }
}
(n(321073), n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
class F {
    threshold;
    currentVolume = 0;
    analyser;
    interval;
    fftBins;
    source;
    speakingHistory;
    speakingHistoryIndex = 0;
    speakingCounter = 0;
    silenceThreshold;
    silentFrames;
    onProcess = null;
    constructor(e, t, n, i = 0.1, r = 10) {
        let a = e.createAnalyser();
        ((a.fftSize = 512), (a.smoothingTimeConstant = i));
        let s = e.createMediaStreamSource(t);
        s.connect(a);
        let l = [];
        for (let e = 0; e < r; e++) l.push(!1);
        let o = window.setInterval(() => {
            (this.update(), this.onProcess?.(this.speaking, this.currentVolume));
        }, 20);
        ((this.threshold = n),
            (this.analyser = a),
            (this.interval = o),
            (this.fftBins = new Float32Array(a.fftSize)),
            (this.source = s),
            (this.speakingHistory = l),
            (this.silenceThreshold = this.speakingHistory.length),
            (this.silentFrames = this.silenceThreshold));
    }
    stop() {
        (this.source.disconnect(), clearInterval(this.interval), (this.speakingCounter = 0));
    }
    get speaking() {
        return this.speakingCounter > 0 || this.silentFrames < this.silenceThreshold;
    }
    update() {
        ((this.currentVolume = (function (e, t) {
            let n = -1 / 0;
            e.getFloatFrequencyData(t);
            for (let e = 4; e < t.length; e++) t[e] > n && t[e] < 0 && (n = t[e]);
            return n;
        })(this.analyser, this.fftBins)),
            this.speakingHistory[this.speakingHistoryIndex] && this.speakingCounter--);
        let e = this.currentVolume > this.threshold;
        ((this.speakingHistory[this.speakingHistoryIndex] = e),
            e && this.speakingCounter++,
            ++this.speakingHistoryIndex === this.speakingHistory.length && (this.speakingHistoryIndex = 0),
            this.speakingCounter > 0 ? (this.silentFrames = 0) : this.silentFrames++);
    }
}
var B = n(818348);
let V = new T.Vy("Output"),
    H = new k();
class j extends R.EventEmitter {
    stream;
    context;
    sourceId;
    _mute = !1;
    _echoCancellation = !0;
    _noiseSuppression = !0;
    _automaticGainControl = !0;
    _noiseCancellation = !1;
    _audioFilter = void 0;
    speaking = !1;
    mode = b.TB.VOICE_ACTIVITY;
    modeOptions = { delay: 20, threshold: -40 };
    cleanup;
    pttReleaseDelayTimeout;
    destroyed = !1;
    constructor(e) {
        (super(), (this.context = e));
    }
    destroy() {
        (this.removeAllListeners(),
            this.cleanup?.(),
            this.reset(),
            null != this.stream && (H.release(this.stream), (this.stream = void 0)),
            this._audioFilter?.dispose(),
            (this._audioFilter = void 0),
            (this.destroyed = !0));
    }
    reset() {
        this.setSpeaking(!1);
    }
    resume() {
        this.context.resume();
    }
    get state() {
        return this.context.state;
    }
    getDelayedStream() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0.2,
            t = this.context;
        if (null == this.stream) throw Error("AudioInput: No MediaStream");
        let n = t.createDelay(e);
        ((n.delayTime.value = e), t.createMediaStreamSource(this.stream).connect(n));
        let i = t.createMediaStreamDestination();
        return (n.connect(i), i.stream);
    }
    get mute() {
        return this._mute;
    }
    set mute(e) {
        ((this._mute = e), this.updateAudioTracks(), this.setSpeaking(!1));
    }
    get echoCancellation() {
        return this._echoCancellation;
    }
    set echoCancellation(e) {
        this._echoCancellation !== e && ((this._echoCancellation = e), null != this.stream && this.enable());
    }
    get noiseSuppression() {
        return this._noiseSuppression;
    }
    set noiseSuppression(e) {
        this._noiseSuppression !== e && ((this._noiseSuppression = e), null != this.stream && this.enable());
    }
    get noiseCancellation() {
        return this._noiseCancellation;
    }
    set noiseCancellation(e) {
        this._noiseCancellation !== e && ((this._noiseCancellation = e), null != this.stream && this.enable());
    }
    get automaticGainControl() {
        return this._automaticGainControl;
    }
    set automaticGainControl(e) {
        this._automaticGainControl !== e && ((this._automaticGainControl = e), null != this.stream && this.enable());
    }
    async enable() {
        (null != this.cleanup && (this.cleanup(), (this.cleanup = void 0)),
            null != this.stream && (H.release(this.stream), (this.stream = void 0)));
        let e = await G(),
            t = {
                echoCancellation: this.echoCancellation,
                noiseSuppression: this.noiseSuppression,
                autoGainControl: this.automaticGainControl,
            };
        e.some((e) => e.id === this.sourceId) && (t.deviceId = { exact: this.sourceId });
        try {
            let e = await H.acquire({ audio: t });
            if (this.destroyed) throw (H.release(e), Error("AudioInput: Already destroyed"));
            if (this._noiseCancellation)
                try {
                    let t = await (i ??
                        (i = (async () => {
                            let { default: e } = await n.e(364920).then(n.t.bind(n, 259047, 23)),
                                t = new e({
                                    params: {
                                        logProcessStats: !1,
                                        useSharedArrayBuffer: !1,
                                        debugLogs: !1,
                                        bufferOverflowMS: 200,
                                        models: {
                                            model8: "https://cdn.discordapp.com/assets/krisp_browser_models/v1.0.11_1/model_8.kw",
                                            model16:
                                                "https://cdn.discordapp.com/assets/krisp_browser_models/v1.0.11_1/model_16.kw",
                                            model32:
                                                "https://cdn.discordapp.com/assets/krisp_browser_models/v1.0.11_1/model_32.kw",
                                        },
                                    },
                                });
                            return (await t.init(), t);
                        })()));
                    ((this._audioFilter = await t.createNoiseFilter(this.context)),
                        this._audioFilter.addEventListener("ready", (e) => {
                            this._audioFilter?.enable();
                        }),
                        this._audioFilter.addEventListener("dispose", (t) => {
                            H.release(e);
                        }));
                    let r = this.context.createMediaStreamSource(e),
                        a = this.context.createMediaStreamDestination();
                    (r.connect(this._audioFilter), this._audioFilter.connect(a), (this.stream = a.stream));
                } catch (t) {
                    (V.error("failure creating krisp node"), V.error(t), (this.stream = e));
                }
            else this.stream = e;
            return (
                this.updateMode(),
                this.updateAudioTracks(),
                this.emit("permission", !0),
                this.emit("stream", this.stream),
                e
            );
        } catch (e) {
            if ("string" != typeof e)
                switch (e.name) {
                    case "PermissionDeniedError":
                    case "NotAllowedError":
                        throw (this.emit("permission", !1), B.xe.PERMISSION_DENIED);
                    case "PermissionDismissedError":
                        throw (this.emit("permission", !1), B.xe.PERMISSION_DISMISSED);
                    case "DevicesNotFoundError":
                    case "NotFoundError":
                        throw B.xe.NO_DEVICES_FOUND;
                    default:
                        throw e.name || "UNKNOWN";
                }
            throw e;
        }
    }
    setSource(e) {
        this.sourceId !== e && ((this.sourceId = e), null != this.stream && this.enable());
    }
    setPTTActive(e) {
        this.mute ||
            (this.speaking !== e &&
                (null != this.pttReleaseDelayTimeout &&
                    (window.clearTimeout(this.pttReleaseDelayTimeout), (this.pttReleaseDelayTimeout = void 0)),
                e
                    ? this.setSpeaking(e)
                    : (this.pttReleaseDelayTimeout = window.setTimeout(() => {
                          (this.setSpeaking(!1), (this.pttReleaseDelayTimeout = void 0));
                      }, this.modeOptions.delay))));
    }
    setMode(e, t) {
        ((this.mode = e), (this.modeOptions = t), null != this.stream && this.enable());
    }
    updateMode() {
        (null != this.cleanup && (this.cleanup(), (this.cleanup = void 0)),
            null != this.stream &&
                this.mode === b.TB.VOICE_ACTIVITY &&
                (this.cleanup = this.setupVoiceActivity(this.modeOptions)));
    }
    setupVoiceActivity(e) {
        let { threshold: t } = e;
        if (null == this.stream) throw Error("stream cannot be null");
        null == t && (t = -40);
        let n = new F(this.context, this.stream, t);
        return (
            (n.onProcess = (e, t) => {
                (this.mute || this.setSpeaking(e), this.emit("voiceactivity", t));
            }),
            () => {
                null != n && (n.stop(), (n = null), this.setSpeaking(!1));
            }
        );
    }
    setSpeaking(e) {
        this.speaking !== e && ((this.speaking = e), this.emit("speaking", e));
    }
    updateAudioTracks() {
        if (null != this.stream) {
            let e = this.stream.getAudioTracks();
            for (let t = 0, n = e.length; t < n; t++) e[t].enabled = !this._mute;
        }
    }
}
var W = n(935172);
n(142703);
var Y = n(989948),
    K = n.n(Y),
    $ = n(151754),
    z = n.n($),
    X = n(201327);
let q = new k();
class Q extends R.EventEmitter {
    stream = new MediaStream();
    sourceId = b.qe;
    sourceGeneration = 0;
    streamId = null;
    destroyed = !1;
    destroy() {
        ((this.destroyed = !0),
            this.sourceGeneration++,
            null != this.stream && (q.release(this.stream), (this.stream = null)),
            null != this.streamId && (0, X.it)(this.streamId));
    }
    getStreamId() {
        return this.streamId;
    }
    async setSource(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (this.sourceId === e) return this.stream;
        this.sourceId = e;
        let n = ++this.sourceGeneration;
        if ((null != this.stream && (q.release(this.stream), (this.stream = null)), e === b.qe))
            return this.setStream(new MediaStream());
        let i = await x();
        if (!this.isCurrentSource(n)) return new MediaStream();
        let r = { width: 1280, ...t };
        i.some((t) => t.id === e) && (r.deviceId = e);
        try {
            let e = await q.acquire({ audio: !1, video: r });
            if (!this.isCurrentSource(n))
                return (q.release(e), this.destroyed || this.emit("permission", !0), new MediaStream());
            return (this.emit("permission", !0), this.setStream(e));
        } catch (e) {
            if (!this.isCurrentSource(n)) return new MediaStream();
            if ("string" != typeof e)
                switch (e.name) {
                    case "PermissionDeniedError":
                    case "NotAllowedError":
                        throw (this.emit("permission", !1), B.xe.PERMISSION_DENIED);
                    case "PermissionDismissedError":
                        throw (this.emit("permission", !1), B.xe.PERMISSION_DISMISSED);
                    case "DevicesNotFoundError":
                    case "NotFoundError":
                        throw B.xe.NO_DEVICES_FOUND;
                    default:
                        throw e.name || "UNKNOWN";
                }
            throw e;
        }
    }
    isCurrentSource(e) {
        return !this.destroyed && e === this.sourceGeneration;
    }
    setStream(e) {
        return (
            null != this.streamId && ((0, X.it)(this.streamId), (this.streamId = null)),
            (this.stream = e),
            (e.onaddtrack = (e) => this.emit("add-video-track", e)),
            e.getVideoTracks().length > 0 && (this.streamId = (0, X.ju)(e)),
            this.emit("stream", e),
            this.emit("video", this.getStreamId()),
            e
        );
    }
}
var J =
    (((r = {}).Stream = "stream"),
    (r.Video = "video"),
    (r.Mute = "mute"),
    (r.VoiceActivity = "voiceactivity"),
    (r.DesktopSourceEnd = "desktopsourceend"),
    (r.Speaking = "speaking"),
    (r.AudioPermission = "audio-permission"),
    (r.VideoPermission = "video-permission"),
    (r.AddVideoTrack = "add-video-track"),
    r);
class Z extends p.A {
    audio;
    video = new Q();
    desktop = null;
    stream;
    constructor(e) {
        (super(),
            (this.audio = new j(e)),
            this.audio.addListener("voiceactivity", this.handleVoiceActivity),
            this.audio.addListener("speaking", this.handleSpeaking),
            this.audio.addListener("stream", this.mergeStreams),
            this.audio.addListener("permission", this.handleAudioPermission),
            this.video.addListener("stream", this.mergeStreams),
            this.video.addListener("permission", this.handleVideoPermission),
            this.video.addListener("add-video-track", (e) => this.emit("add-video-track", e)));
    }
    destroy() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (this.removeAllListeners(), this.destroyStreams(e));
    }
    destroyStreams() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (this.audio.destroy(), this.video.destroy(), e ? this.desktop?.reuse() : this.desktop?.destroy());
    }
    setDesktop(e) {
        (this.destroyStreams(),
            e?.addListener("desktopsourceend", this.handleDesktopSourceEnd),
            e?.addListener("speaking", this.handleSpeaking),
            (this.desktop = e),
            this.mergeStreams());
    }
    reset() {
        (this.audio.reset(), this.desktop?.reset());
    }
    getVideoStream() {
        return null != this.desktop ? this.desktop.stream : this.video.stream;
    }
    getVideoStreamId() {
        return null != this.desktop ? this.desktop.getStreamId() : this.video.getStreamId();
    }
    enableAudioInput() {
        this.audio.enable();
    }
    setAudioMode(e, t) {
        this.audio.setMode(e, t);
    }
    setMute(e) {
        ((this.audio.mute = e), this.emit("mute", e));
    }
    setEchoCancellation(e) {
        this.audio.echoCancellation = e;
    }
    setNoiseSuppression(e) {
        this.audio.noiseSuppression = e;
    }
    setNoiseCancellation(e) {
        this.audio.noiseCancellation = e;
    }
    getNoiseCancellation() {
        return this.audio.noiseCancellation;
    }
    setAutomaticGainControl(e) {
        this.audio.automaticGainControl = e.enabled;
    }
    setPTTActive(e) {
        this.audio.setPTTActive(e);
    }
    setAudioSource(e) {
        this.audio.setSource(e);
    }
    setVideoSource(e) {
        this.video.setSource(e);
    }
    mute() {
        return this.audio.mute;
    }
    resumeAudio() {
        this.audio.resume();
    }
    getAudioState() {
        return this.audio.state;
    }
    hasDesktopSource() {
        return null != this.desktop;
    }
    mergeStreams = () => {
        let e = new MediaStream();
        return (
            null != this.desktop
                ? (this.desktop.stream?.getTracks().forEach((t) => e.addTrack(t)), this.desktop.refreshSpeaking())
                : (this.audio.stream?.getAudioTracks().forEach((t) => e.addTrack(t)),
                  this.video.stream?.getVideoTracks().forEach((t) => e.addTrack(t))),
            (this.stream = e),
            this.emit("stream", e),
            this.emit("video", this.getVideoStreamId()),
            e
        );
    };
    handleVoiceActivity = (e) => {
        this.emit("voiceactivity", e);
    };
    handleDesktopSourceEnd = () => {
        this.emit("desktopsourceend");
    };
    handleSpeaking = (e) => {
        this.emit("speaking", e);
    };
    handleAudioPermission = (e) => {
        this.emit("audio-permission", e);
    };
    handleVideoPermission = (e) => {
        this.emit("video-permission", e);
    };
}
let ee = new T.Vy("Output");
var et = (((a = {}).InteractionRequired = "interactionrequired"), (a.Speaking = "speaking"), (a.Video = "video"), a);
class en extends p.A {
    id;
    _speakingFlags = b.ME.NONE;
    _mute = !1;
    _volume = 100;
    sinkId = null;
    audioElement = null;
    stream = new MediaStream();
    videoStreamId = null;
    levelNode = null;
    streamSourceNode = null;
    audioContext;
    constructor(e, t) {
        (super(), (this.id = e), (this.audioContext = t));
    }
    play() {
        this.audioElement?.play();
    }
    destroy() {
        (this.audioElement?.pause(),
            null != this.videoStreamId && (0, X.it)(this.videoStreamId),
            null != this.streamSourceNode && (this.streamSourceNode.disconnect(), (this.streamSourceNode = null)),
            null != this.levelNode &&
                (this.levelNode.disconnect(), this.levelNode.port.postMessage("close"), (this.levelNode = null)),
            this.setSpeakingFlags(b.ME.NONE),
            this.removeAllListeners());
    }
    addTrack(e) {
        if (this.stream.getTracks().includes(e)) return this.stream.getTracks().length;
        if ((this.stream.addTrack(e), null == this.audioElement)) {
            let e = document.createElement("audio");
            ((e.srcObject = this.stream), this.playAudio(e), (this.audioElement = e), this.updateAudioElement());
        }
        if (null == this.levelNode && this.stream.getAudioTracks().length > 0) {
            this.streamSourceNode = this.audioContext.createMediaStreamSource(this.stream);
            try {
                ((this.levelNode = new AudioWorkletNode(this.audioContext, "level-processor")),
                    (this.levelNode.port.onmessage = (e) => {
                        this.emit("speaking", e.data);
                    }),
                    null != this.streamSourceNode && this.streamSourceNode.connect(this.levelNode));
            } catch (e) {
                ee.warn(`Output#Failed to setup speaking indicator: ${e}`);
            }
        }
        return (
            "video" === e.kind &&
                (null != this.videoStreamId && (0, X.it)(this.videoStreamId),
                this.stream.getVideoTracks().forEach((t) => {
                    e !== t && ((t.discordIsTearingDown = !0), this.stream.removeTrack(t));
                }),
                (this.videoStreamId = (0, X.ju)(this.stream)),
                this.emit("video", this.videoStreamId)),
            "audio" === e.kind &&
                this.stream.getAudioTracks().forEach((t) => {
                    e !== t && ((t.discordIsTearingDown = !0), this.stream.removeTrack(t));
                }),
            this.stream.getTracks().length
        );
    }
    removeTrack(e) {
        return (
            this.stream.removeTrack(e),
            "video" === e.kind &&
                (null != this.videoStreamId && (0, X.it)(this.videoStreamId), this.emit("video", null)),
            this.stream.getTracks().length
        );
    }
    setSinkId(e) {
        ((this.sinkId = e), this.updateAudioElement());
    }
    get mute() {
        return this._mute;
    }
    set mute(e) {
        ((this._mute = e || !1), this.updateAudioElement());
    }
    get priority() {
        return (this._speakingFlags & b.ME.PRIORITY) === b.ME.PRIORITY;
    }
    get volume() {
        return this._volume;
    }
    set volume(e) {
        ((this._volume = Math.max(0, Math.min(Math.round(e), 100))), this.updateAudioElement());
    }
    get speakingFlags() {
        return this._speakingFlags;
    }
    setSpeakingFlags(e) {
        this._speakingFlags !== e && ((this._speakingFlags = e), this.updateAudioElement());
    }
    async playAudio(e) {
        try {
            await e.play();
        } catch {
            this.emit("interactionrequired", !0);
        }
    }
    updateAudioElement() {
        let e = this.audioElement;
        if (null != e) {
            ((e.muted = this._mute), (e.volume = this._volume / 100));
            let t = this.sinkId;
            null != t && v && e.setSinkId(t);
        }
    }
}
class ei {
    inboundVideoBitrate = {};
    inboundDecodeFps = {};
    outboundVideoBitrate = {};
    outboundEncodeFps = {};
    update(e) {
        for (let t in e.rtp.inbound)
            for (let n of e.rtp.inbound[t])
                if ("video" === n.type) {
                    let e = this.getInboundBytesRecevierCalculator(n),
                        t = this.getInboundFrameDecodeRateCalculator(n);
                    ((n.bitrate = e.calculate(n)), (n.frameRateDecode = t.calculate(n)));
                }
        for (let t of e.rtp.outbound)
            if ("video" === t.type) {
                let e = this.getOutboundBytesSentCalculator(t),
                    n = this.getOutboundEncodeRateCalculator(t);
                ((t.bitrate = e.calculate(t)), (t.frameRateEncode = n.calculate(t)));
            }
    }
    static getCalculatorOrCreate(e, t, n, i) {
        let r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
            a = e[t.ssrc];
        return (null == a && ((a = new es(n, i, r)), (e[t.ssrc] = a)), a);
    }
    getInboundBytesRecevierCalculator(e) {
        return ei.getCalculatorOrCreate(this.inboundVideoBitrate, e, "bytesReceived", "timestamp", 3);
    }
    getInboundFrameDecodeRateCalculator(e) {
        return ei.getCalculatorOrCreate(this.inboundDecodeFps, e, "framesDecoded", "timestamp", 5);
    }
    getOutboundBytesSentCalculator(e) {
        return ei.getCalculatorOrCreate(this.outboundVideoBitrate, e, "bytesSent", "timestamp", 3);
    }
    getOutboundEncodeRateCalculator(e) {
        return ei.getCalculatorOrCreate(this.outboundEncodeFps, e, "framesEncoded", "timestamp", 5);
    }
}
var er =
    (((s = er || {})[(s.NONE = 0)] = "NONE"),
    (s[(s.MILLISECONDS_FROM_SECONDS = 1)] = "MILLISECONDS_FROM_SECONDS"),
    (s[(s.BYTES_TO_BITS = 2)] = "BYTES_TO_BITS"),
    (s[(s.ROUND = 4)] = "ROUND"),
    s);
let ea = {
    0: { multiplier: 1 },
    1: { postfix: "_in_ms", multiplier: 1e3 },
    2: { bitrate: !0, postfix: "", multiplier: 8 },
};
class es {
    accumulativeMetricKey;
    samplesMetricKey;
    previous;
    multiplier = 1;
    round = !1;
    constructor(e, t, n = 0) {
        for (let i in ((this.accumulativeMetricKey = e), (this.samplesMetricKey = t), er)) {
            let e = Number(i);
            !isNaN(e) && (n & e) != 0 && i in ea && (this.multiplier *= ea[i]?.multiplier ?? 1);
        }
        this.round = (4 & n) != 0;
    }
    calculate(e) {
        let t = this.previous;
        if (((this.previous = e), null == t)) return;
        let n = e.timestamp - t.timestamp;
        if (n <= 0 || "number" != typeof n) return;
        let i = t[this.accumulativeMetricKey],
            r = e[this.accumulativeMetricKey];
        if ("number" != typeof i || "number" != typeof r) return;
        let a = t[this.samplesMetricKey],
            s = e[this.samplesMetricKey];
        if ("number" != typeof a || "number" != typeof s) return;
        let l = ((r - i) / (s - a)) * this.multiplier;
        return this.round ? Math.round(l) : l;
    }
}
var el = n(752163);
function eo(e) {
    return { id: e.payloadType, name: e.mimeType.split("/").slice(1)[0] };
}
class ed {
    jitterStatsMap = new Map();
}
var eu = n(396574),
    ec =
        (((l = {})[(l.AUDIO_BITRATE = 0)] = "AUDIO_BITRATE"),
        (l[(l.VIDEO_RESOLUTION_SCALE = 1)] = "VIDEO_RESOLUTION_SCALE"),
        (l[(l.VIDEO_BITRATE = 2)] = "VIDEO_BITRATE"),
        (l[(l.VIDEO_FRAMERATE = 3)] = "VIDEO_FRAMERATE"),
        l);
class e_ extends S.A {
    input;
    silenced = !1;
    interacted = !1;
    outputVolume = 100;
    sinkId = b.dx;
    lastPingTime = 0;
    outputs = {};
    webrtcStats = new ei();
    silenceThreshold = -100;
    transformStatsState = new ed();
    canHavePriority = new Set();
    prioritySpeakers = new Set();
    audioContext;
    constructor(e) {
        (super(e.context, e.userId),
            (this.input = new Z(e.audioContext)),
            e.audioContext.addEventListener("statechange", this.handleAudioContextStateChange),
            (this.audioContext = e.audioContext),
            this.input.on(J.AudioPermission, this.handleAudioPermission),
            this.input.on(J.VideoPermission, this.handleVideoPermission),
            this.input.on(J.Video, this.handleVideo),
            this.input.on(J.Mute, (e) => this.emit(W.y.Mute, e)),
            this.input.on(J.Stream, this.handleStream),
            this.input.on(J.DesktopSourceEnd, this.handleDesktopSourceEnd),
            this.input.on(J.Speaking, this.handleInputSpeaking),
            this.input.on(J.AddVideoTrack, this.handleAddVideoTrack),
            this.input.on(J.Video, this.handleAddVideoTrack),
            this.on("newListener", this.handleNewListener),
            this.initializeStreamParameters(e.streamParameters));
    }
    interact() {
        for (let e of ((this.interacted = !0), Object.keys(this.outputs))) this.outputs[e].play();
        this.input.resumeAudio();
    }
    destroy() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        for (let e of (super.destroy(), Object.keys(this.outputs))) this.destroyOutput(e);
        this.input.destroy(e);
    }
    async getStats() {
        if (!eu.fA) return null;
        let e = await this.getRawStats(),
            t = null !== this.input.getVideoStreamId();
        return (function (e, t, n, i, r, a) {
            let s = {},
                l = {},
                o = [],
                d = [];
            for (let t of e.values())
                switch (t.type) {
                    case "candidate-pair":
                        s[t.id] = t;
                        break;
                    case "codec":
                        l[t.id] = t;
                        break;
                    case "inbound-rtp":
                        o.push(t);
                        break;
                    case "outbound-rtp":
                        d.push(t);
                }
            let u = Object.values(s).find((e) => "succeeded" === e.state);
            if (void 0 === u) return null;
            let c = [];
            for (let e of d) {
                let t = l[e.codecId];
                if (null == t) continue;
                let i = {
                    type: e.kind,
                    ssrc: e.ssrc,
                    timestamp: e.timestamp,
                    sinkWant: (0, el.D)(n, e.ssrc, "video" === e.kind),
                    sinkWantAsInt: (0, el.q)(n, e.ssrc),
                    codec: eo(t),
                    bytesSent: e.bytesSent,
                    packetsSent: e.packetsSent,
                    bitrateTarget: e.targetBitrate,
                };
                if ("audio" === e.kind)
                    c.push({
                        ...i,
                        type: "audio",
                        retransmittedPacketsSent: e.retransmittedPacketsSent,
                        retransmittedBytesSent: e.retransmittedBytesSent,
                        nackCount: e.nackCount,
                    });
                else if ("video" === e.kind && r) {
                    var _;
                    let t = null !== e.frameWidth ? { width: e.frameWidth, height: e.frameHeight } : void 0;
                    c.push({
                        ...i,
                        framesEncoded: e.framesEncoded,
                        keyFramesEncoded: e.keyFramesEncoded,
                        firCount: e.firCount,
                        nackCount: e.nackCount,
                        pliCount: e.pliCount,
                        qpSum: e.qpSum,
                        averageEncodeTime:
                            null == e.framesEncoded || null === (_ = e.totalEncodeTime) || 0 === _
                                ? void 0
                                : ((1e3 * e.totalEncodeTime) / e.framesEncoded).toFixed(1),
                        resolution: t,
                        framesSent: e.framesSent,
                        frameRateInput: e.framesPerSecond,
                        encoderImplementationName: e.encoderImplementation,
                        powerEfficientEncoder: e.powerEfficientEncoder,
                        qualityLimitationReason: e.qualityLimitationReason,
                        totalEncodeTime: e.totalEncodeTime,
                        type: "video",
                    });
                }
            }
            let E = {},
                f = new Map();
            for (let e of o) {
                let r = l[e.codecId];
                if (null == r) continue;
                let s = t(e.ssrc);
                if (null == s) continue;
                let o = {
                    type: e.kind,
                    ssrc: e.ssrc,
                    timestamp: e.timestamp,
                    sinkWant: (0, el.D)(n, e.ssrc, "video" === e.kind),
                    sinkWantAsInt: (0, el.q)(n, e.ssrc),
                    sinkWantLocal: (0, el.D)(i, e.ssrc, "video" === e.kind),
                    sinkWantLocalAsInt: (0, el.q)(i, e.ssrc),
                    codec: eo(r),
                    bytesReceived: e.bytesReceived,
                    packetsReceived: e.packetsReceived,
                    packetsLost: e.packetsLost,
                    nackCount: e.nackCount,
                };
                if ("audio" === e.kind) {
                    let t = null,
                        n = null,
                        i = a.jitterStatsMap.get(e.ssrc) ?? {
                            lastJitterBufferDelay: 0,
                            lastJitterBufferTargetDelay: 0,
                            lastJitterBufferEmittedCount: 0,
                            lastJitterBuffer: 0,
                            lastJitterBufferTarget: 0,
                        };
                    if (
                        void 0 !== e.jitterBufferEmittedCount &&
                        i.lastJitterBufferEmittedCount !== e.jitterBufferEmittedCount
                    ) {
                        e.jitterBufferEmittedCount < i.lastJitterBufferEmittedCount &&
                            ((i.lastJitterBufferDelay = 0),
                            (i.lastJitterBufferTargetDelay = 0),
                            (i.lastJitterBufferEmittedCount = 0));
                        let r = e.jitterBufferEmittedCount - i.lastJitterBufferEmittedCount;
                        (void 0 !== e.jitterBufferDelay &&
                            ((t = Math.round((1e3 * (e.jitterBufferDelay - i.lastJitterBufferDelay)) / r)),
                            (i.lastJitterBuffer = t),
                            (i.lastJitterBufferDelay = e.jitterBufferDelay)),
                            void 0 !== e.jitterBufferTargetDelay &&
                                ((n = Math.round(
                                    (1e3 * (e.jitterBufferTargetDelay - i.lastJitterBufferTargetDelay)) / r,
                                )),
                                (i.lastJitterBufferTarget = n),
                                (i.lastJitterBufferTargetDelay = e.jitterBufferTargetDelay)),
                            (i.lastJitterBufferEmittedCount = e.jitterBufferEmittedCount));
                    }
                    (f.set(e.ssrc, i),
                        null == E[s] && (E[s] = []),
                        E[s].push({
                            ...o,
                            audioLevel: e.audioLevel,
                            jitter: 1e3 * e.jitter,
                            jitterBuffer: t ?? i.lastJitterBuffer,
                            jitterBufferPreferred: n ?? i.lastJitterBufferTarget,
                            audioJitterBufferSamples: null != t ? [t] : [],
                            audioJitterTargetSamples: null != n ? [n] : [],
                        }));
                } else if ("video" === e.kind) {
                    null == E[s] && (E[s] = []);
                    let t = null !== e.frameWidth ? { width: e.frameWidth, height: e.frameHeight } : void 0;
                    E[s].push({
                        ...o,
                        resolution: t,
                        framesDecoded: e.framesDecoded,
                        keyFramesDecoded: e.keyFramesDecoded,
                        framesDropped: e.framesDropped,
                        framesReceived: e.framesReceived,
                        frameRateDecode: e.framesPerSecond,
                        averageDecodeTime:
                            null == e.framesDecoded || null == e.totalDecodeTime
                                ? void 0
                                : ((1e3 * e.totalDecodeTime) / e.framesDecoded).toFixed(1),
                        totalDecodeTime: null != e.totalDecodeTime ? 1e3 * e.totalDecodeTime : void 0,
                        firCount: e.firCount,
                        pliCount: e.pliCount,
                        freezeCount: e.freezeCount,
                        pauseCount: e.pauseCount,
                        totalFreezesDuration: 1e3 * (e.totalFreezesDuration ?? 0),
                        totalPausesDuration: 1e3 * (e.totalPausesDuration ?? 0),
                        totalFramesDuration: 1e3 * (e.totalInterFrameDelay ?? 0),
                        sumOfSquaredFramesDurations: e.totalSquaredInterFrameDelay,
                        qpSum: e.qpSum,
                        decoderImplementationName: e.decoderImplementation ?? "WebRTC",
                        powerEfficientDecoder: e.powerEfficientDecoder,
                    });
                }
            }
            a.jitterStatsMap = f;
            let A =
                    "firefox" === (platform.name ?? "unknown").toLowerCase() &&
                    142 === parseInt(platform.version ?? "", 10),
                h = (u.currentRoundTripTime ?? 0) * (A ? 1 : 1e3);
            return {
                transport: {
                    availableOutgoingBitrate: u.availableOutgoingBitrate ?? 0,
                    bytesReceived: u.bytesReceived,
                    bytesSent: u.bytesSent,
                    ping: h,
                },
                rtp: { inbound: E, outbound: c },
            };
        })(e, this.getUserIdBySsrc, this.remoteVideoSinkWants, this.localVideoSinkWants, t, this.transformStatsState);
    }
    setEchoCancellation = (e) => this.input.setEchoCancellation(e);
    setNoiseSuppression = (e) => this.input.setNoiseSuppression(e);
    setNoiseCancellation = (e) => this.input.setNoiseCancellation(e);
    getNoiseCancellation = () => this.input.getNoiseCancellation();
    setAutomaticGainControl = (e) => this.input.setAutomaticGainControl(e);
    setAudioSource = (e) => this.input.setAudioSource(e);
    setVideoSource = (e) => this.input.setVideoSource(e);
    setDesktopInput = (e) => {
        if (null != e) {
            let t = e.stream.getVideoTracks()[0].getConstraints(),
                n = {
                    width: "number" == typeof t.width ? t.width : (t.width?.ideal ?? t.width?.max),
                    height: "number" == typeof t.height ? t.height : (t.height?.ideal ?? t.height?.max),
                },
                i = (n?.height ?? 0) > 720 ? b.oL : b.lo;
            this.videoQualityManager.setGoliveQuality({ encode: n, capture: n, bitrateMax: i });
        }
        this.input.setDesktop(e);
    };
    setForceAudioInput = (() => {
        var e = this;
        return function (t) {
            return (
                arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
                arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                e.input.setPTTActive(t)
            );
        };
    })();
    setSelfMute = (e) => {
        ((this.selfMute = e), this.input.setMute(e), this.emit(W.y.Mute, e));
    };
    setNoiseCancellationDuringProcessing(e) {}
    setSkipNoiseCancellationIfMuted(e) {}
    setEchoReferenceMode(e) {}
    getSelfMute() {
        return this.selfMute;
    }
    setInputMode(e, t) {
        this.input.setAudioMode(e, { delay: t.pttReleaseDelay, threshold: t.vadThreshold });
    }
    setSelfDeaf(e) {
        for (let t of ((this.selfDeaf = e), Object.keys(this.outputs))) this.outputs[t].mute = e || this.localMutes[t];
        this.emit(W.y.Deafen, e);
    }
    getSelfDeaf() {
        return this.selfDeaf;
    }
    setLocalMute(e, t) {
        ((this.localMutes[e] = t),
            null != this.outputs[e] && (this.outputs[e].mute = this.selfDeaf || t),
            this.emit(W.y.LocalMute, e, t));
    }
    fastUdpReconnect() {}
    setUdpEndpoint() {}
    getNumFastUdpReconnects() {
        return null;
    }
    wasRemoteDisconnected() {}
    setRemoteVideoSinkWants(e) {
        ((this.remoteVideoSinkWants = e), this.updateVideoQuality(b.nJ));
    }
    setLocalVideoSinkWants(e) {
        this.localVideoSinkWants = e;
    }
    setAvSyncEnabled(e, t) {}
    updateVideoQualityCore(e, t) {
        let n;
        if (!this.videoSupported) return;
        let i = this.input.getVideoStream();
        if (null == i) return;
        if (
            null != t.capture &&
            null != t.capture.width &&
            null != t.capture.height &&
            null != e.remoteSinkWantsPixelCount &&
            0 !== e.remoteSinkWantsPixelCount &&
            0 !== t.capture.height
        ) {
            let i = t.capture.width / t.capture.height,
                r = Math.sqrt(e.remoteSinkWantsPixelCount * i),
                a = t.capture.width / r;
            n = a < 1 ? void 0 : a;
        }
        (this.logger.verbose(
            `BaseWebRTCConnection.updateVideoQuality: resolutionScaleFactor: ${n}, encodingVideoWidth: ${e.encodingVideoWidth}, remoteSinkWantsMaxFramerate: ${e.remoteSinkWantsMaxFramerate}, encodingVideoMaxBitRate: ${e.encodingVideoMaxBitRate}, localWant: ${this.getLocalWant()}`,
        ),
            this.setVideoEncoderParameters([
                { parameter: 1, value: n },
                { parameter: 2, value: e.encodingVideoMaxBitRate },
                { parameter: 3, value: e.remoteSinkWantsMaxFramerate },
            ]));
        let r = e.encodingVideoWidth,
            a = e.encodingVideoHeight;
        if (null != r && null != a)
            for (let e of i.getTracks()) {
                let t = e.getConstraints(),
                    n = t.width?.max,
                    i = t.height?.max;
                (n !== r || i !== a) &&
                    (this.logger.info(`BaseWebRTCConnection.updateVideoQuality: old: ${n} x ${i}, new: ${r} x ${a}`),
                    (t.width = { max: r }),
                    (t.height = { max: a }),
                    e.applyConstraints(t));
            }
    }
    handleAddVideoTrack = () => {
        this.updateVideoQuality();
    };
    handleAudioPermission = (e) => this.emit(W.y.AudioPermission, e);
    handleVideoPermission = (e) => this.emit(W.y.VideoPermission, e);
    handleVideo = (e) =>
        this.emit(
            W.y.Video,
            this.userId,
            e,
            this.audioSSRC,
            this.videoStreamParameters[0].ssrc,
            this.videoStreamParameters[0].rtxSsrc ?? 0,
            this.videoStreamParameters,
        );
    handleDesktopSourceEnd = () => this.emit(W.y.DesktopSourceEnd);
    handleStream = (e) => this.setStream(e);
    handleVoiceActivity = (e) => {
        let t = e <= this.silenceThreshold;
        this.silenced === t || this.input.mute() || ((this.silenced = t), this.emit(W.y.Silence, t));
    };
    handleNewListener = (e) => {
        switch (e) {
            case W.y.Video:
                this.videoReady && setImmediate(() => this.handleVideo(this.input.getVideoStreamId()));
                break;
            case W.y.ConnectionStateChange:
                this.emit(e, this.connectionState);
                break;
            case W.y.InteractionRequired:
                this.interacted || "suspended" !== this.input.getAudioState() || setImmediate(() => this.emit(e, !0));
        }
    };
    handleInputSpeaking = (e) => {
        this.emit(W.y.Speaking, this.userId, e ? b.ME.VOICE : b.ME.NONE, this.audioSSRC);
    };
    handleAudioContextStateChange = () => {
        this.interacted ||
            "running" !== this.input.getAudioState() ||
            (this.interact(), this.emit(W.y.InteractionRequired, !1));
    };
    setCanHavePriority(e, t) {
        let n = this.canHavePriority.size;
        (t ? this.canHavePriority.add(e) : this.canHavePriority.delete(e),
            this.canHavePriority.size !== n && this.recalculatePrioritySpeakers());
    }
    setSpeakingFlags(e, t) {
        null != t && t !== b.ME.NONE ? (this.localSpeakingFlags[e] = t) : delete this.localSpeakingFlags[e];
        let n = this.outputs[e];
        null != n && n.setSpeakingFlags(t);
        let i = this.wantsPriority.size,
            r = b.ME.VOICE | b.ME.PRIORITY;
        ((t & r) === r ? this.wantsPriority.add(e) : this.wantsPriority.delete(e),
            this.wantsPriority.size !== i && this.recalculatePrioritySpeakers());
    }
    clearAllSpeaking() {
        for (let e in this.localSpeakingFlags)
            (delete this.localSpeakingFlags[e], null != this.outputs[e] && this.outputs[e].setSpeakingFlags(b.ME.NONE));
    }
    setOutputVolume(e) {
        for (let t of ((this.outputVolume = e), Object.keys(this.outputs)))
            this.outputs[t].volume = this.computeLocalVolume(t);
    }
    setSinkId(e) {
        for (let t of ((this.sinkId = e), Object.keys(this.outputs))) this.outputs[t].setSinkId(e);
    }
    setStreamParameters(e) {
        return new Promise((t, n) => {
            for (let t of this.videoStreamParameters) {
                let i = e.findIndex((e) => e.rid === t.rid);
                if (-1 === i) return void n(Error("Invalid rid"));
                z()(this.videoStreamParameters[i], e[i]) || (this.videoStreamParameters[i] = { ...e[i] });
            }
            t();
        });
    }
    recalculatePrioritySpeakers() {
        ((this.prioritySpeakers = new Set(Array.from(this.wantsPriority).filter((e) => this.canHavePriority.has(e)))),
            K()(this.outputs, (e, t) => {
                e.volume = this.computeLocalVolume(t);
            }));
    }
    setBitRate(e) {
        this.voiceBitrate = e;
    }
    setLocalVolume(e, t) {
        ((this.localVolumes[e] = t), null != this.outputs[e] && (this.outputs[e].volume = this.computeLocalVolume(e)));
    }
    getLocalVolume(e) {
        let t = this.localVolumes[e];
        return (null == t && (t = this.context === b.x.DEFAULT ? 100 : 18), null != t ? t : 100);
    }
    computeLocalVolume(e) {
        let t = (this.outputVolume * this.getLocalVolume(e)) / 100;
        return this.prioritySpeakers.size > 0 && !this.prioritySpeakers.has(e) ? 0.1 * t : t;
    }
    hasDesktopSource() {
        return this.input?.hasDesktopSource();
    }
    createOutput(e, t) {
        if (t.discordIsTearingDown)
            return void this.logger.info(`BaseWebRTCConnection.createOutput: ignoring track being torn down: ${t.id}`);
        let n = this.outputs[e];
        (null == n &&
            (((n = new en(e, this.audioContext)).mute = this.selfDeaf || this.localMutes[e]),
            (n.volume = this.computeLocalVolume(e)),
            n.on(et.Speaking, (t) => this.emit(W.y.Speaking, e, t, this.audioSSRC)),
            n.on(et.Video, (t) =>
                this.emit(
                    W.y.Video,
                    e,
                    t,
                    this.audioSSRC,
                    this.videoStreamParameters[0].ssrc,
                    this.videoStreamParameters[0].rtxSsrc ?? 0,
                    this.videoStreamParameters,
                ),
            ),
            n.on(et.InteractionRequired, (e) => this.emit(W.y.InteractionRequired, e)),
            n.setSpeakingFlags(this.localSpeakingFlags[e] ?? b.ME.NONE),
            n.setSinkId(this.sinkId),
            (this.outputs[e] = n)),
            n.addTrack(t));
    }
    destroyOutput(e, t) {
        let n = this.outputs[e];
        null != n && (null == t || 0 === n.removeTrack(t)) && (n.destroy(), delete this.outputs[e]);
    }
    handleStats = (e) => {
        this.connectionState === b.$I.DISCONNECTED
            ? this.off(W.y.Stats, this.handleStats)
            : null != e &&
              (this.webrtcStats.update(e),
              (this.stats = e),
              Date.now() - this.lastPingTime >= 5e3 &&
                  (this.emit(W.y.Ping, e.transport.ping), (this.lastPingTime = Date.now())));
    };
    setSilenceThreshold(e) {
        this.silenceThreshold = e;
    }
    setLocalPan(e, t, n) {}
    setUserPosition(e, t) {}
    setQoS(e) {}
    setSoundshareDiscardRearChannels(e) {}
    isAttenuating() {
        return !1;
    }
    setAttenuation(e, t, n) {}
    setEncryption(e, t) {}
    setMinimumJitterBufferLevel(e) {}
    setPostponeDecodeLevel(e) {}
    setReconnectInterval(e) {}
    setKeyframeInterval(e) {}
    startSamplesLocalPlayback(e, t, n, i) {}
    stopSamplesLocalPlayback(e) {}
    stopAllSamplesLocalPlayback() {}
    setVideoQualityMeasurement(e) {}
    setVideoEncoderExperiments(e) {}
    setVideoEncoderLatencyProfile(e) {}
    setSingleCpuCopy(e) {}
    setAvx512EntropyHistogram(e) {}
    setAudioLatencyMeasurement(e) {}
    setAudioVideoOverridesTransport(e) {}
    setBandwidthEstimationExperiments(e) {}
    prepareSecureFramesTransition(e, t, n) {}
    prepareSecureFramesEpoch(e, t, n) {}
    executeSecureFramesTransition(e, t) {
        t?.("ignored");
    }
    getMLSKeyPackage(e) {}
    updateMLSExternalSender(e) {}
    processMLSProposals(e, t) {}
    prepareMLSCommitTransition(e, t, n) {}
    processMLSWelcome(e, t, n) {}
}
n(775443);
var eE = n(196075),
    ef = n.n(eE),
    eA = n(842709),
    eh = n.n(eA),
    eI = n(316179);
let ep = new T.Vy("SDP");
var em =
    (((o = {}).SENDRECV = "sendrecv"),
    (o.SENDONLY = "sendonly"),
    (o.RECVONLY = "recvonly"),
    (o.INACTIVE = "inactive"),
    o);
let eg = "UDP/TLS/RTP/SAVPF";
function eT(e) {
    switch (e) {
        case "recvonly":
            return "sendonly";
        case "sendonly":
            return "recvonly";
        case "sendrecv":
            return "sendrecv";
        default:
            return "inactive";
    }
}
function eS(e, t, n) {
    let i = `${e}-${t}`,
        r = `${n}${i}`;
    return [
        { attribute: "cname", id: t, value: i },
        { attribute: "msid", id: t, value: `${i} ${r}` },
        { attribute: "mslabel", id: t, value: i },
        { attribute: "label", id: t, value: r },
    ];
}
function eN(e) {
    return eI.M9({
        version: 0,
        timing: { start: 0, stop: 0 },
        origin: {
            address: "127.0.0.1",
            ipVer: 4,
            netType: "IN",
            sessionId: "1420070400000",
            sessionVersion: 0,
            username: "-",
        },
        name: "-",
        msidSemantic: { semantic: "WMS", token: "*" },
        groups: [
            {
                type: "BUNDLE",
                mids: e
                    .filter((e) => null != e.mid)
                    .map((e) => e.mid)
                    .join(" "),
            },
        ],
        media: e,
    });
}
function eC(e) {
    let {
        mid: t,
        type: n,
        setup: i,
        direction: r,
        baseSDP: a,
        codec: s,
        payload: l,
        bitrate: o,
        ssrcs: d,
        extensions: u,
        rtxPayload: c,
        dtx: _,
        stereo: E,
        enableAudioNack: A,
    } = e;
    if ("inactive" === r && !eu.PF)
        return {
            connection: { ip: "0.0.0.0", version: 4 },
            direction: "inactive",
            fmtp: [],
            payloads: l,
            port: 0,
            protocol: eg,
            rtp: [{ codec: "NULL", payload: l, rate: 0 }],
            mid: void 0,
            type: n,
        };
    let {
        media: [h],
    } = eI.qg(a);
    if (
        ((h.type = n),
        (h.protocol = eg),
        (h.payloads = l),
        (h.setup = i),
        (h.mid = t),
        (h.rtcpMux = "rtcp-mux"),
        (h.direction = r),
        (h.ssrcs = d),
        d.length > 0 &&
            (null != c &&
                ((h.ssrcGroups = ef()(d, 4).map((e) => {
                    let t = e[0].id;
                    return { semantics: "FID", ssrcs: `${t} ${t + 1}` };
                })),
                (h.ssrcs = ef()(d, 4)
                    .map((e) => {
                        let t = e.map((e) => ((e = { ...e }), (e.id += 1), e));
                        return [...e, ...t];
                    })
                    .flat())),
            eu.PF || "Firefox" === f().name))
    ) {
        let e = d.find((e) => "msid" === e.attribute);
        if (null == e) throw Error("msid missing");
        ((h.msid = e.value), (h.ssrcs = h.ssrcs.filter((e) => "cname" === e.attribute)));
    }
    switch (n) {
        case "audio":
            ("Firefox" === f().name
                ? (h.ext = u.filter((e) => "urn:ietf:params:rtp-hdrext:ssrc-audio-level" === e.uri))
                : ((h.ext = u.filter(
                      (e) =>
                          "urn:ietf:params:rtp-hdrext:ssrc-audio-level" === e.uri ||
                          "http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01" === e.uri,
                  )),
                  (h.rtcpFb = [{ type: "transport-cc", payload: l }]),
                  !0 === A && h.rtcpFb?.push({ type: "nack", payload: l })),
                h.rtp.push({ codec: s, encoding: 2, payload: l, rate: 48e3 }),
                s === b.UK.OPUS &&
                    h.fmtp.push({
                        config: `minptime=10;useinbandfec=1;usedtx=${!1 === _ ? "0" : "1"}${E ? ";stereo=1;sprop-stereo=1" : ""}`,
                        payload: l,
                    }),
                (h.maxptime = 60));
            break;
        case "video":
            ((h.ext = u.filter(
                (e) =>
                    "urn:ietf:params:rtp-hdrext:toffset" === e.uri ||
                    "http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time" === e.uri ||
                    "urn:3gpp:video-orientation" === e.uri ||
                    "http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01" === e.uri ||
                    "http://www.webrtc.org/experiments/rtp-hdrext/playout-delay" === e.uri,
            )),
                h.rtp.push({ codec: s, payload: l, rate: 9e4 }));
            let I = `x-google-max-bitrate=${o}`;
            (s === b.UK.H264
                ? (I += ";level-asymmetry-allowed=1;packetization-mode=1;profile-level-id=42e01f")
                : s === b.UK.H265 && (I += ";level-id=180;profile-id=1;tier-flag=0;tx-mode=SRST"),
                h.fmtp.push({ config: I, payload: l }),
                (h.rtcpFb = [
                    { type: "ccm", subtype: "fir", payload: l },
                    { type: "nack", payload: l },
                    { type: "nack", subtype: "pli", payload: l },
                    { type: "goog-remb", payload: l },
                    { type: "transport-cc", payload: l },
                ]),
                null != c &&
                    (h.rtp.push({ codec: "rtx", payload: c, rate: 9e4 }),
                    h.fmtp.push({ config: `apt=${l}`, payload: c }),
                    (h.payloads = `${h.payloads} ${c}`)));
    }
    return h;
}
function eO(e, t, n, i, r) {
    let a = e.find((e) => e.codec === i);
    if (null == a) return null;
    let s = t.find((e) => RegExp(`^apt=${a.payload}`).test(e.config)),
        l = null;
    if (null != s) {
        let t = e.find((e) => e.codec === b.UK.RTX && e.payload === s.payload);
        null != t && (l = t.payload);
    }
    return { type: n, name: i, priority: r + 1, payloadType: a.payload, rtxPayloadType: l };
}
function eR(e) {
    let t = eI.qg(e).media.reduce(
        (e, t) => {
            let n,
                { type: i, rtp: r, ssrcs: a, fmtp: s, direction: l, mid: o } = t;
            switch ((e.outboundStreams.push({ type: i, direction: l, mid: o }), i)) {
                case "audio":
                    ([b.UK.OPUS].forEach((t, n) => {
                        let a = eO(r, s, i, t, n);
                        null != a && e.codecs.push(a);
                    }),
                        "sendrecv" === l &&
                            null != (n = a?.find((e) => "cname" === e.attribute)) &&
                            (e.audioSSRC = n.id));
                    break;
                case "video":
                    ([b.UK.H264, b.UK.VP8].forEach((t, n) => {
                        let a = eO(r, s, i, t, n);
                        null != a && e.codecs.push(a);
                    }),
                        "sendrecv" === l &&
                            (null != (n = a?.find((e) => "cname" === e.attribute)) && (e.videoSSRC = n.id),
                            null != (n = a?.findLast((e) => "cname" === e.attribute)) &&
                                (n.id === e.videoSSRC && ep.warn("Unable to find a unique rtx SSRC!"),
                                (e.rtxSSRC = n.id))));
            }
            return e;
        },
        { outboundStreams: [], codecs: [], audioSSRC: 0, videoSSRC: 0, rtxSSRC: 0 },
    );
    return ((t.codecs = eh()(t.codecs, z())), t);
}
function ey(e) {
    let { codecs: t } = eR(e),
        n = t.find((e) => e.name === b.UK.VP8),
        i = RegExp(`^a=ice|a=extmap|a=fingerprint|opus|VP8|${n?.rtxPayloadType ?? 0} rtx`, "i");
    return { sdp: [...new Set(e.split(/\r\n/).filter((e) => i.test(e)))].join("\n"), codecs: t };
}
function eL(e) {
    if (!e.includes("a=fingerprint")) return (ep.error("Remote SDP does not include fingerprint!"), !1);
    if (!e.includes("a=ice-ufrag")) return (ep.error("Remote SDP does not include ICE user name!"), !1);
    if (!e.includes("a=ice-pwd")) return (ep.error("Remote SDP does not include ICE password!"), !1);
    if (!e.includes("a=candidate")) return (ep.error("Remote SDP does not include ICE candidate!"), !1);
    if (!e.includes("c=")) return (ep.error("Remote SDP does not include c-line!"), !1);
    let t = e
        .split("\n")
        .filter((e) => e.startsWith("c="))
        .join()
        .trim();
    return !(t.split(" ").length < 3) || (ep.error(`Incorrect c-line: ${t}`), !1);
}
function eb(e) {
    return [...new Set(e.split(/\r\n/).filter((e) => e.startsWith("a=extmap:")))].map((e) => {
        let t = e.split(" ");
        return { value: parseInt(t[0].split("/")[0].substr(9), 10), uri: t[1] };
    });
}
class eD extends R.EventEmitter {
    audioCodec = null;
    audioPayloadType = null;
    videoCodec = null;
    videoPayloadType = null;
    rtxPayloadType = null;
    direction = null;
    outboundStreams = [];
    extensions = [];
    streams = [];
    activeAudioSSRCs = {};
    activeVideoSSRCs = {};
    _sdp = null;
    connected = !1;
    negotiating = !1;
    _negotiationNeeded = !1;
    addStream(e, t, n) {
        let i = !1;
        (this.streams.some((e) => e.ssrc === t) || this.streams.push({ ssrc: t, cname: e, type: "audio" }),
            this.activeAudioSSRCs[e] !== t &&
                ((this.activeAudioSSRCs = { ...this.activeAudioSSRCs, [e]: t }), (i = !0)),
            null != n &&
                (n > 0
                    ? (this.streams.some((e) => e.ssrc === n) ||
                          this.streams.push({ ssrc: n, cname: e, type: "video" }),
                      this.activeVideoSSRCs[e] !== n &&
                          ((this.activeVideoSSRCs = { ...this.activeVideoSSRCs, [e]: n }), (i = !0)))
                    : null != this.activeVideoSSRCs[e] &&
                      ((i = !0),
                      (this.activeVideoSSRCs = { ...this.activeVideoSSRCs }),
                      delete this.activeVideoSSRCs[e])),
            i && this.negotiationNeeded());
    }
    removeStream(e) {
        let t = !1;
        (null != this.activeAudioSSRCs[e] &&
            ((t = !0), (this.activeAudioSSRCs = { ...this.activeAudioSSRCs }), delete this.activeAudioSSRCs[e]),
            null != this.activeVideoSSRCs[e] &&
                ((t = !0), (this.activeVideoSSRCs = { ...this.activeVideoSSRCs }), delete this.activeVideoSSRCs[e]),
            t && this.negotiationNeeded());
    }
    get sdp() {
        if (null == this._sdp) throw Error("sdp is not set");
        return this._sdp;
    }
    set sdp(e) {
        if (!eL(e)) throw Error(`Incorrect SDP received from rtc-worker: ${e}`);
        ((this._sdp = e),
            this.createAnswer(),
            (this.connected = !0),
            this._negotiationNeeded && this.negotiationNeeded());
    }
    negotiationNeeded() {
        if (this.negotiating) {
            this._negotiationNeeded = !0;
            return;
        }
        null != this._sdp
            ? ((this.negotiating = !0), (this._negotiationNeeded = !1), this.generateSessionDescription("offer"))
            : (this._negotiationNeeded = !0);
    }
    setRemoteDescription(e) {
        return ((this.negotiating = !1), this._negotiationNeeded && this.negotiationNeeded(), Promise.resolve());
    }
    createAnswer() {
        return this.generateSessionDescription("answer");
    }
    getSSRCs(e) {
        let t = this.streams.map((e, t) => {
            let { cname: n, ssrc: i, type: r } = e,
                a = this.activeAudioSSRCs[n],
                s = this.activeVideoSSRCs[n],
                l = `${r}_inbound_${t}`;
            return [i, n, r, a === i || s === i ? this.direction : em.INACTIVE, l];
        });
        if ("Firefox" !== f().name) return this.connected ? t : [];
        let n = this.outboundStreams.map((e, t) => [0, "outbound", e.type, eT(e.direction), `${e.type}_outbound_${t}`]);
        if ("answer" !== e) return n.concat(t);
        {
            let e = n.length - t.length;
            return n
                .slice(0, e)
                .concat(t)
                .slice(0, n.length)
                .map((e, t) => {
                    let [n, i, r, a, s] = e;
                    return [n, i, r, eT(this.outboundStreams[t].direction), this.outboundStreams[t].mid];
                });
        }
    }
    generateSessionDescription(e) {
        let t = this.audioCodec,
            n = this.audioPayloadType,
            i = this.videoCodec,
            r = this.videoPayloadType,
            a = this.rtxPayloadType,
            s = this.sdp;
        if (null == t || null == n || null == i || null == r || null == a || null == s || null == this.direction)
            throw Error(
                `Invalid payload: audioCodec: ${t}, audioPayloadType: ${null == n ? "null" : n}, videoCodec: ${i}, videoCodecPayloadType: ${null == r ? "null" : r}, rtxPayloadType: ${null == a ? "null" : a}, sdp: ${s}`,
            );
        let l = (function (e) {
            let {
                    type: t,
                    baseSDP: n,
                    direction: i,
                    audioCodec: r,
                    audioPayloadType: a,
                    audioBitRate: s,
                    videoCodec: l,
                    videoPayloadType: o,
                    videoBitRate: d,
                    rtxPayloadType: u,
                    ssrcs: c,
                    extensions: _,
                } = e,
                E = [];
            if ((ep.info(`generateSessionDescription: ${JSON.stringify(c)}`), "Firefox" === f().name)) {
                let e = "answer" === t ? "passive" : "active";
                c.forEach((t) => {
                    let [i, c, f, A, h] = t;
                    ("video" === f && (0 === o || 0 === u)) ||
                        E.push(
                            eC({
                                mid: h,
                                type: f,
                                setup: e,
                                direction: A,
                                baseSDP: n,
                                codec: "audio" === f ? r : l,
                                payload: "audio" === f ? a : o,
                                bitrate: "audio" === f ? s : d,
                                ssrcs: eS(c, i, "audio" === f ? "a" : "v"),
                                extensions: _,
                            }),
                        );
                });
            } else {
                let e = "answer" === t ? "passive" : "actpass",
                    f = c
                        .filter((e) => {
                            let [t, n, i, r, a] = e;
                            return "inactive" !== r && "audio" === i;
                        })
                        .map((e) => {
                            let [t, n] = e;
                            return eS(n, t, "a");
                        });
                if (
                    (E.push(
                        eC({
                            mid: "audio",
                            type: "audio",
                            setup: e,
                            direction: i,
                            baseSDP: n,
                            codec: r,
                            payload: a,
                            bitrate: s,
                            ssrcs: f.flat(),
                            extensions: _,
                        }),
                    ),
                    o > 0)
                ) {
                    let t = c
                        .filter((e) => {
                            let [t, n, i, r, a] = e;
                            return "inactive" !== r && "video" === i;
                        })
                        .map((e) => {
                            let [t, n] = e;
                            return eS(n, t, "v");
                        });
                    E.push(
                        eC({
                            mid: "video",
                            type: "video",
                            setup: e,
                            direction: i,
                            baseSDP: n,
                            codec: l,
                            payload: o,
                            bitrate: d,
                            ssrcs: t.flat(),
                            extensions: _,
                            rtxPayload: u,
                        }),
                    );
                }
            }
            return new RTCSessionDescription({ type: t, sdp: eN(E) });
        })({
            type: e,
            baseSDP: s,
            direction: this.direction,
            audioCodec: t,
            audioPayloadType: n,
            audioBitRate: 40,
            videoCodec: i,
            videoPayloadType: r,
            videoBitRate: 2500,
            rtxPayloadType: a,
            ssrcs: this.getSSRCs(e),
            extensions: this.extensions,
        });
        return (this.emit(e, l), Promise.resolve(l));
    }
}
let ev = new T.Vy("PeerConnection");
class eP extends R.EventEmitter {
    bitrate;
    pc;
    stream = null;
    senders = [];
    negotiating = !1;
    _negotiationNeeded = !1;
    constructor(e) {
        (super(), (this.bitrate = e));
        let t = (this.pc = new RTCPeerConnection({ sdpSemantics: "plan-b" }));
        (eu.LU
            ? ((t.onconnectionstatechange = this.handlePeerConnectionStateChange),
              (t.oniceconnectionstatechange = this.handlePeerConnectionStateChange))
            : (t.oniceconnectionstatechange = this.handleIceConnectionStateChange),
            (t.onsignalingstatechange = this.handleSignalingStateChange),
            (t.onicegatheringstatechange = this.handleIceGatheringStateChange),
            (t.ontrack = this.handleTrack.bind(this)),
            ev.info("Constructed RTCPeerConnection"));
    }
    setBitRate(e) {
        this.bitrate !== e && ((this.bitrate = e), this.negotiationNeeded());
    }
    close() {
        (ev.info("Close RTCPeerConnection"),
            "closed" !== this.signalingState && this.pc.close(),
            this.removeAllListeners());
    }
    get peerConnectionState() {
        return this.pc.connectionState;
    }
    get iceGatheringState() {
        return this.pc.iceGatheringState;
    }
    get iceConnectionState() {
        return this.pc.iceConnectionState;
    }
    get signalingState() {
        return this.pc.signalingState;
    }
    get connected() {
        return null != this.pc && /connected|completed/.test(this.pc.iceConnectionState);
    }
    setStream(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            n = this.pc,
            i = "closed" === this.iceConnectionState,
            r = !1;
        (null == this.stream || i || (this.senders.forEach((e) => n.removeTrack(e)), (r = !0)),
            (this.stream = e),
            (this.senders = []),
            null == e ||
                i ||
                ((this.senders = [
                    ...e.getAudioTracks().map((t) => n.addTrack(t, e)),
                    ...e.getVideoTracks().map((t) => n.addTrack(t, e)),
                ]),
                (r = !0)),
            r && !t && this.negotiationNeeded());
    }
    async createOffer() {
        let e = this.pc;
        try {
            let t = await e.createOffer(this.makeOfferAnswerOptions());
            await e.setLocalDescription(this.mungeLocalDescription(t));
            let n = e.localDescription;
            if (null == n) throw Error("localDescription is null");
            return (this.emit("offer", n), n);
        } catch (t) {
            if ("have-remote-offer" === e.signalingState) return (ev.error(t), this.createOffer());
            throw t;
        }
    }
    async createAnswer() {
        let e = this.pc;
        try {
            let t = await e.createAnswer(this.makeOfferAnswerOptions());
            await e.setLocalDescription(this.mungeLocalDescription(t));
            let n = e.localDescription;
            if (null == n) throw Error("localDescription is null");
            return (this.emit("answer", n), n);
        } catch (t) {
            throw (
                ev.warn(
                    `PeerConnection#createAnswer: Attempted to set local description in state: ${e.signalingState}`,
                ),
                t
            );
        }
    }
    negotiationNeeded() {
        if (this.negotiating) {
            this._negotiationNeeded = !0;
            return;
        }
        ((this.negotiating = !0), (this._negotiationNeeded = !1), this.createOffer());
    }
    setRemoteDescription(e) {
        return this.pc.setRemoteDescription(e);
    }
    getStats() {
        return this.pc.getStats();
    }
    makeOfferAnswerOptions() {
        return { offerToReceiveAudio: !0, offerToReceiveVideo: eu.g7, iceRestart: !1 };
    }
    mungeLocalDescription(e) {
        let t = e.sdp.split("\n");
        for (let e = 0; e < t.length; e++) {
            let n = t[e];
            if (/^a=mid:/.test(n)) {
                null != this.bitrate && t.splice(e + 1, 0, `b=AS:${Math.floor(this.bitrate / 1e3)}`);
                break;
            }
        }
        return ((e.sdp = t.join("\n")), e);
    }
    emitTrack(e, t) {
        /^default/.test(t.id) ||
            ((t.onended = () => {
                this.emit("removetrack", e, t);
            }),
            this.emit("addtrack", e, t));
    }
    handlePeerConnectionStateChange = () => {
        let e = this.peerConnectionState;
        (ev.info("peerConnectionState =>", e),
            "connecting" === e
                ? "connected" === this.iceConnectionState
                    ? this.emit(e)
                    : this.emit(this.iceConnectionState)
                : this.emit(e));
    };
    handleIceConnectionStateChange = () => {
        let e = this.iceConnectionState;
        (ev.info("iceConnectionState =>", e), "completed" === e && (e = "connected"), this.emit(e));
    };
    handleSignalingStateChange = () => {
        (ev.info(`signalingState => ${this.signalingState}, negotiation needed: ${this._negotiationNeeded.toString()}`),
            "stable" === this.signalingState &&
                ((this.negotiating = !1), this._negotiationNeeded && this.negotiationNeeded()));
    };
    handleIceGatheringStateChange = () => {
        ev.info("iceGatheringState =>", this.iceGatheringState);
    };
    handleTrack = (e) => {
        this.emitTrack(e.streams[0].id, e.track);
    };
}
n(667532);
var eM = n(578419),
    eU = n.n(eM),
    ew = n(464701),
    eG = n.n(ew);
(n(323874), n(14289), n(35956));
var ex =
        (((d = {})[(d.INITIALIZE = 0)] = "INITIALIZE"),
        (d[(d.RTC_TRANSFORM = 1)] = "RTC_TRANSFORM"),
        (d[(d.SET_KEY_RATCHET = 2)] = "SET_KEY_RATCHET"),
        (d[(d.UPDATE_SSRC = 3)] = "UPDATE_SSRC"),
        (d[(d.UPDATE_CODECS = 4)] = "UPDATE_CODECS"),
        (d[(d.DESTROY_USER = 5)] = "DESTROY_USER"),
        d),
    ek = (((u = {})[(u.ENCRYPT = 0)] = "ENCRYPT"), (u[(u.DECRYPT = 1)] = "DECRYPT"), u),
    eF =
        (((c = {})[(c.PROTOCOL_VERSION_CHANGED = 0)] = "PROTOCOL_VERSION_CHANGED"),
        (c[(c.KEY_RATCHET_SET = 1)] = "KEY_RATCHET_SET"),
        c),
    eB = n(264572).hp;
function eV(e) {
    return null != e ? Array.from(e, String) : null;
}
class eH extends p.A {
    logger;
    dave;
    transientKeys;
    mlsSession;
    encryptionWorker;
    destroyed = !1;
    wasmAbortCount = 0;
    countedAborts = new WeakSet();
    countWasmAbort(e) {
        e instanceof WebAssembly.RuntimeError &&
            !this.countedAborts.has(e) &&
            (this.countedAborts.add(e), this.wasmAbortCount++);
    }
    static observe(e) {
        return new Proxy(e, {
            get(t, n, i) {
                let r = Reflect.get(t, n, i);
                return "function" != typeof r
                    ? r
                    : function () {
                          for (var t = arguments.length, n = Array(t), a = 0; a < t; a++) n[a] = arguments[a];
                          try {
                              return Reflect.apply(r, i, n);
                          } catch (t) {
                              throw (e.countWasmAbort(t), t);
                          }
                      };
            },
        });
    }
    userId;
    currentEncryptorProtocolVersion = 0;
    remoteUserIds = new Set();
    secureFramesTransitions = new Map();
    latestPreparedTransitionVersion = null;
    lastSecureFramesStateUpdate = null;
    pendingKeyRatchets = new Map();
    nextKeyRatchetRequestId = 0;
    constructor(e, t, n) {
        (super(),
            (this.logger = new T.Vy("DaveSessionManager")),
            (this.dave = e),
            (this.transientKeys = t),
            (this.userId = n),
            (this.mlsSession = new e.Session("", "", (e, t) => {
                this.emit(W.y.MLSFailure, e, t);
            })),
            (this.encryptionWorker = this.setupEncryptionWorker()));
    }
    destroy() {
        if (!this.destroyed) {
            this.destroyed = !0;
            try {
                for (let e of [...this.pendingKeyRatchets.keys()]) this.answerKeyRatchet(e, !1);
            } finally {
                try {
                    ((this.encryptionWorker.onmessage = null),
                        (this.encryptionWorker.onerror = null),
                        (this.encryptionWorker.onmessageerror = null),
                        this.encryptionWorker.terminate());
                } finally {
                    try {
                        this.mlsSession.delete();
                    } finally {
                        this.removeAllListeners();
                    }
                }
            }
        }
    }
    createUser(e) {
        e === this.userId
            ? this.logger.error("Refusing to create a decryptor for the local user ID")
            : (this.remoteUserIds.add(e),
              this.mlsSession.AddRecognizedUser(e),
              null != this.latestPreparedTransitionVersion &&
                  this.setupKeyRatchetForUser(e, this.latestPreparedTransitionVersion, ek.DECRYPT));
    }
    destroyUser(e) {
        (this.remoteUserIds.delete(e),
            this.mlsSession.RemoveRecognizedUser(e),
            this.encryptionWorker.postMessage({ type: ex.DESTROY_USER, userId: e }));
    }
    updateLocalUserCodecs(e, t) {
        this.encryptionWorker.postMessage({ type: ex.UPDATE_CODECS, audioCodec: e, videoCodec: t });
    }
    updateSsrcs(e, t, n) {
        this.encryptionWorker.postMessage({ type: ex.UPDATE_SSRC, userId: e, audioSsrc: t, videoSsrcs: n });
    }
    setupEncodedTransformsForTransceiver(e) {
        (this.setupEncodedTransforms(e.sender, ek.ENCRYPT), this.setupEncodedTransforms(e.receiver, ek.DECRYPT));
    }
    prepareSecureFramesTransition(e, t, n) {
        (this.prepareSecureFramesRatchets(e, t), n());
    }
    prepareSecureFramesEpoch(e, t, n) {
        if ("1" === e) {
            let e = null;
            (null != this.transientKeys && (e = this.transientKeys.GetTransientPrivateKey(t)),
                this.mlsSession.Init(t, BigInt(n), this.userId, e),
                this.onSecureFramesStateChanged());
        } else this.mlsSession.SetProtocolVersion(t);
    }
    executeSecureFramesTransition(e, t) {
        if (this.destroyed) return void t?.(!1);
        if (!this.secureFramesTransitions.has(e)) {
            (t?.(!1), this.logger.warn("[TAG] Transition ID " + e + " not found, ignoring."));
            return;
        }
        let n = this.secureFramesTransitions.get(e);
        if ((this.secureFramesTransitions.delete(e), n === this.dave.kDisabledVersion))
            try {
                this.mlsSession.Reset();
            } catch (e) {
                throw (this.countWasmAbort(e), t?.(!1), e);
            }
        (this.setupKeyRatchetForUser(this.userId, n, ek.ENCRYPT, t), this.onSecureFramesStateChanged());
    }
    getMLSKeyPackage(e) {
        e(this.mlsSession.GetMarshalledKeyPackage());
    }
    updateMLSExternalSender(e) {
        this.mlsSession.SetExternalSender(e);
    }
    processMLSProposals(e, t) {
        let n = this.mlsSession.ProcessProposals(e);
        null != n && t(n);
    }
    prepareMLSCommitTransition(e, t, n) {
        let i = this.mlsSession.ProcessCommit(t),
            r = null != i.rosterUpdate;
        (r && this.prepareSecureFramesRatchets(e, this.mlsSession.GetProtocolVersion()),
            i.ignored ||
                n(r, this.mlsSession.GetProtocolVersion(), {
                    changes: i.rosterUpdate ?? {},
                    memberIds: eV(i.memberIds),
                }));
    }
    processMLSWelcome(e, t, n) {
        let i = this.mlsSession.ProcessWelcome(t),
            r = null != i;
        (null != i && this.prepareSecureFramesRatchets(e, this.mlsSession.GetProtocolVersion()),
            n(r, this.mlsSession.GetProtocolVersion(), {
                changes: i?.rosterUpdate ?? {},
                memberIds: eV(i?.memberIds),
            }));
    }
    setupEncryptionWorker() {
        let e = new Worker(
            new URL("/assets/" + n.u(52584), n.b),
            Object.assign({}, { name: "encryption-worker" }, { type: void 0 }),
        );
        return (
            (e.onmessage = (e) => {
                let { data: t } = e;
                switch (t.type) {
                    case eF.PROTOCOL_VERSION_CHANGED:
                        ((this.currentEncryptorProtocolVersion = t.protocolVersion), this.onSecureFramesStateChanged());
                        break;
                    case eF.KEY_RATCHET_SET:
                        this.answerKeyRatchet(t.requestId, t.installed);
                        break;
                    default:
                        this.logger.warn("Unknown message type from encryption worker", t);
                }
            }),
            (e.onerror = (e) => {
                this.logger.error("Encryption worker error", e);
            }),
            (e.onmessageerror = (e) => {
                this.logger.error("Encryption worker message error", e);
            }),
            e.postMessage({ type: ex.INITIALIZE }),
            e
        );
    }
    makeUserKeyRatchet(e, t) {
        return t === this.dave.kDisabledVersion ? null : this.mlsSession.GetKeyRatchet(e);
    }
    setupEncodedTransforms(e, t) {
        if ("transform" in e) e.transform = new RTCRtpScriptTransform(this.encryptionWorker, { operation: t });
        else if ("createEncodedStreams" in e) {
            let { readable: n, writable: i } = e.createEncodedStreams();
            this.encryptionWorker.postMessage({ type: ex.RTC_TRANSFORM, operation: t, readable: n, writable: i }, [
                n,
                i,
            ]);
        } else throw Error("Encoded transforms not supported");
    }
    setupKeyRatchetForUser(e, t, n, i) {
        let r;
        null != i && ((r = this.nextKeyRatchetRequestId++), this.pendingKeyRatchets.set(r, i));
        try {
            let i = this.makeUserKeyRatchet(e, t),
                a = i?.baseSecret;
            this.encryptionWorker.postMessage(
                { type: ex.SET_KEY_RATCHET, userId: e, operation: n, protocolVersion: t, keyRatchet: i, requestId: r },
                a instanceof ArrayBuffer ? [a] : [],
            );
        } catch (e) {
            throw (this.countWasmAbort(e), null != r && this.answerKeyRatchet(r, !1), e);
        }
    }
    answerKeyRatchet(e, t) {
        let n = this.pendingKeyRatchets.get(e);
        if (null != n) {
            this.pendingKeyRatchets.delete(e);
            try {
                n(t);
            } catch (e) {
                (this.countWasmAbort(e), this.logger.error("DAVE key ratchet callback failed", e));
            }
        }
    }
    prepareSecureFramesRatchets(e, t) {
        for (let e of this.remoteUserIds) this.setupKeyRatchetForUser(e, t, ek.DECRYPT);
        (e === this.dave.kInitTransitionId
            ? (this.setupKeyRatchetForUser(this.userId, t, ek.ENCRYPT), this.onSecureFramesStateChanged())
            : this.secureFramesTransitions.set(e, t),
            (this.latestPreparedTransitionVersion = t));
    }
    onSecureFramesStateChanged() {
        if (this.destroyed) return;
        let e = { version: this.currentEncryptorProtocolVersion ?? this.dave.kDisabledVersion, epochAuthenticator: "" };
        if (e.version !== this.dave.kDisabledVersion) {
            let t = this.mlsSession.GetLastEpochAuthenticator();
            e.epochAuthenticator = eB.from(t).toString("base64");
        }
        (null == this.lastSecureFramesStateUpdate ||
            this.lastSecureFramesStateUpdate.version !== e.version ||
            this.lastSecureFramesStateUpdate.epochAuthenticator !== e.epochAuthenticator) &&
            (this.logger.info(`DAVE protocol state update: ${JSON.stringify(e)}`),
            this.emit(W.y.SecureFramesUpdate, e),
            (this.lastSecureFramesStateUpdate = e));
    }
}
let ej = new T.Vy("LibDaveManager"),
    eW = null,
    eY = null,
    eK = null,
    e$ = {
        onRuntimeInitialized: () => {
            ej.info("DAVE loaded");
        },
    };
function ez() {
    return ("Firefox" !== f().name || !(eu.It < 142)) && eu.PF && eu.zU;
}
function eX() {
    if (null == eY) throw Error("DAVE module not loaded");
    return (null == eK && (eK = new eY.TransientKeys()), eK);
}
function eq(e) {
    return null != e && e > 0 ? e : 720;
}
let eQ = f().name?.toLowerCase().includes("firefox");
function eJ(e, t) {
    (e.sender.replaceTrack(t), (e.direction = null != t ? "sendrecv" : "recvonly"));
}
class eZ extends e_ {
    pc;
    sdp = null;
    negotiating = !1;
    negotiationNeeded = !1;
    audioTransceiver;
    videoTransceiver;
    users = new Map();
    userIdsBySsrc = new Map();
    assignedStreams = new Map();
    unassignedStreams = { audio: [], video: [] };
    inactiveTransceivers = { audio: [], video: [] };
    trackUserIds = {};
    audioCodec = null;
    audioPayloadType = null;
    videoCodec = null;
    videoPayloadType = null;
    rtxPayloadType = null;
    enableAudioNack = !1;
    extensions = [];
    codecs = [];
    get daveWasmAbortCount() {
        return this.daveSessionManager?.wasmAbortCount ?? 0;
    }
    daveSessionManager = null;
    streamVideoTrack = null;
    streamBudgetHealthy = !1;
    appliedVideoDegradation = null;
    videoDegradationPending = !1;
    streamOverloadedTicks = 0;
    streamLastEncoderSample = null;
    streamCpuFallback = !1;
    streamStuckTicks = 0;
    streamResets = 0;
    streamLastResetMs = 0;
    streamLocked = !1;
    restoreVideoScale = !1;
    requestedVideoScale = void 0;
    logger;
    constructor(e) {
        (super(e), (this.logger = new T.Vy(`UnifiedConnection(${e.context})`)));
        let t = e.dave;
        (null == t ||
            ez() ||
            (this.logger.warn("DAVE is initialized but encoded transforms are not supported"), (t = null)),
            null != t &&
                ((this.daveSessionManager = eH.observe(new eH(t, e.transientKeys, this.userId))),
                this.daveSessionManager.on(W.y.MLSFailure, (e, t) => {
                    this.emit(W.y.MLSFailure, e, t);
                }),
                this.daveSessionManager.on(W.y.SecureFramesUpdate, (e) => {
                    this.emit(W.y.SecureFramesUpdate, e);
                })),
            (this.videoSupported = eu.g7));
        let n = (this.pc = new RTCPeerConnection({
            bundlePolicy: "max-bundle",
            sdpSemantics: "unified-plan",
            encodedInsertableStreams: null != this.daveSessionManager,
        }));
        (eu.LU
            ? ((n.onconnectionstatechange = this.handlePeerConnectionStateChange),
              (n.oniceconnectionstatechange = this.handlePeerConnectionStateChange))
            : (n.oniceconnectionstatechange = this.handleIceConnectionStateChange),
            (n.onsignalingstatechange = this.handleSignalingStateChange),
            (n.onicegatheringstatechange = this.handleIceGatheringStateChange),
            (n.ontrack = this.handleTrack),
            (e.experiments ?? []).includes("web_screen_share_audio") &&
                this.setExperimentFlag(b.fd.WEB_SCREEN_SHARE_AUDIO, !0),
            (this.audioTransceiver = n.addTransceiver("audio", {
                direction: "recvonly",
                sendEncodings: [{ maxBitrate: this.getAudioSendBitrate(this.voiceBitrate) }],
            })),
            this.daveSessionManager?.setupEncodedTransformsForTransceiver(this.audioTransceiver),
            this.videoSupported &&
                (this.addTransceivers("video", "recvonly", 1, this.input.getVideoStream()),
                (this.videoTransceiver = n.getTransceivers()[1])),
            (e.experiments ?? []).includes("browser_transceiver_padding_removal") &&
                this.setExperimentFlag(b.fd.BROWSER_TRANSCEIVER_PADDING_REMOVAL, !0),
            (e.experiments ?? []).includes("web_streaming_maintain_framerate") &&
                this.setExperimentFlag(b.fd.WEB_STREAMING_MAINTAIN_FRAMERATE, !0),
            (e.experiments ?? []).includes("web_streaming_balanced") &&
                this.setExperimentFlag(b.fd.WEB_STREAMING_BALANCED, !0),
            (e.experiments ?? []).includes("web_streaming_maintain_resolution") &&
                this.setExperimentFlag(b.fd.WEB_STREAMING_MAINTAIN_RESOLUTION, !0),
            (e.experiments ?? []).includes("web_streaming_cpu_fallback") &&
                this.setExperimentFlag(b.fd.WEB_STREAMING_CPU_FALLBACK, !0),
            (e.experiments ?? []).includes("web_streaming_motion_content_hint") &&
                this.setExperimentFlag(b.fd.WEB_STREAMING_MOTION_CONTENT_HINT, !0),
            this.on(W.y.Stats, this.handleWebStreamingStats),
            !this.experimentFlags.has(b.fd.BROWSER_TRANSCEIVER_PADDING_REMOVAL) &&
                (this.addTransceivers("audio", "recvonly", 10),
                this.videoSupported && this.addTransceivers("video", "recvonly", 10)),
            this.setStream(this.input.stream),
            this.logger.info(`Renegotiating: Initial negotiation, user id: ${e.userId}`),
            this.handleNegotiationNeeded(!0));
    }
    destroy() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        try {
            this.daveSessionManager?.destroy();
        } catch (e) {
            this.logger.error("UnifiedConnection.destroy: DAVE session teardown failed", e);
        }
        (super.destroy(e), "closed" !== this.signalingState && this.pc.close());
    }
    setCodecs(e, t, n) {
        let i;
        (this.audioCodec !== e || this.videoCodec !== t) &&
            ((i = this.codecs.find((t) => t.name === e)),
            (this.audioCodec = e),
            (this.audioPayloadType = i?.payloadType ?? 0),
            (i = this.codecs.find((e) => e.name === t)),
            (this.videoCodec = t),
            (this.videoPayloadType = i?.payloadType ?? 0),
            (this.rtxPayloadType = i?.rtxPayloadType ?? 0),
            this.daveSessionManager?.updateLocalUserCodecs(e, t),
            this.logger.info("Renegotiating: Codecs changed"),
            this.handleNegotiationNeeded());
    }
    setStream(e) {
        let t = "closed" === this.iceConnectionState;
        if (null != e && !t && (eJ(this.audioTransceiver, e.getAudioTracks()[0]), this.videoSupported)) {
            let t = e.getVideoTracks()[0],
                n = this.context === b.x.STREAM;
            (n &&
                null != t &&
                this.experimentFlags.has(b.fd.WEB_STREAMING_MOTION_CONTENT_HINT) &&
                (t.contentHint = "motion"),
                eJ(this.videoTransceiver, t),
                n &&
                    null != t &&
                    (t !== this.streamVideoTrack &&
                        ((this.streamVideoTrack = t),
                        (this.streamBudgetHealthy = !1),
                        (this.appliedVideoDegradation = null),
                        (this.streamOverloadedTicks = 0),
                        (this.streamLastEncoderSample = null),
                        (this.streamCpuFallback = !1),
                        (this.streamStuckTicks = 0),
                        (this.streamResets = 0),
                        (this.streamLastResetMs = 0),
                        this.streamLocked && (this.restoreVideoScale = !0),
                        (this.streamLocked = !1)),
                    this.applyWebStreamingDegradation()));
        }
        (this.logger.info("Renegotiating: Streams changed"), this.handleNegotiationNeeded());
    }
    createUser(e, t, n) {
        if (e === this.userId) return void this.logger.error("Refusing to create remote user for the local user ID");
        if ((this.daveSessionManager?.createUser(e), 0 === t))
            return void this.logger.warn(`Attempting to create user ${e} with 0 audio SSRC`);
        this.logger.info(`Creating user: ${e} with audio SSRC: ${t} and video SSRCs: ${n?.join(",") ?? 0}`);
        let i = [t, ...(n ?? [])].find((t) => this.isSSRCOwnedByOtherUser(t, e));
        if (null != i) return void this.logger.error(`Refusing to create user ${e}, SSRC ${i} is already in use`);
        let r = !1,
            a = this.users.get(e);
        if ((null == a && (a = {}), a.audioSSRC !== t)) {
            (this.releaseSSRC(a.audioSSRC, e),
                (a.audioSSRC = t),
                (r = !0),
                this.unassignedStreams.audio.push({ cname: e, ssrc: t }));
            let n = this.inactiveTransceivers.audio.length,
                i = this.unassignedStreams.audio.length,
                s = 10 * !this.experimentFlags.has(b.fd.BROWSER_TRANSCEIVER_PADDING_REMOVAL) + i - n;
            this.addTransceivers("audio", "recvonly", s);
        }
        if (this.videoSupported && void 0 !== n && (!eQ || void 0 === a.videoSSRC)) {
            let t = null != n && n.length > 0 ? n[0] : 0;
            if (t > 0) {
                if (a.videoSSRC !== t) {
                    (this.releaseSSRC(a.videoSSRC, e),
                        (a.videoSSRC = t),
                        (r = !0),
                        this.unassignedStreams.video.push({ cname: e, ssrc: t }));
                    let n = this.inactiveTransceivers.video.length,
                        i = this.unassignedStreams.video.length,
                        s = 10 * !this.experimentFlags.has(b.fd.BROWSER_TRANSCEIVER_PADDING_REMOVAL) + i - n;
                    this.addTransceivers("video", "recvonly", s);
                }
            } else null != a.videoSSRC && (this.releaseSSRC(a.videoSSRC, e), (a.videoSSRC = void 0), (r = !0));
        }
        if (r) {
            this.users.set(e, a);
            let n = a.videoSSRC ?? 0;
            (t > 0 && this.userIdsBySsrc.set(t, e),
                n > 0 && this.userIdsBySsrc.set(n, e),
                this.daveSessionManager?.updateSsrcs(e, t, n > 0 ? [n] : []),
                this.logger.info("Renegotiating: User joined"),
                this.handleNegotiationNeeded());
        }
    }
    destroyUser(e) {
        this.daveSessionManager?.destroyUser(e);
        let t = this.users.get(e);
        if (null != t) {
            let { audioSSRC: n, videoSSRC: i } = t;
            (this.users.delete(e),
                null != n && this.userIdsBySsrc.delete(n),
                null != i && this.userIdsBySsrc.delete(i),
                this.logger.info(`Renegotiating: User left: ${e}`),
                this.handleNegotiationNeeded());
        }
    }
    getUserIdBySsrc = (e) => this.userIdsBySsrc.get(e);
    isSSRCOwnedByOtherUser(e, t) {
        if (e <= 0) return !1;
        let n = this.userIdsBySsrc.get(e);
        return null != n && n !== t;
    }
    releaseSSRC(e, t) {
        null != e && this.userIdsBySsrc.get(e) === t && this.userIdsBySsrc.delete(e);
    }
    setBitRate(e) {
        this.voiceBitrate !== e &&
            (super.setBitRate(e),
            this.setAudioEncoderParameters([{ parameter: ec.AUDIO_BITRATE, value: this.getAudioSendBitrate(e) }]));
    }
    getAudioSendBitrate(e) {
        return this.isScreenShareAudioEnabled() ? Math.max(128e3, e) : e;
    }
    isScreenShareAudioEnabled() {
        return this.context === b.x.STREAM && this.experimentFlags.has(b.fd.WEB_SCREEN_SHARE_AUDIO);
    }
    setRemoteAudioHistory(e) {
        this.enableAudioNack = e > 0;
    }
    setSDP(e) {
        if (!eL(e)) throw Error(`Incorrect SDP received from rtc-worker: ${e}`);
        if ("have-local-offer" !== this.signalingState) throw Error(`Invalid signaling state ${this.signalingState}`);
        let { outboundStreams: t } = this.parseLocalDescription();
        ((this.sdp = e), this.setRemoteAnswer(t, [], [], new Map()));
    }
    prepareSecureFramesTransition(e, t, n) {
        this.daveSessionManager?.prepareSecureFramesTransition(e, t, n);
    }
    prepareSecureFramesEpoch(e, t, n) {
        this.daveSessionManager?.prepareSecureFramesEpoch(e, t, n);
    }
    executeSecureFramesTransition(e, t) {
        null == this.daveSessionManager
            ? t?.("ignored")
            : this.daveSessionManager.executeSecureFramesTransition(e, (e) => t?.(e ? "applied" : "ignored"));
    }
    getMLSKeyPackage(e) {
        this.daveSessionManager?.getMLSKeyPackage(e);
    }
    updateMLSExternalSender(e) {
        this.daveSessionManager?.updateMLSExternalSender(e);
    }
    processMLSProposals(e, t) {
        this.daveSessionManager?.processMLSProposals(e, t);
    }
    prepareMLSCommitTransition(e, t, n) {
        this.daveSessionManager?.prepareMLSCommitTransition(e, t, n);
    }
    processMLSWelcome(e, t, n) {
        this.daveSessionManager?.processMLSWelcome(e, t, n);
    }
    get peerConnectionState() {
        return this.pc.connectionState;
    }
    get iceGatheringState() {
        return this.pc.iceGatheringState;
    }
    get iceConnectionState() {
        return this.pc.iceConnectionState;
    }
    get signalingState() {
        return this.pc.signalingState;
    }
    get connected() {
        return "connected" === this.pc.iceConnectionState;
    }
    async setTransceiverEncodingParameters(e, t) {
        if (null == e || 0 === t.length) return;
        let n = e.sender,
            i = n.getParameters();
        if (null == i.encodings) return;
        let r = !1;
        for (let e of i.encodings)
            for (let { propertyName: n, value: i } of t)
                e[n] !== i &&
                    (this.logger.info(
                        `UnifiedConnection.setTransceiverEncodingParameters: ${n}: from '${e[n]}' to '${i}'`,
                    ),
                    (r = !0),
                    (e[n] = i));
        if (!r) return;
        let a = (e) => {
            this.logger.error(
                `UnifiedConnection.setTransceiverEncodingProperty: setParameters failed: "${e}" (${JSON.stringify(t)})"`,
            );
        };
        try {
            await n.setParameters(i);
        } catch (e) {
            a(e);
        }
    }
    getWebStreamingDegradation() {
        let e;
        if (this.experimentFlags.has(b.fd.WEB_STREAMING_MAINTAIN_FRAMERATE)) e = "maintain-framerate";
        else if (this.experimentFlags.has(b.fd.WEB_STREAMING_BALANCED)) e = "balanced";
        else if (this.experimentFlags.has(b.fd.WEB_STREAMING_MAINTAIN_RESOLUTION))
            e = this.streamCpuFallback && !this.streamLocked ? "balanced" : "maintain-resolution";
        else {
            if (!this.experimentFlags.has(b.fd.WEB_STREAMING_MOTION_CONTENT_HINT)) return null;
            e = "maintain-framerate";
        }
        return "maintain-resolution" === e || this.streamBudgetHealthy ? e : "maintain-resolution";
    }
    applyWebStreamingDegradation() {
        let e = this.getWebStreamingDegradation();
        null != e && this.setVideoDegradationPreference(e);
    }
    handleWebStreamingStats = (e) => {
        if (this.context !== b.x.STREAM || null == this.streamVideoTrack) return;
        let t = e?.rtp.outbound.find((e) => "video" === e.type);
        if (null != t) {
            var n, i;
            let e = ((n = this.streamBudgetHealthy), null == (i = t.bitrateTarget) ? n : i >= (n ? 3e5 : 5e5));
            (e !== this.streamBudgetHealthy &&
                (this.logger.info(
                    `UnifiedConnection.handleWebStreamingStats: target bitrate ${t.bitrateTarget}; ${e ? "enough" : "too low"} for the browser to lower resolution`,
                ),
                (this.streamBudgetHealthy = e),
                (this.streamStuckTicks = 0)),
                this.experimentFlags.has(b.fd.WEB_STREAMING_MAINTAIN_RESOLUTION) &&
                    this.experimentFlags.has(b.fd.WEB_STREAMING_CPU_FALLBACK) &&
                    this.updateWebStreamingCpuFallback(t));
        }
        this.applyWebStreamingDegradation();
    };
    updateWebStreamingCpuFallback(e) {
        var t, n, i;
        let r = { framesEncoded: e.framesEncoded, totalEncodeTime: e.totalEncodeTime },
            a = (function (e, t) {
                if (
                    e?.framesEncoded == null ||
                    null == e.totalEncodeTime ||
                    null == t.framesEncoded ||
                    null == t.totalEncodeTime
                )
                    return;
                let n = t.framesEncoded - e.framesEncoded;
                if (!(n <= 0)) return ((t.totalEncodeTime - e.totalEncodeTime) * 1e3) / n;
            })(this.streamLastEncoderSample, r);
        this.streamLastEncoderSample = r;
        let s = e.frameRateInput;
        if (!this.streamCpuFallback) {
            ((this.streamOverloadedTicks =
                ((t = this.streamOverloadedTicks),
                !(function (e) {
                    let { framesPerSecond: t, encodeMsPerFrame: n, qualityLimitationReason: i } = e;
                    return null != t && t < 20 && ("cpu" === i || (null != n && n > 40));
                })({ qualityLimitationReason: e.qualityLimitationReason, framesPerSecond: s, encodeMsPerFrame: a })
                    ? Math.max(0, t - 1)
                    : t + 1)),
                this.streamOverloadedTicks >= 5 &&
                    (this.logger.info(
                        `UnifiedConnection.updateWebStreamingCpuFallback: encoder overloaded (fps=${s}, encodeMs=${a?.toFixed(1) ?? "unknown"}, qlim=${e.qualityLimitationReason ?? "unknown"}); falling back to balanced`,
                    ),
                    (this.streamCpuFallback = !0)));
            return;
        }
        if (
            this.streamLocked ||
            !this.streamBudgetHealthy ||
            "balanced" !== this.appliedVideoDegradation ||
            null == this.streamVideoTrack
        )
            return;
        let l = e.resolution?.height,
            o = (function (e) {
                let { height: t, expectedHeight: n, framesPerSecond: i, encodeMsPerFrame: r } = e;
                return null != t && null != i && null != r && t < 0.9 * n && i < 20 && r < 20;
            })({
                height: l,
                expectedHeight:
                    ((n = this.streamVideoTrack.getSettings().height),
                    (i = this.requestedVideoScale),
                    Math.min(360, eq(n) / Math.max(1, i ?? 1))),
                framesPerSecond: s,
                encodeMsPerFrame: a,
            });
        if (
            ((this.streamStuckTicks = o ? this.streamStuckTicks + 1 : 0),
            !(this.streamStuckTicks < 10 || Date.now() - this.streamLastResetMs < 3e4))
        ) {
            if (((this.streamStuckTicks = 0), this.streamResets >= 2)) {
                (this.logger.info(
                    `UnifiedConnection.updateWebStreamingCpuFallback: still stuck at ${l}p after ${this.streamResets} resets; locking to 360p`,
                ),
                    (this.streamLocked = !0));
                return;
            }
            this.resetVideoAdaptation(l);
        }
    }
    async resetVideoAdaptation(e) {
        let t = this.videoTransceiver?.sender;
        if (null != t && !this.videoDegradationPending) {
            (this.streamResets++,
                (this.streamLastResetMs = Date.now()),
                this.logger.info(
                    `UnifiedConnection.resetVideoAdaptation: stuck small and choppy at ${e}p with an idle encoder; resetting (${this.streamResets}/2)`,
                ),
                (this.videoDegradationPending = !0));
            try {
                (await n(t, "maintain-framerate"), await n(t, "balanced"), (this.appliedVideoDegradation = "balanced"));
            } catch (e) {
                this.logger.error(`UnifiedConnection.resetVideoAdaptation: setParameters failed: "${e}"`);
            } finally {
                this.videoDegradationPending = !1;
            }
        }
        function n(e, t) {
            let n = e.getParameters();
            return ((n.degradationPreference = t), e.setParameters(n));
        }
    }
    getVideoScale(e) {
        return this.streamLocked && null != this.streamVideoTrack
            ? Math.max(e ?? 1, Math.max(1, eq(this.streamVideoTrack.getSettings().height) / 360))
            : e;
    }
    async setVideoDegradationPreference(e) {
        let t;
        if (this.videoDegradationPending) return;
        let n = this.videoTransceiver?.sender;
        if (null == n) return;
        let i = n.getParameters();
        if (null == i.encodings || 0 === i.encodings.length) return;
        this.streamLocked
            ? (t = this.getVideoScale(this.requestedVideoScale))
            : this.restoreVideoScale && (t = this.requestedVideoScale ?? 1);
        let r =
                i.degradationPreference === e ||
                (null == i.degradationPreference && this.appliedVideoDegradation === e),
            a = null == t || i.encodings.every((e) => (e.scaleResolutionDownBy ?? 1) === t);
        if (!r || !a) {
            if (
                (this.logger.info(
                    `UnifiedConnection.setVideoDegradationPreference: from '${i.degradationPreference}' to '${e}'` +
                        (null != t ? `; scale=${t}` : ""),
                ),
                (i.degradationPreference = e),
                null != t)
            )
                for (let e of i.encodings) e.scaleResolutionDownBy = t;
            this.videoDegradationPending = !0;
            try {
                (await n.setParameters(i), (this.appliedVideoDegradation = e), (this.restoreVideoScale = !1));
            } catch (e) {
                this.logger.error(`UnifiedConnection.setVideoDegradationPreference: setParameters failed: "${e}"`);
            } finally {
                this.videoDegradationPending = !1;
            }
        }
    }
    setAudioEncoderParameters(e) {
        let t = { [ec.AUDIO_BITRATE]: "maxBitrate" },
            n = [];
        for (let { parameter: i, value: r } of e) {
            let e = t[i];
            if (null == e)
                return void this.logger.info(`UnifiedConnection.setEncoderParameter: Unable to set parameter "${i}"`);
            n.push({ propertyName: e, value: r });
        }
        this.setTransceiverEncodingParameters(this.audioTransceiver, n);
    }
    setVideoEncoderParameters(e) {
        let t = {
                [ec.VIDEO_BITRATE]: "maxBitrate",
                [ec.VIDEO_RESOLUTION_SCALE]: "scaleResolutionDownBy",
                [ec.VIDEO_FRAMERATE]: "maxFramerate",
            },
            n = [];
        for (let { parameter: i, value: r } of e) {
            let e = t[i];
            if (null == e)
                return void this.logger.info(`UnifiedConnection.setEncoderParameter: Unable to set parameter "${i}"`);
            if (i === ec.VIDEO_RESOLUTION_SCALE) {
                ((this.requestedVideoScale = r), n.push({ propertyName: e, value: this.getVideoScale(r) }));
                continue;
            }
            n.push({ propertyName: e, value: r });
        }
        this.setTransceiverEncodingParameters(this.videoTransceiver, n);
    }
    getRawStats() {
        return this.pc.getStats();
    }
    makeOfferAnswerOptions() {
        return { iceRestart: !1 };
    }
    parseLocalDescription() {
        let e = this.pc.localDescription;
        if (null == e) throw Error("localDescription is null");
        let t = e.sdp,
            { outboundStreams: n, codecs: i, audioSSRC: r, videoSSRC: a, rtxSSRC: s } = eR(t),
            l = eb(t);
        return { sdp: t, outboundStreams: n, codecs: i, audioSSRC: r, videoSSRC: a, rtxSSRC: s, extensions: l };
    }
    addTransceivers(e, t, n, i) {
        let r = this.pc,
            a = r.getTransceivers().length;
        for (let s = a; s < a + n; s++) {
            let n = { direction: t };
            "video" === e && null != i && (n.streams = [i]);
            let a = r.addTransceiver(e, n);
            (this.daveSessionManager?.setupEncodedTransformsForTransceiver(a),
                this.inactiveTransceivers[e].push(s.toString()));
        }
    }
    buildSSRCsFromOutboundStreams(e, t, n, i) {
        return {
            ssrcs: e.map((e) => {
                let { mid: r, type: a, direction: s } = e;
                r = String(r);
                let l = this.assignedStreams.get(r);
                if (null != l) {
                    let e = i.get(l.cname),
                        t = "audio" === a ? e?.audioSSRC : e?.videoSSRC;
                    l.ssrc !== t &&
                        (this.logger.info(
                            `Deleting inactive stream for user with mid: ${r}, type: ${a}, ssrc: ${l.ssrc}`,
                        ),
                        (l = void 0),
                        this.assignedStreams.delete(r));
                }
                let o = "audio" === a ? t : n,
                    d = this.inactiveTransceivers[a],
                    u = d.indexOf(r);
                return (
                    null == l &&
                        o.length > 0 &&
                        -1 !== u &&
                        ((l = o.pop()), d.splice(u, 1), this.assignedStreams.set(r, l)),
                    null == l && (l = { ssrc: -1, cname: "" }),
                    { ssrc: l.ssrc, cname: l.cname, type: a, direction: eT(s), mid: r }
                );
            }),
            remainingAudioStreams: t,
            remainingVideoStreams: n,
        };
    }
    generateSDPAnswer(e, t, n, i) {
        let r = this.audioCodec,
            a = this.audioPayloadType,
            s = this.videoCodec,
            l = this.videoPayloadType,
            o = this.videoSupported && this.videoTransceiver?.sender?.track != null,
            d = this.rtxPayloadType,
            u = this.sdp;
        if (null == r || null == a || null == s || null == l || null == d || null == u)
            throw Error(
                `Invalid payload: audioCodec: ${r}, audioPayloadType: ${null == a ? "null" : a}, videoCodec: ${s}, videoCodecPayloadType: ${null == l ? "null" : l}, rtxPayloadType: ${null == d ? "null" : d}, sdp: ${null == u ? "null" : u}`,
            );
        let {
            ssrcs: c,
            remainingAudioStreams: _,
            remainingVideoStreams: E,
        } = this.buildSSRCsFromOutboundStreams(e, t, n, i);
        return {
            remainingAudioStreams: _,
            remainingVideoStreams: E,
            answer: (function (e) {
                let {
                        type: t,
                        baseSDP: n,
                        audioCodec: i,
                        audioPayloadType: r,
                        audioBitRate: a,
                        videoCodec: s,
                        videoPayloadType: l,
                        videoBitRate: o,
                        dtx: d,
                        stereo: u,
                        rtxPayloadType: c,
                        ssrcs: _,
                        extensions: E,
                        enableAudioNack: f,
                    } = e,
                    A = [],
                    h = "answer" === t ? "passive" : "actpass";
                return (
                    _.forEach((e) => {
                        let t,
                            { ssrc: _, cname: I, type: p, direction: m, mid: g } = e;
                        ("" !== I
                            ? (t = eS(I, _, "audio" === p ? "a" : "v"))
                            : ((t = []), "sendonly" === m ? (m = "inactive") : "sendrecv" === m && (m = "recvonly")),
                            A.push(
                                eC({
                                    mid: g,
                                    type: p,
                                    setup: h,
                                    direction: m,
                                    baseSDP: n,
                                    codec: "audio" === p ? i : s,
                                    payload: "audio" === p ? r : l,
                                    bitrate: "audio" === p ? a : o,
                                    ssrcs: t,
                                    extensions: E,
                                    rtxPayload: "audio" === p ? null : c,
                                    dtx: d,
                                    stereo: u,
                                    enableAudioNack: f,
                                }),
                            ));
                    }),
                    new RTCSessionDescription({ type: t, sdp: eN(A) })
                );
            })({
                type: "answer",
                baseSDP: u,
                audioCodec: r,
                audioPayloadType: a,
                audioBitRate: this.voiceBitrate,
                videoCodec: s,
                videoPayloadType: l,
                videoBitRate: 2500,
                dtx: !o || (this.context === b.x.STREAM && this.experimentFlags.has(b.fd.STREAM_OPUS_DTX)),
                stereo: this.isScreenShareAudioEnabled(),
                rtxPayloadType: d,
                ssrcs: c,
                extensions: this.extensions,
                enableAudioNack: this.enableAudioNack,
            }),
        };
    }
    async setRemoteAnswer(e, t, n, i) {
        let r = this.pc,
            { answer: a, remainingAudioStreams: s, remainingVideoStreams: l } = this.generateSDPAnswer(e, t, n, i);
        try {
            await r.setRemoteDescription(a);
        } catch (e) {
            (this.logger.warn(`Failed to set remote answer: ${e}, type: ${a.type}`),
                this.emit(W.y.SdpError, "setRemoteDescription", e.message, a.type));
        }
        (this.unassignedStreams.audio.unshift(...s),
            this.unassignedStreams.video.unshift(...l),
            (this.unassignedStreams.audio.length > 0 || this.unassignedStreams.video.length > 0) &&
                ((this.negotiationNeeded = !0),
                this.logger.info("Renegotiating: Streams left unassigned after negotiation - renegotiate")),
            (this.negotiating = !1),
            this.negotiationNeeded && this.handleNegotiationNeeded());
    }
    setConnected() {
        (this.input.reset(),
            this.setConnectionState(b.$I.CONNECTED),
            this.on(W.y.Stats, this.handleStats),
            this.input.on(J.VoiceActivity, this.handleVoiceActivity));
    }
    async handleNegotiationNeeded() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!e && (this.negotiating || null == this.sdp)) {
            this.negotiationNeeded = !0;
            return;
        }
        ((this.negotiating = !0), (this.negotiationNeeded = !1));
        let t = eU()(this.unassignedStreams.audio),
            n = eU()(this.unassignedStreams.video),
            i = eG()(this.users);
        ((this.unassignedStreams.audio = []), (this.unassignedStreams.video = []));
        let r = this.pc,
            a = await r.createOffer(this.makeOfferAnswerOptions());
        this.isScreenShareAudioEnabled() &&
            null != a.sdp &&
            (a.sdp = (function (e) {
                let t = /a=rtpmap:(\d+) opus\/48000/i.exec(e);
                if (null == t) return e;
                let n = `a=fmtp:${t[1]} `;
                return e
                    .split("\r\n")
                    .map((e) =>
                        !e.startsWith(n) || e.slice(n.length).split(";").includes("stereo=1") ? e : `${e};stereo=1`,
                    )
                    .join("\r\n");
            })(a.sdp));
        try {
            await r.setLocalDescription(a);
        } catch (e) {
            (this.logger.warn(`Failed to set local offer: ${e}, type: ${a.type}, sdp: ${a.sdp}`),
                this.emit(W.y.SdpError, "setLocalDescription", e.message, a.type));
        }
        let {
            sdp: s,
            outboundStreams: l,
            codecs: o,
            audioSSRC: d,
            videoSSRC: u,
            rtxSSRC: c,
            extensions: _,
        } = this.parseLocalDescription();
        ((this.codecs = o),
            (this.extensions = _),
            (this.audioSSRC = d),
            (this.videoSSRC = u),
            (this.videoReady = u > 0 && c > 0),
            (this.videoStreamParameters[0].ssrc !== u ||
                this.videoStreamParameters[0].rtxSsrc !== c ||
                this.videoReady) &&
                ((this.videoStreamParameters[0].ssrc = 0 === u ? this.videoStreamParameters[0].ssrc : u),
                (this.videoStreamParameters[0].rtxSsrc = 0 === c ? this.videoStreamParameters[0].rtxSsrc : c),
                (this.videoStreamParameters[0].active = this.videoReady),
                this.emit(
                    W.y.Video,
                    this.userId,
                    this.input.getVideoStreamId(),
                    this.audioSSRC,
                    u,
                    c,
                    this.videoStreamParameters,
                )),
            null == this.sdp ? this.emit(W.y.Connected, "webrtc", ey(s)) : this.setRemoteAnswer(l, t, n, i));
    }
    handlePeerConnectionStateChange = () => {
        let e = this.peerConnectionState;
        switch ((this.logger.info("peerConnectionState =>", e), e)) {
            case "connected":
                this.setConnected();
                break;
            case "connecting":
                "connected" === this.iceConnectionState
                    ? this.setConnectionState(b.$I.DTLS_CONNECTING)
                    : this.setConnectionState(b.$I.ICE_CHECKING);
                break;
            case "failed":
                this.setConnectionState(b.$I.NO_ROUTE);
                break;
            case "disconnected":
            case "closed":
                this.setConnectionState(b.$I.DISCONNECTED);
        }
    };
    handleIceConnectionStateChange = () => {
        let e = this.iceConnectionState;
        switch ((this.logger.info("iceConnectionState =>", e), e)) {
            case "connected":
                this.setConnected();
                break;
            case "checking":
                this.setConnectionState(b.$I.ICE_CHECKING);
                break;
            case "failed":
                this.setConnectionState(b.$I.NO_ROUTE);
                break;
            case "disconnected":
            case "closed":
                this.setConnectionState(b.$I.DISCONNECTED);
        }
    };
    handleSignalingStateChange = () => {
        let e = this.signalingState;
        this.logger.info(`signalingState => ${e}`);
    };
    handleIceGatheringStateChange = () => {
        this.logger.info("iceGatheringState =>", this.iceGatheringState);
    };
    handleTrack = (e) => {
        let t = e.streams[0].id,
            n = e.track;
        if (!/^default/.test(n.id)) {
            let [e, i] = t.split("-");
            this.trackUserIds[n.id] = e;
            let r = this.users.get(e);
            if (r?.videoSSRC?.toString?.() !== i && r?.audioSSRC?.toString?.() !== i)
                return void this.logger.info(`Got stale ssrc ${i} for ${n.kind} track, user ID ${e}`);
            let a = this.userIdsBySsrc.get(Number(i));
            if (a !== e)
                return void this.logger.error(`SSRC ${i} for ${n.kind} track is owned by ${a}, not user ID ${e}`);
            (this.createOutput(e, n),
                (n.onunmute = () => this.createOutput(e, n)),
                (n.onmute = () => {
                    this.users.get(e)?.videoSSRC == null && this.destroyOutput(e, n);
                }));
        }
    };
}
function e0(e) {
    return e.split("-")[0];
}
class e1 extends e_ {
    pc;
    fpc;
    codecs = [];
    logger;
    constructor(e) {
        (super(e), (this.logger = new T.Vy(`Connection(${e.context})`)));
        let t = new eD();
        (t.on("answer", (e) => {
            this.handleFakeAnswer(e);
        }),
            t.on("offer", (e) => {
                this.handleFakeOffer(e);
            }),
            (t.direction = null != this.input.stream ? em.SENDRECV : em.SENDONLY),
            (this.fpc = t));
        let n = new eP(this.voiceBitrate);
        (n.on("addtrack", (e, t) => this.createOutput(e0(e), t)),
            n.on("removetrack", (e, t) => this.destroyOutput(e0(e), t)),
            n.once("connected", () => {
                (this.input.reset(),
                    this.setConnectionState(b.$I.CONNECTED),
                    this.on(W.y.Stats, this.handleStats),
                    this.input.on(J.VoiceActivity, this.handleVoiceActivity));
            }),
            n.on("connecting", () => this.setConnectionState(b.$I.DTLS_CONNECTING)),
            n.on("checking", () => this.setConnectionState(b.$I.ICE_CHECKING)),
            n.on("failed", () => this.setConnectionState(b.$I.NO_ROUTE)),
            n.on("disconnected", () => this.setConnectionState(b.$I.DISCONNECTED)),
            n.on("closed", () => this.setConnectionState(b.$I.DISCONNECTED)),
            n.on("offer", (e) => {
                let { sdp: n } = e,
                    { outboundStreams: i, codecs: r, audioSSRC: a, videoSSRC: s, rtxSSRC: l } = eR(n);
                this.codecs = r;
                let o = eb(n);
                ((t.outboundStreams = i),
                    (this.audioSSRC = a),
                    (t.extensions = o),
                    (this.videoStreamParameters[0].ssrc === s &&
                        this.videoStreamParameters[0].rtxSsrc === l &&
                        this.videoReady) ||
                        ((this.videoStreamParameters[0].ssrc = s),
                        (this.videoStreamParameters[0].rtxSsrc = l),
                        this.emit(
                            W.y.Video,
                            this.userId,
                            this.input.getVideoStreamId(),
                            this.audioSSRC,
                            this.videoStreamParameters[0].ssrc,
                            this.videoStreamParameters[0].rtxSsrc,
                            this.videoStreamParameters,
                        ),
                        (this.videoReady = !0)));
            }),
            n.once("offer", (e) => {
                let { sdp: t } = e;
                this.emit(W.y.Connected, "webrtc", ey(t));
            }),
            null != this.input.stream ? n.setStream(this.input.stream) : n.negotiationNeeded(),
            (this.pc = n));
    }
    async handleFakeAnswer(e) {
        try {
            await this.pc.setRemoteDescription(e);
        } catch (e) {
            this.logger.error(`Failed to set remote description (answer): ${e}`);
        }
    }
    async handleFakeOffer(e) {
        try {
            await this.pc.setRemoteDescription(e);
            let t = await this.pc.createAnswer();
            await this.fpc.setRemoteDescription(t);
        } catch (e) {
            this.logger.error(`Failed to set remote description (offer): ${e}`);
        }
    }
    destroy() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (super.destroy(e), this.pc.close());
    }
    setCodecs(e, t, n) {
        let i;
        (this.fpc.audioCodec !== e || this.fpc.videoCodec !== t) &&
            ((i = this.codecs.find((t) => t.name === e)),
            (this.fpc.audioCodec = e),
            (this.fpc.audioPayloadType = i?.payloadType ?? 0),
            (i = this.codecs.find((e) => e.name === t)),
            (this.fpc.videoCodec = t),
            (this.fpc.videoPayloadType = i?.payloadType ?? 0),
            (this.fpc.rtxPayloadType = i?.rtxPayloadType ?? 0),
            this.pc.negotiationNeeded());
    }
    setStream(e) {
        ((this.fpc.direction = null != e ? em.SENDRECV : em.SENDONLY), this.pc.setStream(e ?? null));
    }
    createUser(e, t, n) {
        if (0 === t) return void this.logger.warn(`Attempting to create user ${e} with 0 audio SSRC`);
        this.logger.info(`Creating user: ${e} with audio SSRC: ${t} and video SSRCs: ${n?.join(",") ?? 0}`);
        let i = null != n && n.length > 0 ? n[0] : 0;
        this.fpc.addStream(e, t, i);
    }
    destroyUser(e) {
        this.fpc.removeStream(e);
    }
    setBitRate(e) {
        this.voiceBitrate !== e && (super.setBitRate(e), this.pc.setBitRate(e));
    }
    setSDP(e) {
        (this.pc.on("offer", () => this.fpc.createAnswer()), (this.fpc.sdp = e));
    }
    getUserIdBySsrc(e) {}
    getRawStats() {
        return this.pc.getStats();
    }
    setVideoEncoderParameters(e) {}
}
let e2 = n.p + "worklet.8d84a64a97f8451a.js",
    e3 = { voiceActivityDetection: !0, offerToReceiveAudio: !0, offerToReceiveVideo: !1, iceRestart: !1 };
class e6 extends R.EventEmitter {
    userId;
    sinkId;
    input;
    pc1;
    pc2;
    senders = [];
    outputs = {};
    audioContext;
    constructor(e, t, n, i = "") {
        (super(),
            (this.userId = i),
            (this.sinkId = n),
            (this.pc1 = new RTCPeerConnection()),
            (this.pc1.onicecandidate = (e) => {
                null != e.candidate && this.pc2.addIceCandidate(e.candidate);
            }),
            (this.pc2 = new RTCPeerConnection()),
            (this.pc2.onicecandidate = (e) => {
                null != e.candidate && this.pc1.addIceCandidate(e.candidate);
            }),
            (this.pc2.ontrack = this.handleTrack),
            (this.input = new j(e)),
            this.input.setSource(t),
            this.input.on("stream", this.handleStream),
            this.input.enable(),
            (this.audioContext = e));
    }
    stop() {
        for (let e of (this.pc1.close(), this.pc2.close(), this.input.destroy(), Object.keys(this.outputs)))
            this.destroyOutput(e);
    }
    setAudioSource(e) {
        this.input.setSource(e);
    }
    setAudioSink(e) {
        for (let t of ((this.sinkId = e), Object.keys(this.outputs))) this.outputs[t].setSinkId(e);
    }
    setNoiseCancellation(e) {
        this.input.noiseCancellation = e;
    }
    createOutput(e, t) {
        let n = this.outputs[e];
        (null == n &&
            (((n = new en(this.userId, this.audioContext)).mute = !1),
            (n.volume = 100),
            n.setSpeakingFlags(b.ME.VOICE),
            n.setSinkId(this.sinkId),
            (this.outputs[e] = n)),
            n.addTrack(t),
            n.play());
    }
    destroyOutput(e, t) {
        let n = this.outputs[e];
        null != n && (null == t || 0 === n.removeTrack(t)) && (n.destroy(), delete this.outputs[e]);
    }
    async handshake() {
        let e = await this.pc1.createOffer(e3);
        (await this.pc1.setLocalDescription(
            (function (e) {
                let t = e.sdp.split("\n");
                for (let e = 0; e < t.length; e++) {
                    let n = t[e];
                    if (/^a=mid:/.test(n)) break;
                }
                return ((e.sdp = t.join("\n")), e);
            })(e),
        ),
            await this.pc2.setRemoteDescription(e));
        let t = await this.pc2.createAnswer();
        (await this.pc2.setLocalDescription(t), await this.pc1.setRemoteDescription(t));
    }
    handleStream = () => {
        let e = this.input.getDelayedStream();
        (this.senders.forEach((e) => this.pc1.removeTrack(e)),
            (this.senders = [...e.getAudioTracks().map((t) => this.pc1.addTrack(t, e))]),
            this.handshake());
    };
    handleTrack = (e) => {
        e.streams[0].getTracks().forEach((e) => {
            (this.createOutput(e.id, e),
                (e.onmute = () => {
                    this.destroyOutput(e.id, e);
                }));
        });
    };
}
class e4 extends R.EventEmitter {
    id;
    stream;
    pool;
    streamId;
    static async get(e, t, n) {
        let i = {
            audio: t && { echoCancellation: !1, noiseSuppression: !1, autoGainControl: !1 },
            video: { ...e, frameRate: 30 },
        };
        if (navigator.mediaDevices?.getDisplayMedia != null)
            return new e4(await navigator.mediaDevices.getDisplayMedia(i), n);
        throw Error("UNKNOWN");
    }
    constructor(e, t) {
        (super(),
            e.getVideoTracks().forEach((e) => {
                e.onended = () => {
                    this.emit("desktopsourceend");
                };
            }),
            (this.id = e.getVideoTracks()[0].label),
            (this.stream = e),
            (this.streamId = (0, X.ju)(e)),
            (this.pool = t));
    }
    reuse() {
        (this.removeAllListeners(), this.pool.release(this));
    }
    destroy() {
        (this.removeAllListeners(), (0, X.it)(this.streamId), this.stream.getTracks().forEach((e) => e.stop()));
    }
    reset() {
        this.refreshSpeaking();
    }
    getStreamId() {
        return this.streamId;
    }
    refreshSpeaking() {
        this.emit(
            "speaking",
            this.stream.getAudioTracks().some((e) => e.enabled),
        );
    }
}
class e5 {
    pool = {};
    async acquire(e, t) {
        let n = await e4.get(e, t, this);
        return ((this.pool[n.id] = n), n);
    }
    get(e) {
        let t = this.pool[e];
        return (delete this.pool[e], t);
    }
    release(e) {
        if (e.pool !== this) throw Error("DesktopInputPool: Input not from this pool");
        this.pool[e.id] = e;
    }
}
var e8 = n(935399),
    e7 = n(503698),
    e9 = n.n(e7),
    te = n(51906);
function tt(e) {
    let { streamId: t, paused: n = !1, onReady: i, onResize: r, onVideoElement: a, className: s, ...l } = e,
        o = A.useRef(null),
        d = A.useRef({ width: 0, height: 0 });
    (A.useLayoutEffect(() => (a?.(o.current), () => a?.(null)), [a]),
        A.useLayoutEffect(() => {
            let e = o.current;
            if (null != e)
                return (
                    (0, O.NM)(t),
                    (e.srcObject = (0, X.yL)(t)),
                    () => {
                        ((0, O.gm)(t), (e.srcObject = null), e.load());
                    }
                );
        }, [t]),
        A.useEffect(
            () => (
                n ? (o.current?.pause(), (0, O.gm)(t)) : (0, te.yO)(o.current?.play()),
                () => {
                    n && (0, O.NM)(t);
                }
            ),
            [n],
        ));
    let u = A.useCallback(() => {
        let { width: e, height: t } = d.current,
            n = o.current?.videoWidth ?? 0,
            i = o.current?.videoHeight ?? 0;
        if (e !== n || t !== i) {
            let e = { width: n, height: i };
            (r?.(e), (d.current = e));
        }
    }, [r]);
    A.useLayoutEffect(() => {
        let e = o.current;
        if (null != e) return (e.addEventListener("resize", u), () => e.removeEventListener("resize", u));
    }, [u]);
    let c = A.useCallback(() => {
            i?.();
        }, [i]),
        E = A.useCallback(
            (e) => {
                n || e.currentTarget.play();
            },
            [n],
        );
    return (0, _.jsx)("video", {
        className: e9()("media-engine-video", s),
        ref: o,
        autoPlay: !0,
        onPause: E,
        onCanPlayThrough: c,
        muted: !0,
        ...l,
    });
}
function tn(e) {
    let { deviceId: t = b.qe, width: n = 320, height: i = 180, disabled: r = !1, onDeviceChange: a } = e,
        [s, l] = A.useState(null),
        o = A.useMemo(() => new Q(), []);
    return (
        A.useEffect(
            () => (
                o.addListener("video", l),
                o.addListener("permission", () => a?.()),
                () => {
                    o.removeAllListeners();
                }
            ),
            [o, a],
        ),
        (0, e8.l0)(() => {
            o.destroy();
        }),
        A.useEffect(() => {
            r
                ? o.setSource(b.qe)
                : o.setSource(t, {
                      width: n * window.devicePixelRatio,
                      height: i * window.devicePixelRatio,
                      frameRate: 30,
                  });
        }, [t, n, i, r, o]),
        null == s
            ? (0, _.jsx)("div", { className: "media-engine-video", style: { width: n, height: i } })
            : (0, _.jsx)(tt, { streamId: s, style: { width: n, height: i } })
    );
}
let ti = new T.Vy("MediaEngineWebRTC");
class tr extends p.A {
    Video = tt;
    Camera = (e) => (0, _.jsx)(tn, { ...e, onDeviceChange: this.handleDeviceChange });
    _audioContext = null;
    outputVolume = 100;
    sourceId = b.dx;
    sinkId = b.dx;
    videoInputDeviceId = b.qe;
    enabled = !1;
    connections = new Set();
    interacted = !1;
    loopback = null;
    voiceActivityInput = null;
    desktopInputPool = new e5();
    enablePromise = null;
    dave = null;
    maxSupportedProtocolVersion = null;
    constructor() {
        (super(),
            this.on("newListener", this.handleNewListener),
            this.on("removeListener", this.handleRemoveListener),
            (0, O.EV)(this.handleActiveSinksChange),
            (0, C.A)(this));
    }
    destroy() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        (null != this.voiceActivityInput && (this.voiceActivityInput.destroy(), (this.voiceActivityInput = null)),
            this.eachConnection((t) => t.destroy(e)),
            this.emit(N.b.Destroy),
            this.removeAllListeners());
    }
    interact() {
        (this.interacted || (document.createElement("audio").play(), (this.interacted = !0)),
            this.eachConnection((e) => e.interact()));
    }
    static supported() {
        return (
            !__OVERLAY__ &&
            (eu.Hz && null != window.AudioContext && null != window.RTCPeerConnection
                ? (n(528416), !0)
                : (ti.info("WebRTC is not supported on", f().name, f().version), !1))
        );
    }
    supported() {
        return !0;
    }
    supports(e) {
        switch (e) {
            case b.O5.AUDIO_INPUT_DEVICE:
                return D;
            case b.O5.AUDIO_OUTPUT_DEVICE:
                return v;
            case b.O5.VIDEO:
                return eu.g7;
            case b.O5.DESKTOP_CAPTURE:
                return navigator.mediaDevices?.getDisplayMedia != null;
            case b.O5.VOICE_PROCESSING:
                return "Chrome" === f().name;
            case b.O5.NATIVE_PING:
            case b.O5.DIAGNOSTICS:
                return eu.fA;
            case b.O5.DESKTOP_CAPTURE_APPLICATIONS:
            case b.O5.LOOPBACK:
            case b.O5.NOISE_SUPPRESSION:
            case b.O5.AUTOMATIC_GAIN_CONTROL:
                return "Safari" !== f().name;
            case b.O5.NOISE_CANCELLATION:
                return g()();
            case b.O5.QOS:
            case b.O5.ATTENUATION:
            case b.O5.AUTOMATIC_VAD:
            case b.O5.LEGACY_AUDIO_SUBSYSTEM:
            case b.O5.EXPERIMENTAL_AUDIO_SUBSYSTEM:
            case b.O5.AUTOMATIC_AUDIO_SUBSYSTEM:
            case b.O5.AUDIO_SUBSYSTEM_DEFERRED_SWITCH:
            case b.O5.DEBUG_LOGGING:
            case b.O5.VOICE_PANNING:
            case b.O5.AUTO_ENABLE:
            case b.O5.DESKTOP_CAPTURE_FORMAT:
            case b.O5.VIDEO_HOOK:
            case b.O5.AEC_DUMP:
            case b.O5.DISABLE_VIDEO:
            case b.O5.CONNECTION_REPLAY:
            case b.O5.SIMULCAST:
            case b.O5.SCREEN_CAPTURE_KIT:
            default:
                return !1;
        }
    }
    getAudioContext() {
        return (null == this._audioContext && (this._audioContext = new AudioContext()), this._audioContext);
    }
    connect(e, t, n) {
        var i;
        let r,
            a,
            { ssrc: s, address: l, port: o, modes: d, streamUserId: u, streamParameters: c, experiments: _ } = n,
            E =
                ((i = {
                    context: e,
                    userId: t,
                    audioContext: this.getAudioContext(),
                    streamParameters: c,
                    dave: this.dave,
                    transientKeys: null != this.dave ? eX() : null,
                    experiments: _,
                }),
                (r = `${null != f().name && "" !== f().name ? f().name : "unknown"} ${null != f().version && "" !== f().version ? f().version : "unknown"}`),
                (a = new T.Vy(`Connection(${i.context})`)),
                eu.PF ? (a.info(`Using Unified Plan (${r})`), new eZ(i)) : (a.info(`Using Plan B (${r})`), new e1(i)));
        return (
            (E.streamUserId = u),
            E.setOutputVolume(this.outputVolume),
            E.setSinkId(this.sinkId),
            E.once(S.y.Destroy, (e) => {
                (this.connections.delete(e), 0 === this.connections.size && null != eK && (eK.delete(), (eK = null)));
            }),
            E.on(S.y.Silence, (e) => this.emit(N.b.Silence, e)),
            E.on(S.y.DesktopSourceEnd, this.handleDesktopSourceEnd),
            E.on(S.y.AudioPermission, this.handleAudioPermission),
            E.on(S.y.VideoPermission, this.handleVideoPermission),
            this.interacted && E.interact(),
            e === b.x.DEFAULT && (E.setAudioSource(this.sourceId), this.enabled && E.input.enableAudioInput()),
            this.connections.add(E),
            this.emit(N.b.Connection, E),
            E
        );
    }
    findConnection(e) {
        return Array.from(this.connections).find((t) => null == e || t.context === e);
    }
    eachConnection(e, t) {
        this.connections.forEach((n) => {
            (null == t || n.context === t) && e(n);
        });
    }
    async enable() {
        if (null != this.enablePromise) return void (await this.enablePromise);
        this.enablePromise = this._enable();
        try {
            await this.enablePromise;
        } finally {
            this.enablePromise = null;
        }
    }
    async _enable() {
        if (this.enabled) return;
        await this.getAudioContext().audioWorklet.addModule(e2);
        let e = new j(this.getAudioContext());
        e.on("permission", this.handleAudioPermission);
        try {
            (await e.enable(),
                "Firefox" === f().name && (await this.handleDeviceChange()),
                (this.enabled = !0),
                this.eachConnection((e) => e.input.enableAudioInput(), b.x.DEFAULT),
                this.voiceActivityInput?.enable());
        } finally {
            e.destroy();
        }
    }
    setAudioMixerOptions(e) {}
    getSpatialAudioVersion() {
        return 0;
    }
    getSpatialAudioHrtfFiles() {
        return { directory: null, files: [] };
    }
    getSpatialAudioStats(e) {
        return Promise.resolve(null);
    }
    setInputVolume(e) {}
    setOutputVolume(e) {
        ((this.outputVolume = e), this.connections.forEach((t) => t.setOutputVolume(e)));
    }
    getNoiseCancellationStats() {
        return Promise.reject(Error("getNoiseCancellationStats is not supported on browsers."));
    }
    setNoiseCancellationEnableStats(e) {}
    setNoiseCancellationDuringProcessing(e) {}
    getAudioInputDevices() {
        return G();
    }
    setAudioInputDevice(e) {
        let t = this.sourceId;
        ((this.sourceId = e),
            this.eachConnection((t) => t.setAudioSource(e), b.x.DEFAULT),
            this.voiceActivityInput?.setSource(e),
            this.loopback?.setAudioSource(e),
            this.emit(N.b.SelectedDeviceChange, b.oh.AUDIO_INPUT, t, e));
    }
    getAudioOutputDevices() {
        return (async function () {
            return (await w())[b.oh.AUDIO_OUTPUT];
        })();
    }
    setAudioOutputDevice(e) {
        let t = this.sinkId;
        ((this.sinkId = e),
            this.connections.forEach((t) => t.setSinkId(e)),
            this.loopback?.setAudioSink(e),
            this.emit(N.b.SelectedDeviceChange, b.oh.AUDIO_OUTPUT, t, e));
    }
    getVideoInputDevices() {
        return x();
    }
    setVideoInputDevice(e) {
        ((this.videoInputDeviceId = e), this.eachConnection((t) => t.setVideoSource(e), b.x.DEFAULT));
    }
    getVideoInputDeviceId() {
        return this.videoInputDeviceId;
    }
    setAsyncVideoInputDeviceInit(e) {}
    getCodecCapabilities(e) {
        e("");
    }
    async getDesktopSource(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return (await this.desktopInputPool.acquire(e, t)).id;
    }
    getScreenPreviews(e, t, n) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    getWindowPreviews(e, t, n) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    getSingleWindowPreview(e, t, n, i) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    setClipsModulePath(e) {}
    setClipsDataPath(e) {}
    hasClipsV3Support() {
        return !1;
    }
    setClipsV3MLEnabled(e) {}
    setClipsRecordingEnabled(e) {}
    setClipsCaptureOverrides(e) {}
    setClipsUIActive(e) {}
    setClipBufferLength(e) {}
    getSystemSteadyClockNowMs() {
        return null;
    }
    saveClipEx(e) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    updateClipMetadata(e, t) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    exportClipToFile(e, t, n) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    setClipsPerfMonitoring(e, t, n) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    saveScreenshot(e, t, n, i, r) {
        return Promise.reject(Error("UNSUPPORTED"));
    }
    setGoLiveSource(e, t) {
        if (null == e) this.eachConnection((e) => e.setDesktopInput(null), t);
        else if (null != e.desktopDescription && null != this.findConnection(t)) {
            I()(t === b.x.STREAM, "Go live context is not STREAM");
            let n = !1,
                i = this.desktopInputPool.get(e.desktopDescription.id);
            if (null == i) return;
            (this.eachConnection((e) => {
                e.streamUserId === e.userId && ((n = !0), e.setDesktopInput(i));
            }, t),
                n || this.desktopInputPool.release(i));
        }
    }
    setClipsSource(e) {}
    startSnapshotCapture(e, t) {}
    stopSnapshotCapture() {}
    setSnapshotSource(e) {}
    getSnapshotStats() {
        return Promise.resolve(null);
    }
    setClipsQualitySettings(e, t, n, i) {
        return !1;
    }
    setSoundshareSource(e, t, n) {}
    setAudioSubsystem(e) {}
    queueAudioSubsystem(e) {}
    setOffloadAdmControls(e) {}
    updateFieldTrial(e, t) {}
    getAudioSubsystem() {
        return b.rB.STANDARD;
    }
    getAudioLayer() {
        return "";
    }
    getDebugLogging() {
        return !1;
    }
    setDebugLogging(e) {}
    writeAudioDebugState() {
        return Promise.reject(Error("Audio debug state is not supported."));
    }
    setAudioInputBypassSystemProcessing(e) {}
    setAudioOutputBufferDurationMs(e) {}
    setLoopback(e, t) {
        e && null == this.loopback
            ? (this.enable(),
              (this.loopback = new e6(this.getAudioContext(), this.sourceId, this.sinkId)),
              this.loopback.setNoiseCancellation(t.noiseCancellation))
            : e || null == this.loopback || (this.loopback.stop(), (this.loopback = null));
    }
    getLoopback() {
        return null != this.loopback;
    }
    getCodecSurvey() {
        return Promise.reject(Error("getCodecSurvey is not implemented on MediaEngine of browsers."));
    }
    startAecDump() {}
    stopAecDump() {}
    setAecDump(e) {}
    startRecordingRawSamples(e) {
        throw Error("startRecordingRawSamples is not supported on browsers.");
    }
    stopRecordingRawSamples() {
        throw Error("stopRecordingRawSamples is not supported on browsers.");
    }
    processBatchAudioFiles(e, t, n, i) {
        throw Error("processBatchAudioFiles is not supported on browsers.");
    }
    cancelBatchAudioProcessing() {
        throw Error("cancelBatchAudioProcessing is not supported on browsers.");
    }
    createReplayConnection(e, t) {
        throw Error("Connection replay is not supported.");
    }
    setOnVideoContainerResized(e) {}
    setMaxSyncDelayOverride(e) {}
    rankRtcRegions(e) {
        return Promise.reject(Error("RTC region latency test is not supported."));
    }
    applyMediaFilterSettings(e) {
        return Promise.resolve();
    }
    startLocalAudioRecording() {
        return Promise.reject(Error("startLocalAudioRecording is not supported."));
    }
    stopLocalAudioRecording(e) {}
    startMicrophoneStream(e) {}
    stopMicrophoneStream() {
        return Promise.resolve();
    }
    setHasFullbandPerformance(e) {}
    setNcModels(e) {}
    getSupportedSecureFramesProtocolVersion() {
        if (null == this.maxSupportedProtocolVersion)
            throw Error("getSupportedSecureFramesProtocolVersion called before DAVE was initialized");
        return this.maxSupportedProtocolVersion;
    }
    getSupportedBandwidthEstimationExperiments(e) {
        e([]);
    }
    getMLSSigningKey(e, t) {
        return Promise.reject(Error("getMLSSigningKey is not supported."));
    }
    generateDavePairwiseFingerprint(e, t, n, i, r) {
        return Promise.reject(Error("generateDavePairwiseFingerprint is not supported."));
    }
    setSidechainCompression(e) {}
    setSidechainCompressionStrength(e) {}
    setVoiceSampleRateCap(e) {}
    setVoiceChannelCountCap(e) {}
    setNativeDesktopVideoSourcePickerActive(e) {}
    presentNativeScreenSharePicker(e) {}
    releaseNativeDesktopVideoSourcePickerStream() {}
    getSystemMicrophoneMode() {
        return Promise.resolve("");
    }
    showSystemCaptureConfigurationUI(e) {}
    async fetchAsyncResources(e) {
        if (!e.fetchDave) {
            this.maxSupportedProtocolVersion = 0;
            return;
        }
        if (!ez())
            throw (
                (this.maxSupportedProtocolVersion = 0), Error("Encoded transforms are not supported on this platform.")
            );
        if ("object" != typeof WebAssembly)
            throw ((this.maxSupportedProtocolVersion = 0), Error("WebAssembly is not supported on this platform."));
        try {
            let e = await (null != eW
                ? eW
                : (eW = (async function () {
                      let e;
                      try {
                          e = await Promise.all([n.e(95625), n.e(174086), n.e(563197), n.e(218269), n.e(483083)]).then(
                              n.bind(n, 882566),
                          );
                      } catch (e) {
                          throw (ej.error("Failed to load DAVE module", e), e);
                      }
                      try {
                          let t = await e.DaveModuleFactory(e$);
                          return (ej.info("Successfully initialized DAVE"), (eY = t), t);
                      } catch (e) {
                          throw (ej.error("Failed to initialize DAVE", e), e);
                      }
                  })()));
            ((this.dave = e),
                eX(),
                (this.maxSupportedProtocolVersion = e.MaxSupportedProtocolVersion()),
                ti.info("Successfully initialized DAVE, version:", this.maxSupportedProtocolVersion));
        } catch (e) {
            throw ((this.maxSupportedProtocolVersion = 0), ti.error("Failed to initialize DAVE", e), e);
        }
    }
    getDeviceOSVolume(e) {
        return Promise.resolve(void 0);
    }
    getDeviceOSMuted(e) {
        return Promise.resolve(void 0);
    }
    getDeviceAudioEffects(e) {
        return Promise.reject(Error("Device audio effect querying not supported on browsers."));
    }
    handleActiveSinksChange = (e, t) => {
        this.connections.forEach((n) =>
            n.setHasActiveVideoOutputSink(e, t, "MediaEngineWebRTC.handleActiveSinksChange"),
        );
    };
    handleNewListener = (e) => {
        switch (e) {
            case N.b.DeviceChange:
                null != navigator.mediaDevices &&
                    null == navigator.mediaDevices.ondevicechange &&
                    ((navigator.mediaDevices.ondevicechange = () => {
                        this.handleDeviceChange();
                    }),
                    this.handleDeviceChange());
                break;
            case N.b.VoiceActivity:
                null == this.voiceActivityInput &&
                    ((this.voiceActivityInput = new j(this.getAudioContext())),
                    this.voiceActivityInput.setSource(this.sourceId),
                    this.voiceActivityInput.on("voiceactivity", this.handleVoiceActivity),
                    this.enabled && this.voiceActivityInput.enable());
        }
    };
    handleRemoveListener = (e) => {
        switch (e) {
            case N.b.DeviceChange:
                navigator.mediaDevices?.ondevicechange != null &&
                    0 === this.listenerCount(N.b.DeviceChange) &&
                    (navigator.mediaDevices.ondevicechange = null);
                break;
            case N.b.VoiceActivity:
                null != this.voiceActivityInput &&
                    0 === this.listenerCount(N.b.VoiceActivity) &&
                    (this.voiceActivityInput.destroy(), (this.voiceActivityInput = null));
        }
    };
    handleDeviceChange = async () => {
        let [e, t, n] = await (async function () {
            let e = await w();
            return [e[b.oh.AUDIO_INPUT], e[b.oh.AUDIO_OUTPUT], e[b.oh.VIDEO_INPUT]];
        })();
        this.emit(N.b.DeviceChange, e, t, n);
    };
    handleVoiceActivity = (e) => {
        this.emit(N.b.VoiceActivity, e, 0);
    };
    handleDesktopSourceEnd = () => {
        this.emit(N.b.DesktopSourceEnd);
    };
    handleAudioPermission = (e) => {
        (this.emit(N.b.AudioPermission, e), this.handleDeviceChange());
    };
    handleVideoPermission = (e) => {
        (this.emit(N.b.VideoPermission, e), this.handleDeviceChange());
    };
}
