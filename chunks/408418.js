var r = n(855986),
    i = n(899847),
    o = n(842144);
n.d(
    e,
    {},
    {
        r: function (t, e, n, l) {
            var u, d;
            let { comparator: s = (t, e) => t === e } =
                    arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {},
                c = (r) => n(o.A.getSettings(r)?.[t]?.[e]);
            return {
                getControlledSetting: c,
                updateControlledSetting:
                    ((u = c),
                    (d = (n, r) =>
                        null == n
                            ? Promise.resolve()
                            : i.Ay.updateTeenSettings(n, t, (t) => {
                                  t[e] = l(r, t[e]);
                              })),
                    function (t, e) {
                        return "function" == typeof e ? d(t, e(u(t))) : d(t, e);
                    }),
                useControlledSetting: (t) => (0, r.bG)([o.A], () => c(t), [t], s),
            };
        },
    },
);
