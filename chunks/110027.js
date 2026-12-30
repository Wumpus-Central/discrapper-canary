var i = n(477900);
n(582128);
var l = n(855986),
    r = n(477782),
    s = n(827343),
    a = n(24898),
    u = n(852712),
    o = n(621380),
    d = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { enabledInputProfiles: t } = (0, u.d)({ location: "useInputProfileItems" }),
                n = {
                    [o.m.VOICE_ISOLATION]: d.intl.string(d.t.cjPbpT),
                    [o.m.STUDIO]: d.intl.string(d.t.VZPR0R),
                    [o.m.CUSTOM]: d.intl.string(d.t["N/PQjv"]),
                },
                c = (0, l.bG)([a.Ay], () => a.Ay.getActiveInputProfile()),
                h = t.map((t) =>
                    (0, i.jsx)(
                        r.iD,
                        {
                            id: t,
                            group: "input-profiles",
                            label: n[t],
                            checked: t === (c ?? o.m.CUSTOM),
                            action: () => s.default.setActiveInputProfile(t, { analyticsLocations: e }),
                        },
                        t,
                    ),
                );
            return (0, i.jsx)(r.Dr, {
                id: "input-profiles",
                label: d.intl.string(d.t.LM3U3k),
                subtext: n[c ?? o.m.CUSTOM],
                children: h,
            });
        },
    },
);
