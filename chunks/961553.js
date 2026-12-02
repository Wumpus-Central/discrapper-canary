var l = e(582128),
    i = e(233470),
    u = e(535466);
e.d(
    n,
    {},
    {
        A: function (t) {
            let n = (0, u.Ay)(t);
            l.useEffect(() => {
                (0, i._b)(t).catch(() => {});
            }, [t]);
            let [e, r] = l.useState(null),
                [a, s] = l.useState(null),
                c = a ?? n.description,
                d = c.trim(),
                o = d !== n.description.trim() ? d : null,
                f = l.useMemo(
                    () => ({ ...(null != e ? { icon: e } : {}), ...(null != o ? { description: o } : {}) }),
                    [e, o],
                ),
                p = l.useCallback(() => {
                    (r(null), s(null));
                }, []);
            return {
                iconURL: e ?? n.iconURL,
                setIcon: r,
                description: c,
                setDescription: s,
                changes: f,
                changed: null != e || null != o,
                commit: p,
            };
        },
    },
);
