n.d(t, { J: () => E, A: () => I });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(837381),
    a = n(962125),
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
var p = n(14753);
let I = function (e) {
    let {
            categoryListRef: t,
            expressionsListRef: n,
            categories: s,
            store: d,
            children: I,
            renderListHeader: A,
            listHeaderHeight: x,
            className: y,
            listPadding: _,
            rowCount: j,
            getScrollOffsetForIndex: N,
            getScrollOffsetForCategory: C,
            categoryHeight: S,
            onScroll: v,
            renderCategoryListItem: b,
            rowCountBySection: R,
            renderSection: O,
            navId: T,
            itemIdPrefix: k,
        } = e,
        L = d.useStore((e) => e.activeCategoryIndex),
        P = null != T && null != k,
        { itemIdForIndex: w, parseIndex: M } = l.useMemo(() => E(k ?? "expression-category-"), [k]),
        D = (function (e) {
            let {
                    navId: t,
                    categoryListRef: n,
                    itemIdForIndex: i,
                    parseIndex: s,
                    rowCount: r,
                    activeIndex: o,
                    getScrollOffsetForIndex: a,
                    enabled: c = !0,
                } = e,
                d = (0, m.bG)([f.Ay], () => f.Ay.keyboardModeEnabled),
                E = l.useRef(null),
                p = l.useRef(0),
                I = c && d;
            l.useEffect(
                () => () => {
                    p.current += 1;
                },
                [],
            );
            let A = l.useCallback(
                    (e, t) => {
                        let i = a?.(e, t) ?? 0;
                        n.current?.scrollRowIntoView(e, { animate: !1, offset: i });
                    },
                    [n, a],
                ),
                x = l.useCallback(
                    (e, n) => {
                        let l = s(n);
                        if (null != l) {
                            let e = h(s) ?? E.current;
                            (A(l, null == e || l >= e), (E.current = l));
                        } else E.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((p.current += 1), r.focus());
                            return;
                        }
                        null != l && g(t, i(l), p);
                    },
                    [i, t, s, A],
                ),
                y = l.useCallback(
                    (e, n) => {
                        (A(e, n), (E.current = e), g(t, i(e), p));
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
                    null == e || e >= r - 1 || y(e + 1, !0);
                }, [y, s, r]),
                C = l.useCallback(() => {
                    let e = h(s) ?? E.current;
                    null == e || e <= 0 || y(e - 1, !1);
                }, [y, s]),
                S = (0, u.Ay)({
                    id: t,
                    isEnabled: I,
                    setFocus: x,
                    scrollToStart: _,
                    scrollToEnd: j,
                    onNavigateNextAtEnd: N,
                    onNavigatePreviousAtStart: C,
                }),
                v = S.setFocus;
            return (
                l.useEffect(() => {
                    if (!c || o < 0 || o >= r) return;
                    let e = n.current?.getScrollerNode();
                    if (null != e && e.contains(document.activeElement)) return;
                    let t = 0,
                        l = requestAnimationFrame(() => {
                            t = requestAnimationFrame(() => {
                                ((E.current = o), v(i(o)));
                            });
                        });
                    return () => {
                        (cancelAnimationFrame(l), cancelAnimationFrame(t));
                    };
                }, [o, n, c, i, v, r]),
                S
            );
        })({
            navId: T ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: w,
            parseIndex: M,
            rowCount: j,
            activeIndex: L,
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
    })({ activeIndex: L, categoryListRef: t, getScrollOffsetForIndex: N });
    let U = l.useCallback(
            (e) => {
                let { searchQuery: t } = c.RQ.getState();
                (d.setActiveCategoryIndex(e),
                    "" !== t ? (0, c.Ri)("") : n.current?.scrollToSectionTop(e, { offset: C?.(e) }));
            },
            [n, d, C],
        ),
        G = l.useCallback((e) => b(s[e], e, () => U(e), L === e), [L, s, U, b]),
        F = l.useMemo(() => ("function" == typeof S ? (e) => S(s[e], e) : S), [s, S]),
        K = (0, i.jsx)(a.A, {
            listPadding: _,
            onScroll: v,
            ref: t,
            renderListHeader: A,
            listHeaderHeight: x,
            renderRow: G,
            rowCount: j,
            rowHeight: F,
            hideScrollbar: !0,
            rowCountBySection: R,
            renderSection: O,
            role: P ? "none presentation" : void 0,
        }),
        J = (0, i.jsxs)("div", {
            className: r()(p.i, y),
            children: [
                P
                    ? (0, i.jsx)(o.PR, {
                          children: (e) => {
                              let { ref: t, ...n } = e;
                              return (0, i.jsx)("div", { className: p.e, ...n, ref: t, children: K });
                          },
                      })
                    : K,
                I?.(U),
            ],
        });
    return P ? (0, i.jsx)(o.hD, { navigator: D, children: J }) : J;
};
