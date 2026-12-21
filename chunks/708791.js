var n = a(477900),
    l = a(582128),
    r = a(643909),
    i = a(503698),
    s = a.n(i),
    o = a(164636),
    u = a(858899),
    c = a(834730),
    d = a(391048),
    h = a(627784),
    m = a(793574),
    C = a(669815),
    p = a(708146),
    E = a(942340),
    A = a(626584),
    f = a(97352),
    _ = a(67480),
    y = a(949192),
    g = a(927578),
    P = a(580630),
    T = a(558740),
    S = a(120700),
    I = a(822764),
    x = a(56763),
    M = a(682689),
    R = a(783327),
    v = a(705822),
    N = a(652215),
    L = a(682901),
    k = a(818348),
    O = a(549652),
    j = a(146587),
    w = a(969933);
let U = new A.A("StripeExpressCheckout.tsx"),
    b = { [L.WT.DAY]: "day", [L.WT.MONTH]: "month", [L.WT.YEAR]: "year" };
function H(e) {
    let { type: t, makePurchase: a, isSubmitting: i, setIsSubmitting: c, className: E } = e,
        A = (0, r.useElements)(),
        P = (0, R.S)(),
        N = l.useRef(t),
        L = l.useRef(null),
        [H, D] = l.useState(null),
        G = l.useRef(null),
        F = l.useRef(null),
        {
            checkoutInvoicePreview: B,
            checkoutPaymentSources: K,
            expressCheckoutLoading: Z,
            setExpressCheckoutStatus: Y,
            markExpressCheckoutReady: W,
            shouldMountExpressCheckoutElement: V,
            setPurchaseError: z,
            contextMetadata: X,
            unifiedCheckoutFlow: J,
        } = (0, M.t4)((e) => {
            let t = e.getExpressCheckoutVisibilityState();
            return {
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                checkoutPaymentSources: e.get("checkoutPaymentSources"),
                expressCheckoutLoading: t.isLoading,
                setExpressCheckoutStatus: e.setExpressCheckoutStatus,
                markExpressCheckoutReady: e.markExpressCheckoutReady,
                shouldMountExpressCheckoutElement: t.shouldMountExpressCheckoutElement,
                setPurchaseError: e.setPurchaseError,
                contextMetadata: e.contextMetadata,
                unifiedCheckoutFlow: e.unifiedCheckoutFlow,
            };
        }),
        q = X.loadId,
        Q = l.useCallback(
            (e) => {
                let { availablePaymentMethods: a } = e,
                    n = null != a && Object.values(a).some(Boolean);
                ((0, I.FY)(
                    { loadId: q, checkoutFlow: J, expressCheckoutType: t, availablePaymentMethods: a },
                    m.A.EXPRESS_CHECKOUT,
                ),
                    W(n));
            },
            [W, q, J, t],
        ),
        $ = l.useCallback(
            (e) => {
                let { error: t } = e;
                U.error("ExpressCheckoutElement failed to load: ", t);
                let a = (0, I.PD)(
                    {
                        loadId: q,
                        checkoutFlow: J,
                        error: t,
                        errorMessage: t.message ?? "Express Checkout Element failed to load",
                    },
                    m.A.EXPRESS_CHECKOUT,
                );
                (p.r.report({ site: "express_checkout_load", extra: a }, t), Y(v.i.UNAVAILABLE));
            },
            [q, J, Y],
        ),
        ee = null != P && null != A && null != B && V;
    l.useEffect(() => {
        if (ee) return () => Y(v.i.INITIALIZING);
    }, [ee, Y]);
    let et = l.useCallback(
            (e) => {
                (c(e), Y(e ? v.i.SUBMITTING : v.i.READY));
            },
            [c, Y],
        ),
        ea = l.useCallback(() => {
            (D(null), (G.current = null), et(!1));
        }, [et]),
        en = l.useCallback(
            async (e) => {
                try {
                    (null != a && (await a(e)), et(!1));
                } catch (e) {
                    et(!1);
                }
            },
            [a, et],
        ),
        el = l.useCallback(() => {
            let e = N.current;
            if (null == H || null == K || null == B) return;
            let t = K.find((e) => e.id === H.id);
            if (null != t) {
                if (G.current === H.id) return;
                G.current = H.id;
                let a = null != t.relocationCountry,
                    n = B.getAmountDue(),
                    l = F.current !== n,
                    { autoPurchaseSkipReason: r, shouldSkipAutoPurchase: i } = (function (e) {
                        let { willRelocateStoreCountry: t, isVaultOnlyMode: a, amountHasChanged: n } = e;
                        return a
                            ? { autoPurchaseSkipReason: "vault_only", shouldSkipAutoPurchase: !0 }
                            : t
                              ? { autoPurchaseSkipReason: "store_relocation", shouldSkipAutoPurchase: !0 }
                              : n
                                ? { autoPurchaseSkipReason: "amount_changed", shouldSkipAutoPurchase: !0 }
                                : { shouldSkipAutoPurchase: !1, autoPurchaseSkipReason: null };
                    })({ willRelocateStoreCountry: a, amountHasChanged: l, isVaultOnlyMode: "vault_only" === e }),
                    s = { loadId: q, checkoutFlow: J, expressCheckoutType: e, expressPaymentType: L.current };
                (l &&
                    (0, I.ik)(
                        { ...s, displayedAmount: F.current, updatedAmount: n, currency: B.currency },
                        m.A.EXPRESS_CHECKOUT,
                    ),
                    (0, I.Y2)({ ...s, paymentSource: H, autoPurchaseSkipReason: r }, m.A.EXPRESS_CHECKOUT),
                    i
                        ? ((0, u.P0)({
                              text: l ? j.intl.string(O.default.cxwOJN) : j.intl.string(O.default["302Ck/"]),
                              variant: "success",
                          }),
                          et(!1))
                        : en(H));
            }
        }, [H, K, B, en, et, q, J]),
        er = l.useCallback(
            async (e, t) => {
                let { stripe: a, elements: n, currentAmountDue: l } = t;
                function r(t) {
                    let a = t instanceof h.Ey || (0, y.Lt)(t) ? t : void 0,
                        n = (function (e) {
                            if (null == e) return j.intl.string(O.default["6zCzw1"]);
                            let t = e.message;
                            return null != t && "" !== t ? t : j.intl.string(O.default["6zCzw1"]);
                        })(a),
                        l = a instanceof h.Ey ? a : null,
                        r = (0, I.c)(
                            {
                                loadId: q,
                                paymentSourceType: k.he.CARD,
                                error: a,
                                errorMessage: n,
                                expressPaymentType: e.expressPaymentType,
                            },
                            m.A.EXPRESS_CHECKOUT,
                        ),
                        i = {};
                    (null != e.expressPaymentType && (i.express_payment_type = e.expressPaymentType),
                        null != e.billingDetails && (i.country = e.billingDetails.address.country),
                        p.r.report(
                            { site: "express_checkout_vault", isStripeWallet: !0, tags: i, extra: { ...r, ...i } },
                            t,
                        ),
                        ea(),
                        z(l ?? new h.Ey(n)),
                        e.paymentFailed({ reason: "invalid_payment_data", message: n }));
                }
                try {
                    (et(!0), z(null), (0, d.ET)(), (F.current = l));
                    let { error: t } = await n.submit();
                    if (null != t) {
                        (U.error("elements.submit failed: ", t), r(t));
                        return;
                    }
                    let { paymentMethod: i, error: s } = await a.createPaymentMethod({ elements: n });
                    if (null == i) {
                        (U.error("createPaymentMethod failed to return payment method: ", {
                            paymentMethod: i,
                            error: s,
                        }),
                            r(s));
                        return;
                    }
                    let { billingAddressInfo: o } = (0, T.uK)(i),
                        u = i.id,
                        c = await (0, C.IC)({ stripePaymentMethodId: u, billingAddress: o });
                    ((0, I.lO)(
                        { loadId: q, paymentSource: c, expressPaymentType: e.expressPaymentType },
                        m.A.EXPRESS_CHECKOUT,
                    ),
                        D(c));
                } catch (e) {
                    (U.error("handleExpressCheckoutConfirm failed: ", e), r(e));
                }
            },
            [et, D, ea, z, q],
        ),
        ei = (function (e) {
            let {
                    checkoutInvoicePreview: t,
                    renewalInvoicePreview: a,
                    selectedSkuId: n,
                    unifiedCheckoutFlow: r,
                } = (0, M.t4)((e) => ({
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    renewalInvoicePreview: e.renewalInvoicePreview,
                    selectedSkuId: e.selectedSkuId,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                })),
                i = (0, o.bG)(
                    [_.A],
                    () => {
                        let e = null != n ? _.A.get(n) : null;
                        return null != e ? e.name : null;
                    },
                    [n],
                );
            return l.useMemo(() => {
                if (null == t) return null;
                if ("vault_only" === e) return { lineItems: [], applePay: void 0 };
                let { subtotal: n, tax: l, total: s, taxInclusive: o } = t,
                    u = o ? s - l : n,
                    c = t.getWalletAmount(),
                    d = t.getAmountDue(),
                    h = t.hasGiftCardBalanceApplied ? [{ name: j.intl.string(O.default.bdF0KJ), amount: -c }] : [],
                    m = l > 0 ? [{ name: j.intl.string(j.t.jiRvC7), amount: l }] : [];
                function C(e) {
                    return d > 0 ? [{ name: e, amount: u }, ...h, ...m] : [];
                }
                if (r === S.C.PREMIUM_CHECKOUT || r === S.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT) {
                    let e = (function (e) {
                        let t = e.invoiceItems.find((e) => null != e.subscriptionPlanId);
                        if (null == t) return null;
                        let a = f.A.get(t.subscriptionPlanId);
                        if (null == a) return null;
                        let n = b[a.interval],
                            l = a.intervalCount;
                        return {
                            planDisplayName: (0, g.Mn)(a.id),
                            recurringPaymentIntervalUnit: n,
                            recurringPaymentIntervalCount: l,
                        };
                    })(t);
                    if (null == e) return null;
                    let { planDisplayName: n, recurringPaymentIntervalUnit: l, recurringPaymentIntervalCount: r } = e,
                        i = null != a ? a.total : s;
                    return {
                        lineItems: C(n),
                        applePay: {
                            recurringPaymentRequest: {
                                paymentDescription: n,
                                managementURL: `${location.protocol}${window.GLOBAL_ENV.WEBAPP_ENDPOINT}`,
                                regularBilling: {
                                    amount: i,
                                    label: n,
                                    recurringPaymentIntervalUnit: l,
                                    recurringPaymentIntervalCount: r,
                                },
                            },
                        },
                    };
                }
                return { lineItems: null != i ? C(i) : [] };
            }, [t, a, i, e, r]);
        })(t),
        es = l.useCallback(
            (e) => {
                ((N.current = t),
                    (L.current = e.expressPaymentType),
                    (0, I.dE)(
                        {
                            loadId: q,
                            checkoutFlow: J,
                            expressCheckoutType: t,
                            expressPaymentType: e.expressPaymentType,
                        },
                        m.A.EXPRESS_CHECKOUT,
                    ),
                    e.resolve(ei ?? void 0));
            },
            [t, ei, q, J],
        ),
        eo = l.useCallback(() => {
            ((0, I.dJ)(
                { loadId: q, checkoutFlow: J, expressCheckoutType: N.current, expressPaymentType: L.current },
                m.A.EXPRESS_CHECKOUT,
            ),
                ea());
        }, [ea, q, J]);
    l.useEffect(() => {
        null != H && el();
    }, [H, el]);
    let eu = l.useMemo(() => {
        if (null == B || null == ei) return {};
        let { lineItems: e, applePay: t } = ei;
        return {
            paymentMethodOrder: ["applePay", "googlePay", "card"],
            billingAddressRequired: !0,
            layout: { overflow: "never" },
            buttonHeight: 40,
            buttonType: { googlePay: "plain", applePay: "plain" },
            lineItems: e,
            applePay: t,
        };
    }, [B, ei]);
    if (null == P || null == A || null == B || !ee) return null;
    let ec = i || Z;
    return (0, n.jsxs)("div", {
        className: s()(w.Pr, E),
        children: [
            ec && (0, n.jsx)(x.I, {}),
            (0, n.jsx)("div", {
                className: s()({ [w.lX]: ec }),
                children: (0, n.jsx)(r.ExpressCheckoutElement, {
                    onLoadError: $,
                    onReady: Q,
                    onClick: es,
                    onConfirm: (e) => er(e, { stripe: P, elements: A, currentAmountDue: B.getAmountDue() }),
                    onCancel: eo,
                    options: eu,
                }),
            }),
        ],
    });
}
function D() {
    return (0, n.jsxs)("div", {
        className: w.ps,
        children: [
            (0, n.jsx)("span", { className: w.ao, "aria-hidden": "true" }),
            (0, n.jsx)(c.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: j.intl.string(O.default.N4EAHm),
            }),
            (0, n.jsx)("span", { className: w.ao, "aria-hidden": "true" }),
        ],
    });
}
a.d(
    t,
    {},
    {
        E1: function (e) {
            let t = (0, R.S)(),
                { elementsAppearance: a } = (0, E.E)(),
                i = (0, T.PU)(),
                { checkoutInvoicePreview: s, isPurchaseDisabled: o } = (0, M.t4)((e) => ({
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    isPurchaseDisabled: e.getIsPurchaseDisabled(),
                })),
                u = e.disablePurchase || o,
                { expressCheckoutType: c, makePurchase: d } = l.useMemo(
                    () => ({ expressCheckoutType: u ? "vault_only" : e.type, makePurchase: e.makePurchase ?? N.tEg }),
                    [e.makePurchase, e.type, u],
                ),
                h = l.useMemo(() => {
                    if (null == s) return null;
                    let e = s.getAmountDue();
                    return {
                        paymentMethodCreation: "manual",
                        ...("vault_only" === c || e <= 0 ? { mode: "setup" } : { mode: "payment", amount: e }),
                        currency: String(s.currency).toLowerCase(),
                        locale: i,
                        appearance: { ...a, variables: { ...a.variables, borderRadius: "8px" } },
                    };
                }, [s, a, c, i]);
            return null == t || null == h
                ? null
                : (0, n.jsx)(r.Elements, {
                      stripe: t,
                      options: h,
                      children: (0, n.jsx)(H, { ...e, type: c, makePurchase: d, disablePurchase: u }),
                  });
        },
        Zr: function (e) {
            let { stripeExpressCheckoutComponent: t, fallbackComponent: a, showDividerBelow: l = !1 } = e,
                { shouldExpressCheckoutBeVisible: r } = (0, M.t4)((e) => ({
                    shouldExpressCheckoutBeVisible:
                        e.getExpressCheckoutVisibilityState().shouldExpressCheckoutBeVisible,
                }));
            return (0, n.jsxs)(n.Fragment, {
                children: [
                    (0, n.jsxs)("div", {
                        className: s()(w.n2, { [w.lX]: !r }),
                        children: [t, l ? (0, n.jsx)(D, {}) : null],
                    }),
                    !r && a,
                ],
            });
        },
        rI: function () {
            let e = (0, M.t4)((e) => e.checkoutInvoicePreview),
                t = l.useMemo(
                    () =>
                        null != e && e.hasGiftCardBalanceApplied
                            ? j.intl.format(O.default.BMVyQO, { amount: (0, P.$g)(e.getAmountDue(), e.currency) })
                            : j.intl.string(O.default.gVM8va),
                    [e],
                );
            return (0, n.jsx)(c.E, { variant: "body-sm/normal", color: "text-muted", className: w.OJ, children: t });
        },
    },
);
