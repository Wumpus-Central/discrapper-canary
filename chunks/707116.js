var l = n(477900),
    i = n(582128),
    a = n(855986),
    o = n(123292),
    r = n(403581),
    s = n(646514),
    u = n(477782),
    c = n(165862),
    d = n(625903),
    f = n(442433),
    g = n(793574),
    m = n(253932),
    p = n(780964),
    b = n(766075),
    h = n(532624),
    x = n(350535),
    _ = n(415132),
    A = n(464132),
    S = n(270607);
n(696016);
var k = n(652215),
    I = n(467597),
    P = n(146587),
    j = n(97580);
let y = [
    { mode: "off", message: I.default["uO/2T5"] },
    { mode: "manual", message: I.default.bBlUzK },
    { mode: "auto", message: I.default["4gzBi+"] },
];
function C() {
    return (0, a.bG)([h.Ay], () =>
        (0, x.dI)(h.Ay.getKeybindForAction(k.hCu.SAVE_CLIP, !0)?.shortcut ?? (0, x.OH)("alt+c"), !0),
    );
}
function v(e) {
    let { label: t } = e;
    return (0, l.jsxs)("div", {
        className: j.v,
        children: [t, (0, l.jsx)(r.NitroWheelIcon, { size: "xs", color: s.A.colors.PREMIUM_NITRO_PINK_TEXT })],
    });
}
n.d(
    t,
    {},
    {
        T: C,
        Y: function () {
            let { value: e } = (0, A.U)(),
                t = C();
            switch (e) {
                case "off":
                    return P.intl.string(I.default["uO/2T5"]);
                case "manual":
                    return t.length > 0
                        ? P.intl.formatToPlainString(I.default.pGVUxA, { shortcut: t })
                        : P.intl.string(I.default.ms4ibY);
                case "auto":
                    return t.length > 0
                        ? P.intl.formatToPlainString(I.default.VfytEu, { shortcut: t })
                        : P.intl.string(I.default["6ZXEjB"]);
            }
        },
        default: function (e) {
            let { onSelect: t, onClose: n = f.Z_, analyticsLocation: a = g.A.CLIPS_EA_RTC_MODE_ROW } = e,
                { value: r, onChange: s } = (0, A.U)(a),
                { isLocked: h, openRoadblock: x } = (0, S.B)(a),
                k = m.Q$.useSetting(),
                j = C(),
                E = j.length > 0,
                T = h("manual"),
                U = i.useMemo(
                    () =>
                        T
                            ? () => null
                            : (function (e) {
                                  function t(t) {
                                      (t.stopPropagation(),
                                          e(),
                                          (0, b.openUserSettings)(p.WebUserSettings.CLIPS_MANUAL_KEYBIND));
                                  }
                                  function n(e) {
                                      ("Enter" === e.key || " " === e.key) && (e.preventDefault(), t(e));
                                  }
                                  return (e, i) =>
                                      (0, l.jsx)(
                                          o.Q,
                                          { text: e, textVariant: "body-xs/medium", onClick: t, onKeyDown: n },
                                          i,
                                      );
                              })(n),
                    [T, n],
                ),
                L = {
                    off: null,
                    manual: E
                        ? P.intl.format(I.default.QWyKXz, { keybind: j, editKeybindHook: U })
                        : P.intl.format(I.default["Sb+V+3"], { editKeybindHook: U }),
                    auto: E
                        ? P.intl.formatToPlainString(I.default.BvKcH9, { keybind: j })
                        : P.intl.string(I.default.VWJbxP),
                },
                B = P.intl.string(I.default.eIX9be);
            return (0, l.jsxs)(c.W, {
                navId: "clips-capture-mode",
                "aria-label": B,
                onClose: n,
                onSelect: t,
                children: [
                    (0, l.jsx)(u.rX, {
                        label: B,
                        children: y.map(function (e) {
                            var t;
                            let { mode: i, message: a } = e,
                                o = h(i);
                            return (0, l.jsx)(
                                u.iD,
                                {
                                    id: `clips-capture-mode-${i}`,
                                    group: "clips-capture-mode",
                                    ...((t = P.intl.string(a)),
                                    o ? { void_label: (0, l.jsx)(v, { label: t }) } : { label: t }),
                                    subtext: L[i],
                                    checked: r === i,
                                    action: () => (o ? void (n(), x()) : s(i)),
                                },
                                i,
                            );
                        }),
                    }),
                    (0, l.jsx)(u.rX, {
                        children: (0, l.jsx)(u.fP, {
                            id: "clips-capture-mode-voice",
                            label: P.intl.string(I.default["IxZyA+"]),
                            subtext: P.intl.string(I.default.GjNXmw),
                            checked: k,
                            action: (e) => (0, _.eQ)({ allowVoiceRecording: e, analyticsLocation: a }),
                        }),
                    }),
                    !T &&
                        (0, l.jsx)(u.rX, {
                            children: (0, l.jsx)(u.Dr, {
                                id: "clips-capture-mode-settings",
                                label: P.intl.string(P.t.J1hsY2),
                                iconLeft: d.SettingsIcon,
                                leadingAccessory: { type: "icon", icon: d.SettingsIcon },
                                action: () => (0, b.openUserSettings)(p.WebUserSettings.CLIPS_PANEL),
                            }),
                        }),
                ],
            });
        },
    },
);
