n.d(t, { V: () => N, A: () => G });
var i,
    l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    u = n(435558),
    o = n.n(u),
    d = n(855986),
    c = n(205693),
    h = n(451988),
    g = n(834730),
    f = n(452027),
    A = n(43990),
    I = n(866665),
    E = n(827343),
    m = n(765671),
    S = n(646514),
    _ = n(953727);
function p(e) {
    let { width: t = 80, height: n = 28, color: i = "currentColor", foreground: s, ...a } = e,
        u = `pill-frame-pattern-${n}`,
        o = r.useMemo(() => {
            let e;
            return (
                (e = n - 8),
                `m0 0h8v${n}h-8zm4 2c-1.1045695 0-2 .8954305-2 2v${e}c0 1.1045695.8954305 2 2 2s2-.8954305 2-2v-${e}c0-1.1045695-.8954305-2-2-2z`
            );
        }, [n]);
    return (0, l.jsxs)("svg", {
        ...(0, _.A)(a),
        width: t,
        height: n,
        viewBox: `0 0 ${t} ${n}`,
        children: [
            (0, l.jsx)("pattern", {
                id: u,
                width: 8 / t,
                height: "1",
                children: (0, l.jsx)("path", { d: o, fillRule: "evenodd", fill: i, className: s }),
            }),
            (0, l.jsx)("rect", { fill: `url(#${u})`, height: "100%", width: "100%" }),
        ],
    });
}
var C = n(838949),
    N = (((i = {}).BLACK = "BLACK"), (i.GRAY = "GRAY"), i);
let T = { BLACK: C.Ql, GRAY: C.wm },
    v = { sm: 20, md: 28 };
function M(e) {
    return 8 * Math.round(e / 8);
}
function y(e) {
    let {
            notchBackground: t,
            progress: n,
            size: i = "md",
            gradientStart: s = S.A.unsafe_rawColors.YELLOW_260.css,
            gradientEnd: u = S.A.unsafe_rawColors.GREEN_360.css,
            className: o,
            notchClassName: d,
            children: c,
        } = e,
        h = v[i],
        { ref: g, width: f } = (0, m.Ay)(),
        A = r.useMemo(() => (null != f ? M(f) : 0), [f]),
        I = r.useMemo(() => {
            let e = Math.abs(M((A * (100 - Math.max(0, Math.min(100, n)))) / 100) - A);
            return { transform: `translateX(${e}px)` };
        }, [n, A]),
        E = r.useMemo(
            () => ({ width: `${A}px`, background: n <= 0 ? "none" : `linear-gradient(to right, ${s}, ${u})` }),
            [u, s, n, A],
        );
    return (0, l.jsxs)("div", {
        className: C.iE,
        ref: g,
        style: { height: h },
        children: [
            (0, l.jsxs)("div", {
                className: a()(C.kL, o),
                style: E,
                children: [
                    (0, l.jsx)("div", { className: C.qB, style: I }),
                    0 !== A && (0, l.jsx)(p, { width: A, height: h, className: a()(C.DR, T[t], d) }),
                ],
            }),
            c,
        ],
    });
}
var O = n(747016),
    D = n(24898),
    U = n(495867),
    R = n(129230),
    L = n(652215),
    x = n(146587),
    w = n(193221);
