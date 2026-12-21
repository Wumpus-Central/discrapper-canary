r.d(t, { x0: () => E, eq: () => C, ss: () => N });
var n = r(477900),
    o = r(582128),
    a = r(503698),
    s = r.n(a),
    l = r(534798),
    i = r(978495),
    c = r(113325),
    u = r(315629),
    d = r(855986),
    f = r(453903),
    p = r(765671),
    m = r(186111),
    h = r(17508),
    x = r(844222),
    v = r(866323),
    g = r(555115),
    b = r(333007),
    y = r(231723),
    j = r(818348),
    k = r(489387);
let C = o.createContext(null),
    w = j.FX;
function N(e, t) {
    return null != e.aspectRatio || null != (0, i.OZ)(e) ? e : { ...e, aspectRatio: "sm" === t ? "2/1" : "16/9" };
}
function E(e) {
    let {
            children: t,
            targetElementRef: r,
            shouldShow: a = !0,
            onRequestClose: i,
            position: j = "top",
            align: N,
            alignmentStrategy: E = "trigger-center",
            caretConfig: L,
            hasVideo: R = !1,
            gradientColor: M,
            gradientOffsetBottom: S = 0.4,
            onPositionChange: $,
            onNudgeChange: A,
            scrollBehavior: O = "sticky",
            trackTargetPosition: Q = !0,
            modal: P = !1,
            returnRef: B,
            experimental_ignoreModalClicks: Z = !0,
            closeOnClickOutside: z = !1,
        } = e,
        { transitionState: D } = o.useContext(y.CP),
        G = null != D && D !== y.ip.ENTERED,
        [I, _] = o.useState(a),
        [F, q] = o.useState(j),
        T = o.useRef(j),
        U = o.useRef(0),
        { ref: V, width: W, height: K } = (0, p.Ay)(),
        X = (0, d.bG)([m.A], () => m.A.getLayers()),
        H = X[X.length - 1] ?? "base",
        J = o.useRef($);
    o.useEffect(() => {
        J.current = $;
    }, [$]);
    let Y = o.useCallback((e) => {
            null != e && e !== T.current && ((T.current = e), q(e), J.current?.(e));
        }, []),
        ee = (function (e, t) {
            let [r, n] = o.useState(!0),
                [a, s] = o.useState(0);
            return (
                o.useLayoutEffect(() => {
                    let r = e.current,
                        o = r?.ownerDocument.defaultView;
                    if (!t || null == r || o?.ResizeObserver == null || null == o.IntersectionObserver) return;
                    let a = () => {
                        let t = r.checkVisibility?.() ?? !0,
                            o = e.current;
                        (n(t), t || null == o || o === r || s((e) => e + 1));
                    };
                    a();
                    let l = () => (0, b.flushSync)(a),
                        i = [new o.ResizeObserver(l), new o.IntersectionObserver(l)];
                    return (
                        i.forEach((e) => e.observe(r)),
                        () => {
                            (i.forEach((e) => e.disconnect()), n(!0));
                        }
                    );
                }, [e, t, a]),
                r
            );
        })(r, a),
        et = o.useMemo(
            () =>
                !!ee &&
                (null == r.current || (r.current.closest("[data-layer]")?.getAttribute("data-layer") ?? "base") === H),
            [r, H, ee],
        );
    (o.useEffect(() => {
        G ? _(!1) : et && a ? _(!0) : et || _(!1);
    }, [et, a, G]),
        o.useEffect(() => {
            Y(j);
        }, [j, Y]));
    let er = (function (e) {
            let { shouldShow: t, caretPosition: r, onExitComplete: n } = e,
                { reducedMotion: a } = o.useContext(x.C),
                { config: s, ...l } = (function (e, t) {
                    let r = { opacity: 0, transform: "" },
                        n = { opacity: 0, transform: "" };
                    if (t)
                        return {
                            from: { opacity: 0 },
                            enter: { opacity: 1 },
                            leave: { opacity: 0 },
                            config: { duration: 150 },
                        };
                    switch (e) {
                        case "top":
                            ((r.transform = "translate3d(0, -10px, 0)"), (n.transform = "translate3d(0, -10px, 0)"));
                            break;
                        case "bottom":
                            ((r.transform = "translate3d(0, 10px, 0)"), (n.transform = "translate3d(0, 10px, 0)"));
                            break;
                        case "left":
                            ((r.transform = "translate3d(-10px, 0, 0)"), (n.transform = "translate3d(-10px, 0, 0)"));
                            break;
                        case "right":
                            ((r.transform = "translate3d(10px, 0, 0)"), (n.transform = "translate3d(10px, 0, 0)"));
                    }
                    return {
                        from: r,
                        enter: { opacity: 1, transform: "translate3d(0px, 0px, 0)" },
                        leave: n,
                        config: void 0,
                    };
                })(r, a.enabled);
            return (0, v.p)(
                t,
                {
                    ...l,
                    config: s ?? ((e, r) => (t ? g.n : g.t)),
                    onRest: () => {
                        t || null == n || n();
                    },
                },
                "animate-always",
            );
        })({
            shouldShow: a && !G,
            caretPosition: (0, h.g)(F),
            onExitComplete: function () {
                _(!1);
            },
        }),
        en = o.useMemo(() => {
            if ("edge" === E && null != N) {
                let e = "top" === F || "bottom" === F,
                    t = "left" === F || "right" === F;
                if (e) {
                    if ("left" === N || "center" === N || "right" === N) return N;
                } else if (t && ("top" === N || "center" === N || "bottom" === N)) return N;
            }
            return "center";
        }, [E, N, F]),
        eo = o.useMemo(() => {
            if ("edge" !== E)
                return (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "center",
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "top",
                        r = arguments.length > 2 ? arguments[2] : void 0,
                        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                    if ("center" === e || "custom" === e) return 0;
                    let o = "left" === t || "right" === t,
                        a = o ? n : (r ?? 240);
                    if (0 === a) return 0;
                    let s = a / 2 - (o ? 22 : 20);
                    switch (e) {
                        case "start":
                            return s;
                        case "end":
                            return -s;
                        default:
                            return 0;
                    }
                })(L?.align ?? "center", F, W, K);
        }, [E, L, F, W, K]),
        ea = o.useMemo(() => ({ position: F, caretConfig: L ?? { align: "center" } }), [F, L]);
    return (0, n.jsx)(f.$, {
        targetElementRef: r,
        shouldShow: I && et && !G,
        onRequestClose: i,
        position: F,
        align: en,
        spacing: 14,
        offset: eo,
        layerContext: void 0,
        positionKey: null != eo ? `${F}-${eo}` : void 0,
        popoutKey: void 0,
        fixed: !1,
        trackTargetPosition: Q,
        autoInvert: !0,
        nudgeAlignIntoViewport: "top" === F || "bottom" === F,
        closeOnClickOutside: z,
        ignoreModalClicks: Z,
        scrollBehavior: O,
        renderPopout: function (e) {
            let { setPopoutRef: r, position: o, nudge: a, ...i } = e;
            return (
                Y(o),
                a !== U.current && ((U.current = a), A?.(a)),
                er((e, o) => {
                    if (!o) return null;
                    let d = (0, n.jsx)(c.lG, {
                            ...i,
                            setDialogRef: r,
                            modal: P,
                            className: s()(null != M ? k.popoverContentWithGradient : k.popover, {
                                [k["popover--video"]]: R,
                            }),
                            returnRef: B,
                            children: (0, n.jsx)(C.Provider, { value: ea, children: t }),
                        }),
                        f = {
                            ...e,
                            "--custom-caret-edge-offset-horizontal": "20px",
                            "--custom-caret-edge-offset-vertical": "22px",
                            "--custom-caret-edge-offset-horizontal-nudge": `${a}px`,
                            "--custom-popover-width": "240px",
                        };
                    return (0, n.jsx)(l.animated.div, {
                        ref: V,
                        "data-mana-component": "popover",
                        className: k.popoverRoot,
                        style: f,
                        children:
                            null != M
                                ? (0, n.jsx)(u.h, {
                                      offsetBottom: S,
                                      color: M,
                                      className: k.popoverGradientWrapper,
                                      children: d,
                                  })
                                : d,
                    });
                })
            );
        },
        children: w,
    });
}
