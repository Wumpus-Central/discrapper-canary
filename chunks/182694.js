var i = n(582128),
    s = n(855986),
    l = n(775602),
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
                m = (0, s.bG)([l.Ay], () => l.Ay.useReducedMotion, []),
                [f, g] = i.useState(() => new Map()),
                h = i.useRef(new Map()),
                E = i.useRef(new Set()),
                I = i.useRef(null),
                p = i.useRef(new Map()),
                A = i.useRef(n);
            i.useLayoutEffect(() => {
                A.current = n;
            }, [n]);
            let y = i.useCallback((e) => {
                    (clearTimeout(h.current.get(e)),
                        h.current.delete(e),
                        g((t) => {
                            if (!t.has(e)) return t;
                            let n = new Map(t);
                            return (n.delete(e), n);
                        }));
                }, []),
                x = i.useCallback((e, t, n, i) => {
                    (clearTimeout(h.current.get(e)),
                        g((n) => new Map(n).set(e, t)),
                        h.current.set(
                            e,
                            setTimeout(() => {
                                (h.current.delete(e), i());
                            }, n),
                        ));
                }, []),
                _ = i.useCallback(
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
                j = i.useCallback(
                    (e) => {
                        let n = t.current,
                            i = n?.getScrollerNode(),
                            s = d(i, e);
                        if (
                            null == n ||
                            null == i ||
                            null == s ||
                            s.getBoundingClientRect().top >= i.getBoundingClientRect().top - 1
                        )
                            return;
                        let l = n.getSectionDescriptors()[e]?.offset.top;
                        null != l && n.scrollToSync(l);
                    },
                    [t],
                );
            (i.useLayoutEffect(() => {
                let e = I.current;
                I.current = null;
                let n = t.current;
                if (null == e || null == n) return;
                let i = n.getScrollerNode(),
                    s = null == e.nextSectionIndex ? null : d(i, e.nextSectionIndex),
                    l =
                        null != s && null != e.nextSectionTopBefore
                            ? s.getBoundingClientRect().top - o(s) - e.nextSectionTopBefore
                            : n.getListDimensions().totalHeight - e.totalHeightBefore;
                if (0 === l) return;
                let r = i?.clientHeight ?? 1 / 0,
                    a = Math.max(-r, Math.min(r, -l));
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
                    let e = h.current,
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
                    if ("closing" === f.get(e)) return (E.current.delete(e), x(e, "opening", 320, () => y(e)), !0);
                    let i = n.has(e),
                        s = !m && t >= 0;
                    if (i) {
                        let i = new Set(n);
                        return (i.delete(e), s && (_(t), x(e, "opening", 320, () => y(e))), a(i), !0);
                    }
                    let l = () => {
                        t >= 0 && j(t);
                        let n = new Set(A.current);
                        (n.add(e), a(n));
                    };
                    return (
                        s
                            ? (E.current.add(e),
                              x(e, "closing", 120, () => {
                                  (E.current.delete(e), _(t), l(), y(e));
                              }))
                            : l(),
                        !1
                    );
                },
                [n, f, m, _, j, x, y, a],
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
