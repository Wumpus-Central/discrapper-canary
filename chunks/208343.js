var s = i(855986),
    o = i(531685),
    n = i(3137);
i.d(
    e,
    {},
    {
        A: function (t) {
            let e = (0, s.bG)([o.A], () => o.A.isFocused());
            return (0, s.bG)([n.A], () => (n.A.isEnabled({ shakeLocation: t }) && e ? n.A.shakeIntensity : 0));
        },
    },
);
