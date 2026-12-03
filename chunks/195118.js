r.d(t, { x: () => C, e: () => b });
var n = r(477900),
    a = r(582128),
    o = r(503698),
    s = r.n(o),
    l = r(156150),
    i = r(113325),
    c = r(315629),
    u = r(855986),
    d = r(453903),
    f = r(765671),
    p = r(186111),
    m = r(795127),
    h = r(844222),
    x = r(866323),
    g = r(555115),
    v = r(231723),
    y = r(818348),
    j = r(489387);
let b = a.createContext(null),
    k = y.FX;
function C(e) {
    let {
            children: t,
            targetElementRef: r,
            shouldShow: o = !0,
            onRequestClose: y,
            position: C = "top",
            align: w,
            alignmentStrategy: N = "trigger-center",
            caretConfig: L,
            hasVideo: E = !1,
            gradientColor: M,
            gradientOffsetBottom: R = 0.4,
            onPositionChange: $,
            onNudgeChange: A,
            scrollBehavior: Q = "sticky",
            trackTargetPosition: P = !0,
            modal: B = !1,
            returnRef: S,
            experimental_ignoreModalClicks: G = !0,
            closeOnClickOutside: Z = !1,
        } = e,
        { transitionState: _ } = a.useContext(v.CP),
        D = null != _ && _ !== v.ip.ENTERED,
        [F, z] = a.useState(o),
        [I, O] = a.useState(C),
        T = a.useRef(C),
        U = a.useRef(0),
        { ref: W, width: K, height: q } = (0, f.Ay)(),
        V = (0, u.bG)([p.A], () => p.A.getLayers()),
        X = V[V.length - 1] ?? "base",
        H = a.useRef($);
    a.useEffect(() => {
        H.current = $;
    }, [$]);
    let J = a.useCallback((e) => {
            null != e && e !== T.current && ((T.current = e), O(e), H.current?.(e));
        }, []),
        Y = a.useMemo(
            () => null == r.current || (r.current.closest("[data-layer]")?.getAttribute("data-layer") ?? "base") === X,
            [r, X],
        );
    (a.useEffect(() => {
        D ? z(!1) : Y && o ? z(!0) : Y || z(!1);
    }, [Y, o, D]),
        a.useEffect(() => {
            J(C);
        }, [C, J]));
    let ee = (function (e) {
            let { shouldShow: t, caretPosition: r, onExitComplete: n } = e,
                { reducedMotion: o } = a.useContext(h.C),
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
            return (0, x.p)(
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
            shouldShow: o && !D,
            caretPosition: (0, m.g)(I),
            onExitComplete: function () {
                z(!1);
            },
        }),
        et = a.useMemo(() => {
            if ("edge" === N && null != w) {
                let e = "top" === I || "bottom" === I,
                    t = "left" === I || "right" === I;
                if (e) {
                    if ("left" === w || "center" === w || "right" === w) return w;
                } else if (t && ("top" === w || "center" === w || "bottom" === w)) return w;
            }
            return "center";
        }, [N, w, I]),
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
                })(L?.align ?? "center", I, K, q);
        }, [N, L, I, K, q]),
        en = a.useMemo(() => ({ position: I, caretConfig: L ?? { align: "center" } }), [I, L]);
    return (0, n.jsx)(d.$n, {
        targetElementRef: r,
        shouldShow: F && !D,
        onRequestClose: y,
        position: I,
        align: et,
        spacing: 14,
        offset: er,
        layerContext: void 0,
        positionKey: null != er ? `${I}-${er}` : void 0,
        popoutKey: void 0,
        fixed: !1,
        trackTargetPosition: P,
        autoInvert: !0,
        nudgeAlignIntoViewport: "top" === I || "bottom" === I,
        closeOnClickOutside: Z,
        ignoreModalClicks: G,
        scrollBehavior: Q,
        renderPopout: function (e) {
            let { setPopoutRef: r, position: a, nudge: o, ...u } = e;
            return (
                J(a),
                o !== U.current && ((U.current = o), A?.(o)),
                ee((e, a) => {
                    if (!a) return null;
                    let d = (0, n.jsx)(i.lG, {
                            ...u,
                            setDialogRef: r,
                            modal: B,
                            className: s()(null != M ? j.popoverContentWithGradient : j.popover, {
                                [j["popover--video"]]: E,
                            }),
                            returnRef: S,
                            children: (0, n.jsx)(b.Provider, { value: en, children: t }),
                        }),
                        f = {
                            ...e,
                            "--custom-caret-edge-offset-horizontal": "20px",
                            "--custom-caret-edge-offset-vertical": "22px",
                            "--custom-caret-edge-offset-horizontal-nudge": `${o}px`,
                            "--custom-popover-width": "240px",
                        };
                    return (0, n.jsx)(l.animated.div, {
                        ref: W,
                        "data-mana-component": "popover",
                        className: j.popoverRoot,
                        style: f,
                        children:
                            null != M
                                ? (0, n.jsx)(c.h, {
                                      offsetBottom: R,
                                      color: M,
                                      className: j.popoverGradientWrapper,
                                      children: d,
                                  })
                                : d,
                    });
                })
            );
        },
        children: k,
    });
}
