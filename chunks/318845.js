n.d(t, { J: () => g, A: () => I });
var i = n(477900),
    l = n(582128),
    s = n(503698),
    r = n.n(s),
    o = n(837381),
    a = n(962125),
    c = n(116903),
    u = n(602034),
    d = n(855986),
    m = n(775602);
function f(e) {
    let t = document.activeElement?.getAttribute(u.eM);
    return null == t ? null : e((0, u.HP)(t));
}
function h(e, t, n) {
    let i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 8,
        l = arguments.length > 4 ? arguments[4] : void 0,
        s = l ?? ++n.current;
    if (s !== n.current) return;
    let r = document.querySelector((0, u.Mz)((0, u.t$)(e, t)));
    null != r ? r.focus() : i > 0 && requestAnimationFrame(() => h(e, t, n, i - 1, s));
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
var E = n(100894);
n(652215);
var p = n(14753);
let I = function (e) {
    let {
            categoryListRef: t,
            expressionsListRef: n,
            categories: s,
            store: u,
            children: I,
            renderListHeader: A,
            listHeaderHeight: y,
            className: x,
            listPadding: _,
            rowCount: C,
            getScrollOffsetForIndex: j,
            getScrollOffsetForCategory: S,
            categoryHeight: N,
            onScroll: v,
            renderCategoryListItem: b,
            rowCountBySection: R,
            renderSection: O,
            navId: T,
            itemIdPrefix: k,
        } = e,
        L = u.useStore((e) => e.activeCategoryIndex),
        w = null != T && null != k,
        { itemIdForIndex: P, parseIndex: M } = l.useMemo(() => g(k ?? "expression-category-"), [k]),
        D = (function (e) {
            let {
                    navId: t,
                    categoryListRef: n,
                    itemIdForIndex: i,
                    parseIndex: s,
                    rowCount: r,
                    activeIndex: o,
                    getScrollOffsetForIndex: a,
                    enabled: u = !0,
                } = e,
                g = (0, d.bG)([m.Ay], () => m.Ay.keyboardModeEnabled),
                E = l.useRef(null),
                p = l.useRef(0),
                I = u && g;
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
                y = l.useCallback(
                    (e, n) => {
                        let l = s(n);
                        if (null != l) {
                            let e = f(s) ?? E.current;
                            (A(l, null == e || l >= e), (E.current = l));
                        } else E.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((p.current += 1), r.focus());
                            return;
                        }
                        null != l && h(t, i(l), p);
                    },
                    [i, t, s, A],
                ),
                x = l.useCallback(
                    (e, n) => {
                        (A(e, n), (E.current = e), h(t, i(e), p));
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
                C = l.useCallback(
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
                j = l.useCallback(() => {
                    let e = f(s) ?? E.current;
                    null == e || e >= r - 1 || x(e + 1, !0);
                }, [x, s, r]),
                S = l.useCallback(() => {
                    let e = f(s) ?? E.current;
                    null == e || e <= 0 || x(e - 1, !1);
                }, [x, s]),
                N = (0, c.Ay)({
                    id: t,
                    isEnabled: I,
                    setFocus: y,
                    scrollToStart: _,
                    scrollToEnd: C,
                    onNavigateNextAtEnd: j,
                    onNavigatePreviousAtStart: S,
                }),
                v = N.setFocus;
            return (
                l.useEffect(() => {
                    if (!u || o < 0 || o >= r) return;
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
                }, [o, n, u, i, v, r]),
                N
            );
        })({
            navId: T ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: P,
            parseIndex: M,
            rowCount: C,
            activeIndex: L,
            getScrollOffsetForIndex: j,
            enabled: w,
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
    })({ activeIndex: L, categoryListRef: t, getScrollOffsetForIndex: j });
    let U = (0, E.A)({ expressionsListRef: n, store: u, getScrollOffsetForCategory: S }),
        G = l.useCallback((e) => b(s[e], e, () => U(e), L === e), [L, s, U, b]),
        F = l.useMemo(() => ("function" == typeof N ? (e) => N(s[e], e) : N), [s, N]),
        K = (0, i.jsx)(a.A, {
            listPadding: _,
            onScroll: v,
            ref: t,
            renderListHeader: A,
            listHeaderHeight: y,
            renderRow: G,
            rowCount: C,
            rowHeight: F,
            hideScrollbar: !0,
            rowCountBySection: R,
            renderSection: O,
            role: w ? "none presentation" : void 0,
        }),
        J = (0, i.jsxs)("div", {
            className: r()(p.i, x),
            children: [
                w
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
    return w ? (0, i.jsx)(o.hD, { navigator: D, children: J }) : J;
};
