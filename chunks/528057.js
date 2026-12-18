var i = n(477900);
n(582128);
var r = n(416696),
    a = n(693409),
    s = n(146587);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { isSelfStream: t, centerButton: n = !1, onMouseEnter: l, onMouseLeave: o, ...d } = e,
                u = n ? a.l : a.A,
                { Component: c, events: _ } = (0, r.c)("disable");
            return (0, i.jsx)(u, {
                label: t ? s.intl.string(s.t.S5anIc) : s.intl.string(s.t.q3O3J8),
                isTrayButton: !1,
                iconComponent: c,
                onMouseEnter: (e) => {
                    (l?.(e), _.onMouseEnter());
                },
                onMouseLeave: (e) => {
                    (o?.(e), _.onMouseLeave());
                },
                ...d,
            });
        },
    },
);
