var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(156150),
    o = n(113325),
    d = n(559106),
    c = n(707554),
    u = n(22856),
    _ = n(150591),
    E = n(815390),
    A = n(592551);
n.d(
    t,
    {},
    {
        d: function (e) {
            let {
                    transitionState: t,
                    animationVariant: n = "default",
                    size: a = "md",
                    paddingSize: f = "sm",
                    fullScreenOnMobile: h = !0,
                    returnRef: I,
                    role: p = "dialog",
                    "aria-label": m,
                    dismissable: g = !0,
                    maxHeight: T = "default",
                    onClose: S,
                    contentOutsideContainer: N,
                    children: C,
                } = e,
                O = r.useId(),
                R = r.useMemo(() => ({ id: O, headingId: `heading-${O}`, onClose: S, dismissable: g }), [g, O, S]),
                L = (0, _.kS)(t, n),
                y = r.useRef(null);
            return (0, i.jsx)(u.V.Provider, {
                value: R,
                children: (0, i.jsx)(o.lG, {
                    id: O,
                    role: p,
                    "aria-label": m,
                    "aria-labelledby": null != m ? void 0 : R.headingId,
                    returnRef: I,
                    children: (0, i.jsx)(c.F, {
                        forceLevel: 1,
                        children: (0, i.jsxs)("div", {
                            className: s()(A.outerContainer, { [A.fullScreenOnMobile]: h }),
                            children: [
                                N,
                                (0, i.jsx)(l.animated.div, {
                                    ref: y,
                                    "data-mana-component": "modal",
                                    className: s()(A.container, A[`size-${a}`], A[`padding-size-${f}`], {
                                        [A.maxHeightViewport]: "viewport" === T,
                                        [A.exiting]: t === E.i.EXITING || t === E.i.EXITED,
                                    }),
                                    style: L,
                                    children: (0, i.jsx)(d.xp, { containerRef: y, children: C }),
                                }),
                            ],
                        }),
                    }),
                }),
            });
        },
    },
);
