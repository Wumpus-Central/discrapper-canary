var i = n(582128),
    l = n(788413),
    s = n(741918),
    r = n(602034);
let a = [s.D$.TAB];
function o(e, t, n) {
    return null != t && null != n ? `#${(0, r.Aq)(e, t, n)}` : `[data-ref-id=${e}]`;
}
function c(e) {
    return document.querySelector(e);
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    navId: t,
                    columnCounts: n,
                    focusedX: u = 0,
                    focusedY: d = 0,
                    onSelect: m,
                    prepareFocus: f,
                    getNewFocusPosition: h,
                    maintainFocusPosition: g = !0,
                    enabled: E = !0,
                    onDispatch: I,
                    autoFocusElement: p = !0,
                    useVirtualFocus: A = !1,
                } = e,
                x = i.useCallback(
                    (e, t) => {
                        let n = (0, l.A)(e, t);
                        return (null != I && I(e, n, t), n);
                    },
                    [I],
                ),
                [y, j] = i.useReducer(x, { focusedX: u, focusedY: d, columnCounts: n }),
                { columnCounts: _, focusedX: N, focusedY: C } = y,
                [S] = i.useState(() => (0, r.nF)(j, 16));
            return (
                i.useEffect(() => {
                    j({ type: l.n.UPDATE_COLUMN_COUNTS, columnCounts: n });
                }, [n]),
                (function (e) {
                    let {
                            navId: t,
                            columnCounts: n,
                            focusedX: u,
                            focusedY: d,
                            onSelect: m,
                            prepareFocus: f,
                            getNewFocusPosition: h,
                            dispatch: g,
                            maintainFocusPosition: E,
                            enabled: I,
                            autoFocusElement: p,
                            useVirtualFocus: A,
                        } = e,
                        x = i.useRef(I),
                        y = c(o(t, u, d)),
                        [j, _] = i.useState(!1),
                        [N, C] = i.useState(!1),
                        [S, b] = i.useState(!1),
                        [v] = i.useState(
                            () =>
                                new r.Lp((e) => {
                                    let [t, n] = e.split(",").map(Number);
                                    return () => {
                                        (_(!0), g({ type: l.n.SET_FOCUSED_POSITION, x: t, y: n }));
                                    };
                                }),
                        );
                    i.useEffect(() => () => v.clean(), [v]);
                    let O = i.useCallback(
                            (e) => {
                                if (!x.current || !p) return !1;
                                e.focus();
                            },
                            [p],
                        ),
                        R = i.useCallback(
                            (e, n) => {
                                let i = o(t, e, n);
                                (null != f ? f(e, n, i) : Promise.resolve()).then(() => {
                                    let e = c(i);
                                    null != e ? (O(e), C(!1)) : requestAnimationFrame(() => C(!0));
                                });
                            },
                            [t, f, O],
                        ),
                        T = i.useCallback(
                            function () {
                                let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                                    [n, i] = null != h ? h(u, d) : [u, d];
                                if ((n !== u || i !== d) && (g({ type: l.n.SET_FOCUSED_POSITION, x: n, y: i }), !e))
                                    return void b(!0);
                                let s = c(o(t, n, i));
                                null != s && (b(!0), O(s));
                            },
                            [g, u, d, h, t, O],
                        ),
                        [L, k] = i.useState(!1);
                    i.useEffect(() => {
                        if (!L || !j) return;
                        k(!1);
                        let e = c(o(t, u, d));
                        if (null != e) return void O(e);
                        _(!1);
                        let n = c(o(t));
                        null != n && O(n);
                    }, [t, L, j, O, u, d]);
                    let P = i.useCallback((e) => {
                        x.current && null == e && k(!0);
                    }, []);
                    (i.useEffect(() => {
                        j && N && null != y && (O(y), C(!1));
                    }, [N, y]),
                        i.useEffect(() => {
                            j && (S || R(u, d), b(!1));
                        }, [u, d]));
                    let M = i.useCallback(
                            (e) => {
                                if (!x.current) return;
                                if (
                                    !A &&
                                    a.includes(e.key) &&
                                    !(e.shiftKey || e.altKey || e.metaKey || e.ctrlKey) &&
                                    e.currentTarget === e.target
                                ) {
                                    (e.preventDefault(), e.stopPropagation(), T());
                                    return;
                                }
                                let t = (function (e) {
                                    switch (e.key) {
                                        case s.D$.ENTER:
                                            return s.X2.SELECT_FOCUSED_ITEM;
                                        case s.D$.UP:
                                            return s.X2.NAVIGATE_UP;
                                        case s.D$.DOWN:
                                            return s.X2.NAVIGATE_DOWN;
                                        case s.D$.RIGHT:
                                            return s.X2.NAVIGATE_RIGHT;
                                        case s.D$.LEFT:
                                            return s.X2.NAVIGATE_LEFT;
                                        case s.D$.HOME:
                                            if (e.ctrlKey) return s.X2.NAVIGATE_START;
                                            return s.X2.NAVIGATE_INLINE_START;
                                        case s.D$.END:
                                            if (e.ctrlKey) return s.X2.NAVIGATE_END;
                                            return s.X2.NAVIGATE_INLINE_END;
                                    }
                                })(e);
                                switch (t) {
                                    case s.X2.NAVIGATE_UP:
                                    case s.X2.NAVIGATE_DOWN:
                                    case s.X2.NAVIGATE_RIGHT:
                                    case s.X2.NAVIGATE_LEFT:
                                    case s.X2.NAVIGATE_INLINE_START:
                                    case s.X2.NAVIGATE_INLINE_END:
                                    case s.X2.NAVIGATE_START:
                                    case s.X2.NAVIGATE_END:
                                        (0 !== n.length &&
                                            (0 !== u || 0 !== d || t !== s.X2.NAVIGATE_LEFT) &&
                                            (e.preventDefault(), e.stopPropagation()),
                                            g({ type: t }));
                                        return;
                                    case s.X2.SELECT_FOCUSED_ITEM:
                                        if ((p && y?.ownerDocument.activeElement !== y) || e.repeat) return;
                                        (e.preventDefault(),
                                            e.stopPropagation(),
                                            g({ type: t }),
                                            null != m ? m(u, d, e) : null != y && y.click());
                                }
                            },
                            [T, g, p, y, m, u, d],
                        ),
                        w = i.useCallback(
                            (e) =>
                                e.currentTarget !== e.target
                                    ? (j || (_(!0), b(!0)), !1)
                                    : j
                                      ? (T(!1), !1)
                                      : void (E && null != y ? R(u, d) : T(!0)),
                            [j, E, y, T, R, u, d],
                        ),
                        D = i.useCallback((e) => {
                            if (e.target !== e.currentTarget) {
                                if (e.currentTarget.contains(e.relatedTarget)) return !1;
                                _(!1);
                            }
                        }, []),
                        U = i.useMemo(() => Math.max(...n), [n]),
                        G = i.useCallback(
                            () => ({
                                role: "grid",
                                "aria-rowcount": n.length,
                                "aria-colcount": U,
                                tabIndex: j && E ? -1 : 0,
                                "data-ref-id": t,
                                onKeyDown: M,
                                onFocus: w,
                                onBlur: D,
                            }),
                            [n.length, U, j, E, t, M, w, D],
                        ),
                        F = i.useCallback(
                            (e, n) => {
                                let i = {
                                    role: "gridcell",
                                    "aria-rowindex": n + 1,
                                    "aria-colindex": e + 1,
                                    id: (0, r.Aq)(t, e, n),
                                    tabIndex: E && e === u && n === d ? 0 : -1,
                                    onFocus: v.get(`${e},${n}`),
                                };
                                return (e === u && n === d && (i.ref = P), i);
                            },
                            [t, E, u, d, v, P],
                        ),
                        K = i.useCallback((e) => ({ role: "row", "aria-rowindex": e + 1 }), []);
                    return i.useMemo(
                        () => ({ dispatch: g, getContainerProps: G, getItemProps: F, getRowProps: K }),
                        [g, G, F, K],
                    );
                })({
                    navId: t,
                    columnCounts: _,
                    focusedX: N,
                    focusedY: C,
                    dispatch: S,
                    onSelect: m,
                    prepareFocus: f,
                    getNewFocusPosition: h,
                    maintainFocusPosition: g,
                    enabled: E,
                    autoFocusElement: p,
                    useVirtualFocus: A,
                })
            );
        },
    },
);
