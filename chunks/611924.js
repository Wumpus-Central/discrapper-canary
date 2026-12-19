var i = n(582128),
    r = n(855986),
    l = n(343446);
n.d(
    t,
    {},
    {
        P: function (e) {
            let [t, n] = (0, r.yK)([l.A], () => [l.A.getAllUserExperimentDescriptors(), l.A.getGuildExperiments()]);
            i.useEffect(() => {
                e.trigger();
            }, [e, t, n]);
        },
    },
);
