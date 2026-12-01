n.d(t, { J: () => g, A: () => A });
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
    E = n(775602);
function I(e) {
    let t = document.activeElement?.getAttribute(d.eM);
    return null == t ? null : e((0, d.HP)(t));
}
function f(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 8,
        s = arguments.length > 4 ? arguments[4] : void 0,
        l = s ?? ++n.current;
    if (l !== n.current) return;
    let r = document.querySelector((0, d.Mz)((0, d.t$)(e, t)));
    null != r ? r.focus() : i > 0 && requestAnimationFrame(() => f(e, t, n, i - 1, l));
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
var h = n(14753);
let A = function (e) {
    let {
            categoryListRef: t,
            expressionsListRef: n,
            categories: l,
            store: d,
            children: A,
            renderListHeader: p,
            listHeaderHeight: N,
            className: _,
            listPadding: C,
            rowCount: j,
            getScrollOffsetForIndex: y,
            getScrollOffsetForCategory: x,
            categoryHeight: S,
            onScroll: O,
            renderCategoryListItem: b,
            rowCountBySection: v,
            renderSection: T,
            navId: R,
            itemIdPrefix: L,
        } = e,
        P = d.useStore((e) => e.activeCategoryIndex),
        M = null != R && null != L,
        { itemIdForIndex: D, parseIndex: w } = s.useMemo(() => g(L ?? "expression-category-"), [L]),
        k = (function (e) {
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
                d = (0, m.bG)([E.Ay], () => E.Ay.keyboardModeEnabled),
                g = s.useRef(null),
                h = s.useRef(0),
                A = c && d;
            s.useEffect(
                () => () => {
                    h.current += 1;
                },
                [],
            );
            let p = s.useCallback(
                    (e, t) => {
                        let i = o?.(e, t) ?? 0;
                        n.current?.scrollRowIntoView(e, { animate: !1, offset: i });
                    },
                    [n, o],
                ),
                N = s.useCallback(
                    (e, n) => {
                        let s = l(n);
                        if (null != s) {
                            let e = I(l) ?? g.current;
                            (p(s, null == e || s >= e), (g.current = s));
                        } else g.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((h.current += 1), r.focus());
                            return;
                        }
                        null != s && f(t, i(s), h);
                    },
                    [i, t, l, p],
                ),
                _ = s.useCallback(
                    (e, n) => {
                        (p(e, n), (g.current = e), f(t, i(e), h));
                    },
                    [i, t, p],
                ),
                C = s.useCallback(
                    () =>
                        new Promise((e) => {
                            (n.current?.scrollTo(0),
                                requestAnimationFrame(() => {
                                    requestAnimationFrame(() => e());
                                }));
                        }),
                    [n],
                ),
                j = s.useCallback(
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
                y = s.useCallback(() => {
                    let e = I(l) ?? g.current;
                    null == e || e >= r - 1 || _(e + 1, !0);
                }, [_, l, r]),
                x = s.useCallback(() => {
                    let e = I(l) ?? g.current;
                    null == e || e <= 0 || _(e - 1, !1);
                }, [_, l]),
                S = (0, u.Ay)({
                    id: t,
                    isEnabled: A,
                    setFocus: N,
                    scrollToStart: C,
                    scrollToEnd: j,
                    onNavigateNextAtEnd: y,
                    onNavigatePreviousAtStart: x,
                }),
                O = S.setFocus;
            return (
                s.useEffect(() => {
                    if (!c || a < 0 || a >= r) return;
                    let e = n.current?.getScrollerNode();
                    if (null != e && e.contains(document.activeElement)) return;
                    let t = 0,
                        s = requestAnimationFrame(() => {
                            t = requestAnimationFrame(() => {
                                ((g.current = a), O(i(a)));
                            });
                        });
                    return () => {
                        (cancelAnimationFrame(s), cancelAnimationFrame(t));
                    };
                }, [a, n, c, i, O, r]),
                S
            );
        })({
            navId: R ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: D,
            parseIndex: w,
            rowCount: j,
            activeIndex: P,
            getScrollOffsetForIndex: y,
            enabled: M,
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
    })({ activeIndex: P, categoryListRef: t, getScrollOffsetForIndex: y });
    let U = s.useCallback(
            (e) => {
                let { searchQuery: t } = c.RQ.getState();
                (d.setActiveCategoryIndex(e),
                    "" !== t ? (0, c.Ri)("") : n.current?.scrollToSectionTop(e, { offset: x?.(e) }));
            },
            [n, d, x],
        ),
        G = s.useCallback((e) => b(l[e], e, () => U(e), P === e), [P, l, U, b]),
        F = s.useMemo(() => ("function" == typeof S ? (e) => S(l[e], e) : S), [l, S]),
        J = (0, i.jsx)(o.A, {
            listPadding: C,
            onScroll: O,
            ref: t,
            renderListHeader: p,
            listHeaderHeight: N,
            renderRow: G,
            rowCount: j,
            rowHeight: F,
            hideScrollbar: !0,
            rowCountBySection: v,
            renderSection: T,
            role: M ? "none presentation" : void 0,
        }),
        K = (0, i.jsxs)("div", {
            className: r()(h.i, _),
            children: [
                M
                    ? (0, i.jsx)(a.PR, {
                          children: (e) => {
                              let { ref: t, ...n } = e;
                              return (0, i.jsx)("div", { className: h.e, ...n, ref: t, children: J });
                          },
                      })
                    : J,
                A?.(U),
            ],
        });
    return M ? (0, i.jsx)(a.hD, { navigator: k, children: K }) : K;
};
