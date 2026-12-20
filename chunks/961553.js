var i = n(582128),
    t = n(233470),
    u = n(535466);
n.d(
    l,
    {},
    {
        A: function (e) {
            let l = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
                n = (0, u.Ay)(e);
            i.useEffect(() => {
                l && (0, t._b)(e).catch(() => {});
            }, [e, l]);
            let [c, a] = i.useState(null),
                r = i.useCallback((e) => a({ image: e }), []),
                o = n.iconURL,
                s = i.useCallback(() => a(null == o ? null : { image: null }), [o]),
                [g, m] = i.useState(null),
                p = i.useCallback((e) => m({ image: e, screenshot: !1 }), []),
                d = i.useCallback((e) => m({ image: e, screenshot: !0 }), []),
                v = n.coverURL,
                h = i.useCallback(() => m(null == v ? null : { image: null, screenshot: !1 }), [v]),
                [b, L] = i.useState(null),
                [R, U] = i.useState(n.description);
            R !== n.description && (U(n.description), b?.trim() === R.trim() && L(null));
            let k = b ?? n.description,
                C = k.trim(),
                f = C !== n.description.trim() ? C : null,
                S = null != c && (null != c.image || null != n.iconURL),
                _ = null != g && (null != g.image || null != n.coverURL),
                w = i.useMemo(
                    () => ({
                        ...(S ? { icon: c.image } : {}),
                        ...(null != f ? { description: f } : {}),
                        ...(_ ? { cover_image: g.image } : {}),
                    }),
                    [S, c, f, _, g],
                ),
                A = n.description,
                j = i.useCallback((e) => L(e === A ? null : e), [A]),
                y = i.useCallback((e) => {
                    (a((l) => (null == e || ("icon" in e && l?.image === e.icon) ? null : l)),
                        m((l) => (null == e || ("cover_image" in e && l?.image === e.cover_image) ? null : l)),
                        L((l) => (null == e || l?.trim() === e.description ? null : l)));
                }, []);
            return {
                iconURL: null != c ? c.image : n.iconURL,
                setIcon: r,
                clearIcon: s,
                description: k,
                setDescription: j,
                coverURL: null != g ? g.image : n.coverURL,
                setCover: p,
                setScreenshotCover: d,
                clearCover: h,
                coverFromScreenshot: g?.screenshot === !0,
                changes: w,
                changed: S || null != f || _,
                commit: y,
            };
        },
    },
);