class b extends r.PureComponent {
    _initTimeout = new h.Ep();
    _silenceTimeout = new h.Ep();
    _messageTimeout = new h.Ep();
    _micTestStartTime;
    state = { volume: -100, isMicTesting: !1, isDetectingInput: !0, didDeafenUser: !1 };
    componentDidMount() {
        this._initTimeout.start(1e3, this.setupVoiceActivity);
    }
    setupVoiceActivity = () => {
        D.Ay.getMediaEngine().on(c.bg.VoiceActivity, this.handleVoiceActivity);
    };
    componentWillUnmount() {
        (this._initTimeout.stop(),
            this._silenceTimeout.stop(),
            this._micTestStop(),
            D.Ay.getMediaEngine().removeListener(c.bg.VoiceActivity, this.handleVoiceActivity));
    }
    handleVoiceActivity = (e) => {
        let { isMicTesting: t } = this.state;
        if (t && e <= -100) {
            (this._silenceTimeout.isStarted() ||
                this._silenceTimeout.start(2e3, () => {
                    this.setState({ isDetectingInput: !1 });
                }),
                this.setState({ volume: -100 }));
            return;
        }
        (this._silenceTimeout.stop(), this.setState({ volume: e, isDetectingInput: !0 }));
    };
    _micTestStart() {
        let {
                isVoiceConnected: e,
                inputDeviceName: t,
                inputDeviceHardwareId: n,
                inputVolume: i,
                outputDeviceName: l,
                outputDeviceHardwareId: r,
                outputVolume: s,
                inputMode: a,
                vadAutoThreshold: u,
                vadThreshold: o,
                location: d,
                isDeafened: c,
            } = this.props,
            h = !1;
        (e && !c && (E.default.toggleSelfDeaf(), (h = !0)),
            E.default.setLoopback("mic_test", !0),
            (this._micTestStartTime = Date.now()),
            this.setState({ isMicTesting: !0, isDetectingInput: !0, didDeafenUser: h }),
            R.default.track(L.HAw.MIC_TESTING_STARTED, {
                input_device_name: t,
                input_device_hardware_id: (0, O.A)(n),
                input_device_volume: i,
                output_device_name: l,
                output_device_hardware_id: (0, O.A)(r),
                output_device_volume: s,
                input_mode: a,
                input_sensitivity_is_automatic: u,
                input_sensitivity_threshold: Math.round(o),
                location: d,
            }));
    }
    _micTestStop() {
        let { didDeafenUser: e, isMicTesting: t } = this.state,
            { isVoiceConnected: n, isDeafened: i } = this.props;
        t &&
            (n && i && e && E.default.toggleSelfDeaf(),
            E.default.setLoopback("mic_test", !1),
            this.setState({ isMicTesting: !1, didDeafenUser: !1 }),
            null != this._micTestStartTime &&
                R.default.track(L.HAw.MIC_TESTING_STOPPED, {
                    testing_duration: Math.round((Date.now() - this._micTestStartTime) / 1e3),
                }));
    }
    handleToggleMicTest = () => {
        this.state.isMicTesting ? this._micTestStop() : this._micTestStart();
    };
    renderCaption() {
        let { captionVoice: e, captionNoVoice: t } = this.props,
            { isMicTesting: n, isDetectingInput: i } = this.state;
        return null == e && null == t
            ? null
            : (0, l.jsx)("span", {
                  "aria-live": "polite",
                  "aria-atomic": "true",
                  className: w.b_,
                  children: (0, l.jsx)(g.E, {
                      variant: "body-xs/normal",
                      color: "text-subtle",
                      className: w.Qe,
                      children: n ? (i ? e : t) : void 0,
                  }),
              });
    }
    render() {
        let {
                isVoiceConnected: e,
                title: t,
                description: n,
                notchBackground: i,
                buttonTest: r = "",
                buttonStop: s = "",
                buttonVariant: u = "secondary",
                size: o = "sm",
                isDeafened: d,
                buttonMinWidth: c,
                measureButtonRef: h,
                meterOnly: E = !1,
                containerClassName: m,
                helpText: S,
            } = this.props,
            { isMicTesting: _, volume: p, isDetectingInput: C } = this.state,
            N = e && !_ ? x.intl.string(x.t["9viE2A"]) : null;
        _ && e && !d && this._micTestStop();
        let T = s.length >= r.length ? s : r;
        return (0, l.jsxs)("div", {
            className: a()(w.kL, m),
            children: [
                (0, l.jsx)(f.D, {
                    label: t ?? void 0,
                    hideLabel: E,
                    description: E ? null : n,
                    children: (0, l.jsxs)("div", {
                        className: a()(w.ak, { [w.mi]: E, [w.EX]: "sm" === o }),
                        children: [
                            !E &&
                                (0, l.jsxs)(l.Fragment, {
                                    children: [
                                        (0, l.jsx)("div", {
                                            className: w.km,
                                            "aria-hidden": !0,
                                            children: (0, l.jsx)(A.$, {
                                                buttonRef: h,
                                                size: o,
                                                variant: u,
                                                text: T,
                                                tabIndex: -1,
                                            }),
                                        }),
                                        (0, l.jsx)(I.m, {
                                            text: N,
                                            children: (0, l.jsx)("div", {
                                                style: null != c ? { minWidth: c } : { opacity: 0 },
                                                children: (0, l.jsx)(A.$, {
                                                    size: o,
                                                    variant: u,
                                                    text: _ ? s : r,
                                                    onClick: this.handleToggleMicTest,
                                                    fullWidth: !0,
                                                }),
                                            }),
                                        }),
                                    ],
                                }),
                            (0, l.jsx)(y, {
                                progress: _ || E ? p + 100 : 0,
                                notchBackground: i,
                                notchClassName: this.props.notchClassName,
                                size: o,
                            }),
                            this.renderCaption(),
                        ],
                    }),
                }),
                null != S &&
                    (0, l.jsx)(g.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        style: { visibility: _ && !C ? "hidden" : "visible" },
                        children: S,
                    }),
            ],
        });
    }
}
function G(e) {
    let {
            inputDevice: t,
            outputDevice: n,
            threshold: i,
            autoThreshold: r,
            inputVolume: s,
            outputVolume: a,
            inputMode: u,
            isDeafened: c,
        } = (0, d.cf)([D.Ay], () => {
            let e = D.Ay.getInputDeviceId(),
                t = D.Ay.getInputDevices(),
                n = o().find(t, (t) => {
                    let { id: n } = t;
                    return n === e;
                }),
                i = D.Ay.getOutputDeviceId(),
                l = D.Ay.getOutputDevices(),
                r = o().find(l, (e) => {
                    let { id: t } = e;
                    return t === i;
                }),
                { threshold: s, autoThreshold: a } = D.Ay.getModeOptions(),
                u = D.Ay.getInputVolume(),
                d = D.Ay.getOutputVolume();
            return {
                inputDevice: n,
                outputDevice: r,
                threshold: s,
                autoThreshold: a,
                inputVolume: u,
                outputVolume: d,
                inputMode: D.Ay.getMode(),
                isDeafened: D.Ay.isSelfDeaf(),
            };
        }),
        h = (0, d.bG)([U.A], () => U.A.isConnected()),
        { ref: g, width: f } = (0, m.Ay)();
    return (0, l.jsx)(b, {
        isVoiceConnected: h,
        inputVolume: s,
        outputVolume: a,
        inputMode: u,
        isDeafened: c,
        vadThreshold: i,
        vadAutoThreshold: r,
        inputDeviceName: t?.name ?? "",
        outputDeviceName: n?.name ?? "",
        inputDeviceHardwareId: t?.hardwareId ?? null,
        outputDeviceHardwareId: n?.hardwareId ?? null,
        measureButtonRef: g,
        buttonMinWidth: f,
        ...e,
    });
}
