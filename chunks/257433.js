var i = n(855986),
    r = n(102609),
    a = n(343446),
    s = n(340344);
n.d(
    t,
    {},
    {
        Fm: function (e, t) {
            return (0, i.bG)([a.A, s.A], () =>
                (function (e, t) {
                    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [a.A, s.A],
                        [i, l] = n;
                    return null == e
                        ? null
                        : e.system === r.l5.LEGACY
                          ? i.getLoadedUserExperiment(e.name)
                          : l.getServerAssignment(e.kind, t, e.name);
                })(e, t, [a.A, s.A]),
            );
        },
        iN: function (e, t) {
            return (0, i.bG)([a.A, s.A], () =>
                e.system === r.l5.LEGACY
                    ? a.A.getUserExperimentDescriptor(e.name)?.bucket
                    : s.A.getAssignment(e.kind, t, e.name)?.variantId,
            );
        },
    },
);
