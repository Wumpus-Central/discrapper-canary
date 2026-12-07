var l = s(477900),
    n = s(582128),
    i = s(855986),
    a = s(531685),
    c = s(620141),
    r = s(19309),
    d = s(224964);
function o(e) {
    let { confettiSpawnRef: t, shouldFire: s } = e,
        l = (0, i.bG)([a.A], () => a.A.isFocused()),
        c = (0, d.A)();
    return (
        n.useEffect(() => {
            if (l && s) {
                let e = (0, r.A)(t);
                null != e && c.fire(e.x, e.y);
            }
        }, [c, t, l, s]),
        null
    );
}
s.d(
    t,
    {},
    {
        A: function (e) {
            return (0, l.jsx)(c.A, { confettiLocation: e.confettiLocation, children: (0, l.jsx)(o, { ...e }) });
        },
    },
);
