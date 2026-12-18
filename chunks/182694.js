var l = n(582128),
    i = n(855986),
    s = n(775602),
    r = n(524177);
let o = "data-expression-section-index",
    a = "data-expression-section-footer",
    c = "--custom-expression-picker-section-slide-gap",
    u = !1,
    d = "cubic-bezier(0.22, 1, 0.36, 1)";
function m(e) {
    let { transform: t } = getComputedStyle(e);
    return "none" === t ? 0 : new DOMMatrixReadOnly(t).m42;
}
function f(e) {
    return Number(e.getAttribute(o));
}
function g(e, t) {
    return Array.from(e?.querySelectorAll(`[${o}]`) ?? []).filter((e) => f(e) > t);
}
function h(e, t) {
    return e?.querySelector(`[${o}="${t}"]`) ?? null;
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let { listRef: t, collapsedSections: n, setCollapsedSections: o } = e,
                E = (0, i.bG)([s.Ay], () => s.Ay.useReducedMotion, []),
                [p, I] = l.useState(() => new Map()),
                A = l.useRef(new Map()),
                y = l.useRef(new Set()),
                x = l.useRef(null),
                S = l.useRef(new Map()),
                C = l.useRef(null),
                _ = l.useRef(n);
            l.useLayoutEffect(() => {
                _.current = n;
            }, [n]);
            let j = l.useCallback((e) => {
                    (clearTimeout(A.current.get(e)),
                        A.current.delete(e),
                        I((t) => {
                            if (!t.has(e)) return t;
                            let n = new Map(t);
                            return (n.delete(e), n);
                        }));
                }, []),
                N = l.useCallback((e, t, n, l) => {
                    (clearTimeout(A.current.get(e)),
                        I((n) => new Map(n).set(e, t)),
                        A.current.set(
                            e,
                            setTimeout(() => {
                                (A.current.delete(e), l());
                            }, n),
                        ));
                }, []),
                v = l.useCallback(
                    (e, n) => {
                        let l = t.current;
                        if (null == l) return;
                        let i = g(l.getScrollerNode(), e)[0];
                        x.current = {
                            sectionIndex: e,
                            nextSectionIndex: null == i ? null : f(i),
                            nextSectionTopBefore: null == i ? null : i.getBoundingClientRect().top - m(i),
                            totalHeightBefore: l.getListDimensions().totalHeight,
                            isClosing: n,
                        };
                    },
                    [t],
                ),
                b = l.useCallback(
                    (e) => {
                        let n = t.current,
                            l = n?.getScrollerNode(),
                            i = h(l, e);
                        if (
                            null == n ||
                            null == l ||
                            null == i ||
                            i.getBoundingClientRect().top >= l.getBoundingClientRect().top - 1
                        )
                            return;
                        let s = n.getSectionDescriptors()[e]?.offset.top;
                        null != s && n.scrollToSync(s);
                    },
                    [t],
                );
            (l.useLayoutEffect(() => {
                var e, n;
                let l = x.current;
                x.current = null;
                let i = t.current;
                if (null == l || null == i) return;
                let s = i.getScrollerNode(),
                    r = null == l.nextSectionIndex ? null : h(s, l.nextSectionIndex),
                    o =
                        null != r && null != l.nextSectionTopBefore
                            ? r.getBoundingClientRect().top - m(r) - l.nextSectionTopBefore
                            : i.getListDimensions().totalHeight - l.totalHeightBefore;
                if (0 === o) return;
                let f = s?.clientHeight ?? 1 / 0,
                    E = Math.max(-f, Math.min(f, -o)),
                    { duration: p, easing: I } =
                        ((e = Math.abs(E)),
                        l.isClosing
                            ? {
                                  duration: Math.min(150 + 0.25 * Math.max(e - 100, 0), 160),
                                  easing: e > 300 ? "cubic-bezier(0.3, 0.7, 0.4, 1)" : d,
                              }
                            : { duration: 250, easing: d }),
                    A = h(s, l.sectionIndex);
                if (null != A) {
                    let e = null != r ? m(r) : 0;
                    if (!u && "u" > typeof CSS && null != CSS.registerProperty) {
                        u = !0;
                        try {
                            CSS.registerProperty({ name: c, syntax: "<length>", inherits: !0, initialValue: "0px" });
                        } catch {}
                    }
                    (C.current?.cancel(),
                        (C.current = A.animate([{ [c]: `${E + e}px` }, { [c]: "0px" }], {
                            duration: p,
                            easing: I,
                            fill: "backwards",
                        })));
                }
                for (let e of ((n = l.sectionIndex),
                [...(h(s, n)?.querySelectorAll(`:scope > [${a}]`) ?? []), ...g(s, n)])) {
                    let t = m(e);
                    (S.current.get(e)?.cancel(),
                        S.current.set(
                            e,
                            e.animate([{ transform: `translateY(${E + t}px)` }, { transform: "none" }], {
                                duration: p,
                                easing: I,
                                fill: "backwards",
                            }),
                        ));
                }
            }, [n, t]),
                l.useEffect(() => {
                    let e = A.current,
                        t = S.current,
                        n = y.current;
                    return () => {
                        (e.forEach((e) => clearTimeout(e)),
                            e.clear(),
                            t.forEach((e) => e.cancel()),
                            C.current?.cancel(),
                            n.size > 0 && (o(new Set([..._.current, ...n])), n.clear()));
                    };
                }, [o]));
            let R = l.useCallback(
                    function (e, t) {
                        let l = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t;
                        if ("closing" === p.get(e)) return (y.current.delete(e), N(e, "opening", 370, () => j(e)), !0);
                        let i = n.has(e),
                            s = !E && t >= 0;
                        if (i) {
                            let t = new Set(n);
                            return (t.delete(e), s && (v(l, !1), N(e, "opening", 370, () => j(e))), o(t), !0);
                        }
                        let r = () => {
                            t >= 0 && b(t);
                            let n = new Set(_.current);
                            (n.add(e), o(n));
                        };
                        return (
                            s
                                ? (y.current.add(e),
                                  N(e, "closing", 100, () => {
                                      (y.current.delete(e), v(l, !0), r(), N(e, "closed", 190, () => j(e)));
                                  }))
                                : r(),
                            !1
                        );
                    },
                    [n, p, E, v, b, N, j, o],
                ),
                O = l.useCallback((e) => n.has(e) || "closing" === p.get(e), [n, p]),
                T = l.useCallback(
                    (e) => {
                        switch (p.get(e)) {
                            case "opening":
                                return r._G;
                            case "closing":
                                return r.Jn;
                            default:
                                return;
                        }
                    },
                    [p],
                ),
                k = l.useCallback(
                    (e) => {
                        let t = p.get(e);
                        return {
                            isVisible: n.has(e) || "closing" === t || "opening" === t,
                            className: "opening" === t ? r.R0 : "closing" === t || "closed" === t ? r.JQ : void 0,
                        };
                    },
                    [n, p],
                );
            return {
                toggleSection: R,
                isHeaderCollapsed: O,
                getSectionClassName: T,
                getSectionTransition: l.useCallback((e) => p.get(e), [p]),
                getPreview: k,
            };
        },
        uQ: o,
        zZ: a,
    },
);
