var l = n(582128),
    s = n(451988),
    a = n(444927);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let [n, i] = (0, l.useState)(e),
                r = (0, a.A)(() => new s.Ep());
            return (
                (0, l.useEffect)(() => () => r.stop(), [r]),
                [
                    n,
                    (0, l.useCallback)(
                        (n) => {
                            (i(n), n !== e && r.start(t, () => i(e)));
                        },
                        [t, e, r],
                    ),
                ]
            );
        },
    },
);
