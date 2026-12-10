var t = l(582128),
    i = l(233470),
    r = l(535466);
l.d(
    n,
    {},
    {
        A: function (e) {
            let n = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                l = (0, r.Ay)(e);
            t.useEffect(() => {
                n && (0, i._b)(e).catch(() => {});
            }, [e, n]);
            let [c, u] = t.useState(null),
                [a, o] = t.useState(null),
                s = t.useCallback((e) => o({ image: e, screenshot: !1 }), []),
                p = t.useCallback((e) => o({ image: e, screenshot: !0 }), []),
                [g, d] = t.useState(null),
                [m, h] = t.useState(l.description);
            m !== l.description && (h(l.description), g?.trim() === m.trim() && d(null));
            let v = g ?? l.description,
                b = v.trim(),
                f = b !== l.description.trim() ? b : null,
                k = t.useMemo(
                    () => ({
                        ...(null != c ? { icon: c } : {}),
                        ...(null != f ? { description: f } : {}),
                        ...(null != a ? { cover_image: a.image } : {}),
                    }),
                    [c, f, a],
                ),
                L = l.description,
                R = t.useCallback((e) => d(e === L ? null : e), [L]),
                S = t.useCallback((e) => {
                    (u((n) => (null == e || n === e.icon ? null : n)),
                        o((n) => (null == e || n?.image === e.cover_image ? null : n)),
                        d((n) => (null == e || n?.trim() === e.description ? null : n)));
                }, []);
            return {
                iconURL: c ?? l.iconURL,
                setIcon: u,
                description: v,
                setDescription: R,
                coverURL: a?.image ?? l.coverURL,
                setCover: s,
                setScreenshotCover: p,
                coverFromScreenshot: a?.screenshot === !0,
                changes: k,
                changed: null != c || null != f || null != a,
                commit: S,
            };
        },
    },
);
