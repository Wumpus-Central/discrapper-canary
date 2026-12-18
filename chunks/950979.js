var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(866665),
    a = n(939249),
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
            let { categoryListRef: t, categoryCount: n, hasShortcut: i, getShortcutTop: s, hasSeparatorAt: o } = e,
                [a, c] = l.useState(!1),
                [u, d] = l.useState(!0),
                [f, g] = l.useState(!0),
                h = l.useCallback(
                    (e) => {
                        let n = t.current?.getListDimensions();
                        if (null == n) return;
                        let i = e + n.height;
                        (c(e > 0), d(i < n.totalHeight - 1), g(s() > i - 40));
                    },
                    [t, s],
                );
            l.useEffect(() => {
                let e = t.current?.getScrollerNode();
                if (null == e) return;
                let n = () => h(e.scrollTop),
                    i = new ResizeObserver(n);
                return (i.observe(e), n(), () => i.disconnect());
            }, [t, n, h]);
            let E = i && f,
                p = l.useCallback((e, t) => (t ? 20 + 40 * !!E - 13 * !!o(e) : 24), [o, E]);
            return {
                railClassName: r()(m.H$, { [m.GO]: a, [m.BN]: u, [m.z9]: E }),
                isShowingShortcut: E,
                updateScrollState: h,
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
                    isDisabled: c = !1,
                    className: f,
                    listItemProps: g,
                    onClick: h,
                    children: E,
                } = e,
                p = l.useRef(null),
                { isHoveringOrFocusing: I } = (0, u.A)(p);
            return (0, i.jsx)(o.m, {
                text: t,
                position: "right",
                ariaHidden: !0,
                children: (0, i.jsx)("div", {
                    children: (0, i.jsxs)(a.D, {
                        innerRef: p,
                        ...g,
                        "aria-label": t,
                        "aria-disabled": c,
                        className: r()(m.Vs, { [m._V]: s, [m.z]: s && n, [m.de]: c }, f),
                        onClick: c ? void 0 : h,
                        children: [
                            (0, i.jsx)("div", {
                                className: m.G3,
                                children: (0, i.jsx)(d.A, { selected: n, hovered: I }),
                            }),
                            E,
                        ],
                    }),
                }),
            });
        },
        yq: [0, 16, -12, 16],
    },
);
