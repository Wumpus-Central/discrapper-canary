n(321073);
var i = n(477900),
    r = n(582128),
    a = n(458265),
    s = n(286615),
    l = n(149110),
    o = n(503698),
    d = n.n(o),
    c = n(38021),
    u = n(821609),
    _ = n(337836),
    E = n(633861),
    A = n(391878);
let f = "data-popover-layer",
    h = r.createContext(null);
function I(e) {
    let { portal: t, ownerDocument: n, children: r } = e;
    return t ? (0, i.jsx)(_.sM, { ownerDocument: n, children: r }) : r;
}
function p(e) {
    let t,
        n,
        {
            focus: o = "none",
            returnFocusElement: _,
            dismissOnEscapeKey: p = !0,
            ownerDocument: m = document,
            open: g,
            onOpenChange: T,
            id: S,
            className: N,
            reference: C,
            overrideTargetRect: O,
            placement: R = "bottom",
            spacing: y = 8,
            alignmentSpacing: L,
            autoFlip: b = !0,
            crossAccessFlip: D = !0,
            autoShift: v = !0,
            strategy: P = "fixed",
            portal: M = !0,
            blockPointerEvents: U = !1,
            children: w,
            renderLayer: G,
            viewportPadding: x = 8,
            shiftPadding: k,
            maxHeight: F,
            trigger: B = "click",
            hoverDelay: V = 100,
            autoUpdate: H = !1,
            positionKey: j,
        } = e,
        W = r.useRef(_ ?? null);
    r.useLayoutEffect(() => {
        W.current = _ ?? null;
    }, [_]);
    let Y = r.useMemo(() => {
            let e = [(0, a.cY)({ mainAxis: y, alignmentAxis: L })];
            return (
                b && e.push((0, a.UU)({ crossAxis: D, padding: x, boundary: m.body })),
                v && e.push((0, a.BN)({ padding: k ?? x, limiter: (0, a.ER)(), boundary: m.body })),
                e.push((0, a.jD)({ strategy: "referenceHidden" })),
                null != F &&
                    e.push(
                        (0, a.Ej)({
                            padding: x,
                            boundary: m.body,
                            apply(e) {
                                let { availableHeight: t, elements: n } = e,
                                    i = Math.min(F, t);
                                n.floating.style.setProperty("--custom-floating-layer-max-height", `${i}px`);
                            },
                        }),
                    ),
                e
            );
        }, [y, L, b, v, x, k, D, m, F]),
        K = (0, s.fI)(),
        {
            refs: $,
            floatingStyles: z,
            placement: X,
            middlewareData: q,
            update: Q,
            context: J,
        } = (0, s.we)({
            nodeId: K,
            placement: R,
            open: g,
            onOpenChange: T,
            strategy: P,
            middleware: Y,
            whileElementsMounted: H
                ? (e, t, n) =>
                      (0, l.ll)(e, t, n, {
                          ancestorScroll: null == O,
                          ancestorResize: null == O,
                          layoutShift: null == O,
                      })
                : void 0,
        });
    (r.useLayoutEffect(() => {
        g && null != j && Q();
    }, [g, j, Q]),
        r.useLayoutEffect(() => {
            null != O ? $.setPositionReference({ getBoundingClientRect: () => O }) : null != C && $.setReference(C);
        }, [$, O, C]));
    let Z = (0, s.s9)(J, { escapeKey: p }),
        ee = (0, s.Mk)(J, {
            restMs: V,
            delay: { open: V, close: 0 },
            enabled: "hover" === B,
            handleClose: (0, s.iB)(),
        }),
        { getReferenceProps: et, getFloatingProps: en } = (0, s.bv)([Z, ee]),
        ei = q.hide?.referenceHidden ? "hidden" : "visible",
        er = (0, c.wR)(),
        ea = er !== c.PQ,
        es = r.useContext(E.N),
        el = r.useMemo(() => ({ focus: o }), [o]);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            w({ ref: $.setReference, props: et() }),
            (0, i.jsx)(s.$c, {
                id: K,
                children:
                    g &&
                    (0, i.jsxs)(I, {
                        portal: M,
                        ownerDocument: m,
                        children: [
                            U ? (0, i.jsx)(s.zR, { lockScroll: !0 }) : null,
                            ((t = (e) =>
                                (0, i.jsx)("div", {
                                    id: S,
                                    className: d()(N, e, A.q),
                                    [f]: !0,
                                    style: { ...z, visibility: ei },
                                    ref: $.setFloating,
                                    ...en(),
                                    children: (0, i.jsx)(h.Provider, {
                                        value: el,
                                        children: G({
                                            placement: X,
                                            update: Q,
                                            hidden: "hidden" === ei,
                                            shift: q.shift,
                                        }),
                                    }),
                                })),
                            (n = ea
                                ? (0, i.jsx)(u.N, {
                                      theme: es ?? void 0,
                                      disableAdaptiveTheme: er.disableAdaptiveTheme,
                                      reduceAdaptiveTheme: er.reduceAdaptiveTheme,
                                      children: t,
                                  })
                                : t()),
                            "none" === o
                                ? n
                                : (0, i.jsx)(s.s3, { context: J, modal: "modal" === o, returnFocus: W, children: n })),
                        ],
                    }),
            }),
        ],
    });
}
n.d(
    t,
    {},
    {
        $Y: function (e) {
            let t = e.split("-")[0];
            switch (t) {
                case "top":
                case "bottom":
                case "left":
                case "right":
                    return t;
                default:
                    return "top";
            }
        },
        IP: f,
        Ow: function (e) {
            return null == (0, s.R1)()
                ? (0, i.jsx)(s.P6, { children: (0, i.jsx)(p, { ...e }) })
                : (0, i.jsx)(p, { ...e });
        },
        Pv: function (e, t) {
            switch (e) {
                case "center":
                case "window_center":
                default:
                    return "top";
                case "top":
                case "bottom":
                    if ("left" === t) return `${e}-start`;
                    if ("right" === t) return `${e}-end`;
                    return e;
                case "left":
                case "right":
                    if ("top" === t) return `${e}-start`;
                    if ("bottom" === t) return `${e}-end`;
                    return e;
            }
        },
        jQ: h,
    },
);
