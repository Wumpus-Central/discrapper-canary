var n = r(582128),
    i = r(855986),
    l = r(594061),
    o = r(617617);
r.d(
    t,
    {},
    {
        k: function () {
            let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
            return (
                n.useEffect(() => {
                    e && l.bW.loadIfNecessary();
                }, [e]),
                (0, i.bG)([o.A], () => o.A.frecencyWithoutFetchingLatest)
            );
        },
    },
);
