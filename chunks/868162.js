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
let A = { ignoredDevices: {} },
    _ = A,
    E = !1,
    p = {},
    T = {},
    g = {},
    m = { id: null, justChanged: !1 },
    N = { id: null, justChanged: !1 },
    f = /\((.+)\)\s*$/;
function I(e) {
    if ((0, u.uo)() === u.fg.WINDOWS) {
        let t = e.name.match(f);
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
class x extends s.Ay.DeviceSettingsStore {
    static displayName = "ConnectedDeviceStore";
    static persistKey = "ConnectedDeviceStore";
    static migrations = [(e) => (null == e.ignoredDevices ? { ...e, ignoredDevices: {} } : e)];
    initialize(e) {
        (this.waitFor(c.Ay, o.A, d.A), (_ = e ?? A));
    }
    getUserAgnosticState() {
        return _;
    }
    get initialized() {
        return E;
    }
    get lastDeviceConnected() {
        return g;
    }
    get inputDevices() {
        return p;
    }
    get lastInputSystemDevice() {
        return m;
    }
    get outputDevices() {
        return T;
    }
    get lastOutputSystemDevice() {
        return N;
    }
}
let v = new x(l.h, {
    MEDIA_ENGINE_DEVICES: function (e) {
        let { inputDevices: t, outputDevices: n } = e,
            i = {};
        ((m.justChanged = !1),
            t.forEach((e) => {
                if (e.id === C.dx) {
                    let t = e.originalId ?? e.originalName;
                    (t !== m.id && (m.justChanged = !0), (m.id = t));
                    return;
                }
                i[I(e)] = e.id;
            }));
        let s = {};
        if (
            ((N.justChanged = !1),
            n.forEach((e) => {
                if (e.id === C.dx) {
                    let t = e.originalId ?? e.originalName;
                    (t !== N.id && (N.justChanged = !0), (N.id = t));
                    return;
                }
                s[I(e)] = e.id;
            }),
            !E)
        ) {
            ((p = i), (T = s), (E = !0));
            return;
        }
        let l = Object.keys(p),
            a = Object.keys(i),
            o = Object.keys(T),
            c = Object.keys(s),
            u = r().difference(l, a),
            A = r().difference(o, c),
            _ = r().difference(a, l),
            f = r().difference(c, o);
        return (
            (u.length > 0 || A.length > 0) && (g = {}),
            d.A.isConnected() &&
                (_.forEach((e) => {
                    g[e] = S(g[e], e, h.E.INPUT);
                }),
                f.forEach((e) => {
                    g[e] = S(g[e], e, h.E.OUTPUT);
                })),
            !(r().isEqual(l, a) && r().isEqual(o, c)) && ((p = i), (T = s), !0)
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
            let e = p[t];
            null != e && a.default.setInputDevice(e, { location: i });
        }
        if (n === h.f.OUTPUT || n === h.f.INPUT_AND_OUTPUT) {
            let e = T[t];
            null != e && a.default.setOutputDevice(e, { location: i });
        }
        g = {};
    },
    CONNECTED_DEVICE_DONT_SWITCH: function () {
        g = {};
    },
    CONNECTED_DEVICE_IGNORE: function (e) {
        let { displayName: t } = e;
        ((_.ignoredDevices[t] = !0), (g = {}));
    },
    CONNECTED_DEVICE_NEVER_SHOW_MODAL: function (e) {
        let { neverShowModal: t } = e;
        (t && (g = {}), (_.neverShowModal = t));
    },
});
n.d(t, {}, { A: v, x: I });
