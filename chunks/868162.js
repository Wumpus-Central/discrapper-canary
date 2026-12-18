var i = n(435558),
    r = n.n(i),
    s = n(855986),
    l = n(73153),
    a = n(827343),
    o = n(617617),
    c = n(24898),
    d = n(495867),
    u = n(723702),
    h = n(792205),
    C = n(731854);
let E = { ignoredDevices: {} },
    A = E,
    _ = !1,
    T = {},
    p = {},
    g = {},
    f = { id: null, justChanged: !1 },
    m = { id: null, justChanged: !1 },
    N = /\((.+)\)\s*$/;
function I(e) {
    if ((0, u.uo)() === u.fg.WINDOWS) {
        let t = e.name.match(N);
        if (null != t) return t[1];
    }
    return e.name;
}
function S(e, t, n) {
    return null == e || e.displayName !== t
        ? { displayName: t, type: n }
        : (e.type === h.E.INPUT && n === h.E.OUTPUT) || (e.type === h.E.OUTPUT && n === h.E.INPUT)
          ? { displayName: t, type: h.E.INPUT_AND_OUTPUT }
          : e;
}
function O() {
    let e = !r().isEmpty(g);
    return (e && (g = {}), e);
}
class L extends s.Ay.DeviceSettingsStore {
    static displayName = "ConnectedDeviceStore";
    static persistKey = "ConnectedDeviceStore";
    static migrations = [(e) => (null == e.ignoredDevices ? { ...e, ignoredDevices: {} } : e)];
    initialize(e) {
        (this.waitFor(c.Ay, o.A, d.A), (A = e ?? E));
    }
    getUserAgnosticState() {
        return A;
    }
    get initialized() {
        return _;
    }
    get lastDeviceConnected() {
        return g;
    }
    get inputDevices() {
        return T;
    }
    get lastInputSystemDevice() {
        return f;
    }
    get outputDevices() {
        return p;
    }
    get lastOutputSystemDevice() {
        return m;
    }
}
let U = new L(l.h, {
    MEDIA_ENGINE_DEVICES: function (e) {
        let { inputDevices: t, outputDevices: n } = e,
            i = {};
        ((f.justChanged = !1),
            t.forEach((e) => {
                if (e.id === C.dx) {
                    let t = e.originalId ?? e.originalName;
                    (t !== f.id && (f.justChanged = !0), (f.id = t));
                    return;
                }
                i[I(e)] = e.id;
            }));
        let s = {};
        if (
            ((m.justChanged = !1),
            n.forEach((e) => {
                if (e.id === C.dx) {
                    let t = e.originalId ?? e.originalName;
                    (t !== m.id && (m.justChanged = !0), (m.id = t));
                    return;
                }
                s[I(e)] = e.id;
            }),
            !_)
        ) {
            ((T = i), (p = s), (_ = !0));
            return;
        }
        let l = Object.keys(T),
            a = Object.keys(i),
            o = Object.keys(p),
            c = Object.keys(s),
            u = r().difference(l, a),
            E = r().difference(o, c),
            A = r().difference(a, l),
            N = r().difference(c, o);
        return (
            (u.length > 0 || E.length > 0) && (g = {}),
            d.A.isConnected() &&
                (A.forEach((e) => {
                    g[e] = S(g[e], e, h.E.INPUT);
                }),
                N.forEach((e) => {
                    g[e] = S(g[e], e, h.E.OUTPUT);
                })),
            !(r().isEqual(l, a) && r().isEqual(o, c)) && ((T = i), (p = s), !0)
        );
    },
    RTC_CONNECTION_STATE: function () {
        let e = d.A.isDisconnected() && !r().isEmpty(g);
        return (e && (g = {}), e);
    },
    AUDIO_SET_INPUT_DEVICE: O,
    AUDIO_SET_OUTPUT_DEVICE: O,
    CONNECTED_DEVICE_SWITCH: function (e) {
        let { displayName: t, connectedDevicePreference: n, location: i } = e;
        if (n === h.f.INPUT || n === h.f.INPUT_AND_OUTPUT) {
            let e = T[t];
            null != e && a.default.setInputDevice(e, { location: i });
        }
        if (n === h.f.OUTPUT || n === h.f.INPUT_AND_OUTPUT) {
            let e = p[t];
            null != e && a.default.setOutputDevice(e, { location: i });
        }
        g = {};
    },
    CONNECTED_DEVICE_DONT_SWITCH: function () {
        g = {};
    },
    CONNECTED_DEVICE_IGNORE: function (e) {
        let { displayName: t } = e;
        ((A.ignoredDevices[t] = !0), (g = {}));
    },
    CONNECTED_DEVICE_NEVER_SHOW_MODAL: function (e) {
        let { neverShowModal: t } = e;
        (t && (g = {}), (A.neverShowModal = t));
    },
});
n.d(t, {}, { A: U, x: I });
