var i = n(582128),
    l = n(855986),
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
function h(e, t) {
    return Array.from(e?.querySelectorAll(`[${o}]`) ?? []).filter((e) => f(e) > t);
}
function g(e, t) {
    return e?.querySelector(`[${o}="${t}"]`) ?? null;
}
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let { listRef: t, collapsedSections: n, setCollapsedSections: o } = e,
                E = (0, l.bG)([s.Ay], () => s.Ay.useReducedMotion, []),
                [p, I] = i.useState(() => new Map()),
                A = i.useRef(new Map()),
                y = i.useRef(new Set()),
                x = i.useRef(null),
                _ = i.useRef(new Map()),
                j = i.useRef(null),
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
                N = i.useCallback((e, t, n, i) => {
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
                    o =
                        null != r && null != i.nextSectionTopBefore
                            ? r.getBoundingClientRect().top - m(r) - i.nextSectionTopBefore
                            : l.getListDimensions().totalHeight - i.totalHeightBefore;
                if (0 === o) return;
                let f = s?.clientHeight ?? 1 / 0,
                    E = Math.max(-f, Math.min(f, -o)),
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
                    (j.current?.cancel(),
                        (j.current = A.animate([{ [c]: `${E + e}px` }, { [c]: "0px" }], {
                            duration: p,
                            easing: I,
                            fill: "backwards",
                        })));
                }
                for (let e of ((n = i.sectionIndex),
                [...(g(s, n)?.querySelectorAll(`:scope > [${a}]`) ?? []), ...h(s, n)])) {
                    let t = m(e);
                    (_.current.get(e)?.cancel(),
                        _.current.set(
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
                        t = _.current,
                        n = y.current;
                    return () => {
                        (e.forEach((e) => clearTimeout(e)),
                            e.clear(),
                            t.forEach((e) => e.cancel()),
                            j.current?.cancel(),
                            n.size > 0 && (o(new Set([...C.current, ...n])), n.clear()));
                    };
                }, [o]));
            let R = i.useCallback(
                    function (e, t) {
                        let i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : t;
                        if ("closing" === p.get(e)) return (y.current.delete(e), N(e, "opening", 370, () => S(e)), !0);
                        let l = n.has(e),
                            s = !E && t >= 0;
                        if (l) {
                            let t = new Set(n);
                            return (t.delete(e), s && (v(i, !1), N(e, "opening", 370, () => S(e))), o(t), !0);
                        }
                        let r = () => {
                            t >= 0 && b(t);
                            let n = new Set(C.current);
                            (n.add(e), o(n));
                        };
                        return (
                            s
                                ? (y.current.add(e),
                                  N(e, "closing", 100, () => {
                                      (y.current.delete(e), v(i, !0), r(), N(e, "closed", 190, () => S(e)));
                                  }))
                                : r(),
                            !1
                        );
                    },
                    [n, p, E, v, b, N, S, o],
                ),
                O = i.useCallback((e) => n.has(e) || "closing" === p.get(e), [n, p]),
                T = i.useCallback(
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
                k = i.useCallback(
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
                getSectionTransition: i.useCallback((e) => p.get(e), [p]),
                getPreview: k,
            };
        },
        uQ: o,
        zZ: a,
    },
);
