var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    s = n(333007),
    u = n(855986),
    c = n(430993),
    o = n(430690),
    d = n(71804),
    p = n(883645),
    h = n(601194),
    f = n(125423),
    m = n(573359),
    C = n(166532),
    _ = n(819252);
n.d(
    t,
    {},
    {
        Ay: function (e) {
            let {
                    header: t,
                    disableDefaultSlideTransformStyling: n,
                    stepProps: i,
                } = (function (e) {
                    let { header: t, disableDefaultSlideTransformStyling: n, ...l } = e;
                    return { header: t, disableDefaultSlideTransformStyling: n, stepProps: l };
                })(e),
                { step: s, stepConfigs: y } = (0, p.Ay)(),
                { setBodyNode: E, setFooterNode: g, setModalOverlayNode: S } = (0, h.Gm)(),
                I = (0, u.bG)([m.A], () => m.A.isDisplayingWowMomentConfirmation),
                { setReadySlideId: A, unifiedCheckoutFlow: P } = (0, f.t4)((e) => ({
                    setReadySlideId: e.setReadySlideId,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                })),
                x = y.find((e) => e.key === s);
            if (
                (r.useEffect(() => {
                    S(null);
                }, [s, S]),
                null == x)
            )
                throw new d.v({
                    message: "Unknown step for current payment flow (PaymentModalStep)",
                    extraSentryInformation: { stepConfig: x, step: s, unifiedCheckoutFlow: P, stepConfigs: y },
                });
            let v = x?.options?.hideSlider ?? !1,
                R = x?.options?.hideDefaultModalBody ?? !1,
                T = x?.options?.sliderBodyClassName,
                M = s === C.pn.REVIEW,
                b = r.useCallback(
                    (e, t) => {
                        t === s && E(e);
                    },
                    [s, E],
                );
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (x?.options?.renderHeader ?? !0) ? t : null,
                    x.renderStep(i),
                    null == s || v
                        ? null
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  R
                                      ? null
                                      : (0, l.jsx)(c.c, {
                                            children: (0, l.jsx)(o.t, {
                                                shouldUseMediaQueriesForSizing: !0,
                                                activeSlide: s,
                                                centered: !1,
                                                onSlideReady: (e) => A(e),
                                                width: "100%",
                                                disableDefaultTransformStyling: M || n,
                                                overflow: I ? "visible" : void 0,
                                                children: y
                                                    .filter((e) => null != e.key)
                                                    .map((e) =>
                                                        (0, l.jsx)(
                                                            o.q,
                                                            {
                                                                id: e.key,
                                                                children: (0, l.jsx)("form", {
                                                                    className: a()(_.OO, { [_.Wq]: M }, T),
                                                                    ref: (t) => b(t, e.key),
                                                                    onSubmit: (e) => e.preventDefault(),
                                                                }),
                                                            },
                                                            e.key,
                                                        ),
                                                    ),
                                            }),
                                        }),
                                  (0, l.jsx)("div", { ref: (e) => g(e) }),
                                  (0, l.jsx)("div", {
                                      ref: (e) => {
                                          S(e);
                                      },
                                  }),
                              ],
                          }),
                ],
            });
        },
        UX: function (e) {
            let { children: t } = e,
                { footerNode: n } = (0, h.Gm)();
            return null == n ? null : s.createPortal(t, n);
        },
        dZ: function (e) {
            let { children: t } = e,
                { bodyNode: n } = (0, h.Gm)();
            return null == n ? null : s.createPortal(t, n);
        },
    },
);
