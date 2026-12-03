var i = n(582128),
    s = n(788413),
    l = n(741918),
    r = n(602034);
let a = [l.D$.TAB];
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
                    getNewFocusPosition: E,
                    maintainFocusPosition: h = !0,
                    enabled: g = !0,
                    onDispatch: I,
                    autoFocusElement: p = !0,
                    useVirtualFocus: A = !1,
                } = e,
                _ = i.useCallback(
                    (e, t) => {
                        let n = (0, s.A)(e, t);
                        return (null != I && I(e, n, t), n);
                    },
                    [I],
                ),
                [y, x] = i.useReducer(_, { focusedX: u, focusedY: d, columnCounts: n }),
                { columnCounts: N, focusedX: j, focusedY: C } = y,
                [S] = i.useState(() => (0, r.nF)(x, 16));
            return (
                i.useEffect(() => {
                    x({ type: s.n.UPDATE_COLUMN_COUNTS, columnCounts: n });
                }, [n]),
                (function (e) {
                    let {
                            navId: t,
                            columnCounts: n,
                            focusedX: u,
                            focusedY: d,
                            onSelect: m,
                            prepareFocus: f,
                            getNewFocusPosition: E,
                            dispatch: h,
                            maintainFocusPosition: g,
                            enabled: I,
                            autoFocusElement: p,
                            useVirtualFocus: A,
                        } = e,
                        _ = i.useRef(I),
                        y = c(o(t, u, d)),
                        [x, N] = i.useState(!1),
                        [j, C] = i.useState(!1),
                        [S, v] = i.useState(!1),
                        [b] = i.useState(
                            () =>
                                new r.Lp((e) => {
                                    let [t, n] = e.split(",").map(Number);
                                    return () => {
                                        (N(!0), h({ type: s.n.SET_FOCUSED_POSITION, x: t, y: n }));
                                    };
                                }),
                        );
                    i.useEffect(() => () => b.clean(), [b]);
                    let O = i.useCallback(
                            (e) => {
                                if (!_.current || !p) return !1;
                                e.focus();
                            },
                            [p],
                        ),
                        T = i.useCallback(
                            (e, n) => {
                                let i = o(t, e, n);
                                (null != f ? f(e, n, i) : Promise.resolve()).then(() => {
                                    let e = c(i);
                                    null != e ? (O(e), C(!1)) : requestAnimationFrame(() => C(!0));
                                });
                            },
                            [t, f, O],
                        ),
                        R = i.useCallback(
                            function () {
                                let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                                    [n, i] = null != E ? E(u, d) : [u, d];
                                if ((n !== u || i !== d) && (h({ type: s.n.SET_FOCUSED_POSITION, x: n, y: i }), !e))
                                    return void v(!0);
                                let l = c(o(t, n, i));
                                null != l && (v(!0), O(l));
                            },
                            [h, u, d, E, t, O],
                        ),
                        [L, P] = i.useState(!1);
                    i.useEffect(() => {
                        if (!L || !x) return;
                        P(!1);
                        let e = c(o(t, u, d));
                        if (null != e) return void O(e);
                        N(!1);
                        let n = c(o(t));
                        null != n && O(n);
                    }, [t, L, x, O, u, d]);
                    let k = i.useCallback((e) => {
                        _.current && null == e && P(!0);
                    }, []);
                    (i.useEffect(() => {
                        x && j && null != y && (O(y), C(!1));
                    }, [j, y]),
                        i.useEffect(() => {
                            x && (S || T(u, d), v(!1));
                        }, [u, d]));
                    let M = i.useCallback(
                            (e) => {
                                if (!_.current) return;
                                if (
                                    !A &&
                                    a.includes(e.key) &&
                                    !(e.shiftKey || e.altKey || e.metaKey || e.ctrlKey) &&
                                    e.currentTarget === e.target
                                ) {
                                    (e.preventDefault(), e.stopPropagation(), R());
                                    return;
                                }
                                let t = (function (e) {
                                    switch (e.key) {
                                        case l.D$.ENTER:
                                            return l.X2.SELECT_FOCUSED_ITEM;
                                        case l.D$.UP:
                                            return l.X2.NAVIGATE_UP;
                                        case l.D$.DOWN:
                                            return l.X2.NAVIGATE_DOWN;
                                        case l.D$.RIGHT:
                                            return l.X2.NAVIGATE_RIGHT;
                                        case l.D$.LEFT:
                                            return l.X2.NAVIGATE_LEFT;
                                        case l.D$.HOME:
                                            if (e.ctrlKey) return l.X2.NAVIGATE_START;
                                            return l.X2.NAVIGATE_INLINE_START;
                                        case l.D$.END:
                                            if (e.ctrlKey) return l.X2.NAVIGATE_END;
                                            return l.X2.NAVIGATE_INLINE_END;
                                    }
                                })(e);
                                switch (t) {
                                    case l.X2.NAVIGATE_UP:
                                    case l.X2.NAVIGATE_DOWN:
                                    case l.X2.NAVIGATE_RIGHT:
                                    case l.X2.NAVIGATE_LEFT:
                                    case l.X2.NAVIGATE_INLINE_START:
                                    case l.X2.NAVIGATE_INLINE_END:
                                    case l.X2.NAVIGATE_START:
                                    case l.X2.NAVIGATE_END:
                                        (0 !== n.length &&
                                            (0 !== u || 0 !== d || t !== l.X2.NAVIGATE_LEFT) &&
                                            (e.preventDefault(), e.stopPropagation()),
                                            h({ type: t }));
                                        return;
                                    case l.X2.SELECT_FOCUSED_ITEM:
                                        if ((p && y?.ownerDocument.activeElement !== y) || e.repeat) return;
                                        (e.preventDefault(),
                                            e.stopPropagation(),
                                            h({ type: t }),
                                            null != m ? m(u, d, e) : null != y && y.click());
                                }
                            },
                            [R, h, p, y, m, u, d],
                        ),
                        D = i.useCallback(
                            (e) =>
                                e.currentTarget !== e.target
                                    ? (x || (N(!0), v(!0)), !1)
                                    : x
                                      ? (R(!1), !1)
                                      : void (g && null != y ? T(u, d) : R(!0)),
                            [x, g, y, R, T, u, d],
                        ),
                        w = i.useCallback((e) => {
                            if (e.target !== e.currentTarget) {
                                if (e.currentTarget.contains(e.relatedTarget)) return !1;
                                N(!1);
                            }
                        }, []),
                        U = i.useMemo(() => Math.max(...n), [n]),
                        G = i.useCallback(
                            () => ({
                                role: "grid",
                                "aria-rowcount": n.length,
                                "aria-colcount": U,
                                tabIndex: x && g ? -1 : 0,
                                "data-ref-id": t,
                                onKeyDown: M,
                                onFocus: D,
                                onBlur: w,
                            }),
                            [n.length, U, x, g, t, M, D, w],
                        ),
                        F = i.useCallback(
                            (e, n) => {
                                let i = {
                                    role: "gridcell",
                                    "aria-rowindex": n + 1,
                                    "aria-colindex": e + 1,
                                    id: (0, r.Aq)(t, e, n),
                                    tabIndex: g && e === u && n === d ? 0 : -1,
                                    onFocus: b.get(`${e},${n}`),
                                };
                                return (e === u && n === d && (i.ref = k), i);
                            },
                            [t, g, u, d, b, k],
                        ),
                        K = i.useCallback((e) => ({ role: "row", "aria-rowindex": e + 1 }), []);
                    return i.useMemo(
                        () => ({ dispatch: h, getContainerProps: G, getItemProps: F, getRowProps: K }),
                        [h, G, F, K],
                    );
                })({
                    navId: t,
                    columnCounts: N,
                    focusedX: j,
                    focusedY: C,
                    dispatch: S,
                    onSelect: m,
                    prepareFocus: f,
                    getNewFocusPosition: E,
                    maintainFocusPosition: h,
                    enabled: g,
                    autoFocusElement: p,
                    useVirtualFocus: A,
                })
            );
        },
    },
);
