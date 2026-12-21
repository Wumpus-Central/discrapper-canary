var l = n(477900),
    s = n(165862),
    r = n(477782),
    i = n(625903),
    a = n(793574),
    o = n(253932),
    c = n(780964),
    u = n(766075),
    d = n(734066),
    A = n(415132),
    g = n(984951),
    f = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { closePopout: t } = e,
                n = o.Q$.useSetting(),
                h = (0, d.sw)();
            return (0, l.jsxs)(s.W, {
                navId: "clips-in-call-voice",
                "aria-label": f.intl.string(g.default["IxZyA+"]),
                onClose: t,
                onSelect: void 0,
                children: [
                    (0, l.jsx)(r.rX, {
                        children: (0, l.jsx)(r.fP, {
                            id: "clips-in-call-voice-recording",
                            label: f.intl.string(g.default["IxZyA+"]),
                            subtext: f.intl.string(g.default.GjNXmw),
                            checked: n,
                            action: (e) =>
                                (0, A.eQ)({
                                    allowVoiceRecording: e,
                                    analyticsLocation: a.A.CLIPS_EA_IN_CALL_CLIPS_CHIP,
                                }),
                        }),
                    }),
                    h &&
                        (0, l.jsx)(r.rX, {
                            children: (0, l.jsx)(r.Dr, {
                                id: "clips-in-call-settings",
                                label: f.intl.string(f.t.J1hsY2),
                                iconLeft: i.SettingsIcon,
                                leadingAccessory: { type: "icon", icon: i.SettingsIcon },
                                action: () => (0, u.openUserSettings)(c.WebUserSettings.CLIPS_PANEL),
                            }),
                        }),
                ],
            });
        },
    },
);
