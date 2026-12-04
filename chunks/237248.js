var l = n(582128),
    i = n(164636),
    r = n(594061),
    s = n(796774),
    a = n(209932);
n.d(
    t,
    {},
    {
        A: function () {
            return {
                fetching: (0, i.bG)([a.A], () => a.A.isFetchingAnySounds()),
                maybeFetchData: l.useCallback(() => {
                    (s.E7(), r.bW.loadIfNecessary());
                }, []),
            };
        },
    },
);
