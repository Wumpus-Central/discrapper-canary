var l = t(582128),
    i = t(233470),
    u = t(535466);
t.d(
    n,
    {},
    {
        A: function (e) {
            let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                t = (0, u.Ay)(e);
            l.useEffect(() => {
                n && (0, i._b)(e).catch(() => {});
            }, [e, n]);
            let [r, c] = l.useState(null),
                [a, o] = l.useState(null),
                [p, g] = l.useState(null),
                s = p ?? t.description,
                d = s.trim(),
                m = d !== t.description.trim() ? d : null,
                v = l.useMemo(
                    () => ({
                        ...(null != r ? { icon: r } : {}),
                        ...(null != m ? { description: m } : {}),
                        ...(null != a ? { cover_image: a } : {}),
                    }),
                    [r, m, a],
                ),
                f = l.useCallback(() => {
                    (c(null), o(null), g(null));
                }, []);
            return {
                iconURL: r ?? t.iconURL,
                setIcon: c,
                description: s,
                setDescription: g,
                coverURL: a ?? t.coverURL,
                setCover: o,
                changes: v,
                changed: null != r || null != m || null != a,
                commit: f,
            };
        },
    },
);
