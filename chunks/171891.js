n.d(t, { S: () => S, a: () => O });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(366010),
    o = n(765178),
    d = n(844222),
    c = n(977067),
    u = n(559106),
    _ = n(27989),
    E = n(116711),
    A = n(470170),
    f = n(289873),
    h = n(834730),
    I = n(65406),
    p = n(70074);
let m = { xs: "body-xs/medium", sm: "body-sm/medium", md: "body-md/medium" },
    g = { xs: "xxs", sm: "xs", md: "refresh_sm" },
    T = { xs: "sm", sm: "sm", md: "md" };
function S(e) {
    let {
            role: t = "button",
            variant: n = "primary",
            size: a = "md",
            text: _,
            icon: A,
            iconPosition: f = "start",
            iconOpticalOffsetMargin: g = 0,
            fullWidth: T = !1,
            focusProps: S,
            loading: R,
            loadingStartedLabel: y,
            loadingFinishedLabel: L,
            rounded: b = !1,
            type: D = "button",
            rel: v,
            onClick: P,
            onDoubleClick: M,
            onMouseEnter: U,
            onMouseLeave: w,
            onMouseUp: G,
            onMouseDown: x,
            onKeyDown: k,
            disabled: F,
            minWidth: B,
            expressiveIdle: V = "loop",
            className: H,
            style: j,
            buttonRef: W,
            ...Y
        } = e,
        K = (0, c.C)(),
        $ = K?.size ?? a,
        z = K?.fullWidth ?? T,
        X = null != _,
        q = r.useRef(null),
        Q = W ?? q,
        J = (0, i.jsx)(O, { icon: A, iconOpticalOffsetMargin: g, iconPosition: f, size: $, ref: Q, disabled: F }),
        Z = "expressive" === n,
        ee = r.useContext(d.C),
        { theme: et, i18n: en } = (0, E.G9)(),
        ei = (0, l.q)(et),
        er = r.useRef(!1);
    r.useEffect(() => {
        (!0 === R && ((er.current = !0), o.O.announce(y ?? en.BUTTON_LOADING_STARTED_LABEL)),
            !1 === R && !0 === er.current && (o.O.announce(L ?? en.BUTTON_LOADING_FINISHED_LABEL), (er.current = !1)));
    }, [R, y, L, en.BUTTON_LOADING_STARTED_LABEL, en.BUTTON_LOADING_FINISHED_LABEL]);
    let ea = (0, i.jsxs)("div", {
            className: s()(I.buttonChildren, { [I.loading]: R }),
            children: [
                null != J && "start" === f && J,
                X && (0, i.jsx)(h.E, { tag: "span", variant: m[$], color: "none", lineClamp: 1, children: _ }),
                null != J && "end" === f && J,
            ],
        }),
        es = F || R,
        el = B;
    null != el && "number" == typeof el && (el = `${el}px`);
    let eo = (0, i.jsx)(u.vN, {
        ...S,
        children: (0, i.jsxs)("button", {
            "data-mana-component": "button",
            role: t,
            "aria-busy": R,
            className: s()(
                I.button,
                I[$],
                (function (e, t) {
                    switch (e) {
                        case "togglebutton":
                            return t ? p.GA : p.mQ;
                        case "togglebutton-critical":
                            return p.kD;
                        case "togglebutton-icon-only":
                            return p.e7;
                        default:
                            return I[e];
                    }
                })(n, X),
                { [I.hasText]: X, [I.fullWidth]: z, [I.rounded]: b },
            ),
            ref: Q,
            rel: v,
            type: D,
            onClick: es ? (e) => e.preventDefault() : P,
            onDoubleClick: es ? (e) => e.preventDefault() : M,
            onMouseUp: es ? void 0 : G,
            onMouseDown: es ? void 0 : x,
            onKeyDown: es ? void 0 : k,
            onMouseEnter: es ? void 0 : U,
            onMouseLeave: es ? void 0 : w,
            disabled: F,
            style: { "--__button-min-width": el },
            ...Y,
            children: [
                Z &&
                    (0, i.jsx)(C, {
                        hasReducedMotion: ee.reducedMotion.enabled,
                        buttonRef: Q,
                        isLightMode: ei,
                        disabled: F,
                        idle: V,
                    }),
                null == R
                    ? (0, i.jsx)("div", { className: I.buttonChildrenWrapper, children: ea })
                    : (0, i.jsx)(N, { loading: R, size: $, children: ea }),
            ],
        }),
    });
    return Z
        ? (0, i.jsx)("div", { className: s()(I.expressiveWrapper, { [I.fullWidth]: z, [I.hasText]: X }), children: eo })
        : eo;
}
function N(e) {
    let { children: t, loading: n, size: a } = e,
        l = r.useRef(null),
        [o, d] = r.useState(n);
    return (
        r.useEffect(
            () => (
                null != l.current && clearTimeout(l.current),
                n
                    ? d(!0)
                    : (l.current = setTimeout(() => {
                          d(!1);
                      }, 500)),
                () => {
                    null != l.current && clearTimeout(l.current);
                }
            ),
            [n],
        ),
        (0, i.jsxs)("div", {
            className: I.buttonChildrenWrapper,
            children: [
                t,
                o &&
                    (0, i.jsx)("div", {
                        "aria-hidden": !n || void 0,
                        className: s()(I.spinnerWrapper, { [I.fadeIn]: n, [I.fadeOut]: !n }),
                        children: (0, i.jsx)(f.y, {
                            type: f.t.PULSING_ELLIPSIS,
                            className: s()(I.spinner, I[`spinner-${a}`]),
                            itemClassName: I.spinnerItem,
                        }),
                    }),
            ],
        })
    );
}
function C(e) {
    let { hasReducedMotion: t, buttonRef: n, isLightMode: a, disabled: l, idle: o } = e,
        d = r.useRef(null),
        c = r.useRef(null),
        u = (function (e) {
            let { idle: t, hasReducedMotion: n, disabled: i, buttonRef: a, backgroundRef: s, hoverRef: l } = e,
                o = r.useRef(null),
                d = r.useCallback(() => o.current?.(), []),
                c = "settle" === t && !n && !i;
            return (
                r.useEffect(() => {
                    let e;
                    if (!c) return;
                    let t = a.current;
                    function n(t) {
                        (clearTimeout(e),
                            (e = setTimeout(() => {
                                (s.current?.pause(), l.current?.pause());
                            }, t)));
                    }
                    function i() {
                        t?.matches(":hover") || n(5e3);
                    }
                    function r() {
                        (clearTimeout(e), s.current?.play(), l.current?.play());
                    }
                    function d() {
                        n(2e3);
                    }
                    return (
                        (o.current = i),
                        s.current?.getPlaybackState() != null && i(),
                        t?.addEventListener("mouseenter", r, !0),
                        t?.addEventListener("mouseleave", d, !0),
                        () => {
                            ((o.current = null),
                                clearTimeout(e),
                                t?.removeEventListener("mouseenter", r, !0),
                                t?.removeEventListener("mouseleave", d, !0));
                        }
                    );
                }, [c, a, s, l]),
                d
            );
        })({ idle: o, hasReducedMotion: t, disabled: l, buttonRef: n, backgroundRef: d, hoverRef: c });
    return (
        r.useEffect(() => {
            if (!l && t) {
                let t = n.current;
                function e() {
                    d.current?.play();
                }
                function i() {
                    d.current?.pause();
                }
                return (
                    t?.addEventListener("mouseenter", e, !0),
                    t?.addEventListener("mouseleave", i, !0),
                    () => {
                        (t?.removeEventListener("mouseenter", e, !0), t?.removeEventListener("mouseleave", i, !0));
                    }
                );
            }
        }, [t, n, l]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                !l &&
                    (0, i.jsx)(
                        A.s,
                        {
                            className: s()(I.expressiveRive, I.expressiveBackground),
                            eventTargetRef: n,
                            fit: "layout",
                            artboard: "BaseGlowRemapped",
                            ref: d,
                            withReducedMotion: "short-loop",
                            onLoad: u,
                        },
                        `background-${o}`,
                    ),
                !t &&
                    !l &&
                    (0, i.jsx)(
                        A.s,
                        {
                            className: s()(I.expressiveRive, I.expressiveHoverContainer),
                            fit: "layout",
                            artboard: a ? "HoverLightmode" : "HoverDarkmode",
                            ref: c,
                        },
                        `hover-${o}`,
                    ),
                (0, i.jsx)("div", { className: s()(I.expressiveRive, I.expressiveFill) }),
            ],
        })
    );
}
function O(e) {
    let { icon: t, iconOpticalOffsetMargin: n, iconPosition: a, size: s, ref: l, disabled: o } = e,
        d = null,
        [c, u] = r.useState(!1);
    if (
        (r.useEffect(() => {
            if ("object" == typeof t && "sticker" === t.type && null != l.current) {
                let t = l.current;
                function e() {
                    o || u(!0);
                }
                function n() {
                    o || u(!1);
                }
                return (
                    t.addEventListener("mouseenter", e),
                    t.addEventListener("mouseleave", n),
                    () => {
                        (t.removeEventListener("mouseenter", e), t.removeEventListener("mouseleave", n));
                    }
                );
            }
        }, [t, l, o]),
        "function" == typeof t || t?.type === "icon")
    ) {
        let e = "function" == typeof t ? t : t.asset;
        d = (0, i.jsx)(e, {
            color: "currentColor",
            style: (function () {
                if (0 === n) return {};
                switch (a) {
                    case "start":
                        return { marginLeft: n };
                    case "end":
                        return { marginRight: n };
                }
                return {};
            })(),
            size: g[s],
            className: I.icon,
        });
    } else if (null != t)
        switch (t.type) {
            case "rive": {
                let e = t.asset;
                d = (0, i.jsx)(e, {
                    ...t.riveProps,
                    eventTargetRef: l,
                    style: { width: _.E[g[s]], height: _.E[g[s]] },
                });
                break;
            }
            case "sticker": {
                let e = t.component;
                d = (0, i.jsx)(e, { size: _.E[T[s]], sticker: t.asset, isInteracting: c });
            }
        }
    return d;
}
