var i = n(855986),
    s = n(73153),
    l = n(693755),
    r = n(652215);
let a = Object.freeze({ enabled: !1, size: 0.1, position: r.CUs.TOP_LEFT }),
    o = { ...a };
class u extends i.Ay.DeviceSettingsStore {
    static displayName = "MediaPipSettingsStore";
    static persistKey = "MediaPipSettingsStore";
    initialize(e) {
        (((o = { ...a, ...e }).size = (0, l.Us)(o.size)),
            Object.values(r.CUs).includes(o.position) || (o.position = a.position));
    }
    getUserAgnosticState() {
        return o;
    }
    get settings() {
        return o;
    }
}
let h = new u(s.h, {
    MEDIA_PIP_SETTINGS_UPDATE: function (e) {
        let { type: t, ...n } = e;
        (o = { ...o, ...n }).size = (0, l.Us)(o.size);
    },
});
n.d(t, {}, { A: h });
