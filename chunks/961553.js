var i = n(582128),
    t = n(233470),
    a = n(535466);
n.d(
    l,
    {},
    {
        A: function (e) {
            let l = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = (0, a.Ay)(e);
            i.useEffect(() => {
                l && (0, t._b)(e).catch(() => {});
            }, [e, l]);
            let [u, c] = i.useState(null),
                r = i.useCallback((e) => c({ image: e }), []),
                o = n.iconURL,
                s = i.useCallback(() => c(null == o ? null : { image: null }), [o]),
                [g, d] = i.useState(null),
                [m, p] = i.useState(!1),
                [v, b] = i.useState(!1),
                h = i.useCallback((e) => {
                    (p(!0), b(!1), d({ image: e, screenshot: !1 }));
                }, []),
                U = i.useCallback((e) => {
                    (p(!0), b(!1), d({ image: e, screenshot: !0 }));
                }, []),
                L = n.coverURL,
                R = i.useCallback(() => {
                    (p(!0), b(!0), d(null == L ? null : { image: null, screenshot: !1 }));
                }, [L]),
                [f, k] = i.useState(null),
                [C, S] = i.useState(n.description);
            C !== n.description && (S(n.description), f?.trim() === C.trim() && k(null));
            let _ = f ?? n.description,
                w = _.trim(),
                A = w !== n.description.trim() ? w : null,
                j = null != u && (null != u.image || null != n.iconURL),
                y = null != g && (null != g.image || null != n.coverURL),
                Y = i.useMemo(
                    () => ({
                        ...(j ? { icon: u.image } : {}),
                        ...(null != A ? { description: A } : {}),
                        ...(y ? { cover_image: g.image } : {}),
                    }),
                    [j, u, A, y, g],
                ),
                E = n.description,
                G = i.useCallback((e) => k(e === E ? null : e), [E]),
                I = i.useCallback((e) => {
                    (c((l) => (null == e || ("icon" in e && l?.image === e.icon) ? null : l)),
                        d((l) => (null == e || ("cover_image" in e && l?.image === e.cover_image) ? null : l)),
                        (null == e || "cover_image" in e) && b(!1),
                        k((l) => (null == e || l?.trim() === e.description ? null : l)));
                }, []);
            return {
                iconURL: null != u ? u.image : n.iconURL,
                setIcon: r,
                clearIcon: s,
                description: _,
                setDescription: G,
                coverURL: null != g ? g.image : n.coverURL,
                setCover: h,
                setScreenshotCover: U,
                clearCover: R,
                coverFromScreenshot: g?.screenshot === !0,
                loaded: n.loaded,
                coverTouched: m,
                coverClearedByUser: v,
                changes: Y,
                changed: j || null != A || y,
                commit: I,
            };
        },
    },
);
