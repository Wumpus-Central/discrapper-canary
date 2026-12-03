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
let E = { categoryIcon: m.Yl };
n.d(
    t,
    {},
    {
        FB: E,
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
                [E, f] = s.useState(!0),
                I = s.useCallback(
                    (e) => {
                        let n = t.current?.getListDimensions();
                        if (null == n) return;
                        let i = e + n.height;
                        (c(e > 0), d(i < n.totalHeight - 1), f(l() > i - 40));
                    },
                    [t, l],
                );
            s.useEffect(() => {
                let e = t.current?.getScrollerNode();
                if (null == e) return;
                let n = () => I(e.scrollTop),
                    i = new ResizeObserver(n);
                return (i.observe(e), n(), () => i.disconnect());
            }, [t, n, I]);
            let g = i && E,
                h = s.useCallback((e, t) => (t ? 20 + 40 * !!g - 25 * !!a(e) : 24), [a, g]);
            return {
                railClassName: r()(m.H$, { [m.GO]: o, [m.BN]: u, [m.z9]: g }),
                isShowingShortcut: g,
                updateScrollState: I,
                getScrollOffsetForIndex: h,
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
                    listItemProps: E,
                    onClick: f,
                    children: I,
                } = e,
                g = s.useRef(null),
                { isHoveringOrFocusing: h } = (0, u.A)(g);
            return (0, i.jsx)(a.m, {
                text: t,
                position: "right",
                ariaHidden: !0,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsxs)(o.D, {
                        innerRef: g,
                        ...E,
                        "aria-label": t,
                        className: r()(m.Vs, { [m._V]: l, [m.z]: l && n }, c),
                        onClick: f,
                        children: [
                            (0, i.jsx)("div", {
                                className: m.G3,
                                children: (0, i.jsx)(d.A, { selected: n, hovered: h }),
                            }),
                            I,
                        ],
                    }),
                }),
            });
        },
        yq: [0, 16, -12, 16],
    },
);
