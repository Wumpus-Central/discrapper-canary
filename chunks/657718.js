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
function N(e) {
    let { hasReducedMotion: t, buttonRef: n, isLightMode: a, disabled: l } = e,
        o = r.useRef(null);
    return (
        r.useEffect(() => {
            if (!l && t) {
                let t = n.current;
                function e() {
                    o.current?.play();
                }
                function i() {
                    o.current?.pause();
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
                    (0, i.jsx)(A.s, {
                        className: s()(I.expressiveRive, I.expressiveBackground),
                        eventTargetRef: n,
                        fit: "layout",
                        artboard: "BaseGlowRemapped",
                        ref: o,
                        withReducedMotion: "short-loop",
                    }),
                !t &&
                    !l &&
                    (0, i.jsx)(A.s, {
                        className: s()(I.expressiveRive, I.expressiveHoverContainer),
                        fit: "layout",
                        artboard: a ? "HoverLightmode" : "HoverDarkmode",
                    }),
                (0, i.jsx)("div", { className: s()(I.expressiveRive, I.expressiveFill) }),
            ],
        })
    );
}
function C(e) {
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
n.d(
    t,
    {},
    {
        S: function (e) {
            let {
                    role: t = "button",
                    variant: n = "primary",
                    size: a = "md",
                    text: _,
                    icon: A,
                    iconPosition: f = "start",
                    iconOpticalOffsetMargin: g = 0,
                    fullWidth: T = !1,
                    focusProps: O,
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
                    className: V,
                    style: H,
                    buttonRef: j,
                    ...W
                } = e,
                Y = (0, c.C)(),
                K = Y?.size ?? a,
                $ = Y?.fullWidth ?? T,
                z = null != _,
                X = r.useRef(null),
                q = j ?? X,
                Q = (0, i.jsx)(C, {
                    icon: A,
                    iconOpticalOffsetMargin: g,
                    iconPosition: f,
                    size: K,
                    ref: q,
                    disabled: F,
                }),
                Z = "expressive" === n,
                J = r.useContext(d.C),
                { theme: ee, i18n: et } = (0, E.G9)(),
                en = (0, l.q)(ee),
                ei = r.useRef(!1);
            r.useEffect(() => {
                (!0 === R && ((ei.current = !0), o.O.announce(y ?? et.BUTTON_LOADING_STARTED_LABEL)),
                    !1 === R &&
                        !0 === ei.current &&
                        (o.O.announce(L ?? et.BUTTON_LOADING_FINISHED_LABEL), (ei.current = !1)));
            }, [R, y, L, et.BUTTON_LOADING_STARTED_LABEL, et.BUTTON_LOADING_FINISHED_LABEL]);
            let er = (0, i.jsxs)("div", {
                    className: s()(I.buttonChildren, { [I.loading]: R }),
                    children: [
                        null != Q && "start" === f && Q,
                        z && (0, i.jsx)(h.E, { tag: "span", variant: m[K], color: "none", lineClamp: 1, children: _ }),
                        null != Q && "end" === f && Q,
                    ],
                }),
                ea = F || R,
                es = B;
            null != es && "number" == typeof es && (es = `${es}px`);
            let el = (0, i.jsx)(u.vN, {
                ...O,
                children: (0, i.jsxs)("button", {
                    "data-mana-component": "button",
                    role: t,
                    "aria-busy": R,
                    className: s()(
                        I.button,
                        I[K],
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
                        })(n, z),
                        { [I.hasText]: z, [I.fullWidth]: $, [I.rounded]: b },
                    ),
                    ref: q,
                    rel: v,
                    type: D,
                    onClick: ea ? (e) => e.preventDefault() : P,
                    onDoubleClick: ea ? (e) => e.preventDefault() : M,
                    onMouseUp: ea ? void 0 : G,
                    onMouseDown: ea ? void 0 : x,
                    onKeyDown: ea ? void 0 : k,
                    onMouseEnter: ea ? void 0 : U,
                    onMouseLeave: ea ? void 0 : w,
                    disabled: F,
                    style: { "--__button-min-width": es },
                    ...W,
                    children: [
                        Z &&
                            (0, i.jsx)(N, {
                                hasReducedMotion: J.reducedMotion.enabled,
                                buttonRef: q,
                                isLightMode: en,
                                disabled: F,
                            }),
                        null == R
                            ? (0, i.jsx)("div", { className: I.buttonChildrenWrapper, children: er })
                            : (0, i.jsx)(S, { loading: R, size: K, children: er }),
                    ],
                }),
            });
            return Z
                ? (0, i.jsx)("div", {
                      className: s()(I.expressiveWrapper, { [I.fullWidth]: $, [I.hasText]: z }),
                      children: el,
                  })
                : el;
        },
        a: C,
    },
);
