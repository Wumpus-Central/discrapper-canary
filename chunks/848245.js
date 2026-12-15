var t = s(582128),
    c = s(855986),
    h = s(337757),
    a = s(50283);
s.d(
    e,
    {},
    {
        b: function () {
            let {
                affinities: i,
                hasFetched: e,
                isFetching: s,
            } = (0, c.cf)([h.A], () => ({
                affinities: h.A.affinities,
                hasFetched: h.A.hasFetched,
                isFetching: h.A.isFetching,
            }));
            return (
                t.useEffect(() => {
                    e || s || (0, a.E)();
                }, [e, s]),
                i
            );
        },
    },
);
