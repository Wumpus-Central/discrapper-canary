r.d(t, { x0: () => N, eq: () => k, ss: () => w });
var n = r(477900),
    a = r(582128),
    o = r(503698),
    s = r.n(o),
    l = r(156150),
    i = r(978495),
    c = r(113325),
    u = r(315629),
    d = r(855986),
    f = r(453903),
    p = r(765671),
    m = r(186111),
    h = r(17508),
    x = r(844222),
    g = r(866323),
    v = r(555115),
    y = r(231723),
    j = r(818348),
    b = r(489387);
let k = a.createContext(null),
    C = j.FX;
function w(e, t) {
    return null != e.aspectRatio || null != (0, i.OZ)(e) ? e : { ...e, aspectRatio: "sm" === t ? "2/1" : "16/9" };
}
function N(e) {
    let {
            children: t,
            targetElementRef: r,
            shouldShow: o = !0,
            onRequestClose: i,
            position: j = "top",
            align: w,
            alignmentStrategy: N = "trigger-center",
            caretConfig: L,
            hasVideo: E = !1,
            gradientColor: R,
            gradientOffsetBottom: M = 0.4,
            onPositionChange: $,
            onNudgeChange: A,
            scrollBehavior: Q = "sticky",
            trackTargetPosition: P = !0,
            modal: B = !1,
            returnRef: S,
            experimental_ignoreModalClicks: Z = !0,
            closeOnClickOutside: G = !1,
        } = e,
        { transitionState: _ } = a.useContext(y.CP),
        D = null != _ && _ !== y.ip.ENTERED,
        [F, O] = a.useState(o),
        [q, z] = a.useState(j),
        I = a.useRef(j),
        T = a.useRef(0),
        { ref: U, width: W, height: K } = (0, p.Ay)(),
        V = (0, d.bG)([m.A], () => m.A.getLayers()),
        X = V[V.length - 1] ?? "base",
        H = a.useRef($);
    a.useEffect(() => {
        H.current = $;
    }, [$]);
    let J = a.useCallback((e) => {
            null != e && e !== I.current && ((I.current = e), z(e), H.current?.(e));
        }, []),
        Y = a.useMemo(
            () => null == r.current || (r.current.closest("[data-layer]")?.getAttribute("data-layer") ?? "base") === X,
            [r, X],
        );
    (a.useEffect(() => {
        D ? O(!1) : Y && o ? O(!0) : Y || O(!1);
    }, [Y, o, D]),
        a.useEffect(() => {
            J(j);
        }, [j, J]));
    let ee = (function (e) {
            let { shouldShow: t, caretPosition: r, onExitComplete: n } = e,
                { reducedMotion: o } = a.useContext(x.C),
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
                })(r, o.enabled);
            return (0, g.p)(
                t,
                {
                    ...l,
                    config: s ?? ((e, r) => (t ? v.n : v.t)),
                    onRest: () => {
                        t || null == n || n();
                    },
                },
                "animate-always",
            );
        })({
            shouldShow: o && !D,
            caretPosition: (0, h.g)(q),
            onExitComplete: function () {
                O(!1);
            },
        }),
        et = a.useMemo(() => {
            if ("edge" === N && null != w) {
                let e = "top" === q || "bottom" === q,
                    t = "left" === q || "right" === q;
                if (e) {
                    if ("left" === w || "center" === w || "right" === w) return w;
                } else if (t && ("top" === w || "center" === w || "bottom" === w)) return w;
            }
            return "center";
        }, [N, w, q]),
        er = a.useMemo(() => {
            if ("edge" !== N)
                return (function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "center",
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "top",
                        r = arguments.length > 2 ? arguments[2] : void 0,
                        n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                    if ("center" === e || "custom" === e) return 0;
                    let a = "left" === t || "right" === t,
                        o = a ? n : (r ?? 240);
                    if (0 === o) return 0;
                    let s = o / 2 - (a ? 22 : 20);
                    switch (e) {
                        case "start":
                            return s;
                        case "end":
                            return -s;
                        default:
                            return 0;
                    }
                })(L?.align ?? "center", q, W, K);
        }, [N, L, q, W, K]),
        en = a.useMemo(() => ({ position: q, caretConfig: L ?? { align: "center" } }), [q, L]);
    return (0, n.jsx)(f.$, {
        targetElementRef: r,
        shouldShow: F && !D,
        onRequestClose: i,
        position: q,
        align: et,
        spacing: 14,
        offset: er,
        layerContext: void 0,
        positionKey: null != er ? `${q}-${er}` : void 0,
        popoutKey: void 0,
        fixed: !1,
        trackTargetPosition: P,
        autoInvert: !0,
        nudgeAlignIntoViewport: "top" === q || "bottom" === q,
        closeOnClickOutside: G,
        ignoreModalClicks: Z,
        scrollBehavior: Q,
        renderPopout: function (e) {
            let { setPopoutRef: r, position: a, nudge: o, ...i } = e;
            return (
                J(a),
                o !== T.current && ((T.current = o), A?.(o)),
                ee((e, a) => {
                    if (!a) return null;
                    let d = (0, n.jsx)(c.lG, {
                            ...i,
                            setDialogRef: r,
                            modal: B,
                            className: s()(null != R ? b.popoverContentWithGradient : b.popover, {
                                [b["popover--video"]]: E,
                            }),
                            returnRef: S,
                            children: (0, n.jsx)(k.Provider, { value: en, children: t }),
                        }),
                        f = {
                            ...e,
                            "--custom-caret-edge-offset-horizontal": "20px",
                            "--custom-caret-edge-offset-vertical": "22px",
                            "--custom-caret-edge-offset-horizontal-nudge": `${o}px`,
                            "--custom-popover-width": "240px",
                        };
                    return (0, n.jsx)(l.animated.div, {
                        ref: U,
                        "data-mana-component": "popover",
                        className: b.popoverRoot,
                        style: f,
                        children:
                            null != R
                                ? (0, n.jsx)(u.h, {
                                      offsetBottom: M,
                                      color: R,
                                      className: b.popoverGradientWrapper,
                                      children: d,
                                  })
                                : d,
                    });
                })
            );
        },
        children: C,
    });
}
