var s = i(477900);
i(582128);
var e = i(477782),
    c = i(625903),
    o = i(688810),
    r = i(523527),
    a = i(267102),
    d = i(780964),
    p = i(766075),
    u = i(652215),
    g = i(146587);
i.d(
    t,
    {},
    {
        A: function () {
            let n = (0, a.Us)(),
                { analyticsLocations: t } = (0, o.Ay)();
            return (0, s.jsx)(e.Dr, {
                id: "voice-and-video-settings",
                label: g.intl.string(g.t.dsXapM),
                action: function () {
                    ((0, r.A)(null, n === u.BRT.POPOUT),
                        (0, p.openUserSettings)(d.WebUserSettings.VOICE_AND_VIDEO_PANEL, { analyticsLocations: t }));
                },
                icon: c.SettingsIcon,
                leadingAccessory: { type: "icon", icon: c.SettingsIcon },
            });
        },
    },
);
