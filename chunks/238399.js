i.d(e, { f: () => y });
var s = i(643580),
    n = i(477900),
    l = i(582128),
    r = i(503698),
    o = i.n(r),
    h = i(154327),
    u = i(965609),
    d = i(484702),
    a = i(403431);
let c = Object.freeze({
    coordsMap: {},
    visibleSections: {},
    totalHeight: 0,
    gridData: { boundaries: [], coordinates: {} },
});
var g = i(354730),
    m = i(448539),
    p = i(584648),
    f = i(751591),
    b = i(559106),
    H = i(465410);
function v(t, e, i) {
    let s = new Map(),
        r = new i((t) => {
            t.forEach((t) => {
                let { target: e } = t;
                s.get(e)?.(t);
            });
        });
    return function (i) {
        let {
                onScroll: v,
                dir: y = "ltr",
                sections: G,
                columns: C,
                getItemKey: S,
                getItemHeight: w,
                getSectionHeight: M,
                chunkSize: x,
                renderSection: I,
                renderItem: R,
                getSectionProps: P,
                itemGutter: _,
                removeEdgeItemGutters: k,
                sectionGutter: L,
                padding: W,
                paddingVertical: V,
                paddingHorizontal: z,
                scrollbarGutter: A = "stable",
                fade: E = !1,
                className: D,
                style: j,
                maxContentWidth: F,
                renderAccessory: K,
                onItemVisibilityChange: O,
                disableFocusRingScope: T = !1,
                ref: B,
                ...N
            } = i,
            q = l.useRef(null),
            $ = l.useRef(null),
            Q = l.useRef({}),
            [U, Z] = l.useState(!1),
            { scrollerRef: J, scrollerState: X, getScrollerState: Y } = (0, h.A)(),
            {
                forceUpdateOnChunkChange: tt,
                coordsMap: te,
                gridData: ti,
                visibleSections: ts,
                totalHeight: tn,
                forceUpdate: tl,
                masonryComputer: tr,
            } = (function (t) {
                let {
                        sections: e,
                        columns: i,
                        getItemKey: s,
                        getItemHeight: n,
                        getSectionHeight: r,
                        chunkSize: o = 250,
                        getScrollerState: h,
                        maxBufferWidth: g,
                        itemGutter: m,
                        removeEdgeItemGutters: p,
                        sectionGutter: f,
                        padding: b,
                        paddingVertical: H,
                        paddingHorizontal: v,
                        dir: y,
                    } = t,
                    G = (0, d.A)(),
                    C = (0, l.useRef)(c),
                    [S] = (0, l.useState)(() => new u.Ay()),
                    w = h(),
                    M = Math.min(g ?? 1 / 0, w.offsetWidth),
                    x = null != g ? Math.max(0, w.offsetWidth - g) : 0,
                    {
                        dirty: I,
                        chunkStart: R,
                        chunkEnd: P,
                        forceUpdateOnChunkChange: _,
                    } = (0, a.A)({ chunkSize: o, getScrollerState: h, forceUpdate: G });
                return (
                    (C.current = (0, l.useMemo)(
                        () =>
                            I > 0
                                ? C.current
                                : (S.mergeProps({
                                      sections: e,
                                      columns: i,
                                      getItemKey: s,
                                      getItemHeight: n,
                                      getSectionHeight: r,
                                      bufferWidth: M,
                                      itemGutter: m,
                                      removeEdgeItemGutters: p,
                                      sectionGutter: f,
                                      padding: b,
                                      paddingVertical: H,
                                      paddingHorizontal: v,
                                      marginLeft: x / 2,
                                      dir: y,
                                  }),
                                  S.computeVisibleSections(Math.max(0, R * o), P * o),
                                  S.getState()),
                        [I, S, e, i, s, n, r, R, P, o, m, p, f, b, H, v, M, x, y],
                    )),
                    { ...C.current, masonryComputer: S, forceUpdateOnChunkChange: _, forceUpdate: G }
                );
            })({
                sections: G,
                columns: C,
                getItemKey: S,
                getItemHeight: w,
                getSectionHeight: M,
                chunkSize: x,
                itemGutter: _,
                removeEdgeItemGutters: k,
                sectionGutter: L,
                padding: W,
                paddingVertical: V,
                paddingHorizontal: z,
                getScrollerState: Y,
                dir: y,
                maxBufferWidth: F,
            });
        l.useEffect(() => {
            (null != O && (0, u.EL)(ts, Q.current, O), (Q.current = ts));
        }, [ts, O]);
        let to = (0, l.useCallback)(
                function () {
                    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
                    (t > X.current.dirty && (X.current.dirty = t), 2 === t ? tl() : tt(1));
                },
                [tt, X, tl],
            ),
            th = (0, g.A)(J),
            tu = (0, l.useCallback)(() => tr.itemGrid, [tr]),
            td = (0, l.useCallback)(() => tr.coordsMap, [tr]),
            ta = l.useCallback(() => to(), [to]);
        ((0, m.A)({ ref: J, key: "container", onUpdate: ta, resizeObserver: r, listenerMap: s }),
            (0, l.useImperativeHandle)(
                B,
                () => ({
                    getScrollerNode: () => J.current,
                    getItemGrid: tu,
                    getCoordsMap: td,
                    getScrollerState: Y,
                    ...(0, p.A)(J, Y, th),
                }),
                [J, Y, tu, th, td],
            ));
        let tc = (0, l.useCallback)(
            (t) => {
                (to(1),
                    null == q.current ? Z(!0) : clearTimeout(q.current),
                    (q.current = setTimeout(() => {
                        ((q.current = null), Z(!1));
                    }, 200)),
                    null != v && v(t));
            },
            [v, to],
        );
        return (
            l.useLayoutEffect(() => {
                2 !== X.current.dirty && (X.current.dirty = 2);
            }, [tn, X]),
            (0, n.jsxs)("div", {
                ref: J,
                onScroll: tc,
                className: o()(D, !1 === A ? void 0 : "stable" === A ? H.x2 : H.GV, { [t]: !0, [e]: E, [H.qw]: U }),
                style: (0, f.Ay)(j),
                ...N,
                children: [
                    K?.(tn) ?? null,
                    (0, l.useMemo)(() => {
                        let t = (0, n.jsx)("div", {
                            style: { height: tn },
                            className: H.Qs,
                            ref: $,
                            children: Object.keys(ts).map((t) => {
                                let e = (0, u.Vd)(t),
                                    i = te[t],
                                    s = ts[t],
                                    l = te[(0, u.tx)(e)],
                                    r = P?.(e);
                                return null != i && null != s
                                    ? (0, n.jsxs)(
                                          "div",
                                          {
                                              ...r,
                                              style: { ...i, ...(r?.style ?? {}) },
                                              children: [
                                                  null != I && null != l && I(e, l, t),
                                                  s.map((t) => {
                                                      let [e, i, s] = t,
                                                          n = te[e];
                                                      return null != n ? R(i, s, n, e, ti) : null;
                                                  }),
                                              ],
                                          },
                                          t,
                                      )
                                    : null;
                            }),
                        });
                        return T ? t : (0, n.jsx)(b.xp, { containerRef: $, children: t });
                    }, [ts, R, I, te, tn, P, ti, T]),
                ],
            })
        );
    };
}
let y = v(H.yL, H.Rv, window.ResizeObserver ?? s.t);
v(H.qZ, H.Rv, window.ResizeObserver ?? s.t);
