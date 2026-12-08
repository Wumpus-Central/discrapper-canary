var i = t(582128),
    r = t(855986),
    l = t(696451),
    a = t(317525),
    u = t(71393),
    o = t(576705),
    A = t(372058),
    s = t(989683);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, A.E9)(e),
                t = (0, r.yK)(
                    [u.A, l.Ay, a.A, o.A],
                    () =>
                        n
                            ? u.A.getGuildsArray()
                                  .filter((e) => (0, s.Dr)(e, o.A, l.Ay, a.A))
                                  .map((e) => e.id)
                                  .sort()
                            : [],
                    [n],
                ),
                d = t.join(",");
            return i.useMemo(() => t, [d]);
        },
    },
);
