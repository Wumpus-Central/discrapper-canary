var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(866665),
    o = n(939249),
    c = n(408278),
    u = n(713517),
    d = n(941971),
    m = n(468785);
let f = { categoryIcon: m.Yl };
n.d(
    t,
    {},
    {
        FB: f,
        V$: function (e) {
            let { icon: t, label: n, onClick: l } = e;
            return (0, i.jsx)("div", {
                className: m.a$,
                children: (0, i.jsx)(c.K, { icon: t, variant: "secondary", size: "md", "aria-label": n, onClick: l }),
            });
        },
        gc: function (e) {
            let { categoryListRef: t, categoryCount: n, hasShortcut: i, getShortcutTop: s, hasSeparatorAt: a } = e,
                [o, c] = l.useState(!1),
                [u, d] = l.useState(!0),
                [f, h] = l.useState(!0),
                g = l.useCallback(
                    (e) => {
                        let n = t.current?.getListDimensions();
                        if (null == n) return;
                        let i = e + n.height;
                        (c(e > 0), d(i < n.totalHeight - 1), h(s() > i - 40));
                    },
                    [t, s],
                );
            l.useEffect(() => {
                let e = t.current?.getScrollerNode();
                if (null == e) return;
                let n = () => g(e.scrollTop),
                    i = new ResizeObserver(n);
                return (i.observe(e), n(), () => i.disconnect());
            }, [t, n, g]);
            let E = i && f,
                p = l.useCallback((e, t) => (t ? 20 + 40 * !!E - 13 * !!a(e) : 24), [a, E]);
            return {
                railClassName: r()(m.H$, { [m.GO]: o, [m.BN]: u, [m.z9]: E }),
                isShowingShortcut: E,
                updateScrollState: g,
                getScrollOffsetForIndex: p,
            };
        },
        iQ: function () {
            return (0, i.jsx)("hr", { className: m.me });
        },
        tC: function (e) {
            let {
                    label: t,
                    isSelected: n,
                    isGlyph: s = !1,
                    className: c,
                    listItemProps: f,
                    onClick: h,
                    children: g,
                } = e,
                E = l.useRef(null),
                { isHoveringOrFocusing: p } = (0, u.A)(E);
            return (0, i.jsx)(a.m, {
                text: t,
                position: "right",
                ariaHidden: !0,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsxs)(o.D, {
                        innerRef: E,
                        ...f,
                        "aria-label": t,
                        className: r()(m.Vs, { [m._V]: s, [m.z]: s && n }, c),
                        onClick: h,
                        children: [
                            (0, i.jsx)("div", {
                                className: m.G3,
                                children: (0, i.jsx)(d.A, { selected: n, hovered: p }),
                            }),
                            g,
                        ],
                    }),
                }),
            });
        },
        yq: [0, 16, -12, 16],
    },
);
