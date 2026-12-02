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
                    prepareFocus: E,
                    getNewFocusPosition: f,
                    maintainFocusPosition: I = !0,
                    enabled: g = !0,
                    onDispatch: h,
                    autoFocusElement: A = !0,
                    useVirtualFocus: p = !1,
                } = e,
                N = i.useCallback(
                    (e, t) => {
                        let n = (0, s.A)(e, t);
                        return (null != h && h(e, n, t), n);
                    },
                    [h],
                ),
                [_, C] = i.useReducer(N, { focusedX: u, focusedY: d, columnCounts: n }),
                { columnCounts: j, focusedX: y, focusedY: x } = _,
                [S] = i.useState(() => (0, r.nF)(C, 16));
            return (
                i.useEffect(() => {
                    C({ type: s.n.UPDATE_COLUMN_COUNTS, columnCounts: n });
                }, [n]),
                (function (e) {
                    let {
                            navId: t,
                            columnCounts: n,
                            focusedX: u,
                            focusedY: d,
                            onSelect: m,
                            prepareFocus: E,
                            getNewFocusPosition: f,
                            dispatch: I,
                            maintainFocusPosition: g,
                            enabled: h,
                            autoFocusElement: A,
                            useVirtualFocus: p,
                        } = e,
                        N = i.useRef(h),
                        _ = c(o(t, u, d)),
                        [C, j] = i.useState(!1),
                        [y, x] = i.useState(!1),
                        [S, O] = i.useState(!1),
                        [b] = i.useState(
                            () =>
                                new r.Lp((e) => {
                                    let [t, n] = e.split(",").map(Number);
                                    return () => {
                                        (j(!0), I({ type: s.n.SET_FOCUSED_POSITION, x: t, y: n }));
                                    };
                                }),
                        );
                    i.useEffect(() => () => b.clean(), [b]);
                    let v = i.useCallback(
                            (e) => {
                                if (!N.current || !A) return !1;
                                e.focus();
                            },
                            [A],
                        ),
                        T = i.useCallback(
                            (e, n) => {
                                let i = o(t, e, n);
                                (null != E ? E(e, n, i) : Promise.resolve()).then(() => {
                                    let e = c(i);
                                    null != e ? (v(e), x(!1)) : requestAnimationFrame(() => x(!0));
                                });
                            },
                            [t, E, v],
                        ),
                        R = i.useCallback(
                            function () {
                                let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
                                    [n, i] = null != f ? f(u, d) : [u, d];
                                if ((n !== u || i !== d) && (I({ type: s.n.SET_FOCUSED_POSITION, x: n, y: i }), !e))
                                    return void O(!0);
                                let l = c(o(t, n, i));
                                null != l && (O(!0), v(l));
                            },
                            [I, u, d, f, t, v],
                        ),
                        [L, P] = i.useState(!1);
                    i.useEffect(() => {
                        if (!L || !C) return;
                        P(!1);
                        let e = c(o(t, u, d));
                        if (null != e) return void v(e);
                        j(!1);
                        let n = c(o(t));
                        null != n && v(n);
                    }, [t, L, C, v, u, d]);
                    let M = i.useCallback((e) => {
                        N.current && null == e && P(!0);
                    }, []);
                    (i.useEffect(() => {
                        C && y && null != _ && (v(_), x(!1));
                    }, [y, _]),
                        i.useEffect(() => {
                            C && (S || T(u, d), O(!1));
                        }, [u, d]));
                    let D = i.useCallback(
                            (e) => {
                                if (!N.current) return;
                                if (
                                    !p &&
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
                                            I({ type: t }));
                                        return;
                                    case l.X2.SELECT_FOCUSED_ITEM:
                                        if ((A && _?.ownerDocument.activeElement !== _) || e.repeat) return;
                                        (e.preventDefault(),
                                            e.stopPropagation(),
                                            I({ type: t }),
                                            null != m ? m(u, d, e) : null != _ && _.click());
                                }
                            },
                            [R, I, A, _, m, u, d],
                        ),
                        w = i.useCallback(
                            (e) =>
                                e.currentTarget !== e.target
                                    ? (C || (j(!0), O(!0)), !1)
                                    : C
                                      ? (R(!1), !1)
                                      : void (g && null != _ ? T(u, d) : R(!0)),
                            [C, g, _, R, T, u, d],
                        ),
                        k = i.useCallback((e) => {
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
                                tabIndex: C && g ? -1 : 0,
                                "data-ref-id": t,
                                onKeyDown: D,
                                onFocus: w,
                                onBlur: k,
                            }),
                            [n.length, U, C, g, t, D, w, k],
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
                                return (e === u && n === d && (i.ref = M), i);
                            },
                            [t, g, u, d, b, M],
                        ),
                        J = i.useCallback((e) => ({ role: "row", "aria-rowindex": e + 1 }), []);
                    return i.useMemo(
                        () => ({ dispatch: I, getContainerProps: G, getItemProps: F, getRowProps: J }),
                        [I, G, F, J],
                    );
                })({
                    navId: t,
                    columnCounts: j,
                    focusedX: y,
                    focusedY: x,
                    dispatch: S,
                    onSelect: m,
                    prepareFocus: E,
                    getNewFocusPosition: f,
                    maintainFocusPosition: I,
                    enabled: g,
                    autoFocusElement: A,
                    useVirtualFocus: p,
                })
            );
        },
    },
);
