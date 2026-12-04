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
                    getNewFocusPosition: g,
                    maintainFocusPosition: h = !0,
                    enabled: E = !0,
                    onDispatch: I,
                    autoFocusElement: p = !0,
                    useVirtualFocus: A = !1,
                } = e,
                y = i.useCallback(
                    (e, t) => {
                        let n = (0, s.A)(e, t);
                        return (null != I && I(e, n, t), n);
                    },
                    [I],
                ),
                [x, _] = i.useReducer(y, { focusedX: u, focusedY: d, columnCounts: n }),
                { columnCounts: j, focusedX: N, focusedY: C } = x,
                [S] = i.useState(() => (0, r.nF)(_, 16));
            return (
                i.useEffect(() => {
                    _({ type: s.n.UPDATE_COLUMN_COUNTS, columnCounts: n });
                }, [n]),
                (function (e) {
                    let {
                            navId: t,
                            columnCounts: n,
                            focusedX: u,
                            focusedY: d,
                            onSelect: m,
                            prepareFocus: f,
                            getNewFocusPosition: g,
                            dispatch: h,
                            maintainFocusPosition: E,
                            enabled: I,
                            autoFocusElement: p,
                            useVirtualFocus: A,
                        } = e,
                        y = i.useRef(I),
                        x = c(o(t, u, d)),
                        [_, j] = i.useState(!1),
                        [N, C] = i.useState(!1),
                        [S, b] = i.useState(!1),
                        [v] = i.useState(
                            () =>
                                new r.Lp((e) => {
                                    let [t, n] = e.split(",").map(Number);
                                    return () => {
                                        (j(!0), h({ type: s.n.SET_FOCUSED_POSITION, x: t, y: n }));
                                    };
                                }),
                        );
                    i.useEffect(() => () => v.clean(), [v]);
                    let O = i.useCallback(
                            (e) => {
                                if (!y.current || !p) return !1;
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
                                    [n, i] = null != g ? g(u, d) : [u, d];
                                if ((n !== u || i !== d) && (h({ type: s.n.SET_FOCUSED_POSITION, x: n, y: i }), !e))
                                    return void b(!0);
                                let l = c(o(t, n, i));
                                null != l && (b(!0), O(l));
                            },
                            [h, u, d, g, t, O],
                        ),
                        [L, P] = i.useState(!1);
                    i.useEffect(() => {
                        if (!L || !_) return;
                        P(!1);
                        let e = c(o(t, u, d));
                        if (null != e) return void O(e);
                        j(!1);
                        let n = c(o(t));
                        null != n && O(n);
                    }, [t, L, _, O, u, d]);
                    let k = i.useCallback((e) => {
                        y.current && null == e && P(!0);
                    }, []);
                    (i.useEffect(() => {
                        _ && N && null != x && (O(x), C(!1));
                    }, [N, x]),
                        i.useEffect(() => {
                            _ && (S || T(u, d), b(!1));
                        }, [u, d]));
                    let M = i.useCallback(
                            (e) => {
                                if (!y.current) return;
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
                                        if ((p && x?.ownerDocument.activeElement !== x) || e.repeat) return;
                                        (e.preventDefault(),
                                            e.stopPropagation(),
                                            h({ type: t }),
                                            null != m ? m(u, d, e) : null != x && x.click());
                                }
                            },
                            [R, h, p, x, m, u, d],
                        ),
                        w = i.useCallback(
                            (e) =>
                                e.currentTarget !== e.target
                                    ? (_ || (j(!0), b(!0)), !1)
                                    : _
                                      ? (R(!1), !1)
                                      : void (E && null != x ? T(u, d) : R(!0)),
                            [_, E, x, R, T, u, d],
                        ),
                        D = i.useCallback((e) => {
                            if (e.target !== e.currentTarget) {
                                if (e.currentTarget.contains(e.relatedTarget)) return !1;
                                j(!1);
                            }
                        }, []),
                        U = i.useMemo(() => Math.max(...n), [n]),
                        G = i.useCallback(
                            () => ({
                                role: "grid",
                                "aria-rowcount": n.length,
                                "aria-colcount": U,
                                tabIndex: _ && E ? -1 : 0,
                                "data-ref-id": t,
                                onKeyDown: M,
                                onFocus: w,
                                onBlur: D,
                            }),
                            [n.length, U, _, E, t, M, w, D],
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
                                return (e === u && n === d && (i.ref = k), i);
                            },
                            [t, E, u, d, v, k],
                        ),
                        K = i.useCallback((e) => ({ role: "row", "aria-rowindex": e + 1 }), []);
                    return i.useMemo(
                        () => ({ dispatch: h, getContainerProps: G, getItemProps: F, getRowProps: K }),
                        [h, G, F, K],
                    );
                })({
                    navId: t,
                    columnCounts: j,
                    focusedX: N,
                    focusedY: C,
                    dispatch: S,
                    onSelect: m,
                    prepareFocus: f,
                    getNewFocusPosition: g,
                    maintainFocusPosition: h,
                    enabled: E,
                    autoFocusElement: p,
                    useVirtualFocus: A,
                })
            );
        },
    },
);
