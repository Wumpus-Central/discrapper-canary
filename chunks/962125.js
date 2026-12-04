n(321073);
var l = n(477900),
    r = n(582128),
    s = n(503698),
    a = n.n(s),
    o = n(516521),
    i = n(964486),
    u = n(833503);
function c(e) {
    let t = e.current?.getScrollerNode();
    return t?.ownerDocument.defaultView ?? window;
}
let d = r.memo((e) => {
    let {
            onScroll: t,
            onResize: n,
            listPadding: s = [0, 0, 0, 0],
            renderRow: d,
            renderSection: p,
            renderSectionHeader: f,
            renderSectionFooter: m,
            renderListHeader: h,
            rowCount: x,
            rowCountBySection: b,
            rowHeight: y,
            sectionMarginBottom: g,
            sectionHeaderHeight: v,
            sectionFooterHeight: C,
            listHeaderHeight: j,
            stickyHeaders: N = !1,
            className: I,
            hideScrollbar: k = !1,
            fade: E = !1,
            initialScrollTop: A = 0,
            role: P = "list",
            ref: S,
        } = e,
        [T, w] = r.useState(-1),
        [R, M] = r.useState(-1),
        F = r.useRef(null),
        _ = r.useRef(0),
        D = r.useRef(-1);
    (0, i.u5)(() => {
        let e = F.current?.getScrollerNode();
        null != e && (e.scrollTop = A);
    });
    let L = r.useCallback(() => {
            let e = "function" == typeof j ? j() : j;
            return null == e ? 0 : e;
        }, [j]),
        O = r.useCallback(
            (e, t, n) => ("function" == typeof y ? y(n, { sectionIndex: e, sectionRowIndex: t }) : y),
            [y],
        ),
        U = r.useCallback(
            (e) => {
                let t = "function" == typeof v ? v(e) : v;
                return null == t ? 0 : t;
            },
            [v],
        ),
        V = r.useCallback(
            (e) => {
                let t = "function" == typeof C ? C(e) : C;
                return null == t ? 0 : t;
            },
            [C],
        ),
        X = r.useCallback(
            (e) => {
                let t = "function" == typeof g ? g(e) : g;
                return null == t ? 0 : t;
            },
            [g],
        ),
        G = r.useRef([]),
        H = r.useRef([]),
        {
            totalHeight: K,
            rowDescriptors: $,
            sectionDescriptors: W,
        } = r.useMemo(() => {
            let e = 0,
                t = null != b,
                n = t ? b.length : 1,
                l = s[0],
                r = [],
                a = [];
            l += L();
            for (let s = 0; s < n; s++) {
                let n = t ? b[s] : x,
                    o = b?.[s] !== 0;
                ((a[s] = { firstRowIndex: e, offset: { top: l, bottom: -1 } }), (l += U(s)));
                for (let t = 0; t < n; t++) {
                    let n = l + (o ? O(s, t, e) : 0),
                        a = { top: l, bottom: n };
                    ((r[e] = { sectionIndex: s, offset: a }), (l = n), e++);
                }
                ((l += V(s) + X(s)), (a[s].offset.bottom = l));
            }
            return { totalHeight: (l += s[2]), rowDescriptors: r, sectionDescriptors: a };
        }, [O, V, U, X, s, x, b, L]);
    ((G.current = W), (H.current = $));
    let q = r.useCallback(() => {
        let e = F.current?.getScrollerNode();
        if (null == e) return;
        let { offsetWidth: t, offsetHeight: l, scrollTop: r } = e;
        (M(l), w(r), n?.({ width: t, height: l }));
    }, [n]);
    (r.useLayoutEffect(() => {
        -1 === R && q();
    }, [R, q]),
        r.useEffect(() => {
            let e = F.current?.getScrollerNode(),
                t = c(F);
            if (null == e || null == t) return;
            let n = new t.ResizeObserver(q);
            return (n.observe(e), () => n.disconnect());
        }, [q]));
    let B = r.useCallback(() => {
        let e = F.current?.getScrollerNode(),
            n = c(F);
        null != e &&
            null != n &&
            (n.cancelAnimationFrame(D.current),
            (D.current = n.requestAnimationFrame(() => {
                let { scrollTop: n } = e;
                ((_.current = n), t?.(n), w(n));
            })));
    }, [t]);
    r.useImperativeHandle(
        S,
        () => ({
            scrollTo: function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { animate: n = !1 } = t;
                F.current?.scrollTo({ to: e, animate: n });
            },
            scrollToSync: (e) => {
                let n = F.current?.getScrollerNode(),
                    l = c(F);
                if (null == n || null == l) return;
                (l.cancelAnimationFrame(D.current), (n.scrollTop = e));
                let { scrollTop: r } = n;
                ((_.current = r), t?.(r), w(r));
            },
            scrollRowIntoView: function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { animate: n = !1, offset: l = 0 } = t,
                    r = H.current[e],
                    s = c(F);
                null != r &&
                    null != s &&
                    s.requestAnimationFrame(() => {
                        let {
                                sectionIndex: t,
                                offset: { top: s, bottom: a },
                            } = r,
                            o = U(t),
                            i = s - (N ? o : 0) - l <= _.current,
                            u = a + l >= _.current + R;
                        if (i) {
                            let t = _.current + o - s,
                                r = N ? _.current - t : s;
                            F.current?.scrollTo({ to: 0 === e ? 0 : r - l, animate: n });
                        } else if (u) {
                            let e = a - (_.current + R);
                            F.current?.scrollTo({ to: _.current + e + l, animate: n });
                        }
                    });
            },
            scrollToSectionTop: function (e) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    { animate: n = !1, offset: l = 0 } = t,
                    r = G.current[e],
                    s = c(F);
                null != r &&
                    null != s &&
                    s.requestAnimationFrame(() => {
                        F.current?.scrollTo({ to: (0 === e ? 0 : r.offset.top) + l, animate: n });
                    });
            },
            getListDimensions: () => ({ height: R, totalHeight: K }),
            getSectionDescriptors: () => G.current,
            getRowDescriptors: () => H.current,
            getScrollerNode: () => F.current?.getScrollerNode(),
            scrollIntoViewNode: (e) => F.current?.scrollIntoViewNode({ node: e }),
        }),
        [U, N, K, R, t],
    );
    let { visibleItems: z, listOffset: Q } = r.useMemo(() => {
            if (-1 === R || -1 === T) return { visibleItems: null, listOffset: 0 };
            let e = T + R,
                t = 0,
                n = s[0],
                l = [],
                r = L();
            null != h && T < r ? l.push(h()) : (n += r);
            for (let r = 0; r < W.length; r++) {
                let {
                        firstRowIndex: s,
                        offset: { top: a, bottom: o },
                    } = W[r],
                    i = o - a;
                if (0 === i) continue;
                let u = U(r),
                    c = V(r),
                    h = X(r);
                if (o <= T) n = o;
                else if (o > T && a < e) {
                    t = s;
                    let o = [],
                        x = 0,
                        b = 0,
                        y = a + u >= T && a <= e;
                    for (null != f && (N || y) && o.push(f(r)), y || N || (n += u); x + u + c < i - h;) {
                        let l = O(r, b, t),
                            s = a + x + u,
                            i = s + l;
                        if (i <= T) n = i - (N ? u : 0);
                        else if (i > T && s < e) o.push(d(t, { sectionIndex: r, sectionRowIndex: b }));
                        else break;
                        ((x += l), b++, t++);
                    }
                    let g = a + u + x,
                        v = g + c >= T && g <= e;
                    (null != m && v && o.push(m(r)), null != p ? l.push(p(r, o)) : (l = [...l, ...o]));
                } else break;
            }
            return { visibleItems: l, listOffset: n };
        }, [O, V, U, X, s, d, p, m, f, T, W, N, h, L, R]),
        J = r.useMemo(() => ({ top: Q, right: s?.[1] ?? 0, bottom: s?.[2] ?? 0, left: s?.[3] ?? 0 }), [Q, s]),
        Y = r.useMemo(() => ({ height: K }), [K]),
        Z = k ? o.zC : o.Ch;
    return (0, l.jsxs)(Z, {
        fade: E,
        className: a()(u.XG, I),
        ref: F,
        onScroll: B,
        children: [
            (0, l.jsx)("div", { role: P, className: u.Dw, style: J, children: z }),
            (0, l.jsx)("div", { className: u.W7, style: Y }),
        ],
    });
});
n.d(t, {}, { A: d });
