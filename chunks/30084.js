var l = t(477900),
    a = t(192308),
    r = t(129230),
    i = t(652215);
t.d(
    n,
    {},
    {
        D: function (e) {
            let { analyticsLocations: n, displayProfile: s, location: o } = e;
            (null == o && (o = n[n.length - 1]),
                r.default.track(i.HAw.OPEN_MODAL, {
                    type: "Tiered Tenure Badge Details",
                    location_stack: n,
                    location: o,
                    source: o,
                }),
                (0, a.mM)(async () => {
                    let { default: e } = await Promise.all([
                        t.e(693615),
                        t.e(101801),
                        t.e(77333),
                        t.e(545587),
                        t.e(662355),
                        t.e(33420),
                        t.e(313052),
                        t.e(165836),
                        t.e(769501),
                        t.e(277641),
                    ]).then(t.bind(t, 384048));
                    return (n) => (0, l.jsx)(e, { ...n, displayProfile: s });
                }));
        },
    },
);
