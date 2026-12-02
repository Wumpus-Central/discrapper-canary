var i = n(477900);
n(582128);
var l = n(192308),
    o = n(780964),
    a = n(766075),
    r = n(87719),
    s = n(968969),
    c = n(831318),
    u = n(792996),
    d = n(271110),
    m = n(529406);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { onClose: t, ...n } = e,
                l = s.nz.useConfig({ location: "super_react_upsell" }),
                f = u.intl.format(u.t["JmbS+T"], {
                    onClick: function () {
                        ((0, a.openUserSettings)(o.X.NITRO_PANEL), t());
                    },
                });
            return (0, i.jsx)(c.A, {
                brandRefresh: l,
                title: u.intl.string(l ? u.t.Wfl5zp : u.t.N4SCJ0),
                subtitle: l ? u.intl.string(u.t.VgiM46) : f,
                graphic: l ? { src: m.A, type: "image", aspectRatio: "6/4" } : { src: d, type: "image" },
                onSecondaryClick: l ? () => (0, r.x)(t) : t,
                secondaryCTA: u.intl.string(l ? u.t.ZnqyZ2 : u.t.f3Pet9),
                onClose: t,
                ...n,
            });
        },
        z: function (e) {
            let { analytics: t } = e;
            (0, l.mM)(async () => {
                let { default: e } = await Promise.resolve().then(n.bind(n, 32605));
                return (n) => (0, i.jsx)(e, { analyticsSource: t, ...n });
            });
        },
    },
);
