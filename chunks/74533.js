(n.d(t, { $: () => N }), n(321073));
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(397524),
    o = n.n(l),
    d = n(125822),
    u = n(330573),
    c = n(448539),
    _ = n(154327),
    E = n(715828),
    f = n(484702),
    A = n(403431);
let h = Object.freeze({ spacerTop: 0, totalHeight: 0, items: [], isSidebarVisible: !1 });
var I = n(354730),
    p = n(584648),
    m = n(751591),
    g = n(6095);
function T() {
    return { headers: [], rows: [], footers: [] };
}
function S(e, t) {
    return null == e || null == t
        ? e === t
        : e.rowCount === t.rowCount &&
              e.layout.length === t.layout.length &&
              e.layout.every((e, n) => {
                  let { headerIndex: i, firstRowIndex: r } = e;
                  return i === t.layout[n].headerIndex && r === t.layout[n].firstRowIndex;
              });
}
function N(e, t, n, a) {
    let l = new Map(),
        N =
            "u" < typeof document
                ? c.F
                : new a((e) => {
                      e.forEach((e) => {
                          let { target: t } = e;
                          l.get(t)?.(e);
                      });
                  });
    return function (a) {
        let C,
            O,
            R,
            y,
            {
                className: L,
                onScroll: b,
                onResize: D = null,
                onContentResize: v = null,
                sections: P,
                sectionHeight: M,
                rowHeight: U,
                footerHeight: w = 0,
                sidebarHeight: G,
                listHeaderHeight: x = 0,
                renderSection: k,
                renderRow: F,
                renderFooter: B,
                renderSidebar: V,
                renderListHeader: H,
                stickyListHeader: j,
                wrapSection: W,
                getAnchorId: Y,
                paddingTop: K,
                paddingBottom: $,
                scrollbarGutter: z = "stable",
                fade: X = !1,
                customTheme: q = !1,
                chunkSize: Q,
                style: J,
                innerId: Z,
                innerRole: ee,
                getGridSection: et,
                innerAriaLabel: en,
                innerAriaMultiselectable: ei,
                innerAriaOrientation: er,
                innerClassName: ea,
                innerTag: es = "div",
                disableFocusRingScope: el = !1,
                ref: eo,
                ...ed
            } = a,
            eu = r.useRef(null),
            ec = r.useRef(null),
            [e_, eE] = r.useState(!1),
            { scrollerRef: ef, scrollerState: eA, getScrollerState: eh } = (0, _.A)(),
            {
                spacerTop: eI,
                totalHeight: ep,
                items: em,
                isSidebarVisible: eg,
                listComputer: eT,
                forceUpdateOnChunkChange: eS,
                anchor: eN,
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
                        paddingBottom: u = 0,
                        getScrollerState: c,
                        getAnchorId: _,
                    } = e,
                    I = (0, f.A)(),
                    p = (0, r.useRef)(h),
                    [m] = (0, r.useState)(() => new E.A()),
                    {
                        dirty: g,
                        chunkStart: T,
                        chunkEnd: S,
                        forceUpdateOnChunkChange: N,
                    } = (0, A.A)({ chunkSize: o, getScrollerState: c, forceUpdate: I }),
                    { items: C } = p.current,
                    O = null,
                    { scrollTop: R } = c();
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
                                      paddingBottom: u,
                                      paddingTop: d,
                                      sections: t,
                                      getAnchorId: _,
                                  }),
                                  m.compute(Math.max(0, T * o), S * o)),
                        [g, T, S, n, i, a, l, u, d, t, m, o, _],
                    );
                return (
                    (0, r.useLayoutEffect)(() => {
                        p.current = L;
                    }),
                    { ...L, listComputer: m, forceUpdateOnChunkChange: N, anchor: O, isSidebarVisible: y }
                );
            })({
                sections: P,
                sectionHeight: M,
                rowHeight: U,
                footerHeight: w,
                sidebarHeight: G,
                listHeaderHeight: x,
                paddingTop: K,
                paddingBottom: $,
                chunkSize: Q,
                getScrollerState: eh,
                getAnchorId: Y,
            }),
            eC = (0, I.A)(ef),
            eO = r.useRef(D),
            eR = r.useRef(v);
        r.useLayoutEffect(() => {
            ((eO.current = D), (eR.current = v));
        });
        let ey = r.useCallback(
                function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
                    (e > eA.current.dirty && (eA.current.dirty = e), 2 === e && eO.current?.(), eS(e));
                },
                [eS, eA],
            ),
            eL = r.useCallback(() => ey(), [ey]);
        ((0, c.A)({ ref: ef, onUpdate: eL, key: "container", resizeObserver: N, listenerMap: l }),
            (0, c.A)({ ref: ec, onUpdate: () => eR.current?.(), key: "content", resizeObserver: N, listenerMap: l }));
        let eb =
                ((C = r.useRef(em)),
                r.useEffect(() => {
                    C.current = em;
                }, [em]),
                r.useCallback(() => C.current, [])),
            eD =
                ((O = r.useRef(P)),
                r.useEffect(() => {
                    O.current = P;
                }, [P]),
                r.useCallback((e) => {
                    let { current: t } = O,
                        n = 0;
                    for (let i = 0; i < t.length; i++) {
                        let r = t[i];
                        if (n <= e && n + r >= e) return [i, e - n];
                        n += r;
                    }
                    return [0, 0];
                }, [])),
            ev =
                "grid" === ee && null != et
                    ? ((R = 0),
                      (y = P.map((e, t) => {
                          if (0 === e) return {};
                          let { hasHeaderRow: n, collapsed: i } = et(t),
                              r = {};
                          return (n && (r.headerIndex = R += 1), i || ((r.firstRowIndex = R + 1), (R += e)), r);
                      })),
                      { rowCount: R, layout: y })
                    : void 0,
            eP = (0, d.A)(() => ev, ev, S);
        r.useImperativeHandle(
            eo,
            () => ({
                getScrollerNode: () => ef.current,
                getScrollerState: eh,
                getItems: eb,
                getSectionRowFromIndex: eD,
                ...(function (e, t, n, i) {
                    let r = (0, p.A)(e, t, i);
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
                })(ef, eh, eT, eC),
            }),
            [ef, eh, eD, eb, eT, eC],
        );
        let eM = r.useCallback(
            (e) => {
                (ey(1),
                    null == eu.current ? eE(!0) : clearTimeout(eu.current),
                    (eu.current = setTimeout(() => {
                        ((eu.current = null), eE(!1));
                    }, 200)),
                    null != b && b(e));
            },
            [b, ey],
        );
        return (
            r.useLayoutEffect(() => {
                2 !== eA.current.dirty && (eA.current.dirty = 2);
            }, [k, F, B, W, ep, eI, eA]),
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
                scrollerRef: ef,
                anchor: eN,
                getScrollerState: eh,
                listComputer: eT,
                getAnchorId: Y,
                totalHeight: ep,
            }),
            (0, i.jsxs)("div", {
                ref: ef,
                onScroll: eM,
                className: s()(L, !1 === z ? void 0 : "stable" === z ? g.x2 : g.GV, {
                    [e]: !0,
                    [t]: X,
                    [n]: q,
                    [g.qw]: e_,
                }),
                style: (0, m.Ay)(J),
                ...ed,
                children: [
                    r.useMemo(
                        () =>
                            (0, i.jsx)(es, {
                                id: Z,
                                role: ee,
                                "aria-rowcount": eP?.rowCount,
                                "aria-label": en,
                                "aria-multiselectable": ei,
                                "aria-orientation": er,
                                style: { height: ep },
                                className: s()(g.Qs, ea),
                                ref: ec,
                                children: (0, i.jsx)(u.t, {
                                    disableFocusRingScope: el,
                                    containerRef: ec,
                                    children: (function (e) {
                                        let t,
                                            {
                                                gridSections: n,
                                                renderSection: a,
                                                renderRow: s,
                                                renderFooter: l,
                                                renderListHeader: d,
                                                stickyListHeader: u,
                                                wrapSection: c,
                                                items: _,
                                                spacerTop: E,
                                            } = e,
                                            f = [
                                                (0, i.jsx)(
                                                    "div",
                                                    { "aria-hidden": !0, style: { height: E } },
                                                    "---list-spacer-top",
                                                ),
                                            ],
                                            A = [];
                                        null != c && (t = T());
                                        let h = 0;
                                        function I() {
                                            0 !== A.length &&
                                                (null != c && null != t ? f.push(c(h, A, t) ?? A) : f.push(A),
                                                (A = []),
                                                null != c && (t = T()));
                                        }
                                        return (
                                            !0 === u &&
                                                null != d &&
                                                f.push((0, i.jsx)(r.Fragment, { children: d() }, "---sticky-header")),
                                            _.forEach((e) => {
                                                switch (
                                                    (e.section !== h && A.length > 0 && I(),
                                                    (h = e.section ?? 0),
                                                    e.type)
                                                ) {
                                                    case "section":
                                                        if (null != a) {
                                                            let i = n?.[e.section]?.headerIndex,
                                                                r = a(null == i ? e : { ...e, ariaRowIndex: i });
                                                            (A.push(r), t?.headers.push(r));
                                                        }
                                                        break;
                                                    case "row": {
                                                        let i = n?.[e.section]?.firstRowIndex;
                                                        if (null != n && null == i) break;
                                                        let r = s(null == i ? e : { ...e, ariaRowIndex: i + e.row });
                                                        (A.push(r), t?.rows.push(r));
                                                        break;
                                                    }
                                                    case "footer":
                                                        if (null != l) {
                                                            let n = l(e);
                                                            (A.push(n), t?.footers.push(n));
                                                        }
                                                        break;
                                                    case "header":
                                                        if (null != d && !0 !== u) {
                                                            let e = d();
                                                            (A.push(e), t?.headers.push(e));
                                                        }
                                                }
                                            }),
                                            I(),
                                            o()(f)
                                        );
                                    })({
                                        gridSections: eP?.layout,
                                        items: em,
                                        renderListHeader: H,
                                        stickyListHeader: j,
                                        renderSection: k,
                                        renderRow: F,
                                        renderFooter: B,
                                        wrapSection: W,
                                        spacerTop: eI,
                                    }),
                                }),
                            }),
                        [es, Z, ee, eP, en, ei, er, ep, ea, em, H, j, k, F, B, W, eI, el],
                    ),
                    r.useMemo(
                        () =>
                            (function (e) {
                                let { renderSidebar: t, sidebarHeight: n, isSidebarVisible: i, isListVisible: r } = e;
                                return null == n || null == t ? null : t(r, i);
                            })({
                                isSidebarVisible: eg,
                                renderSidebar: V,
                                sidebarHeight: G,
                                isListVisible: 0 !== em.length,
                            }),
                        [eg, V, G, em.length],
                    ),
                ],
            })
        );
    };
}
