var n = i(855986),
    s = i(531685),
    o = i(3137);
i.d(
    e,
    {},
    {
        A: function (t) {
            let e = (0, n.bG)([s.A], () => s.A.isFocused());
            return (0, n.bG)([o.A], () => (o.A.isEnabled({ shakeLocation: t }) && e ? o.A.shakeIntensity : 0));
        },
    },
);
