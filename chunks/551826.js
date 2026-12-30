var i = t(477900);
t(582128);
var l = t(164636),
    r = t(568602),
    a = t(3137),
    s = t(208343);
t.d(
    n,
    {},
    {
        A: function (e) {
            let { isShaking: n, shakeLocation: t, children: o, className: c } = e,
                d = (0, s.A)(t);
            return (0, l.bG)([a.A], () => a.A.isEnabled({ shakeLocation: t }))
                ? (0, i.jsx)(r.b, { isShaking: n, intensity: d, className: c, children: o })
                : o;
        },
    },
);
