var l = t(582128),
    a = t(440745),
    r = t.n(a),
    i = t(317097),
    s = t(855986),
    o = t(775602);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, s.bG)([o.Ay], () => (o.Ay.desaturateUserColors ? o.Ay.saturation : 1));
            return (0, l.useMemo)(() => {
                let { h: t, s: l, l: a } = r()((0, i.Hl)(e)).toHsl(),
                    s = r()({ h: t, s: l * n, l: a });
                return { hex: s.toHexString(), hsl: s.toHslString() };
            }, [e, n]);
        },
    },
);
