var i = n(477900),
    r = n(582128),
    a = n(789645),
    s = n(693409),
    l = n(457827),
    o = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { frameId: t, centerButton: n = !1, ...d } = e,
                u = r.useCallback(() => {
                    (0, l.r)(t);
                }, [t]),
                c = n ? s.l : s.A;
            return (0, i.jsx)(c, {
                ...d,
                isTrayButton: !1,
                onClick: u,
                iconComponent: a.XSmallIcon,
                label: o.intl.string(o.t.cpT0Cq),
            });
        },
    },
);
