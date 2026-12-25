var i = n(582128),
    r = n(286615),
    a = n(458265),
    s = n(149110),
    l = n(737992);
n.d(
    t,
    {},
    {
        u: function (e) {
            let {
                    defaultOpen: t,
                    offset: n = 4,
                    placement: o,
                    matchReferenceWidth: d = !0,
                    setHeight: u,
                    setWidth: c,
                    transform: _,
                    fallbackPlacements: E,
                } = e,
                [f, A] = i.useState(t ?? !1),
                h = i.useContext(l.W),
                I = i.useRef(u);
            i.useEffect(() => {
                I.current = u;
            }, [u]);
            let p = i.useRef(c);
            i.useEffect(() => {
                p.current = c;
            }, [c]);
            let m = i.useRef(d);
            i.useEffect(() => {
                m.current = d;
            }, [d]);
            let g = i.useRef(E);
            function T() {
                return { boundary: h?.ref.current ?? "clippingAncestors", padding: h?.padding };
            }
            i.useEffect(() => {
                g.current = E;
            }, [E]);
            let {
                    refs: S,
                    floatingStyles: N,
                    context: C,
                } = (0, r.we)({
                    open: f,
                    onOpenChange: A,
                    transform: _,
                    middleware: [
                        null == o ? (0, a.RK)(T) : void 0,
                        (0, a.Ej)(() => ({
                            ...T(),
                            apply(e) {
                                let { rects: t, elements: n } = e;
                                (m.current &&
                                    Object.assign(n.floating.style, {
                                        minWidth: `${t.reference.width}px`,
                                        width: `${t.reference.width}px`,
                                    }),
                                    null != p.current &&
                                        Object.assign(n.floating.style, { width: `${p.current(t.reference)}px` }),
                                    null != I.current &&
                                        Object.assign(n.floating.style, { maxHeight: `${I.current(t.reference)}px` }));
                            },
                        })),
                        (0, a.cY)(n),
                        (0, a.UU)(() => ({
                            ...T(),
                            fallbackPlacements: g.current,
                            ...(null != g.current ? { crossAxis: "alignment" } : {}),
                        })),
                        (0, a.BN)(T),
                    ],
                    whileElementsMounted: s.ll,
                    placement: o,
                    strategy: "fixed",
                }),
                O = (0, r.s9)(C, { bubbles: { escapeKey: !1 } }),
                { getReferenceProps: R, getFloatingProps: y } = (0, r.bv)([O]);
            return {
                isOpen: f,
                setIsOpen: A,
                refs: S,
                floatingStyles: N,
                context: C,
                getReferenceProps: R,
                getFloatingProps: y,
            };
        },
    },
);
