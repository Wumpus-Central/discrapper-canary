n.d(t, { J: () => E, A: () => p });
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
function g(e) {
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
function E(e) {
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
            listHeaderHeight: y,
            className: x,
            listPadding: _,
            rowCount: j,
            getScrollOffsetForIndex: N,
            getScrollOffsetForCategory: C,
            categoryHeight: S,
            onScroll: b,
            renderCategoryListItem: v,
            rowCountBySection: O,
            renderSection: T,
            navId: R,
            itemIdPrefix: L,
        } = e,
        P = d.useStore((e) => e.activeCategoryIndex),
        k = null != R && null != L,
        { itemIdForIndex: M, parseIndex: w } = s.useMemo(() => E(L ?? "expression-category-"), [L]),
        D = (function (e) {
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
                E = s.useRef(null),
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
                y = s.useCallback(
                    (e, n) => {
                        let s = l(n);
                        if (null != s) {
                            let e = g(l) ?? E.current;
                            (A(s, null == e || s >= e), (E.current = s));
                        } else E.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((I.current += 1), r.focus());
                            return;
                        }
                        null != s && h(t, i(s), I);
                    },
                    [i, t, l, A],
                ),
                x = s.useCallback(
                    (e, n) => {
                        (A(e, n), (E.current = e), h(t, i(e), I));
                    },
                    [i, t, A],
                ),
                _ = s.useCallback(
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
                N = s.useCallback(() => {
                    let e = g(l) ?? E.current;
                    null == e || e >= r - 1 || x(e + 1, !0);
                }, [x, l, r]),
                C = s.useCallback(() => {
                    let e = g(l) ?? E.current;
                    null == e || e <= 0 || x(e - 1, !1);
                }, [x, l]),
                S = (0, u.Ay)({
                    id: t,
                    isEnabled: p,
                    setFocus: y,
                    scrollToStart: _,
                    scrollToEnd: j,
                    onNavigateNextAtEnd: N,
                    onNavigatePreviousAtStart: C,
                }),
                b = S.setFocus;
            return (
                s.useEffect(() => {
                    if (!c || a < 0 || a >= r) return;
                    let e = n.current?.getScrollerNode();
                    if (null != e && e.contains(document.activeElement)) return;
                    let t = 0,
                        s = requestAnimationFrame(() => {
                            t = requestAnimationFrame(() => {
                                ((E.current = a), b(i(a)));
                            });
                        });
                    return () => {
                        (cancelAnimationFrame(s), cancelAnimationFrame(t));
                    };
                }, [a, n, c, i, b, r]),
                S
            );
        })({
            navId: R ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: M,
            parseIndex: w,
            rowCount: j,
            activeIndex: P,
            getScrollOffsetForIndex: N,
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
    })({ activeIndex: P, categoryListRef: t, getScrollOffsetForIndex: N });
    let U = s.useCallback(
            (e) => {
                let { searchQuery: t } = c.RQ.getState();
                (d.setActiveCategoryIndex(e),
                    "" !== t ? (0, c.Ri)("") : n.current?.scrollToSectionTop(e, { offset: C?.(e) }));
            },
            [n, d, C],
        ),
        G = s.useCallback((e) => v(l[e], e, () => U(e), P === e), [P, l, U, v]),
        F = s.useMemo(() => ("function" == typeof S ? (e) => S(l[e], e) : S), [l, S]),
        K = (0, i.jsx)(o.A, {
            listPadding: _,
            onScroll: b,
            ref: t,
            renderListHeader: A,
            listHeaderHeight: y,
            renderRow: G,
            rowCount: j,
            rowHeight: F,
            hideScrollbar: !0,
            rowCountBySection: O,
            renderSection: T,
            role: k ? "none presentation" : void 0,
        }),
        J = (0, i.jsxs)("div", {
            className: r()(I.i, x),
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
    return k ? (0, i.jsx)(a.hD, { navigator: D, children: J }) : J;
};
