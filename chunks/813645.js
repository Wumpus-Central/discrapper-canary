n.d(t, { A: () => u });
var i = n(855986),
    a = n(73153);
let r = {
    hide_icymi_tab: { description: "Hide ICYMI tab" },
    go_back_to_regular_input: { description: "Go back to regular input" },
    enable_native_markdown: { description: "Enable native markdown parser", defaultValue: !0 },
};
function s(e) {
    return r[e].defaultValue ?? !1;
}
let l = {};
class o extends i.Ay.DeviceSettingsStore {
    static displayName = "LabFeatureStore";
    static persistKey = "LabFeatureStore";
    getUserAgnosticState() {
        return { toggleStates: l };
    }
    initialize(e) {
        for (var t in r) l[t] = e?.toggleStates?.[t] ?? s(t);
    }
    get(e) {
        return l[e] ?? s(e);
    }
    set(e, t) {
        return ((l[e] = t), t);
    }
}
let u = new o(a.h, {
    LAB_FEATURE_TOGGLE: function (e) {
        let { labFeature: t, enabled: n } = e;
        l[t] = n;
    },
});
