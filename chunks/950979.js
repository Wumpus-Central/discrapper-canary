var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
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
            let { icon: t, label: n, onClick: s } = e;
            return (0, i.jsx)("div", {
                className: m.a$,
                children: (0, i.jsx)(c.K, { icon: t, variant: "secondary", size: "md", "aria-label": n, onClick: s }),
            });
        },
        gc: function (e) {
            let { categoryListRef: t, categoryCount: n, hasShortcut: i, getShortcutTop: l, hasSeparatorAt: a } = e,
                [o, c] = s.useState(!1),
                [u, d] = s.useState(!0),
                [f, E] = s.useState(!0),
                g = s.useCallback(
                    (e) => {
                        let n = t.current?.getListDimensions();
                        if (null == n) return;
                        let i = e + n.height;
                        (c(e > 0), d(i < n.totalHeight - 1), E(l() > i - 40));
                    },
                    [t, l],
                );
            s.useEffect(() => {
                let e = t.current?.getScrollerNode();
                if (null == e) return;
                let n = () => g(e.scrollTop),
                    i = new ResizeObserver(n);
                return (i.observe(e), n(), () => i.disconnect());
            }, [t, n, g]);
            let h = i && f,
                I = s.useCallback((e, t) => (t ? 20 + 40 * !!h - 25 * !!a(e) : 24), [a, h]);
            return {
                railClassName: r()(m.H$, { [m.GO]: o, [m.BN]: u, [m.z9]: h }),
                isShowingShortcut: h,
                updateScrollState: g,
                getScrollOffsetForIndex: I,
            };
        },
        iQ: function () {
            return (0, i.jsx)("hr", { className: m.me });
        },
        tC: function (e) {
            let {
                    label: t,
                    isSelected: n,
                    isGlyph: l = !1,
                    className: c,
                    listItemProps: f,
                    onClick: E,
                    children: g,
                } = e,
                h = s.useRef(null),
                { isHoveringOrFocusing: I } = (0, u.A)(h);
            return (0, i.jsx)(a.m, {
                text: t,
                position: "right",
                ariaHidden: !0,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsxs)(o.D, {
                        innerRef: h,
                        ...f,
                        "aria-label": t,
                        className: r()(m.Vs, { [m._V]: l, [m.z]: l && n }, c),
                        onClick: E,
                        children: [
                            (0, i.jsx)("div", {
                                className: m.G3,
                                children: (0, i.jsx)(d.A, { selected: n, hovered: I }),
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
