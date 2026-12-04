n.d(t, { J: () => E, A: () => p });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    a = n(837381),
    o = n(962125),
    c = n(151271),
    u = n(116903),
    d = n(602034),
    m = n(855986),
    f = n(775602);
function h(e) {
    let t = document.activeElement?.getAttribute(d.eM);
    return null == t ? null : e((0, d.HP)(t));
}
function g(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 8,
        l = arguments.length > 4 ? arguments[4] : void 0,
        s = l ?? ++n.current;
    if (s !== n.current) return;
    let r = document.querySelector((0, d.Mz)((0, d.t$)(e, t)));
    null != r ? r.focus() : i > 0 && requestAnimationFrame(() => g(e, t, n, i - 1, s));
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
            categories: s,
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
            renderSection: R,
            navId: T,
            itemIdPrefix: L,
        } = e,
        k = d.useStore((e) => e.activeCategoryIndex),
        P = null != T && null != L,
        { itemIdForIndex: M, parseIndex: w } = l.useMemo(() => E(L ?? "expression-category-"), [L]),
        D = (function (e) {
            let {
                    navId: t,
                    categoryListRef: n,
                    itemIdForIndex: i,
                    parseIndex: s,
                    rowCount: r,
                    activeIndex: a,
                    getScrollOffsetForIndex: o,
                    enabled: c = !0,
                } = e,
                d = (0, m.bG)([f.Ay], () => f.Ay.keyboardModeEnabled),
                E = l.useRef(null),
                I = l.useRef(0),
                p = c && d;
            l.useEffect(
                () => () => {
                    I.current += 1;
                },
                [],
            );
            let A = l.useCallback(
                    (e, t) => {
                        let i = o?.(e, t) ?? 0;
                        n.current?.scrollRowIntoView(e, { animate: !1, offset: i });
                    },
                    [n, o],
                ),
                y = l.useCallback(
                    (e, n) => {
                        let l = s(n);
                        if (null != l) {
                            let e = h(s) ?? E.current;
                            (A(l, null == e || l >= e), (E.current = l));
                        } else E.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((I.current += 1), r.focus());
                            return;
                        }
                        null != l && g(t, i(l), I);
                    },
                    [i, t, s, A],
                ),
                x = l.useCallback(
                    (e, n) => {
                        (A(e, n), (E.current = e), g(t, i(e), I));
                    },
                    [i, t, A],
                ),
                _ = l.useCallback(
                    () =>
                        new Promise((e) => {
                            (n.current?.scrollTo(0),
                                requestAnimationFrame(() => {
                                    requestAnimationFrame(() => e());
                                }));
                        }),
                    [n],
                ),
                j = l.useCallback(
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
                N = l.useCallback(() => {
                    let e = h(s) ?? E.current;
                    null == e || e >= r - 1 || x(e + 1, !0);
                }, [x, s, r]),
                C = l.useCallback(() => {
                    let e = h(s) ?? E.current;
                    null == e || e <= 0 || x(e - 1, !1);
                }, [x, s]),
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
                l.useEffect(() => {
                    if (!c || a < 0 || a >= r) return;
                    let e = n.current?.getScrollerNode();
                    if (null != e && e.contains(document.activeElement)) return;
                    let t = 0,
                        l = requestAnimationFrame(() => {
                            t = requestAnimationFrame(() => {
                                ((E.current = a), b(i(a)));
                            });
                        });
                    return () => {
                        (cancelAnimationFrame(l), cancelAnimationFrame(t));
                    };
                }, [a, n, c, i, b, r]),
                S
            );
        })({
            navId: T ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: M,
            parseIndex: w,
            rowCount: j,
            activeIndex: k,
            getScrollOffsetForIndex: N,
            enabled: P,
        });
    !(function (e) {
        let { activeIndex: t, categoryListRef: n, getScrollOffsetForIndex: i } = e,
            s = l.useRef(0),
            r = l.useRef(t);
        l.useEffect(() => {
            null != t &&
                t !== r.current &&
                (0 !== s.current && window.cancelAnimationFrame(s.current),
                (s.current = window.requestAnimationFrame(() => {
                    if (null == n.current) return;
                    let e = t > (r.current ?? -1),
                        l = null != i ? i(t, e) : 0;
                    (n.current.scrollRowIntoView(t, { animate: !0, offset: l }), (s.current = 0), (r.current = t));
                })));
        }, [t, n, i]);
    })({ activeIndex: k, categoryListRef: t, getScrollOffsetForIndex: N });
    let U = l.useCallback(
            (e) => {
                let { searchQuery: t } = c.RQ.getState();
                (d.setActiveCategoryIndex(e),
                    "" !== t ? (0, c.Ri)("") : n.current?.scrollToSectionTop(e, { offset: C?.(e) }));
            },
            [n, d, C],
        ),
        G = l.useCallback((e) => v(s[e], e, () => U(e), k === e), [k, s, U, v]),
        F = l.useMemo(() => ("function" == typeof S ? (e) => S(s[e], e) : S), [s, S]),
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
            renderSection: R,
            role: P ? "none presentation" : void 0,
        }),
        J = (0, i.jsxs)("div", {
            className: r()(I.i, x),
            children: [
                P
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
    return P ? (0, i.jsx)(a.hD, { navigator: D, children: J }) : J;
};
