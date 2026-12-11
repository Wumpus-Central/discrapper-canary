var i = n(477900);
n(582128);
var o = n(192308),
    l = n(780964),
    r = n(766075),
    a = n(87719),
    s = n(968969),
    c = n(831318),
    u = n(146587),
    d = n(271110),
    m = n(529406);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { onClose: t, ...n } = e,
                o = s.nz.useConfig({ location: "super_react_upsell" }),
                g = u.intl.format(u.t["JmbS+T"], {
                    onClick: function () {
                        ((0, r.openUserSettings)(l.X.NITRO_PANEL), t());
                    },
                });
            return (0, i.jsx)(c.A, {
                brandRefresh: o,
                title: u.intl.string(o ? u.t.Wfl5zp : u.t.N4SCJ0),
                subtitle: o ? u.intl.string(u.t.VgiM46) : g,
                graphic: o ? { src: m.A, type: "image", aspectRatio: "6/4" } : { src: d, type: "image" },
                onSecondaryClick: o ? () => (0, a.x)(t) : t,
                secondaryCTA: u.intl.string(o ? u.t.ZnqyZ2 : u.t.f3Pet9),
                onClose: t,
                ...n,
            });
        },
        z: function (e) {
            let { analytics: t } = e;
            (0, o.mM)(async () => {
                let { default: e } = await Promise.resolve().then(n.bind(n, 32605));
                return (n) => (0, i.jsx)(e, { analyticsSource: t, ...n });
            });
        },
    },
);
