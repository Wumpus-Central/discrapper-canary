n(321073);
var l = n(582128),
    i = n(435558),
    s = n.n(i),
    r = n(741918),
    o = n(118057),
    a = n(788413),
    c = n(23339),
    u = n(319060),
    d = n(60587);
n(652215);
let m = (0, c.xI)(u.A.EMOJI_PICKER_CONSTANTS_EMOJI_LIST_PADDING_LEFT);
function f(e) {
    let {
            columnCounts: t,
            gridNavigatorId: n,
            itemGrid: i,
            itemList: s,
            onGridNavigatorItemSelect: a,
            onGridNavigatorPositionChange: c,
        } = e,
        u = l.useRef(!1),
        d = l.useCallback(
            (e, t) => {
                let n = i[t];
                if (null != n) return n[e];
            },
            [i],
        ),
        m = l.useCallback(
            (e) => {
                let { focusedX: t, focusedY: n } = e;
                u.current = !0;
                let l = d(t, n);
                if (null == l) return;
                let { visibleRowIndex: i, columnIndex: r } = l;
                (c(r, i), null != s.current && s.current.scrollRowIntoView(n));
            },
            [d, s, c],
        ),
        f = l.useCallback(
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
        g = l.useCallback(
            (e, t, n) => {
                let l = d(e, t);
                null != l && a(l, n);
            },
            [d, a],
        ),
        {
            dispatch: h,
            getItemProps: E,
            getRowProps: p,
            getContainerProps: I,
        } = (0, o.A)({
            navId: n,
            columnCounts: t,
            onDispatch: f,
            onSelect: g,
            autoFocusElement: !1,
            useVirtualFocus: !0,
        }),
        { gridContainerProps: A, handleGridContainerKeyDown: y } = l.useMemo(() => {
            let e = I();
            return { gridContainerProps: e, handleGridContainerKeyDown: e.onKeyDown };
        }, [I]);
    return (
        l.useEffect(() => {
            function e() {
                u.current = !1;
            }
            return (window.addEventListener("mousemove", e), () => window.removeEventListener("mousemove", e));
        }, []),
        {
            gridDispatch: h,
            getItemProps: E,
            getRowProps: p,
            gridContainerProps: A,
            handleGridContainerKeyDown: y,
            isUsingKeyboardNavigation: u,
        }
    );
}
n.d(
    t,
    {},
    {
        FV: function (e) {
            let { activeCategoryIndex: t, listRef: n, searchQuery: i } = e,
                s = l.useRef(i),
                r = l.useRef(!0);
            (l.useLayoutEffect(() => {
                ("" === i && "" !== s.current && n.current?.scrollToSectionTop(t), (s.current = i));
            }, [i, t, n]),
                l.useLayoutEffect(() => {
                    r.current && (n.current?.scrollToSectionTop(t), (r.current = !1));
                }, [t, n]),
                l.useEffect(() => {
                    s.current = i;
                }, [i]));
        },
        Ff: f,
        Fk: (e) => {
            let {
                    activeCategoryIndex: t,
                    listRef: n,
                    isScrolling: i,
                    searchQuery: r,
                    scrollOffset: o = 0,
                    onActiveCategoryIndexChange: a,
                    disableForSearch: c = !0,
                } = e,
                u = l.useRef(0),
                d = l.useRef(t);
            d.current = t;
            let m = l.useMemo(
                    () =>
                        s().debounce(() => {
                            i.current = !1;
                        }, 250),
                    [i],
                ),
                f = l.useMemo(
                    () =>
                        s().debounce((e) => {
                            ("" !== r && c) ||
                                (window.cancelAnimationFrame(u.current),
                                (u.current = window.requestAnimationFrame(() => {
                                    let t = n.current?.getSectionDescriptors();
                                    if (null == t) return;
                                    let l = t.findIndex((n, l) => {
                                            let i = t[l + 1],
                                                s = e + o >= n.offset.top,
                                                r = null != i && e + o < i.offset.top;
                                            return (null != i && !s && !r) || (s && r) || (s && null == i);
                                        }),
                                        i = -1 === l ? 0 : l;
                                    d.current !== i && a(i);
                                })));
                        }, 0),
                    [r, n, o, a, c],
                );
            return l.useCallback(
                (e) => {
                    ((i.current = !0), m(), f(e));
                },
                [i, m, f],
            );
        },
        JZ: function (e) {
            let {
                    columnCounts: t,
                    expressionsGrid: n,
                    expressionsListRef: i,
                    store: s,
                    gridNavigatorId: r,
                    onSelectItem: o,
                } = e,
                {
                    gridDispatch: c,
                    getItemProps: u,
                    getRowProps: m,
                    gridContainerProps: g,
                    handleGridContainerKeyDown: h,
                    isUsingKeyboardNavigation: E,
                } = f({
                    columnCounts: t,
                    gridNavigatorId: r,
                    itemGrid: n,
                    itemList: i,
                    onGridNavigatorItemSelect: o,
                    onGridNavigatorPositionChange: s.setInspectedExpressionPosition,
                });
            return (
                l.useEffect(
                    () =>
                        s.subscribe(
                            (e) => e.inspectedExpressionPosition,
                            (e) => {
                                if (null == e) return;
                                let { columnIndex: t, rowIndex: n, source: l } = e;
                                l !== d.t.GRID_NAVIGATOR_EVENT && c({ type: a.n.SET_FOCUSED_POSITION, x: t, y: n });
                            },
                        ),
                    [c, s],
                ),
                {
                    getItemProps: u,
                    getRowProps: m,
                    gridContainerProps: g,
                    handleGridContainerKeyDown: h,
                    isUsingKeyboardNavigation: E,
                }
            );
        },
        oV: function (e) {
            let {
                    gridWrapperRef: t,
                    containerWidth: n,
                    showingEmptyState: i,
                    listPaddingLeft: r = m,
                    listScrollbarWidth: o = 8,
                } = e,
                [a, c] = l.useState(void 0),
                u = l.useCallback(() => {
                    if (null == t.current) return null;
                    c(t.current.offsetWidth - r - o);
                }, [t, r, o]);
            return (
                l.useLayoutEffect(() => {
                    u();
                }, [n, u, i]),
                l.useEffect(() => {
                    let e = s().debounce(u, 250);
                    return (window.addEventListener("resize", e), () => window.removeEventListener("resize", e));
                }, [u]),
                a
            );
        },
        se: function (e) {
            let {
                categories: t,
                collapsedCategories: n,
                gridWidth: i = 0,
                listPaddingRight: s = 0,
                itemNodeWidth: r,
                itemNodeMargin: o = 0,
            } = e;
            return l.useMemo(() => {
                let e = Math.max(1, Math.floor((i - s + o) / (r + o))),
                    l = Math.floor(Math.max(o, (i - s - r * e) / (e - 1))),
                    a = [],
                    c = [],
                    u = [],
                    d = 0,
                    m = 0,
                    f = 0;
                if (0 !== i)
                    for (let l of t)
                        l.items.length > 0 &&
                            (function (t, n) {
                                let l = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                    i = Math.ceil(t.length / e);
                                c[m] = l ? 0 : i;
                                for (let s = 0; s < i; s++) {
                                    let i = s * e,
                                        r = i + e,
                                        o = t
                                            .slice(i, r)
                                            .map((e, t) => ({
                                                item: e,
                                                gridSectionIndex: m,
                                                rowIndex: d,
                                                columnIndex: t,
                                                visibleRowIndex: f,
                                                category: n,
                                            }));
                                    (l || (f++, u.push(o), a.push(o.length)), d++);
                                }
                                m++;
                            })(l.items, l.categoryInfo.type, n?.has(`${l.key}`) ?? !1);
                return {
                    expressionsGrid: u,
                    rowCount: d,
                    rowCountBySection: c,
                    columnCounts: a,
                    gutterWidth: l,
                    maxColumns: e,
                };
            }, [t, n, i, o, r, s]);
        },
    },
);
