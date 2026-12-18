(n.d(t, { $: () => T }), n(321073));
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(515029),
    o = n.n(l),
    d = n(330573),
    c = n(448539),
    u = n(154327),
    _ = n(715828),
    E = n(484702),
    f = n(403431);
let A = Object.freeze({ spacerTop: 0, totalHeight: 0, items: [], isSidebarVisible: !1 });
var h = n(354730),
    I = n(584648),
    p = n(751591),
    m = n(6095);
function g() {
    return { headers: [], rows: [], footers: [] };
}
function T(e, t, n, a) {
    let l = new Map(),
        T =
            "u" < typeof document
                ? c.F
                : new a((e) => {
                      e.forEach((e) => {
                          let { target: t } = e;
                          l.get(t)?.(e);
                      });
                  });
    return function (a) {
        let S,
            N,
            {
                className: C,
                onScroll: O,
                onResize: R = null,
                onContentResize: y = null,
                sections: L,
                sectionHeight: b,
                rowHeight: D,
                footerHeight: v = 0,
                sidebarHeight: P,
                listHeaderHeight: M = 0,
                renderSection: U,
                renderRow: w,
                renderFooter: G,
                renderSidebar: x,
                renderListHeader: k,
                stickyListHeader: F,
                wrapSection: B,
                getAnchorId: V,
                paddingTop: H,
                paddingBottom: j,
                scrollbarGutter: W = "stable",
                fade: Y = !1,
                customTheme: K = !1,
                chunkSize: $,
                style: z,
                innerId: X,
                innerRole: q,
                innerAriaLabel: Q,
                innerAriaMultiselectable: J,
                innerAriaOrientation: Z,
                innerClassName: ee,
                innerTag: et = "div",
                disableFocusRingScope: en = !1,
                ref: ei,
                ...er
            } = a,
            ea = r.useRef(null),
            es = r.useRef(null),
            [el, eo] = r.useState(!1),
            { scrollerRef: ed, scrollerState: ec, getScrollerState: eu } = (0, u.A)(),
            {
                spacerTop: e_,
                totalHeight: eE,
                items: ef,
                isSidebarVisible: eA,
                listComputer: eh,
                forceUpdateOnChunkChange: eI,
                anchor: ep,
            } = (function (e) {
                let {
                        sections: t,
                        sectionHeight: n,
                        rowHeight: i,
                        footerHeight: a,
                        sidebarHeight: s,
                        listHeaderHeight: l,
                        chunkSize: o = 256,
                        paddingTop: d = 0,
                        paddingBottom: c = 0,
                        getScrollerState: u,
                        getAnchorId: h,
                    } = e,
                    I = (0, E.A)(),
                    p = (0, r.useRef)(A),
                    [m] = (0, r.useState)(() => new _.A()),
                    {
                        dirty: g,
                        chunkStart: T,
                        chunkEnd: S,
                        forceUpdateOnChunkChange: N,
                    } = (0, f.A)({ chunkSize: o, getScrollerState: u, forceUpdate: I }),
                    { items: C } = p.current,
                    O = null,
                    { scrollTop: R } = u();
                for (let e of C) {
                    if (0 === R) break;
                    if ("footer" === e.type || "header" === e.type || null == e.anchorId) continue;
                    let t = "row" === e.type ? e.row : void 0;
                    if (e.offsetTop >= R) {
                        O = { id: e.anchorId, section: e.section, row: t, scrollOffset: e.offsetTop - R };
                        break;
                    }
                }
                let y = (0, r.useMemo)(() => {
                        let e = Math.max(0, T * o);
                        return null != s && e < s;
                    }, [o, T, s]),
                    L = (0, r.useMemo)(
                        () =>
                            g > 0
                                ? p.current
                                : (m.mergeProps({
                                      sectionHeight: n,
                                      rowHeight: i,
                                      footerHeight: a,
                                      listHeaderHeight: l,
                                      paddingBottom: c,
                                      paddingTop: d,
                                      sections: t,
                                      getAnchorId: h,
                                  }),
                                  m.compute(Math.max(0, T * o), S * o)),
                        [g, T, S, n, i, a, l, c, d, t, m, o, h],
                    );
                return (
                    (0, r.useLayoutEffect)(() => {
                        p.current = L;
                    }),
                    { ...L, listComputer: m, forceUpdateOnChunkChange: N, anchor: O, isSidebarVisible: y }
                );
            })({
                sections: L,
                sectionHeight: b,
                rowHeight: D,
                footerHeight: v,
                sidebarHeight: P,
                listHeaderHeight: M,
                paddingTop: H,
                paddingBottom: j,
                chunkSize: $,
                getScrollerState: eu,
                getAnchorId: V,
            }),
            em = (0, h.A)(ed),
            eg = r.useRef(R),
            eT = r.useRef(y);
        r.useLayoutEffect(() => {
            ((eg.current = R), (eT.current = y));
        });
        let eS = r.useCallback(
                function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
                    (e > ec.current.dirty && (ec.current.dirty = e), 2 === e && eg.current?.(), eI(e));
                },
                [eI, ec],
            ),
            eN = r.useCallback(() => eS(), [eS]);
        ((0, c.A)({ ref: ed, onUpdate: eN, key: "container", resizeObserver: T, listenerMap: l }),
            (0, c.A)({ ref: es, onUpdate: () => eT.current?.(), key: "content", resizeObserver: T, listenerMap: l }));
        let eC =
                ((S = r.useRef(ef)),
                r.useEffect(() => {
                    S.current = ef;
                }, [ef]),
                r.useCallback(() => S.current, [])),
            eO =
                ((N = r.useRef(L)),
                r.useEffect(() => {
                    N.current = L;
                }, [L]),
                r.useCallback((e) => {
                    let { current: t } = N,
                        n = 0;
                    for (let i = 0; i < t.length; i++) {
                        let r = t[i];
                        if (n <= e && n + r >= e) return [i, e - n];
                        n += r;
                    }
                    return [0, 0];
                }, []));
        r.useImperativeHandle(
            ei,
            () => ({
                getScrollerNode: () => ed.current,
                getScrollerState: eu,
                getItems: eC,
                getSectionRowFromIndex: eO,
                ...(function (e, t, n, i) {
                    let r = (0, I.A)(e, t, i);
                    function a(e, t) {
                        return n.computeScrollPosition(e, t);
                    }
                    return {
                        ...r,
                        getScrollPosition: a,
                        isItemVisible(e, n) {
                            let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                [r, s] = a(e, n),
                                l = t();
                            return i
                                ? r >= l.scrollTop && r + s <= l.scrollTop + l.offsetHeight
                                : r + s >= l.scrollTop && r <= l.scrollTop + l.offsetHeight;
                        },
                        scrollToIndex(e) {
                            let { section: t, row: n, animate: i, callback: s, padding: l = 0 } = e,
                                [o, d] = a(t, n);
                            r.scrollIntoViewRect({ start: o, end: o + d, padding: l, animate: i, callback: s });
                        },
                    };
                })(ed, eu, eh, em),
            }),
            [ed, eu, eO, eC, eh, em],
        );
        let eR = r.useCallback(
            (e) => {
                (eS(1),
                    null == ea.current ? eo(!0) : clearTimeout(ea.current),
                    (ea.current = setTimeout(() => {
                        ((ea.current = null), eo(!1));
                    }, 200)),
                    null != O && O(e));
            },
            [O, eS],
        );
        return (
            r.useLayoutEffect(() => {
                2 !== ec.current.dirty && (ec.current.dirty = 2);
            }, [U, w, G, B, eE, e_, ec]),
            !(function (e) {
                let {
                    scrollerRef: t,
                    anchor: n,
                    getScrollerState: i,
                    listComputer: a,
                    getAnchorId: s,
                    totalHeight: l,
                } = e;
                (0, r.useLayoutEffect)(() => {
                    let { current: e } = t,
                        { scrollTop: r } = i();
                    function l(t) {
                        if (
                            null == n ||
                            null == s ||
                            null == e ||
                            t < 0 ||
                            t >= a.sections[n.section] ||
                            s(n.section, n.row) !== n.id
                        )
                            return !1;
                        let [i] = a.computeScrollPosition(n.section, t),
                            l = i - n.scrollOffset;
                        return (r !== l && (e.scrollTop = l), !0);
                    }
                    null != n &&
                        null != n.row &&
                        null != e &&
                        null != s &&
                        0 !== r &&
                        (l(n.row) || l(n.row - 1) || l(n.row + 1));
                }, [l]);
            })({
                scrollerRef: ed,
                anchor: ep,
                getScrollerState: eu,
                listComputer: eh,
                getAnchorId: V,
                totalHeight: eE,
            }),
            (0, i.jsxs)("div", {
                ref: ed,
                onScroll: eR,
                className: s()(C, !1 === W ? void 0 : "stable" === W ? m.x2 : m.GV, {
                    [e]: !0,
                    [t]: Y,
                    [n]: K,
                    [m.qw]: el,
                }),
                style: (0, p.Ay)(z),
                ...er,
                children: [
                    r.useMemo(
                        () =>
                            (0, i.jsx)(et, {
                                id: X,
                                role: q,
                                "aria-label": Q,
                                "aria-multiselectable": J,
                                "aria-orientation": Z,
                                style: { height: eE },
                                className: s()(m.Qs, ee),
                                ref: es,
                                children: (0, i.jsx)(d.t, {
                                    disableFocusRingScope: en,
                                    containerRef: es,
                                    children: (function (e) {
                                        let t,
                                            {
                                                renderSection: n,
                                                renderRow: a,
                                                renderFooter: s,
                                                renderListHeader: l,
                                                stickyListHeader: d,
                                                wrapSection: c,
                                                items: u,
                                                spacerTop: _,
                                            } = e,
                                            E = [
                                                (0, i.jsx)(
                                                    "div",
                                                    { "aria-hidden": !0, style: { height: _ } },
                                                    "---list-spacer-top",
                                                ),
                                            ],
                                            f = [];
                                        null != c && (t = g());
                                        let A = 0;
                                        function h() {
                                            0 !== f.length &&
                                                (null != c && null != t ? E.push(c(A, f, t) ?? f) : E.push(f),
                                                (f = []),
                                                null != c && (t = g()));
                                        }
                                        return (
                                            !0 === d &&
                                                null != l &&
                                                E.push((0, i.jsx)(r.Fragment, { children: l() }, "---sticky-header")),
                                            u.forEach((e) => {
                                                switch (
                                                    (e.section !== A && f.length > 0 && h(),
                                                    (A = e.section ?? 0),
                                                    e.type)
                                                ) {
                                                    case "section":
                                                        if (null != n) {
                                                            let i = n(e);
                                                            (f.push(i), t?.headers.push(i));
                                                        }
                                                        break;
                                                    case "row": {
                                                        let n = a(e);
                                                        (f.push(n), t?.rows.push(n));
                                                        break;
                                                    }
                                                    case "footer":
                                                        if (null != s) {
                                                            let n = s(e);
                                                            (f.push(n), t?.footers.push(n));
                                                        }
                                                        break;
                                                    case "header":
                                                        if (null != l && !0 !== d) {
                                                            let e = l();
                                                            (f.push(e), t?.headers.push(e));
                                                        }
                                                }
                                            }),
                                            h(),
                                            o()(E)
                                        );
                                    })({
                                        items: ef,
                                        renderListHeader: k,
                                        stickyListHeader: F,
                                        renderSection: U,
                                        renderRow: w,
                                        renderFooter: G,
                                        wrapSection: B,
                                        spacerTop: e_,
                                    }),
                                }),
                            }),
                        [et, X, q, Q, J, Z, eE, ee, ef, k, F, U, w, G, B, e_, en],
                    ),
                    r.useMemo(
                        () =>
                            (function (e) {
                                let { renderSidebar: t, sidebarHeight: n, isSidebarVisible: i, isListVisible: r } = e;
                                return null == n || null == t ? null : t(r, i);
                            })({
                                isSidebarVisible: eA,
                                renderSidebar: x,
                                sidebarHeight: P,
                                isListVisible: 0 !== ef.length,
                            }),
                        [eA, x, P, ef.length],
                    ),
                ],
            })
        );
    };
}
