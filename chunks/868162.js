var i = n(435558),
    r = n.n(i),
    l = n(855986),
    s = n(73153),
    a = n(827343),
    o = n(617617),
    c = n(24898),
    u = n(495867),
    d = n(723702),
    h = n(792205),
    _ = n(731854);
let A = { ignoredDevices: {} },
    C = A,
    E = !1,
    f = {},
    g = {},
    p = {},
    m = { id: null, justChanged: !1 },
    T = { id: null, justChanged: !1 },
    N = /\((.+)\)\s*$/;
function S(e) {
    if ((0, d.uo)() === d.fg.WINDOWS) {
        let t = e.name.match(N);
        if (null != t) return t[1];
    }
    return e.name;
}
function I(e, t, n) {
    return null == e || e.displayName !== t
        ? { displayName: t, type: n }
        : (e.type === h.E.INPUT && n === h.E.OUTPUT) || (e.type === h.E.OUTPUT && n === h.E.INPUT)
          ? { displayName: t, type: h.E.INPUT_AND_OUTPUT }
          : e;
}
function O() {
    let e = !r().isEmpty(p);
    return (e && (p = {}), e);
}
class L extends l.Ay.DeviceSettingsStore {
    static displayName = "ConnectedDeviceStore";
    static persistKey = "ConnectedDeviceStore";
    static migrations = [(e) => (null == e.ignoredDevices ? { ...e, ignoredDevices: {} } : e)];
    initialize(e) {
        (this.waitFor(c.Ay, o.A, u.A), (C = e ?? A));
    }
    getUserAgnosticState() {
        return C;
    }
    get initialized() {
        return E;
    }
    get lastDeviceConnected() {
        return p;
    }
    get inputDevices() {
        return f;
    }
    get lastInputSystemDevice() {
        return m;
    }
    get outputDevices() {
        return g;
    }
    get lastOutputSystemDevice() {
        return T;
    }
}
let b = new L(s.h, {
    MEDIA_ENGINE_DEVICES: function (e) {
        let { inputDevices: t, outputDevices: n } = e,
            i = {};
        ((m.justChanged = !1),
            t.forEach((e) => {
                if (e.id === _.dx) {
                    let t = e.originalId ?? e.originalName;
                    (t !== m.id && (m.justChanged = !0), (m.id = t));
                    return;
                }
                i[S(e)] = e.id;
            }));
        let l = {};
        if (
            ((T.justChanged = !1),
            n.forEach((e) => {
                if (e.id === _.dx) {
                    let t = e.originalId ?? e.originalName;
                    (t !== T.id && (T.justChanged = !0), (T.id = t));
                    return;
                }
                l[S(e)] = e.id;
            }),
            !E)
        ) {
            ((f = i), (g = l), (E = !0));
            return;
        }
        let s = Object.keys(f),
            a = Object.keys(i),
            o = Object.keys(g),
            c = Object.keys(l),
            d = r().difference(s, a),
            A = r().difference(o, c),
            C = r().difference(a, s),
            N = r().difference(c, o);
        return (
            (d.length > 0 || A.length > 0) && (p = {}),
            u.A.isConnected() &&
                (C.forEach((e) => {
                    p[e] = I(p[e], e, h.E.INPUT);
                }),
                N.forEach((e) => {
                    p[e] = I(p[e], e, h.E.OUTPUT);
                })),
            !(r().isEqual(s, a) && r().isEqual(o, c)) && ((f = i), (g = l), !0)
        );
    },
    RTC_CONNECTION_STATE: function () {
        let e = u.A.isDisconnected() && !r().isEmpty(p);
        return (e && (p = {}), e);
    },
    AUDIO_SET_INPUT_DEVICE: O,
    AUDIO_SET_OUTPUT_DEVICE: O,
    CONNECTED_DEVICE_SWITCH: function (e) {
        let { displayName: t, connectedDevicePreference: n, location: i } = e;
        if (n === h.f.INPUT || n === h.f.INPUT_AND_OUTPUT) {
            let e = f[t];
            null != e && a.default.setInputDevice(e, { location: i });
        }
        if (n === h.f.OUTPUT || n === h.f.INPUT_AND_OUTPUT) {
            let e = g[t];
            null != e && a.default.setOutputDevice(e, { location: i });
        }
        p = {};
    },
    CONNECTED_DEVICE_DONT_SWITCH: function () {
        p = {};
    },
    CONNECTED_DEVICE_IGNORE: function (e) {
        let { displayName: t } = e;
        ((C.ignoredDevices[t] = !0), (p = {}));
    },
    CONNECTED_DEVICE_NEVER_SHOW_MODAL: function (e) {
        let { neverShowModal: t } = e;
        (t && (p = {}), (C.neverShowModal = t));
    },
});
n.d(t, {}, { A: b, x: S });
