n.d(t, { A: () => T });
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(506774),
    l = n(73153),
    o = n(340344);
let d = (0, n(945810).mj)({
    name: "2026-11-certified-device-store-removal",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
function c(e, t) {
    return d.getConfig({ location: e }, { autoTrackExposure: t }).enabled;
}
var u = n(731854);
let _ = "CertifiedDeviceStore",
    E = {},
    A = {},
    f = !1;
function h(e) {
    let t = A[e];
    if (!(null == t || c("CertifiedDeviceStore", !1))) return t;
}
function I(e, t, n) {
    let i = h(e);
    return null != i ? n(i) : t;
}
function p(e, t) {
    let n = E[e];
    (null != n && n.forEach((e) => delete A[e.id]), (E[e] = t), t.forEach((e) => (A[e.id] = e)));
}
function m(e) {
    let { id: t } = e;
    return (f && null != A[t] && c("CertifiedDeviceStore.audioDeviceSelect", !0), !1);
}
class g extends a.Ay.Store {
    static displayName = "CertifiedDeviceStore";
    initialize() {
        this.syncWith([o.A], () => !0);
        let e = s.w.get(_);
        null != e &&
            r().forEach(e, (e, t) => {
                (e.forEach((e) => {
                    "audioinput" === e.type && e.hardwareMute && (e.hardwareMute = !1);
                }),
                    p(t, e));
            });
    }
    isCertified(e) {
        return null != h(e);
    }
    getCertifiedDevice(e) {
        return h(e);
    }
    getCertifiedDeviceName(e, t) {
        let n = this.getCertifiedDevice(e);
        return null != n ? `${n.vendor.name} ${n.model.name}` : t;
    }
    getCertifiedDeviceByType(e) {
        let t = r().find(A, (t) => t.type === e);
        return null != t ? h(t.id) : void 0;
    }
    isHardwareMute(e) {
        return I(e, !1, (e) => e.type === u.oh.AUDIO_INPUT && e.hardwareMute);
    }
    hasEchoCancellation(e) {
        return I(e, !1, (e) => e.type === u.oh.AUDIO_INPUT && e.echoCancellation);
    }
    hasNoiseSuppression(e) {
        return I(e, !1, (e) => e.type === u.oh.AUDIO_INPUT && e.noiseSuppression);
    }
    hasAutomaticGainControl(e) {
        return I(e, !1, (e) => e.type === u.oh.AUDIO_INPUT && e.automaticGainControl);
    }
    getVendor(e) {
        return I(e, null, (e) => e.vendor);
    }
    getModel(e) {
        return I(e, null, (e) => e.model);
    }
}
let T = new g(l.h, {
    CERTIFIED_DEVICES_SET: function (e) {
        let { applicationId: t, devices: n } = e;
        (p(t, n), s.w.set(_, E));
    },
    VOICE_CHANNEL_SELECT: function (e) {
        let { channelId: t, currentVoiceChannelId: n } = e;
        return (
            (f = null != t),
            null != t && t !== n && (r().isEmpty(A) || c("CertifiedDeviceStore.voiceChannelSelect", !0), !1)
        );
    },
    AUDIO_SET_INPUT_DEVICE: m,
    AUDIO_SET_OUTPUT_DEVICE: m,
});
