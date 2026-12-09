var i = t(582128),
    l = t(855986),
    r = t(696451),
    a = t(317525),
    u = t(71393),
    o = t(576705),
    A = t(372058),
    d = t(989683);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = (0, A.E9)(e),
                t = (0, l.yK)(
                    [u.A, r.Ay, a.A, o.A],
                    () =>
                        n
                            ? u.A.getGuildsArray()
                                  .filter((e) => (0, d.Dr)(e, o.A, r.Ay, a.A))
                                  .map((e) => e.id)
                                  .sort()
                            : [],
                    [n],
                ),
                s = t.join(",");
            return i.useMemo(() => t, [s]);
        },
    },
);
