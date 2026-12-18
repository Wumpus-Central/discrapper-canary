var l = n(582128),
    i = n(788413),
    s = n(741918),
    r = n(602034);
let o = [s.D$.TAB];
function a(e, t, n) {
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
                    onDispatch: p,
                    autoFocusElement: I = !0,
                    useVirtualFocus: A = !1,
                } = e,
                y = l.useCallback(
                    (e, t) => {
                        let n = (0, i.A)(e, t);
                        return (null != p && p(e, n, t), n);
                    },
                    [p],
                ),
                [x, S] = l.useReducer(y, { focusedX: u, focusedY: d, columnCounts: n }),
                { columnCounts: C, focusedX: _, focusedY: j } = x,
                [N] = l.useState(() => (0, r.nF)(S, 16));
            return (
                l.useEffect(() => {
                    S({ type: i.n.UPDATE_COLUMN_COUNTS, columnCounts: n });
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
                            enabled: p,
                            autoFocusElement: I,
                            useVirtualFocus: A,
                        } = e,
                        y = l.useRef(p),
                        x = c(a(t, u, d)),
                        [S, C] = l.useState(!1),
                        [_, j] = l.useState(!1),
                        [N, v] = l.useState(!1),
                        [b] = l.useState(
                            () =>
                                new r.Lp((e) => {
                                    let [t, n] = e.split(",").map(Number);
                                    return () => {
                                        (C(!0), h({ type: i.n.SET_FOCUSED_POSITION, x: t, y: n }));
                                    };
                                }),
                        );
                    l.useEffect(() => () => b.clean(), [b]);
                    let R = l.useCallback(
                            (e) => {
                                if (!y.current || !I) return !1;
                                e.focus();
                            },
                            [I],
                        ),
                        O = l.useCallback(
                            (e, n) => {
                                let l = a(t, e, n);
                                (null != f ? f(e, n, l) : Promise.resolve()).then(() => {
                                    let e = c(l);
                                    null != e ? (R(e), j(!1)) : requestAnimationFrame(() => j(!0));
                                });
                            },
                            [t, f, R],
                        ),
                        T = l.useCallback(
                            function () {
                                let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                                    [n, l] = null != g ? g(u, d) : [u, d];
                                if ((n !== u || l !== d) && (h({ type: i.n.SET_FOCUSED_POSITION, x: n, y: l }), !e))
                                    return void v(!0);
                                let s = c(a(t, n, l));
                                null != s && (v(!0), R(s));
                            },
                            [h, u, d, g, t, R],
                        ),
                        [k, L] = l.useState(!1);
                    l.useEffect(() => {
                        if (!k || !S) return;
                        L(!1);
                        let e = c(a(t, u, d));
                        if (null != e) return void R(e);
                        C(!1);
                        let n = c(a(t));
                        null != n && R(n);
                    }, [t, k, S, R, u, d]);
                    let P = l.useCallback((e) => {
                        y.current && null == e && L(!0);
                    }, []);
                    (l.useEffect(() => {
                        S && _ && null != x && (R(x), j(!1));
                    }, [_, x]),
                        l.useEffect(() => {
                            S && (N || O(u, d), v(!1));
                        }, [u, d]));
                    let w = l.useCallback(
                            (e) => {
                                if (!y.current) return;
                                if (
                                    !A &&
                                    o.includes(e.key) &&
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
                                            h({ type: t }));
                                        return;
                                    case s.X2.SELECT_FOCUSED_ITEM:
                                        if ((I && x?.ownerDocument.activeElement !== x) || e.repeat) return;
                                        (e.preventDefault(),
                                            e.stopPropagation(),
                                            h({ type: t }),
                                            null != m ? m(u, d, e) : null != x && x.click());
                                }
                            },
                            [T, h, I, x, m, u, d],
                        ),
                        M = l.useCallback(
                            (e) =>
                                e.currentTarget !== e.target
                                    ? (S || (C(!0), v(!0)), !1)
                                    : S
                                      ? (T(!1), !1)
                                      : void (E && null != x ? O(u, d) : T(!0)),
                            [S, E, x, T, O, u, d],
                        ),
                        D = l.useCallback((e) => {
                            if (e.target !== e.currentTarget) {
                                if (e.currentTarget.contains(e.relatedTarget)) return !1;
                                C(!1);
                            }
                        }, []),
                        U = l.useMemo(() => Math.max(...n), [n]),
                        G = l.useCallback(
                            () => ({
                                role: "grid",
                                "aria-rowcount": n.length,
                                "aria-colcount": U,
                                tabIndex: S && E ? -1 : 0,
                                "data-ref-id": t,
                                onKeyDown: w,
                                onFocus: M,
                                onBlur: D,
                            }),
                            [n.length, U, S, E, t, w, M, D],
                        ),
                        F = l.useCallback(
                            (e, n) => {
                                let l = {
                                    role: "gridcell",
                                    "aria-rowindex": n + 1,
                                    "aria-colindex": e + 1,
                                    id: (0, r.Aq)(t, e, n),
                                    tabIndex: E && e === u && n === d ? 0 : -1,
                                    onFocus: b.get(`${e},${n}`),
                                };
                                return (e === u && n === d && (l.ref = P), l);
                            },
                            [t, E, u, d, b, P],
                        ),
                        K = l.useCallback((e) => ({ role: "row", "aria-rowindex": e + 1 }), []);
                    return l.useMemo(
                        () => ({ dispatch: h, getContainerProps: G, getItemProps: F, getRowProps: K }),
                        [h, G, F, K],
                    );
                })({
                    navId: t,
                    columnCounts: C,
                    focusedX: _,
                    focusedY: j,
                    dispatch: N,
                    onSelect: m,
                    prepareFocus: f,
                    getNewFocusPosition: g,
                    maintainFocusPosition: h,
                    enabled: E,
                    autoFocusElement: I,
                    useVirtualFocus: A,
                })
            );
        },
    },
);
