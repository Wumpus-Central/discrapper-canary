var i = n(582128),
    l = n(788413),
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
                y = i.useCallback(
                    (e, t) => {
                        let n = (0, l.A)(e, t);
                        return (null != p && p(e, n, t), n);
                    },
                    [p],
                ),
                [x, S] = i.useReducer(y, { focusedX: u, focusedY: d, columnCounts: n }),
                { columnCounts: j, focusedX: C, focusedY: _ } = x,
                [N] = i.useState(() => (0, r.nF)(S, 16));
            return (
                i.useEffect(() => {
                    S({ type: l.n.UPDATE_COLUMN_COUNTS, columnCounts: n });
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
                        y = i.useRef(p),
                        x = c(a(t, u, d)),
                        [S, j] = i.useState(!1),
                        [C, _] = i.useState(!1),
                        [N, v] = i.useState(!1),
                        [b] = i.useState(
                            () =>
                                new r.Lp((e) => {
                                    let [t, n] = e.split(",").map(Number);
                                    return () => {
                                        (j(!0), h({ type: l.n.SET_FOCUSED_POSITION, x: t, y: n }));
                                    };
                                }),
                        );
                    i.useEffect(() => () => b.clean(), [b]);
                    let R = i.useCallback(
                            (e) => {
                                if (!y.current || !I) return !1;
                                e.focus();
                            },
                            [I],
                        ),
                        O = i.useCallback(
                            (e, n) => {
                                let i = a(t, e, n);
                                (null != f ? f(e, n, i) : Promise.resolve()).then(() => {
                                    let e = c(i);
                                    null != e ? (R(e), _(!1)) : requestAnimationFrame(() => _(!0));
                                });
                            },
                            [t, f, R],
                        ),
                        T = i.useCallback(
                            function () {
                                let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                                    [n, i] = null != g ? g(u, d) : [u, d];
                                if ((n !== u || i !== d) && (h({ type: l.n.SET_FOCUSED_POSITION, x: n, y: i }), !e))
                                    return void v(!0);
                                let s = c(a(t, n, i));
                                null != s && (v(!0), R(s));
                            },
                            [h, u, d, g, t, R],
                        ),
                        [k, L] = i.useState(!1);
                    i.useEffect(() => {
                        if (!k || !S) return;
                        L(!1);
                        let e = c(a(t, u, d));
                        if (null != e) return void R(e);
                        j(!1);
                        let n = c(a(t));
                        null != n && R(n);
                    }, [t, k, S, R, u, d]);
                    let P = i.useCallback((e) => {
                        y.current && null == e && L(!0);
                    }, []);
                    (i.useEffect(() => {
                        S && C && null != x && (R(x), _(!1));
                    }, [C, x]),
                        i.useEffect(() => {
                            S && (N || O(u, d), v(!1));
                        }, [u, d]));
                    let w = i.useCallback(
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
                        M = i.useCallback(
                            (e) =>
                                e.currentTarget !== e.target
                                    ? (S || (j(!0), v(!0)), !1)
                                    : S
                                      ? (T(!1), !1)
                                      : void (E && null != x ? O(u, d) : T(!0)),
                            [S, E, x, T, O, u, d],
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
                                tabIndex: S && E ? -1 : 0,
                                "data-ref-id": t,
                                onKeyDown: w,
                                onFocus: M,
                                onBlur: D,
                            }),
                            [n.length, U, S, E, t, w, M, D],
                        ),
                        F = i.useCallback(
                            (e, n) => {
                                let i = {
                                    role: "gridcell",
                                    "aria-rowindex": n + 1,
                                    "aria-colindex": e + 1,
                                    id: (0, r.Aq)(t, e, n),
                                    tabIndex: E && e === u && n === d ? 0 : -1,
                                    onFocus: b.get(`${e},${n}`),
                                };
                                return (e === u && n === d && (i.ref = P), i);
                            },
                            [t, E, u, d, b, P],
                        ),
                        K = i.useCallback((e) => ({ role: "row", "aria-rowindex": e + 1 }), []);
                    return i.useMemo(
                        () => ({ dispatch: h, getContainerProps: G, getItemProps: F, getRowProps: K }),
                        [h, G, F, K],
                    );
                })({
                    navId: t,
                    columnCounts: j,
                    focusedX: C,
                    focusedY: _,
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
