n.d(t, { A: () => g });
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(499979),
    l = n(73153),
    o = n(283047),
    d = n(24898),
    u = n(287809),
    c = n(731854);
let _ = {
        inputDeviceFrecency: c.oh.AUDIO_INPUT,
        outputDeviceFrecency: c.oh.AUDIO_OUTPUT,
        videoDeviceFrecency: c.oh.VIDEO_INPUT,
    },
    E = {
        afterCompute: () => {},
        computeBonus: () => 100,
        lookupKey: (e) => e,
        maxSamples: 256,
        numFrequentlyItems: 1 / 0,
    };
function f(e, t) {
    let { oldId: n } = t;
    if (!m.isSampling(e)) return !1;
    (m.stopSampling(e, n), m.startSampling(e));
}
let A = { [c.oh.AUDIO_INPUT]: new s.W0(), [c.oh.AUDIO_OUTPUT]: new s.W0(), [c.oh.VIDEO_INPUT]: new s.W0() },
    h = { [c.oh.AUDIO_INPUT]: {}, [c.oh.AUDIO_OUTPUT]: {}, [c.oh.VIDEO_INPUT]: {} },
    I = { [c.oh.AUDIO_INPUT]: new o.A(E), [c.oh.AUDIO_OUTPUT]: new o.A(E), [c.oh.VIDEO_INPUT]: new o.A(E) };
class p extends a.Ay.PersistedStore {
    static displayName = "DeviceFrecencyStore";
    static persistKey = "DeviceFrecencyStore";
    static migrations = [(e) => r().mapKeys(e, (e, t) => _[t])];
    initialize(e) {
        (this.waitFor(d.Ay, u.default),
            [c.oh.AUDIO_INPUT, c.oh.AUDIO_OUTPUT, c.oh.VIDEO_INPUT].forEach((t) => {
                (e?.[t] != null && I[t].overwriteHistory(e[t]), A[t].reset());
            }));
    }
    reset() {
        [c.oh.AUDIO_INPUT, c.oh.AUDIO_OUTPUT, c.oh.VIDEO_INPUT].forEach((e) => {
            (A[e].reset(), (h[e] = {}));
        });
    }
    track(e, t, n) {
        (null == h[e][t] && (h[e][t] = 0), (h[e][t] += n), I[e].track(t, { usesSinceLastTrack: n }));
    }
    isSampling(e) {
        return A[e].isRunning();
    }
    startSampling(e) {
        A[e].start();
    }
    stopSampling(e, t) {
        let n = A[e];
        n.stop();
        let i = n.elapsed().asMilliseconds();
        if (i > 0) {
            let n =
                t ??
                {
                    [c.oh.AUDIO_INPUT]: { getCurrentDeviceId: (e) => e.getInputDeviceId() },
                    [c.oh.AUDIO_OUTPUT]: { getCurrentDeviceId: (e) => e.getOutputDeviceId() },
                    [c.oh.VIDEO_INPUT]: { getCurrentDeviceId: (e) => e.getVideoDeviceId() },
                }[e].getCurrentDeviceId(d.Ay);
            this.track(e, n, i);
        }
        n.reset();
    }
    getState() {
        return {
            [c.oh.AUDIO_INPUT]: I[c.oh.AUDIO_INPUT].usageHistory,
            [c.oh.AUDIO_OUTPUT]: I[c.oh.AUDIO_OUTPUT].usageHistory,
            [c.oh.VIDEO_INPUT]: I[c.oh.VIDEO_INPUT].usageHistory,
        };
    }
    getDeviceIdsSortedByFrecency(e) {
        return I[e].frequently;
    }
    getUsageStats() {
        let e = { [c.oh.AUDIO_INPUT]: [], [c.oh.AUDIO_OUTPUT]: [], [c.oh.VIDEO_INPUT]: [] };
        return (
            [c.oh.AUDIO_INPUT, c.oh.AUDIO_OUTPUT].forEach((t) => {
                (this.isSampling(t) && (this.stopSampling(t), this.startSampling(t)), (e[t] = Object.entries(h[t])));
            }),
            {
                duration_input_device_used_ids: e[c.oh.AUDIO_INPUT].map((e) => {
                    let [t, n] = e;
                    return t;
                }),
                duration_input_device_used_ms: e[c.oh.AUDIO_INPUT].map((e) => {
                    let [t, n] = e;
                    return n;
                }),
                duration_output_device_used_ids: e[c.oh.AUDIO_OUTPUT].map((e) => {
                    let [t, n] = e;
                    return t;
                }),
                duration_output_device_used_ms: e[c.oh.AUDIO_OUTPUT].map((e) => {
                    let [t, n] = e;
                    return n;
                }),
            }
        );
    }
}
let m = new p(l.h, {
        AUDIO_SET_INPUT_DEVICE: (e) => f(c.oh.AUDIO_INPUT, e),
        AUDIO_SET_OUTPUT_DEVICE: (e) => f(c.oh.AUDIO_OUTPUT, e),
        MEDIA_ENGINE_SET_VIDEO_DEVICE: (e) => f(c.oh.VIDEO_INPUT, e),
        SPEAKING: function (e) {
            let { context: t, userId: n, speakingFlags: i } = e;
            if (t !== c.x.DEFAULT) return !1;
            let r = u.default.getCurrentUser()?.id;
            if (null == r) return !1;
            let a = n === r ? c.oh.AUDIO_INPUT : c.oh.AUDIO_OUTPUT;
            if (i === c.ME.NONE && m.isSampling(a)) m.stopSampling(a);
            else {
                if (i === c.ME.NONE || m.isSampling(a)) return !1;
                m.startSampling(a);
            }
        },
        RTC_CONNECTION_CLIENT_CONNECT: function () {
            m.reset();
        },
    }),
    g = m;
