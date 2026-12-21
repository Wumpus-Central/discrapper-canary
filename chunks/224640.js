var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(534798),
    o = n(113325),
    d = n(707554),
    c = n(95362),
    u = n(22856),
    _ = n(150591),
    E = n(815390),
    f = n(592551);
n.d(
    t,
    {},
    {
        d: function (e) {
            let {
                    transitionState: t,
                    animationVariant: n = "default",
                    size: a = "md",
                    paddingSize: A = "sm",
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
                y = (0, _.kS)(t, n);
            return (0, i.jsx)(u.V.Provider, {
                value: R,
                children: (0, i.jsx)(o.lG, {
                    id: O,
                    role: p,
                    "aria-label": m,
                    "aria-labelledby": null != m ? void 0 : R.headingId,
                    returnRef: I,
                    children: (0, i.jsx)(d.F, {
                        forceLevel: 1,
                        children: (0, i.jsxs)("div", {
                            className: s()(f.outerContainer, { [f.fullScreenOnMobile]: h }),
                            children: [
                                N,
                                (0, i.jsx)(l.animated.div, {
                                    "data-mana-component": "modal",
                                    className: s()(f.container, f[`size-${a}`], f[`padding-size-${A}`], {
                                        [f.maxHeightViewport]: "viewport" === T,
                                        [f.exiting]: t === E.i.EXITING || t === E.i.EXITED,
                                    }),
                                    style: y,
                                    children: (0, i.jsx)(c.Ar, {
                                        className: f.scroller,
                                        style: E.p,
                                        scrollbarGutter: !1,
                                        dir: null,
                                        children: C,
                                    }),
                                }),
                            ],
                        }),
                    }),
                }),
            });
        },
    },
);
