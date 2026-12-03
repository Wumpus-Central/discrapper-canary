var i = n(582128),
    l = n(164636),
    r = n(21161),
    a = n(3137);
n.d(
    t,
    {},
    {
        A: function () {
            let { createMultipleConfettiAt: e } = i.useContext(r.x),
                t = (0, l.bG)([a.A], () => a.A.getState()),
                n = i.useCallback(
                    (e) => ({
                        size: { type: "static-random", minValue: e.confettiSize - 7, maxValue: e.confettiSize + 7 },
                    }),
                    [],
                );
            return i.useMemo(
                () => ({
                    fire: (i, l, r) => {
                        let a = r?.settings != null ? { ...t, ...r.settings } : t;
                        e(i, l, n(a), (r?.count ?? a.confettiCount) * (r?.countMultiplier ?? 1), { sprite: r?.sprite });
                    },
                }),
                [e, n, t],
            );
        },
    },
);
