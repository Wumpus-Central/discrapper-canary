n(321073);
var i = n(582128),
    s = n(435558),
    l = n.n(s),
    r = n(741918),
    o = n(118057),
    a = n(788413),
    c = n(23339),
    u = n(319060),
    d = n(60587);
n(652215);
let m = (0, c.xI)(u.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function E(e) {
    let {
            columnCounts: t,
            gridNavigatorId: n,
            itemGrid: s,
            itemList: l,
            onGridNavigatorItemSelect: a,
            onGridNavigatorPositionChange: c,
        } = e,
        u = i.useRef(!1),
        d = i.useCallback(
            (e, t) => {
                let n = s[t];
                if (null != n) return n[e];
            },
            [s],
        ),
        m = i.useCallback(
            (e) => {
                let { focusedX: t, focusedY: n } = e;
                u.current = !0;
                let i = d(t, n);
                if (null == i) return;
                let { visibleRowIndex: s, columnIndex: r } = i;
                (c(r, s), null != l.current && l.current.scrollRowIntoView(n));
            },
            [d, l, c],
        ),
        E = i.useCallback(
            (e, t, n) => {
                switch (n.type) {
                    case r.X2.NAVIGATE_UP:
                    case r.X2.NAVIGATE_DOWN:
                    case r.X2.NAVIGATE_RIGHT:
                    case r.X2.NAVIGATE_LEFT:
                    case r.X2.NAVIGATE_INLINE_START:
                    case r.X2.NAVIGATE_INLINE_END:
                    case r.X2.NAVIGATE_START:
                    case r.X2.NAVIGATE_END:
                    case r.X2.NAVIGATE_CROSSLINE_START:
                    case r.X2.NAVIGATE_CROSSLINE_END:
                        m(t);
                }
            },
            [m],
        ),
        f = i.useCallback(
            (e, t, n) => {
                let i = d(e, t);
                null != i && a(i, n);
            },
            [d, a],
        ),
        {
            dispatch: I,
            getItemProps: g,
            getRowProps: h,
            getContainerProps: A,
        } = (0, o.A)({
            navId: n,
            columnCounts: t,
            onDispatch: E,
            onSelect: f,
            autoFocusElement: !1,
            useVirtualFocus: !0,
        }),
        { gridContainerProps: p, handleGridContainerKeyDown: N } = i.useMemo(() => {
            let e = A();
            return { gridContainerProps: e, handleGridContainerKeyDown: e.onKeyDown };
        }, [A]);
    return (
        i.useEffect(() => {
            function e() {
                u.current = !1;
            }
            return (window.addEventListener("mousemove", e), () => window.removeEventListener("mousemove", e));
        }, []),
        {
            gridDispatch: I,
            getItemProps: g,
            getRowProps: h,
            gridContainerProps: p,
            handleGridContainerKeyDown: N,
            isUsingKeyboardNavigation: u,
        }
    );
}
n.d(
    t,
    {},
    {
        FV: function (e) {
            let { activeCategoryIndex: t, listRef: n, searchQuery: s } = e,
                l = i.useRef(s),
                r = i.useRef(!0);
            (i.useLayoutEffect(() => {
                ("" === s && "" !== l.current && n.current?.scrollToSectionTop(t), (l.current = s));
            }, [s, t, n]),
                i.useLayoutEffect(() => {
                    r.current && (n.current?.scrollToSectionTop(t), (r.current = !1));
                }, [t, n]),
                i.useEffect(() => {
                    l.current = s;
                }, [s]));
        },
        Ff: E,
        Fk: (e) => {
            let {
                    activeCategoryIndex: t,
                    listRef: n,
                    isScrolling: s,
                    searchQuery: r,
                    scrollOffset: o = 0,
                    onActiveCategoryIndexChange: a,
                    disableForSearch: c = !0,
                } = e,
                u = i.useRef(0),
                d = i.useRef(t);
            d.current = t;
            let m = i.useMemo(
                    () =>
                        l().debounce(() => {
                            s.current = !1;
                        }, 250),
                    [s],
                ),
                E = i.useMemo(
                    () =>
                        l().debounce((e) => {
                            ("" !== r && c) ||
                                (window.cancelAnimationFrame(u.current),
                                (u.current = window.requestAnimationFrame(() => {
                                    let t = n.current?.getSectionDescriptors();
                                    if (null == t) return;
                                    let i = t.findIndex((n, i) => {
                                            let s = t[i + 1],
                                                l = e + o >= n.offset.top,
                                                r = null != s && e + o < s.offset.top;
                                            return (null != s && !l && !r) || (l && r) || (l && null == s);
                                        }),
                                        s = -1 === i ? 0 : i;
                                    d.current !== s && a(s);
                                })));
                        }, 0),
                    [r, n, o, a, c],
                );
            return i.useCallback(
                (e) => {
                    ((s.current = !0), m(), E(e));
                },
                [s, m, E],
            );
        },
        JZ: function (e) {
            let {
                    columnCounts: t,
                    expressionsGrid: n,
                    expressionsListRef: s,
                    store: l,
                    gridNavigatorId: r,
                    onSelectItem: o,
                } = e,
                {
                    gridDispatch: c,
                    getItemProps: u,
                    getRowProps: m,
                    gridContainerProps: f,
                    handleGridContainerKeyDown: I,
                    isUsingKeyboardNavigation: g,
                } = E({
                    columnCounts: t,
                    gridNavigatorId: r,
                    itemGrid: n,
                    itemList: s,
                    onGridNavigatorItemSelect: o,
                    onGridNavigatorPositionChange: l.setInspectedExpressionPosition,
                });
            return (
                i.useEffect(
                    () =>
                        l.subscribe(
                            (e) => e.inspectedExpressionPosition,
                            (e) => {
                                if (null == e) return;
                                let { columnIndex: t, rowIndex: n, source: i } = e;
                                i !== d.t.GRID_NAVIGATOR_EVENT && c({ type: a.n.SET_FOCUSED_POSITION, x: t, y: n });
                            },
                        ),
                    [c, l],
                ),
                {
                    getItemProps: u,
                    getRowProps: m,
                    gridContainerProps: f,
                    handleGridContainerKeyDown: I,
                    isUsingKeyboardNavigation: g,
                }
            );
        },
        oV: function (e) {
            let {
                    gridWrapperRef: t,
                    containerWidth: n,
                    showingEmptyState: s,
                    listPaddingLeft: r = m,
                    listScrollbarWidth: o = 8,
                } = e,
                [a, c] = i.useState(void 0),
                u = i.useCallback(() => {
                    if (null == t.current) return null;
                    c(t.current.offsetWidth - r - o);
                }, [t, r, o]);
            return (
                i.useLayoutEffect(() => {
                    u();
                }, [n, u, s]),
                i.useEffect(() => {
                    let e = l().debounce(u, 250);
                    return (window.addEventListener("resize", e), () => window.removeEventListener("resize", e));
                }, [u]),
                a
            );
        },
        se: function (e) {
            let {
                categories: t,
                collapsedCategories: n,
                gridWidth: s = 0,
                listPaddingRight: l = 0,
                itemNodeWidth: r,
                itemNodeMargin: o = 0,
            } = e;
            return i.useMemo(() => {
                let e = Math.max(1, Math.floor((s - l + o) / (r + o))),
                    i = Math.floor(Math.max(o, (s - l - r * e) / (e - 1))),
                    a = [],
                    c = [],
                    u = [],
                    d = 0,
                    m = 0,
                    E = 0;
                if (0 !== s)
                    for (let i of t)
                        i.items.length > 0 &&
                            (function (t, n) {
                                let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                    s = Math.ceil(t.length / e);
                                c[m] = i ? 0 : s;
                                for (let l = 0; l < s; l++) {
                                    let s = l * e,
                                        r = s + e,
                                        o = t
                                            .slice(s, r)
                                            .map((e, t) => ({
                                                item: e,
                                                gridSectionIndex: m,
                                                rowIndex: d,
                                                columnIndex: t,
                                                visibleRowIndex: E,
                                                category: n,
                                            }));
                                    (i || (E++, u.push(o), a.push(o.length)), d++);
                                }
                                m++;
                            })(i.items, i.categoryInfo.type, n?.has(`${i.key}`) ?? !1);
                return { expressionsGrid: u, rowCount: d, rowCountBySection: c, columnCounts: a, gutterWidth: i };
            }, [t, n, s, o, r, l]);
        },
    },
);
