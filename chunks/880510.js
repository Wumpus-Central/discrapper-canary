var n = l(477900),
    a = l(582128),
    i = l(855986),
    s = l(404938),
    o = l(143129),
    d = l(893007),
    u = l(452027),
    r = l(331322),
    h = l(771871),
    g = l(827343),
    p = l(368484),
    c = l(143133),
    A = l(625841),
    V = l(24898),
    x = l(824744),
    f = l(319437),
    T = l(652215),
    C = l(731854),
    m = l(146587),
    b = l(290782),
    j = l(221851);
function M(e) {
    return (t) => `${((100 * t) / e).toFixed(0)}%`;
}
class y extends a.PureComponent {
    handleAutoThresholdChange = (e) => {
        let { onThresholdChange: t, threshold: l } = this.props;
        t?.(l, e);
    };
    handleSensitivityChange = (e) => {
        let { onThresholdChange: t, autoThreshold: l } = this.props;
        t?.(-((100 - e) * 1), l);
    };
    handleValueRender(e) {
        return `${(-((100 - e) * 1)).toFixed(0)}dB`;
    }
    renderAutomaticVADToggle() {
        let { autoThreshold: e } = this.props;
        return (0, n.jsx)(o.d, {
            label: m.intl.string(m.t.I1Zuq0),
            checked: e,
            onChange: this.handleAutoThresholdChange,
        });
    }
    renderSlider() {
        let { autoThreshold: e, threshold: t } = this.props;
        if (!e)
            return (0, n.jsx)(d.A, {
                defaultValue: t + 100,
                formatValue: this.handleValueRender,
                onChangeEnd: this.handleSensitivityChange,
                label: m.intl.string(m.t["sqUm+k"]),
                hideLabel: !0,
            });
    }
    render() {
        return (0, n.jsx)("div", {
            className: j.SX,
            children: (0, n.jsxs)(u.D, {
                label: m.intl.string(m.t["sqUm+k"]),
                role: "group",
                children: [this.renderAutomaticVADToggle(), this.renderSlider()],
            }),
        });
    }
}
function U(e) {
    let t,
        { mediaEngineContext: l, speaking: a = !1 } = e,
        {
            inputVolume: s,
            outputVolume: o,
            inputMode: f,
            shortcut: j,
            vadThreshold: U,
            vadAutoThreshold: O,
            delay: I,
        } = (0, i.cf)([V.Ay], () => ({
            inputVolume: V.Ay.getInputVolume(),
            outputVolume: V.Ay.getOutputVolume(),
            inputMode: V.Ay.getMode(l),
            shortcut: V.Ay.getModeOptions(l).shortcut,
            vadThreshold: V.Ay.getModeOptions(l).threshold,
            vadAutoThreshold: V.Ay.getModeOptions(l).autoThreshold,
            delay: V.Ay.getModeOptions(l).delay,
        })),
        S = [
            { value: T.TBI.VOICE_ACTIVITY, name: m.intl.string((0, c.dU)(m.t.cHCEOJ, b.default.L2xy1V)) },
            { value: T.TBI.PUSH_TO_TALK, name: m.intl.string(m.t.Q8gkVL) },
        ];
    return (
        (t =
            f === T.TBI.PUSH_TO_TALK
                ? (0, n.jsxs)(r.B, {
                      gap: 20,
                      children: [
                          (0, n.jsx)(u.D, {
                              label: m.intl.string(m.t.YkDjVM),
                              children: (0, n.jsx)(p.A, {
                                  defaultValue: j,
                                  onChange: (e) => g.default.setMode(f, { shortcut: e }, l),
                              }),
                          }),
                          (0, n.jsx)(d.A, {
                              label: m.intl.string(m.t.y0ShVt),
                              defaultValue: I,
                              onChangeEnd: (e) => g.default.setMode(f, { delay: e }, l),
                              formatValue: (e) => (e >= 1e3 ? ((e /= 1e3), `${e.toFixed(2)}s`) : `${e.toFixed(0)}ms`),
                              maxValue: 2e3,
                          }),
                      ],
                  })
                : (0, n.jsx)(y, {
                      speaking: a,
                      inputMode: f,
                      threshold: U,
                      autoThreshold: O,
                      onThresholdChange: (e, t) => g.default.setMode(f, { threshold: e, autoThreshold: t }, l),
                  })),
        (0, n.jsxs)(r.B, {
            gap: 20,
            children: [
                (0, n.jsx)(A.U, {
                    label: m.intl.string(m.t.hHMYbb),
                    deviceType: C.oh.AUDIO_INPUT,
                    location: "VoiceSettingsModal",
                }),
                (0, n.jsx)(d.A, {
                    label: m.intl.string((0, c.dU)(m.t.OX2Bnr, b.default.aIe1GX)),
                    defaultValue: (0, x.M)(s),
                    formatValue: M(100),
                    onChange: (e) => g.default.setInputVolume((0, x.w)(e)),
                }),
                (0, n.jsx)(A.U, {
                    label: m.intl.string(m.t.dl18zb),
                    deviceType: C.oh.AUDIO_OUTPUT,
                    location: "VoiceSettingsModal",
                }),
                (0, n.jsx)(d.A, {
                    label: m.intl.string((0, c.dU)(m.t.eATD2B, b.default["uiIi+b"])),
                    defaultValue: (0, x.M)(o),
                    maxValue: 200,
                    formatValue: M(200),
                    onChange: (e) => g.default.setOutputVolume((0, x.w)(e)),
                }),
                (0, n.jsx)(h.z, {
                    label: m.intl.string((0, c.dU)(m.t["pS+K2L"], b.default.oAzgfO)),
                    onChange: (e) => g.default.setMode(e, {}, l),
                    options: S,
                    value: f,
                }),
                t,
            ],
        })
    );
}
l.d(
    t,
    {},
    {
        default: function (e) {
            return (
                (0, f.A)(() => {
                    null != T.QCW && e.onClose();
                }),
                (0, n.jsx)(s.a, {
                    title: m.intl.string(m.t.NiTd0e),
                    subtitle: e.subtitle,
                    actions: void 0,
                    transitionState: e.transitionState,
                    onClose: e.onClose,
                    children: (0, n.jsx)(U, { mediaEngineContext: e.mediaEngineContext ?? C.x.DEFAULT }),
                })
            );
        },
    },
);
