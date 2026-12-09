var i = a(477900);
a(582128);
var l = a(192308),
    n = a(486925),
    s = a(419490),
    r = a(627894);
a.d(
    t,
    {},
    {
        default: function (e) {
            let { autoDeleteEnabled: t, autoDeleteScope: u, autoDeleteAfterDays: c } = s.Ay.getSettings(),
                d = { autoDeleteEnabled: t, autoDeleteScope: u, autoDeleteAfterDays: c, ...e };
            d.autoDeleteEnabled && 0 !== (0, n.rG)(d).length
                ? (0, l.mM)(async () => {
                      let { default: e } = await Promise.all([a.e(666601), a.e(615286)]).then(a.bind(a, 965269));
                      return (t) =>
                          (0, i.jsx)(e, {
                              ...t,
                              initialScope: d.autoDeleteScope,
                              initialAfterDays: d.autoDeleteAfterDays,
                          });
                  })
                : r.j1(d);
        },
    },
);
