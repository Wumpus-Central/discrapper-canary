var l = n(477900),
    r = n(582128),
    i = n(503698),
    a = n.n(i),
    s = n(333007),
    u = n(855986),
    o = n(430993),
    c = n(430690),
    d = n(71804),
    p = n(883645),
    h = n(601194),
    f = n(682689),
    m = n(573359),
    C = n(166532),
    y = n(819252);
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
                { step: s, stepConfigs: E } = (0, p.Ay)(),
                { setBodyNode: _, setFooterNode: g, setModalOverlayNode: S } = (0, h.Gm)(),
                I = (0, u.bG)([m.A], () => m.A.isDisplayingWowMomentConfirmation),
                { setReadySlideId: A, unifiedCheckoutFlow: x } = (0, f.t4)((e) => ({
                    setReadySlideId: e.setReadySlideId,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                })),
                P = E.find((e) => e.key === s);
            if (
                (r.useEffect(() => {
                    S(null);
                }, [s, S]),
                null == P)
            )
                throw new d.v({
                    message: "Unknown step for current payment flow (PaymentModalStep)",
                    extraSentryInformation: { stepConfig: P, step: s, unifiedCheckoutFlow: x, stepConfigs: E },
                });
            let v = P?.options?.hideSlider ?? !1,
                R = P?.options?.hideDefaultModalBody ?? !1,
                T = P?.options?.sliderBodyClassName,
                b = s === C.pn.REVIEW,
                M = r.useCallback(
                    (e, t) => {
                        t === s && _(e);
                    },
                    [s, _],
                );
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (P?.options?.renderHeader ?? !0) ? t : null,
                    P.renderStep(i),
                    null == s || v
                        ? null
                        : (0, l.jsxs)(l.Fragment, {
                              children: [
                                  R
                                      ? null
                                      : (0, l.jsx)(o.c, {
                                            children: (0, l.jsx)(c.t, {
                                                shouldUseMediaQueriesForSizing: !0,
                                                activeSlide: s,
                                                centered: !1,
                                                onSlideReady: (e) => A(e),
                                                width: "100%",
                                                disableDefaultTransformStyling: b || n,
                                                overflow: I ? "visible" : void 0,
                                                children: E.filter((e) => null != e.key).map((e) =>
                                                    (0, l.jsx)(
                                                        c.q,
                                                        {
                                                            id: e.key,
                                                            children: (0, l.jsx)("form", {
                                                                className: a()(y.OO, { [y.Wq]: b }, T),
                                                                ref: (t) => M(t, e.key),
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
