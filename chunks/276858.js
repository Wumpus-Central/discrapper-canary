var l = n(477900),
    i = n(582128),
    r = n(643909),
    a = n(503698),
    s = n.n(a),
    o = n(683071),
    u = n(289873),
    c = n(73153),
    d = n(380034),
    m = n(942340),
    p = n(550238),
    h = n(648335),
    C = n(211528),
    f = n(682689),
    E = n(783327),
    g = n(856383),
    S = n(240248),
    I = n(166532),
    y = n(676230),
    A = n(818348),
    v = n(146587),
    P = n(400400);
let x = [I.pn.PAYMENT_ELEMENT],
    _ = [
        I.pn.PAYPAL_INFORMATION,
        I.pn.VENMO_INFORMATION,
        I.pn.CASH_APP_INFORMATION,
        I.pn.EPS_INFORMATION,
        I.pn.PRZELEWY24_INFORMATION,
    ],
    T = new Set([I.pn.PAYMENT_ELEMENT, ..._]);
function b(e) {
    let {
            step: t,
            billingAddressInfo: n,
            customPaymentMethodIdsToSourceTypes: a,
            stripePaymentElementProps: u,
            stripeAddressElementProps: c,
            stripeElementsRef: d,
            paymentElementSelectedType: m,
            paymentMethodOrder: h,
            addressElementKey: f,
            analyticsContext: E,
            paymentElementFooter: g,
            layout: S,
        } = e,
        T = (0, r.useElements)();
    i.useEffect(() => {
        d.current = T;
    }, [T, d]);
    let {
            shouldShowPaymentElement: b,
            shouldShowAddressElement: N,
            excludeBodySpacing: j,
        } = i.useMemo(
            () => ({
                shouldShowPaymentElement: x.includes(t),
                shouldShowAddressElement: t === I.pn.ADDRESS,
                excludeBodySpacing: _.includes(t),
            }),
            [t],
        ),
        R = i.useMemo(() => {
            if (null == m) return !1;
            if ((0, y.i)(m)) {
                let { renderAddressElementInStandaloneMode: e } = y.F[m];
                return e ?? !1;
            }
        }, [m]);
    return (0, l.jsxs)("div", {
        className: s()(P.kL, { [P.rf]: !j }),
        children: [
            (0, l.jsxs)("div", {
                className: s()(b ? P.RK : [P.R, P.$u], {
                    [P.df]: null == m,
                    [P._m]: m === A.he.CARD,
                    [P.JD]: m === A.he.PAYPAL,
                }),
                children: [
                    (0, l.jsx)(C.Wf, {
                        ...u,
                        paymentMethodOrder: h,
                        customPaymentMethodIdsToSourceTypes: a,
                        step: t,
                        layout: S,
                        analyticsContext: E,
                    }),
                    b && g,
                ],
            }),
            (0, l.jsxs)("div", {
                className: s()(P.K_, N ? P.RK : [P.R, P.vg]),
                children: [
                    (0, l.jsx)(C.KS, { ...c, internalKey: f, renderAsStandaloneElement: R, billingAddressInfo: n }),
                    N && (0, p.Ro)(n)
                        ? (0, l.jsx)("div", {
                              className: P.J4,
                              children: (0, l.jsx)(o.w, {
                                  type: "info",
                                  message: v.intl.string(v.t.LRlhb1),
                                  role: "status",
                              }),
                          })
                        : null,
                ],
            }),
        ],
    });
}
function N() {
    return (0, l.jsx)("div", {
        className: s()(P.kL, P.rf, P.g4),
        children: (0, l.jsx)(u.y, { type: u.y.Type.PULSING_ELLIPSIS }),
    });
}
let j = ["applePay", "googlePay", "link"];
n.d(
    t,
    {},
    {
        Ky: _,
        _i: function (e) {
            let { onSetupError: t, ...n } = e,
                { layout: i, compact: a } = (0, d.EH)(),
                {
                    elementsOptions: s,
                    isLoading: o,
                    setupError: u,
                    customPaymentMethodIdsToSourceTypes: c,
                    paymentMethodOrder: p,
                } = (0, m.p)({ onSetupError: t, elementsAppearanceOptions: { compact: a } }),
                h = (0, E.S)();
            return o || null != u || null == h
                ? (0, l.jsx)(N, {})
                : (0, l.jsx)(r.Elements, {
                      stripe: h,
                      options: s,
                      children: (0, l.jsx)(b, {
                          ...n,
                          customPaymentMethodIdsToSourceTypes: c,
                          paymentMethodOrder: p,
                          layout: i,
                      }),
                  });
        },
        eR: N,
        wD: function (e) {
            let {
                    step: t,
                    handleStepChange: n,
                    logger: l,
                    onBillingAddressChange: a,
                    shouldLogOnChangeEvents: s,
                    continueSessionToInitialStep: o,
                } = e,
                u = i.useRef(null),
                d = i.useRef(null),
                [m, E] = i.useState(!1),
                [y, v] = i.useState(!1),
                P = o === I.pn.CREDIT_CARD_INFORMATION || o === I.pn.PAYMENT_ELEMENT,
                [x, _] = i.useState(P ? A.he.CARD : null),
                [b, N] = i.useState(!1),
                [R, O] = i.useState(void 0),
                L = (function (e) {
                    let { step: t, paymentElementSelectedType: n } = e;
                    return T.has(t) || (t === I.pn.ADDRESS && null != n);
                })({ step: t, paymentElementSelectedType: x }),
                M = i.useCallback(() => {
                    O(Date.now().toString());
                }, []);
            i.useEffect(() => {
                t === I.pn.PAYMENT_ELEMENT && (d.current = null);
            }, [t]);
            let k = (0, f.t4)((e) => e.linkWalletEnabled),
                w = i.useMemo(() => (k ? j : j.filter((e) => "link" !== e)), [k]),
                D = i.useMemo(
                    () => ({
                        onChange: (e, t) => {
                            (s && null != l && l.log("PaymentElements onChange event:", e), E(e.complete), _(t));
                        },
                        onReady: () => {
                            v(!0);
                        },
                        wallets: w,
                    }),
                    [l, s, w],
                ),
                U = i.useMemo(
                    () => ({
                        addressElementOnChangeFired: b,
                        onChange: (e) => {
                            let {
                                    complete: t,
                                    value: { address: n, name: i },
                                    ...r
                                } = e,
                                o = r.isNewAddress,
                                u = (0, C.ZB)(n);
                            (s &&
                                null != l &&
                                l.log("AddressElement onChange event:", {
                                    stripeComplete: t,
                                    stripeIsNewAddress: o,
                                    address: n,
                                    name: i,
                                    addressElementOnChangeFired: b,
                                    isAddressSubstantial: u,
                                }),
                                N(!0));
                            let c = {
                                    name: i,
                                    country: n.country,
                                    city: n.city,
                                    line1: n.line1,
                                    line2: n.line2 ?? "",
                                    state: n.state,
                                    postalCode: n.postal_code,
                                },
                                d = (0, p.Qd)(c),
                                m = (0, p.Ro)(c),
                                h = t && !d,
                                f = p.Zk.has(n.country) && m;
                            (!h ||
                                f ||
                                p.im.has(n.country) ||
                                g.A.captureMessage(
                                    m
                                        ? "(Postal Code) AddressElement validity mismatch: Stripe complete but the postal code our API requires is empty"
                                        : "Unexpected AddressElement validity mismatch: Stripe complete but address was computed invalid",
                                    {
                                        tags: {
                                            app_context: "billing",
                                            billing_context: "payment_element",
                                            country: n.country,
                                            only_postal_code_missing: m.toString(),
                                        },
                                        fingerprint: m ? ["address_element_postal_code_missing"] : void 0,
                                        extra: {
                                            isValidComputed: d,
                                            stripeIsNewAddress: o,
                                            stripeComplete: t,
                                            country: n.country,
                                            emptyFields: Object.entries(c)
                                                .filter((e) => {
                                                    let [, t] = e;
                                                    return (0, S.uJ)(t);
                                                })
                                                .map((e) => {
                                                    let [t] = e;
                                                    return t;
                                                }),
                                        },
                                    },
                                ),
                                a(c, d && t, t));
                        },
                    }),
                    [a, s, l, b, N],
                ),
                G = i.useCallback(() => {
                    let e;
                    (a({ name: "", country: "", city: "", line1: "", line2: "", state: "", postalCode: "" }, !1, !1),
                        null !=
                            (e = (function (e) {
                                if (null == e) return;
                                let t = e.getElement(r.AddressElement);
                                if (null != t) return t;
                            })(u.current)) && e.clear());
                }, [u, a]),
                F = i.useCallback(
                    function (e) {
                        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                        (void 0 !== e && _(e), n(I.pn.PAYMENT_ELEMENT, t), N(!1), null != x && (0, h.R8)(x) && G());
                    },
                    [n, G, x],
                );
            i.useEffect(() => {
                function e() {
                    F(void 0);
                }
                return (
                    c.h.subscribe("BRAINTREE_TOKENIZE_PAYPAL_FAIL_WINDOW_CLOSED", e),
                    () => {
                        c.h.unsubscribe("BRAINTREE_TOKENIZE_PAYPAL_FAIL_WINDOW_CLOSED", e);
                    }
                );
            }, [F]);
            let B = i.useCallback(() => {
                _(null);
            }, []);
            return {
                shouldRenderPaymentElement: L,
                stripePaymentElementProps: D,
                stripeAddressElementProps: U,
                stripeElementsRef: u,
                lastConfirmedSetupIntentRef: d,
                paymentElementReady: m,
                paymentElementLoaded: y,
                paymentElementSelectedType: x,
                setPaymentElementSelectedType: _,
                returnToPaymentElementStep: F,
                onBackFromPaymentElement: B,
                addressElementKey: R,
                remountAddressElement: M,
                clearAddressElement: G,
            };
        },
    },
);
