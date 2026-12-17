var n = r(582128),
    l = r(855986),
    a = r(343446),
    i = r(851245),
    c = r(671281);
r.d(
    t,
    {},
    {
        A: function (e, t) {
            let r = (0, l.bG)([a.A], () => a.A.hasLoadedExperiments),
                [s, u, o] = (0, l.yK)([c.A], () => [
                    c.A.getLayout(e, t),
                    c.A.isFetchingLayout(e, t),
                    c.A.getFetchError(e, t),
                ]),
                d = null != t && r && null == o;
            return (
                n.useEffect(() => {
                    d && (0, i.v)({ tenantId: e, layoutId: t }).catch(() => {});
                }, [d, e, t]),
                { layout: s, loading: u, error: null == s ? o : null }
            );
        },
    },
);
