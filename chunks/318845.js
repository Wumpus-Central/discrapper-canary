n.d(t, { J: () => g, A: () => p });
var i = n(477900),
    s = n(582128),
    l = n(503698),
    r = n.n(l),
    a = n(837381),
    o = n(962125),
    c = n(151271),
    u = n(116903),
    d = n(602034),
    m = n(855986),
    f = n(775602);
function E(e) {
    let t = document.activeElement?.getAttribute(d.eM);
    return null == t ? null : e((0, d.HP)(t));
}
function h(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 8,
        s = arguments.length > 4 ? arguments[4] : void 0,
        l = s ?? ++n.current;
    if (l !== n.current) return;
    let r = document.querySelector((0, d.Mz)((0, d.t$)(e, t)));
    null != r ? r.focus() : i > 0 && requestAnimationFrame(() => h(e, t, n, i - 1, l));
}
function g(e) {
    return {
        itemIdForIndex: (t) => `${e}${t}`,
        parseIndex: (t) => {
            if (null == t || !t.startsWith(e)) return null;
            let n = t.slice(e.length);
            if ("" === n) return null;
            let i = Number(n);
            return Number.isInteger(i) ? i : null;
        },
    };
}
n(652215);
var I = n(14753);
let p = function (e) {
    let {
            categoryListRef: t,
            expressionsListRef: n,
            categories: l,
            store: d,
            children: p,
            renderListHeader: A,
            listHeaderHeight: _,
            className: y,
            listPadding: x,
            rowCount: N,
            getScrollOffsetForIndex: j,
            getScrollOffsetForCategory: C,
            categoryHeight: S,
            onScroll: v,
            renderCategoryListItem: b,
            rowCountBySection: O,
            renderSection: T,
            navId: R,
            itemIdPrefix: L,
        } = e,
        P = d.useStore((e) => e.activeCategoryIndex),
        k = null != R && null != L,
        { itemIdForIndex: M, parseIndex: D } = s.useMemo(() => g(L ?? "expression-category-"), [L]),
        w = (function (e) {
            let {
                    navId: t,
                    categoryListRef: n,
                    itemIdForIndex: i,
                    parseIndex: l,
                    rowCount: r,
                    activeIndex: a,
                    getScrollOffsetForIndex: o,
                    enabled: c = !0,
                } = e,
                d = (0, m.bG)([f.Ay], () => f.Ay.keyboardModeEnabled),
                g = s.useRef(null),
                I = s.useRef(0),
                p = c && d;
            s.useEffect(
                () => () => {
                    I.current += 1;
                },
                [],
            );
            let A = s.useCallback(
                    (e, t) => {
                        let i = o?.(e, t) ?? 0;
                        n.current?.scrollRowIntoView(e, { animate: !1, offset: i });
                    },
                    [n, o],
                ),
                _ = s.useCallback(
                    (e, n) => {
                        let s = l(n);
                        if (null != s) {
                            let e = E(l) ?? g.current;
                            (A(s, null == e || s >= e), (g.current = s));
                        } else g.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((I.current += 1), r.focus());
                            return;
                        }
                        null != s && h(t, i(s), I);
                    },
                    [i, t, l, A],
                ),
                y = s.useCallback(
                    (e, n) => {
                        (A(e, n), (g.current = e), h(t, i(e), I));
                    },
                    [i, t, A],
                ),
                x = s.useCallback(
                    () =>
                        new Promise((e) => {
                            (n.current?.scrollTo(0),
                                requestAnimationFrame(() => {
                                    requestAnimationFrame(() => e());
                                }));
                        }),
                    [n],
                ),
                N = s.useCallback(
                    () =>
                        new Promise((e) => {
                            let t = n.current?.getListDimensions().totalHeight ?? Number.MAX_SAFE_INTEGER;
                            (n.current?.scrollTo(t),
                                requestAnimationFrame(() => {
                                    requestAnimationFrame(() => e());
                                }));
                        }),
                    [n],
                ),
                j = s.useCallback(() => {
                    let e = E(l) ?? g.current;
                    null == e || e >= r - 1 || y(e + 1, !0);
                }, [y, l, r]),
                C = s.useCallback(() => {
                    let e = E(l) ?? g.current;
                    null == e || e <= 0 || y(e - 1, !1);
                }, [y, l]),
                S = (0, u.Ay)({
                    id: t,
                    isEnabled: p,
                    setFocus: _,
                    scrollToStart: x,
                    scrollToEnd: N,
                    onNavigateNextAtEnd: j,
                    onNavigatePreviousAtStart: C,
                }),
                v = S.setFocus;
            return (
                s.useEffect(() => {
                    if (!c || a < 0 || a >= r) return;
                    let e = n.current?.getScrollerNode();
                    if (null != e && e.contains(document.activeElement)) return;
                    let t = 0,
                        s = requestAnimationFrame(() => {
                            t = requestAnimationFrame(() => {
                                ((g.current = a), v(i(a)));
                            });
                        });
                    return () => {
                        (cancelAnimationFrame(s), cancelAnimationFrame(t));
                    };
                }, [a, n, c, i, v, r]),
                S
            );
        })({
            navId: R ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: M,
            parseIndex: D,
            rowCount: N,
            activeIndex: P,
            getScrollOffsetForIndex: j,
            enabled: k,
        });
    !(function (e) {
        let { activeIndex: t, categoryListRef: n, getScrollOffsetForIndex: i } = e,
            l = s.useRef(0),
            r = s.useRef(t);
        s.useEffect(() => {
            null != t &&
                t !== r.current &&
                (0 !== l.current && window.cancelAnimationFrame(l.current),
                (l.current = window.requestAnimationFrame(() => {
                    if (null == n.current) return;
                    let e = t > (r.current ?? -1),
                        s = null != i ? i(t, e) : 0;
                    (n.current.scrollRowIntoView(t, { animate: !0, offset: s }), (l.current = 0), (r.current = t));
                })));
        }, [t, n, i]);
    })({ activeIndex: P, categoryListRef: t, getScrollOffsetForIndex: j });
    let U = s.useCallback(
            (e) => {
                let { searchQuery: t } = c.RQ.getState();
                (d.setActiveCategoryIndex(e),
                    "" !== t ? (0, c.Ri)("") : n.current?.scrollToSectionTop(e, { offset: C?.(e) }));
            },
            [n, d, C],
        ),
        G = s.useCallback((e) => b(l[e], e, () => U(e), P === e), [P, l, U, b]),
        F = s.useMemo(() => ("function" == typeof S ? (e) => S(l[e], e) : S), [l, S]),
        K = (0, i.jsx)(o.A, {
            listPadding: x,
            onScroll: v,
            ref: t,
            renderListHeader: A,
            listHeaderHeight: _,
            renderRow: G,
            rowCount: N,
            rowHeight: F,
            hideScrollbar: !0,
            rowCountBySection: O,
            renderSection: T,
            role: k ? "none presentation" : void 0,
        }),
        J = (0, i.jsxs)("div", {
            className: r()(I.i, y),
            children: [
                k
                    ? (0, i.jsx)(a.PR, {
                          children: (e) => {
                              let { ref: t, ...n } = e;
                              return (0, i.jsx)("div", { className: I.e, ...n, ref: t, children: K });
                          },
                      })
                    : K,
                p?.(U),
            ],
        });
    return k ? (0, i.jsx)(a.hD, { navigator: w, children: J }) : J;
};
