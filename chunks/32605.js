var i = n(477900);
n(582128);
var l = n(192308),
    o = n(780964),
    a = n(766075),
    r = n(968969),
    s = n(831318),
    c = n(792996),
    u = n(271110),
    d = n(529406);
n.d(
    t,
    {},
    {
        default: function (e) {
            let { onClose: t, ...n } = e,
                l = r.nz.useConfig({ location: "super_react_upsell" });
            function m() {
                ((0, a.openUserSettings)(o.X.NITRO_PANEL), t());
            }
            let f = c.intl.format(c.t["JmbS+T"], { onClick: m });
            return (0, i.jsx)(s.A, {
                brandRefresh: l,
                title: c.intl.string(l ? c.t.Wfl5zp : c.t.N4SCJ0),
                subtitle: l ? c.intl.string(c.t.VgiM46) : f,
                graphic: l ? { src: d.A, type: "image", aspectRatio: "6/4" } : { src: u, type: "image" },
                onSecondaryClick: l ? m : t,
                secondaryCTA: c.intl.string(l ? c.t.ZnqyZ2 : c.t.f3Pet9),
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
