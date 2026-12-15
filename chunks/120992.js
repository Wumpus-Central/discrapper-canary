var r = n(582128),
    l = n(635358),
    i = n(830382),
    a = n(354328),
    s = n(67480),
    u = n(682901);
n.d(
    t,
    {},
    {
        c: function (e) {
            let { applicationId: t, skuIDs: n } = e,
                o = (0, a.A)("shop_include_unpublished"),
                c = r.useMemo(() => n.filter((e) => !u.oz.includes(e)), [n]);
            r.useEffect(() => {
                for (let e of c) s.A.isFetching(e) || null != s.A.get(e) || (0, i.EX)(t, e, l.g.VARIANTS_GROUP, o);
            }, [t, c, o]);
        },
    },
);
