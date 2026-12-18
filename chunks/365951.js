var i = n(855986),
    l = n(73153),
    s = n(693755),
    r = n(652215);
let a = Object.freeze({ enabled: void 0, size: 0.1, position: r.CUs.TOP_LEFT }),
    o = { ...a };
class u extends i.Ay.DeviceSettingsStore {
    static displayName = "MediaPipSettingsStore";
    static persistKey = "MediaPipSettingsStore";
    static migrations = [
        (e) => {
            let { enabled: t, educationShown: n, ...i } = e ?? {};
            return i;
        },
    ];
    initialize(e) {
        (((o = { ...a, ...e }).size = (0, s.Us)(o.size)),
            Object.values(r.CUs).includes(o.position) || (o.position = a.position));
    }
    getUserAgnosticState() {
        return o;
    }
    get settings() {
        return o;
    }
    isEnabled() {
        return !1 !== o.enabled;
    }
    shouldShowEducation() {
        return void 0 === o.enabled;
    }
}
let h = new u(l.h, {
    MEDIA_PIP_SETTINGS_UPDATE: function (e) {
        let { type: t, ...n } = e;
        (o = { ...o, ...n }).size = (0, s.Us)(o.size);
    },
});
n.d(t, {}, { A: h });
