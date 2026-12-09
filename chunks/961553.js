var t = l(582128),
    i = l(233470),
    u = l(535466);
l.d(
    n,
    {},
    {
        A: function (e) {
            let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                l = (0, u.Ay)(e);
            t.useEffect(() => {
                n && (0, i._b)(e).catch(() => {});
            }, [e, n]);
            let [r, c] = t.useState(null),
                [a, o] = t.useState(null),
                [p, s] = t.useState(null),
                [d, g] = t.useState(l.description);
            d !== l.description && (g(l.description), p?.trim() === d.trim() && s(null));
            let m = p ?? l.description,
                v = m.trim(),
                f = v !== l.description.trim() ? v : null,
                h = t.useMemo(
                    () => ({
                        ...(null != r ? { icon: r } : {}),
                        ...(null != f ? { description: f } : {}),
                        ...(null != a ? { cover_image: a } : {}),
                    }),
                    [r, f, a],
                ),
                b = l.description,
                L = t.useCallback((e) => s(e === b ? null : e), [b]),
                R = t.useCallback((e) => {
                    (c((n) => (null == e || n === e.icon ? null : n)),
                        o((n) => (null == e || n === e.cover_image ? null : n)),
                        s((n) => (null == e || n?.trim() === e.description ? null : n)));
                }, []);
            return {
                iconURL: r ?? l.iconURL,
                setIcon: c,
                description: m,
                setDescription: L,
                coverURL: a ?? l.coverURL,
                setCover: o,
                changes: h,
                changed: null != r || null != f || null != a,
                commit: R,
            };
        },
    },
);
