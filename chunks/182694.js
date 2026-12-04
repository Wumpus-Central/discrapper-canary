var i = n(582128),
    l = n(855986),
    s = n(775602),
    r = n(524177);
let a = "data-expression-section-index";
function o(e) {
    let { transform: t } = getComputedStyle(e);
    return "none" === t ? 0 : new DOMMatrixReadOnly(t).m42;
}
function c(e) {
    return Number(e.getAttribute(a));
}
function u(e, t) {
    return Array.from(e?.querySelectorAll(`[${a}]`) ?? []).filter((e) => c(e) > t);
}
function d(e, t) {
    return e?.querySelector(`[${a}="${t}"]`) ?? null;
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let { listRef: t, collapsedSections: n, setCollapsedSections: a } = e,
                m = (0, l.bG)([s.Ay], () => s.Ay.useReducedMotion, []),
                [f, h] = i.useState(() => new Map()),
                g = i.useRef(new Map()),
                E = i.useRef(new Set()),
                I = i.useRef(null),
                p = i.useRef(new Map()),
                A = i.useRef(n);
            i.useLayoutEffect(() => {
                A.current = n;
            }, [n]);
            let x = i.useCallback((e) => {
                    (clearTimeout(g.current.get(e)),
                        g.current.delete(e),
                        h((t) => {
                            if (!t.has(e)) return t;
                            let n = new Map(t);
                            return (n.delete(e), n);
                        }));
                }, []),
                y = i.useCallback((e, t, n, i) => {
                    (clearTimeout(g.current.get(e)),
                        h((n) => new Map(n).set(e, t)),
                        g.current.set(
                            e,
                            setTimeout(() => {
                                (g.current.delete(e), i());
                            }, n),
                        ));
                }, []),
                j = i.useCallback(
                    (e) => {
                        let n = t.current;
                        if (null == n) return;
                        let i = u(n.getScrollerNode(), e)[0];
                        I.current = {
                            sectionIndex: e,
                            nextSectionIndex: null == i ? null : c(i),
                            nextSectionTopBefore: null == i ? null : i.getBoundingClientRect().top - o(i),
                            totalHeightBefore: n.getListDimensions().totalHeight,
                        };
                    },
                    [t],
                ),
                _ = i.useCallback(
                    (e) => {
                        let n = t.current,
                            i = n?.getScrollerNode(),
                            l = d(i, e);
                        if (
                            null == n ||
                            null == i ||
                            null == l ||
                            l.getBoundingClientRect().top >= i.getBoundingClientRect().top - 1
                        )
                            return;
                        let s = n.getSectionDescriptors()[e]?.offset.top;
                        null != s && n.scrollToSync(s);
                    },
                    [t],
                );
            (i.useLayoutEffect(() => {
                let e = I.current;
                I.current = null;
                let n = t.current;
                if (null == e || null == n) return;
                let i = n.getScrollerNode(),
                    l = null == e.nextSectionIndex ? null : d(i, e.nextSectionIndex),
                    s =
                        null != l && null != e.nextSectionTopBefore
                            ? l.getBoundingClientRect().top - o(l) - e.nextSectionTopBefore
                            : n.getListDimensions().totalHeight - e.totalHeightBefore;
                if (0 === s) return;
                let r = i?.clientHeight ?? 1 / 0,
                    a = Math.max(-r, Math.min(r, -s));
                for (let t of u(i, e.sectionIndex)) {
                    let e = o(t);
                    (p.current.get(t)?.cancel(),
                        p.current.set(
                            t,
                            t.animate([{ transform: `translateY(${a + e}px)` }, { transform: "none" }], {
                                duration: 250,
                                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                                fill: "backwards",
                            }),
                        ));
                }
            }, [n, t]),
                i.useEffect(() => {
                    let e = g.current,
                        t = p.current,
                        n = E.current;
                    return () => {
                        (e.forEach((e) => clearTimeout(e)),
                            e.clear(),
                            t.forEach((e) => e.cancel()),
                            n.size > 0 && (a(new Set([...A.current, ...n])), n.clear()));
                    };
                }, [a]));
            let N = i.useCallback(
                (e, t) => {
                    if ("closing" === f.get(e)) return (E.current.delete(e), y(e, "opening", 320, () => x(e)), !0);
                    let i = n.has(e),
                        l = !m && t >= 0;
                    if (i) {
                        let i = new Set(n);
                        return (i.delete(e), l && (j(t), y(e, "opening", 320, () => x(e))), a(i), !0);
                    }
                    let s = () => {
                        t >= 0 && _(t);
                        let n = new Set(A.current);
                        (n.add(e), a(n));
                    };
                    return (
                        l
                            ? (E.current.add(e),
                              y(e, "closing", 120, () => {
                                  (E.current.delete(e), j(t), s(), x(e));
                              }))
                            : s(),
                        !1
                    );
                },
                [n, f, m, j, _, y, x, a],
            );
            return {
                toggleSection: N,
                isHeaderCollapsed: i.useCallback((e) => n.has(e) || "closing" === f.get(e), [n, f]),
                getSectionClassName: i.useCallback(
                    (e) => {
                        switch (f.get(e)) {
                            case "opening":
                                return r._G;
                            case "closing":
                                return r.Jn;
                            default:
                                return;
                        }
                    },
                    [f],
                ),
            };
        },
        uQ: a,
        zZ: "data-expression-section-footer",
    },
);
