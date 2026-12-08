var i = n(582128),
    l = n(855986),
    s = n(775602),
    r = n(524177);
let a = "data-expression-section-index",
    o = "data-expression-section-footer",
    c = "--custom-expression-picker-section-slide-gap",
    u = !1,
    d = "cubic-bezier(0.22, 1, 0.36, 1)";
function m(e) {
    let { transform: t } = getComputedStyle(e);
    return "none" === t ? 0 : new DOMMatrixReadOnly(t).m42;
}
function f(e) {
    return Number(e.getAttribute(a));
}
function h(e, t) {
    return Array.from(e?.querySelectorAll(`[${a}]`) ?? []).filter((e) => f(e) > t);
}
function g(e, t) {
    return e?.querySelector(`[${a}="${t}"]`) ?? null;
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let { listRef: t, collapsedSections: n, setCollapsedSections: a } = e,
                E = (0, l.bG)([s.Ay], () => s.Ay.useReducedMotion, []),
                [p, I] = i.useState(() => new Map()),
                A = i.useRef(new Map()),
                y = i.useRef(new Set()),
                x = i.useRef(null),
                j = i.useRef(new Map()),
                N = i.useRef(null),
                C = i.useRef(n);
            i.useLayoutEffect(() => {
                C.current = n;
            }, [n]);
            let S = i.useCallback((e) => {
                    (clearTimeout(A.current.get(e)),
                        A.current.delete(e),
                        I((t) => {
                            if (!t.has(e)) return t;
                            let n = new Map(t);
                            return (n.delete(e), n);
                        }));
                }, []),
                _ = i.useCallback((e, t, n, i) => {
                    (clearTimeout(A.current.get(e)),
                        I((n) => new Map(n).set(e, t)),
                        A.current.set(
                            e,
                            setTimeout(() => {
                                (A.current.delete(e), i());
                            }, n),
                        ));
                }, []),
                v = i.useCallback(
                    (e, n) => {
                        let i = t.current;
                        if (null == i) return;
                        let l = h(i.getScrollerNode(), e)[0];
                        x.current = {
                            sectionIndex: e,
                            nextSectionIndex: null == l ? null : f(l),
                            nextSectionTopBefore: null == l ? null : l.getBoundingClientRect().top - m(l),
                            totalHeightBefore: i.getListDimensions().totalHeight,
                            isClosing: n,
                        };
                    },
                    [t],
                ),
                b = i.useCallback(
                    (e) => {
                        let n = t.current,
                            i = n?.getScrollerNode(),
                            l = g(i, e);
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
                var e, n;
                let i = x.current;
                x.current = null;
                let l = t.current;
                if (null == i || null == l) return;
                let s = l.getScrollerNode(),
                    r = null == i.nextSectionIndex ? null : g(s, i.nextSectionIndex),
                    a =
                        null != r && null != i.nextSectionTopBefore
                            ? r.getBoundingClientRect().top - m(r) - i.nextSectionTopBefore
                            : l.getListDimensions().totalHeight - i.totalHeightBefore;
                if (0 === a) return;
                let f = s?.clientHeight ?? 1 / 0,
                    E = Math.max(-f, Math.min(f, -a)),
                    { duration: p, easing: I } =
                        ((e = Math.abs(E)),
                        i.isClosing
                            ? {
                                  duration: Math.min(150 + 0.25 * Math.max(e - 100, 0), 160),
                                  easing: e > 300 ? "cubic-bezier(0.3, 0.7, 0.4, 1)" : d,
                              }
                            : { duration: 250, easing: d }),
                    A = g(s, i.sectionIndex);
                if (null != A) {
                    let e = null != r ? m(r) : 0;
                    if (!u && "u" > typeof CSS && null != CSS.registerProperty) {
                        u = !0;
                        try {
                            CSS.registerProperty({ name: c, syntax: "<length>", inherits: !0, initialValue: "0px" });
                        } catch {}
                    }
                    (N.current?.cancel(),
                        (N.current = A.animate([{ [c]: `${E + e}px` }, { [c]: "0px" }], {
                            duration: p,
                            easing: I,
                            fill: "backwards",
                        })));
                }
                for (let e of ((n = i.sectionIndex),
                [...(g(s, n)?.querySelectorAll(`:scope > [${o}]`) ?? []), ...h(s, n)])) {
                    let t = m(e);
                    (j.current.get(e)?.cancel(),
                        j.current.set(
                            e,
                            e.animate([{ transform: `translateY(${E + t}px)` }, { transform: "none" }], {
                                duration: p,
                                easing: I,
                                fill: "backwards",
                            }),
                        ));
                }
            }, [n, t]),
                i.useEffect(() => {
                    let e = A.current,
                        t = j.current,
                        n = y.current;
                    return () => {
                        (e.forEach((e) => clearTimeout(e)),
                            e.clear(),
                            t.forEach((e) => e.cancel()),
                            N.current?.cancel(),
                            n.size > 0 && (a(new Set([...C.current, ...n])), n.clear()));
                    };
                }, [a]));
            let R = i.useCallback(
                    (e, t) => {
                        if ("closing" === p.get(e)) return (y.current.delete(e), _(e, "opening", 370, () => S(e)), !0);
                        let i = n.has(e),
                            l = !E && t >= 0;
                        if (i) {
                            let i = new Set(n);
                            return (i.delete(e), l && (v(t, !1), _(e, "opening", 370, () => S(e))), a(i), !0);
                        }
                        let s = () => {
                            t >= 0 && b(t);
                            let n = new Set(C.current);
                            (n.add(e), a(n));
                        };
                        return (
                            l
                                ? (y.current.add(e),
                                  _(e, "closing", 100, () => {
                                      (y.current.delete(e), v(t, !0), s(), _(e, "closed", 190, () => S(e)));
                                  }))
                                : s(),
                            !1
                        );
                    },
                    [n, p, E, v, b, _, S, a],
                ),
                O = i.useCallback((e) => n.has(e) || "closing" === p.get(e), [n, p]);
            return {
                toggleSection: R,
                isHeaderCollapsed: O,
                getSectionClassName: i.useCallback(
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
                getPreview: i.useCallback(
                    (e) => {
                        let t = p.get(e);
                        return {
                            isVisible: n.has(e) || "closing" === t || "opening" === t,
                            className: "opening" === t ? r.R0 : "closing" === t || "closed" === t ? r.JQ : void 0,
                        };
                    },
                    [n, p],
                ),
            };
        },
        uQ: a,
        zZ: o,
    },
);
