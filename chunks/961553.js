var e = i(582128),
    l = i(233470),
    u = i(535466);
i.d(
    t,
    {},
    {
        A: function (n) {
            let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                i = (0, u.Ay)(n);
            e.useEffect(() => {
                t && (0, l._b)(n).catch(() => {});
            }, [n, t]);
            let [c, r] = e.useState(null),
                [a, o] = e.useState(null),
                p = a ?? i.description,
                s = p.trim(),
                d = s !== i.description.trim() ? s : null,
                g = e.useMemo(
                    () => ({ ...(null != c ? { icon: c } : {}), ...(null != d ? { description: d } : {}) }),
                    [c, d],
                ),
                h = e.useCallback(() => {
                    (r(null), o(null));
                }, []);
            return {
                iconURL: c ?? i.iconURL,
                setIcon: r,
                description: p,
                setDescription: o,
                changes: g,
                changed: null != c || null != d,
                commit: h,
            };
        },
    },
);
