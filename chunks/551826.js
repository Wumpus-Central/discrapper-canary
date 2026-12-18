var n = i(477900);
i(582128);
var s = i(164636),
    o = i(568602),
    r = i(3137),
    l = i(208343);
i.d(
    e,
    {},
    {
        A: function (t) {
            let { isShaking: e, shakeLocation: i, children: a, className: c } = t,
                u = (0, l.A)(i);
            return (0, s.bG)([r.A], () => r.A.isEnabled({ shakeLocation: i }))
                ? (0, n.jsx)(o.b, { isShaking: e, intensity: u, className: c, children: a })
                : a;
        },
    },
);
