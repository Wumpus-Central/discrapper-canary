n.d(t, { J: () => h, A: () => I });
var l = n(477900),
    i = n(582128),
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
function g(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 8,
        i = arguments.length > 4 ? arguments[4] : void 0,
        s = i ?? ++n.current;
    if (s !== n.current) return;
    let r = document.querySelector((0, u.Mz)((0, u.t$)(e, t)));
    null != r ? r.focus() : l > 0 && requestAnimationFrame(() => g(e, t, n, l - 1, s));
}
function h(e) {
    return {
        itemIdForIndex: (t) => `${e}${t}`,
        parseIndex: (t) => {
            if (null == t || !t.startsWith(e)) return null;
            let n = t.slice(e.length);
            if ("" === n) return null;
            let l = Number(n);
            return Number.isInteger(l) ? l : null;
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
            listPadding: S,
            rowCount: C,
            getScrollOffsetForIndex: _,
            getScrollOffsetForCategory: j,
            categoryHeight: N,
            onScroll: v,
            renderCategoryListItem: b,
            rowCountBySection: R,
            renderSection: O,
            navId: T,
            itemIdPrefix: k,
        } = e,
        L = u.useStore((e) => e.activeCategoryIndex),
        P = null != T && null != k,
        { itemIdForIndex: w, parseIndex: M } = i.useMemo(() => h(k ?? "expression-category-"), [k]),
        D = (function (e) {
            let {
                    navId: t,
                    categoryListRef: n,
                    itemIdForIndex: l,
                    parseIndex: s,
                    rowCount: r,
                    activeIndex: o,
                    getScrollOffsetForIndex: a,
                    enabled: u = !0,
                } = e,
                h = (0, d.bG)([m.Ay], () => m.Ay.keyboardModeEnabled),
                E = i.useRef(null),
                p = i.useRef(0),
                I = u && h;
            i.useEffect(
                () => () => {
                    p.current += 1;
                },
                [],
            );
            let A = i.useCallback(
                    (e, t) => {
                        let l = a?.(e, t) ?? 0;
                        n.current?.scrollRowIntoView(e, { animate: !1, offset: l });
                    },
                    [n, a],
                ),
                y = i.useCallback(
                    (e, n) => {
                        let i = s(n);
                        if (null != i) {
                            let e = f(s) ?? E.current;
                            (A(i, null == e || i >= e), (E.current = i));
                        } else E.current = null;
                        let r = document.querySelector(e);
                        if (null != r) {
                            ((p.current += 1), r.focus());
                            return;
                        }
                        null != i && g(t, l(i), p);
                    },
                    [l, t, s, A],
                ),
                x = i.useCallback(
                    (e, n) => {
                        (A(e, n), (E.current = e), g(t, l(e), p));
                    },
                    [l, t, A],
                ),
                S = i.useCallback(
                    () =>
                        new Promise((e) => {
                            (n.current?.scrollTo(0),
                                requestAnimationFrame(() => {
                                    requestAnimationFrame(() => e());
                                }));
                        }),
                    [n],
                ),
                C = i.useCallback(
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
                _ = i.useCallback(() => {
                    let e = f(s) ?? E.current;
                    null == e || e >= r - 1 || x(e + 1, !0);
                }, [x, s, r]),
                j = i.useCallback(() => {
                    let e = f(s) ?? E.current;
                    null == e || e <= 0 || x(e - 1, !1);
                }, [x, s]),
                N = (0, c.Ay)({
                    id: t,
                    isEnabled: I,
                    setFocus: y,
                    scrollToStart: S,
                    scrollToEnd: C,
                    onNavigateNextAtEnd: _,
                    onNavigatePreviousAtStart: j,
                }),
                v = N.setFocus;
            return (
                i.useEffect(() => {
                    if (!u || o < 0 || o >= r) return;
                    let e = n.current?.getScrollerNode();
                    if (null != e && e.contains(document.activeElement)) return;
                    let t = 0,
                        i = requestAnimationFrame(() => {
                            t = requestAnimationFrame(() => {
                                ((E.current = o), v(l(o)));
                            });
                        });
                    return () => {
                        (cancelAnimationFrame(i), cancelAnimationFrame(t));
                    };
                }, [o, n, u, l, v, r]),
                N
            );
        })({
            navId: T ?? "expression-picker-categories-disabled",
            categoryListRef: t,
            itemIdForIndex: w,
            parseIndex: M,
            rowCount: C,
            activeIndex: L,
            getScrollOffsetForIndex: _,
            enabled: P,
        });
    !(function (e) {
        let { activeIndex: t, categoryListRef: n, getScrollOffsetForIndex: l } = e,
            s = i.useRef(0),
            r = i.useRef(t);
        i.useEffect(() => {
            null != t &&
                t !== r.current &&
                (0 !== s.current && window.cancelAnimationFrame(s.current),
                (s.current = window.requestAnimationFrame(() => {
                    if (null == n.current) return;
                    let e = t > (r.current ?? -1),
                        i = null != l ? l(t, e) : 0;
                    (n.current.scrollRowIntoView(t, { animate: !0, offset: i }), (s.current = 0), (r.current = t));
                })));
        }, [t, n, l]);
    })({ activeIndex: L, categoryListRef: t, getScrollOffsetForIndex: _ });
    let U = (0, E.A)({ expressionsListRef: n, store: u, getScrollOffsetForCategory: j }),
        G = i.useCallback((e) => b(s[e], e, () => U(e), L === e), [L, s, U, b]),
        F = i.useMemo(() => ("function" == typeof N ? (e) => N(s[e], e) : N), [s, N]),
        K = (0, l.jsx)(a.A, {
            listPadding: S,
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
            role: P ? "none presentation" : void 0,
        }),
        J = (0, l.jsxs)("div", {
            className: r()(p.i, x),
            children: [
                P
                    ? (0, l.jsx)(o.PR, {
                          children: (e) => {
                              let { ref: t, ...n } = e;
                              return (0, l.jsx)("div", { className: p.e, ...n, ref: t, children: K });
                          },
                      })
                    : K,
                I?.(U),
            ],
        });
    return P ? (0, l.jsx)(o.hD, { navigator: D, children: J }) : J;
};
