var l = s(582128),
    n = s(164636),
    i = s(21161),
    a = s(3137);
s.d(
    t,
    {},
    {
        A: function () {
            let { createMultipleConfettiAt: e } = l.useContext(i.x),
                t = (0, n.bG)([a.A], () => a.A.getState()),
                s = l.useCallback(
                    (e) => ({
                        size: { type: "static-random", minValue: e.confettiSize - 7, maxValue: e.confettiSize + 7 },
                    }),
                    [],
                );
            return l.useMemo(
                () => ({
                    fire: (l, n, i) => {
                        let a = i?.settings != null ? { ...t, ...i.settings } : t;
                        e(l, n, s(a), (i?.count ?? a.confettiCount) * (i?.countMultiplier ?? 1), { sprite: i?.sprite });
                    },
                }),
                [e, s, t],
            );
        },
    },
);
