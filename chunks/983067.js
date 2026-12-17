n.d(t, { default: () => u, z: () => m });
var i = n(477900);
n(582128);
var l = n(192308),
    a = n(780964),
    r = n(766075),
    o = n(87719),
    s = n(968969),
    c = n(831318),
    d = n(146587);
function u(e) {
    let { onClose: t, ...n } = e,
        l = s.nz.useConfig({ location: "super_react_upsell" }),
        u = d.intl.format(d.t["JmbS+T"], {
            onClick: function () {
                ((0, r.openUserSettings)(a.WebUserSettings.NITRO_PANEL), t());
            },
        });
    return (0, i.jsx)(c.A, {
        brandRefresh: l,
        title: d.intl.string(l ? d.t.Wfl5zp : d.t.N4SCJ0),
        subtitle: l ? d.intl.string(d.t.VgiM46) : u,
        graphic: l
            ? {
                  src: "https://cdn.discordapp.com/assets/content/df2e62a4d327bd35a7af7cf9cdfa10f6079ab8b0abd23f8a537500802bb58947.svg",
                  type: "image",
                  aspectRatio: "6/4",
              }
            : { src: "/assets/ac8ab79ce1412299.gif", type: "image" },
        onSecondaryClick: l ? () => (0, o.x)(t) : t,
        secondaryCTA: d.intl.string(l ? d.t.ZnqyZ2 : d.t.f3Pet9),
        onClose: t,
        ...n,
    });
}
function m(e) {
    let { analytics: t } = e;
    (0, l.mM)(async () => {
        let { default: e } = await Promise.resolve().then(n.bind(n, 983067));
        return (n) => (0, i.jsx)(e, { analyticsSource: t, ...n });
    });
}
