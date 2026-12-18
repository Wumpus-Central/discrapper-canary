var n = r(582128),
    a = r(952604),
    i = r(610708),
    o = r(986188);
r.d(
    t,
    {},
    {
        c: function (e) {
            let t = (0, a.l3)(),
                r = n.useMemo(
                    () => ({
                        subscribe(r) {
                            try {
                                e.length > 0 && null == (0, o.yM)(e, t) && ((0, o.L_)(e, t), r());
                            } catch (e) {
                                (0, i.f3)("Unable to prepare Cap card links", e);
                            }
                            return () => {};
                        },
                        getSnapshot: () => (0, o.yM)(e, t) ?? o.jV,
                    }),
                    [e, t],
                );
            return n.useSyncExternalStore(r.subscribe, r.getSnapshot, r.getSnapshot);
        },
    },
);
