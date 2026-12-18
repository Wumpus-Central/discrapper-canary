var l = a(477900),
    n = a(582128),
    r = a(643909),
    i = a(503698),
    s = a.n(i),
    o = a(164636),
    u = a(858899),
    c = a(834730),
    h = a(391048),
    d = a(627784),
    p = a(793574),
    m = a(669815),
    C = a(708146),
    A = a(942340),
    E = a(626584),
    y = a(97352),
    f = a(67480),
    g = a(949192),
    P = a(927578),
    _ = a(580630),
    T = a(558740),
    S = a(120700),
    x = a(822764),
    M = a(56763),
    I = a(682689),
    v = a(783327),
    R = a(705822),
    k = a(652215),
    N = a(682901),
    O = a(818348),
    L = a(998058),
    j = a(146587),
    b = a(969933);
let w = new E.A("StripeExpressCheckout.tsx"),
    H = { [N.WT.DAY]: "day", [N.WT.MONTH]: "month", [N.WT.YEAR]: "year" };
function U(e) {
    let { type: t, makePurchase: a, isSubmitting: i, setIsSubmitting: c, className: A } = e,
        E = (0, r.useElements)(),
        _ = (0, v.S)(),
        k = n.useRef(t),
        N = n.useRef(null),
        [U, D] = n.useState(null),
        G = n.useRef(null),
        F = n.useRef(null),
        {
            checkoutInvoicePreview: Z,
            checkoutPaymentSources: B,
            expressCheckoutLoading: K,
            setExpressCheckoutStatus: Y,
            markExpressCheckoutReady: W,
            shouldMountExpressCheckoutElement: V,
            setPurchaseError: z,
            contextMetadata: X,
            unifiedCheckoutFlow: J,
        } = (0, I.t4)((e) => {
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
        $ = n.useCallback(
            (e) => {
                let { availablePaymentMethods: a } = e,
                    l = null != a && Object.values(a).some(Boolean);
                ((0, x.FY)(
                    { loadId: q, checkoutFlow: J, expressCheckoutType: t, availablePaymentMethods: a },
                    p.A.EXPRESS_CHECKOUT,
                ),
                    W(l));
            },
            [W, q, J, t],
        ),
        Q = n.useCallback(
            (e) => {
                let { error: t } = e;
                w.error("ExpressCheckoutElement failed to load: ", t);
                let a = (0, x.PD)(
                    {
                        loadId: q,
                        checkoutFlow: J,
                        error: t,
                        errorMessage: t.message ?? "Express Checkout Element failed to load",
                    },
                    p.A.EXPRESS_CHECKOUT,
                );
                (C.r.report({ site: "express_checkout_load", extra: a }, t), Y(R.i.UNAVAILABLE));
            },
            [q, J, Y],
        ),
        ee = null != _ && null != E && null != Z && V;
    n.useEffect(() => {
        if (ee) return () => Y(R.i.INITIALIZING);
    }, [ee, Y]);
    let et = n.useCallback(
            (e) => {
                (c(e), Y(e ? R.i.SUBMITTING : R.i.READY));
            },
            [c, Y],
        ),
        ea = n.useCallback(() => {
            (D(null), (G.current = null), et(!1));
        }, [et]),
        el = n.useCallback(
            async (e) => {
                try {
                    (null != a && (await a(e)), et(!1));
                } catch (e) {
                    et(!1);
                }
            },
            [a, et],
        ),
        en = n.useCallback(() => {
            let e = k.current;
            if (null == U || null == B || null == Z) return;
            let t = B.find((e) => e.id === U.id);
            if (null != t) {
                if (G.current === U.id) return;
                G.current = U.id;
                let a = null != t.relocationCountry,
                    l = Z.getAmountDue(),
                    n = F.current !== l,
                    { autoPurchaseSkipReason: r, shouldSkipAutoPurchase: i } = (function (e) {
                        let { willRelocateStoreCountry: t, isVaultOnlyMode: a, amountHasChanged: l } = e;
                        return a
                            ? { autoPurchaseSkipReason: "vault_only", shouldSkipAutoPurchase: !0 }
                            : t
                              ? { autoPurchaseSkipReason: "store_relocation", shouldSkipAutoPurchase: !0 }
                              : l
                                ? { autoPurchaseSkipReason: "amount_changed", shouldSkipAutoPurchase: !0 }
                                : { shouldSkipAutoPurchase: !1, autoPurchaseSkipReason: null };
                    })({ willRelocateStoreCountry: a, amountHasChanged: n, isVaultOnlyMode: "vault_only" === e }),
                    s = { loadId: q, checkoutFlow: J, expressCheckoutType: e, expressPaymentType: N.current };
                (n &&
                    (0, x.ik)(
                        { ...s, displayedAmount: F.current, updatedAmount: l, currency: Z.currency },
                        p.A.EXPRESS_CHECKOUT,
                    ),
                    (0, x.Y2)({ ...s, paymentSource: U, autoPurchaseSkipReason: r }, p.A.EXPRESS_CHECKOUT),
                    i
                        ? ((0, u.P0)({
                              text: n ? j.intl.string(L.default.cxwOJN) : j.intl.string(L.default["302Ck/"]),
                              variant: "success",
                          }),
                          et(!1))
                        : el(U));
            }
        }, [U, B, Z, el, et, q, J]),
        er = n.useCallback(
            async (e, t) => {
                let { stripe: a, elements: l, currentAmountDue: n } = t;
                function r(t) {
                    let a = t instanceof d.Ey || (0, g.Lt)(t) ? t : void 0,
                        l = (function (e) {
                            if (null == e) return j.intl.string(L.default["6zCzw1"]);
                            let t = e.message;
                            return null != t && "" !== t ? t : j.intl.string(L.default["6zCzw1"]);
                        })(a),
                        n = a instanceof d.Ey ? a : null,
                        r = (0, x.c)(
                            {
                                loadId: q,
                                paymentSourceType: O.he.CARD,
                                error: a,
                                errorMessage: l,
                                expressPaymentType: e.expressPaymentType,
                            },
                            p.A.EXPRESS_CHECKOUT,
                        ),
                        i = {};
                    (null != e.expressPaymentType && (i.express_payment_type = e.expressPaymentType),
                        null != e.billingDetails && (i.country = e.billingDetails.address.country),
                        C.r.report(
                            { site: "express_checkout_vault", isStripeWallet: !0, tags: i, extra: { ...r, ...i } },
                            t,
                        ),
                        ea(),
                        z(n ?? new d.Ey(l)),
                        e.paymentFailed({ reason: "invalid_payment_data", message: l }));
                }
                try {
                    (et(!0), z(null), (0, h.ET)(), (F.current = n));
                    let { error: t } = await l.submit();
                    if (null != t) {
                        (w.error("elements.submit failed: ", t), r(t));
                        return;
                    }
                    let { paymentMethod: i, error: s } = await a.createPaymentMethod({ elements: l });
                    if (null == i) {
                        (w.error("createPaymentMethod failed to return payment method: ", {
                            paymentMethod: i,
                            error: s,
                        }),
                            r(s));
                        return;
                    }
                    let { billingAddressInfo: o } = (0, T.uK)(i),
                        u = i.id,
                        c = await (0, m.IC)({ stripePaymentMethodId: u, billingAddress: o });
                    ((0, x.lO)(
                        { loadId: q, paymentSource: c, expressPaymentType: e.expressPaymentType },
                        p.A.EXPRESS_CHECKOUT,
                    ),
                        D(c));
                } catch (e) {
                    (w.error("handleExpressCheckoutConfirm failed: ", e), r(e));
                }
            },
            [et, D, ea, z, q],
        ),
        ei = (function (e) {
            let {
                    checkoutInvoicePreview: t,
                    renewalInvoicePreview: a,
                    selectedSkuId: l,
                    unifiedCheckoutFlow: r,
                } = (0, I.t4)((e) => ({
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    renewalInvoicePreview: e.renewalInvoicePreview,
                    selectedSkuId: e.selectedSkuId,
                    unifiedCheckoutFlow: e.unifiedCheckoutFlow,
                })),
                i = (0, o.bG)(
                    [f.A],
                    () => {
                        let e = null != l ? f.A.get(l) : null;
                        return null != e ? e.name : null;
                    },
                    [l],
                );
            return n.useMemo(() => {
                if (null == t) return null;
                if ("vault_only" === e) return { lineItems: [], applePay: void 0 };
                let { subtotal: l, tax: n, total: s, taxInclusive: o } = t,
                    u = o ? s - n : l,
                    c = t.getWalletAmount(),
                    h = t.getAmountDue(),
                    d = t.hasGiftCardBalanceApplied ? [{ name: j.intl.string(L.default.bdF0KJ), amount: -c }] : [],
                    p = n > 0 ? [{ name: j.intl.string(j.t.jiRvC7), amount: n }] : [];
                function m(e) {
                    return h > 0 ? [{ name: e, amount: u }, ...d, ...p] : [];
                }
                if (r === S.C.PREMIUM_CHECKOUT || r === S.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT) {
                    let e = (function (e) {
                        let t = e.invoiceItems.find((e) => null != e.subscriptionPlanId);
                        if (null == t) return null;
                        let a = y.A.get(t.subscriptionPlanId);
                        if (null == a) return null;
                        let l = H[a.interval],
                            n = a.intervalCount;
                        return {
                            planDisplayName: (0, P.Mn)(a.id),
                            recurringPaymentIntervalUnit: l,
                            recurringPaymentIntervalCount: n,
                        };
                    })(t);
                    if (null == e) return null;
                    let { planDisplayName: l, recurringPaymentIntervalUnit: n, recurringPaymentIntervalCount: r } = e,
                        i = null != a ? a.total : s;
                    return {
                        lineItems: m(l),
                        applePay: {
                            recurringPaymentRequest: {
                                paymentDescription: l,
                                managementURL: `${location.protocol}${window.GLOBAL_ENV.WEBAPP_ENDPOINT}`,
                                regularBilling: {
                                    amount: i,
                                    label: l,
                                    recurringPaymentIntervalUnit: n,
                                    recurringPaymentIntervalCount: r,
                                },
                            },
                        },
                    };
                }
                return { lineItems: null != i ? m(i) : [] };
            }, [t, a, i, e, r]);
        })(t),
        es = n.useCallback(
            (e) => {
                ((k.current = t),
                    (N.current = e.expressPaymentType),
                    (0, x.dE)(
                        {
                            loadId: q,
                            checkoutFlow: J,
                            expressCheckoutType: t,
                            expressPaymentType: e.expressPaymentType,
                        },
                        p.A.EXPRESS_CHECKOUT,
                    ),
                    e.resolve(ei ?? void 0));
            },
            [t, ei, q, J],
        ),
        eo = n.useCallback(() => {
            ((0, x.dJ)(
                { loadId: q, checkoutFlow: J, expressCheckoutType: k.current, expressPaymentType: N.current },
                p.A.EXPRESS_CHECKOUT,
            ),
                ea());
        }, [ea, q, J]);
    n.useEffect(() => {
        null != U && en();
    }, [U, en]);
    let eu = n.useMemo(() => {
        if (null == Z || null == ei) return {};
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
    }, [Z, ei]);
    if (null == _ || null == E || null == Z || !ee) return null;
    let ec = i || K;
    return (0, l.jsxs)("div", {
        className: s()(b.Pr, A),
        children: [
            ec && (0, l.jsx)(M.I, {}),
            (0, l.jsx)("div", {
                className: s()({ [b.lX]: ec }),
                children: (0, l.jsx)(r.ExpressCheckoutElement, {
                    onLoadError: Q,
                    onReady: $,
                    onClick: es,
                    onConfirm: (e) => er(e, { stripe: _, elements: E, currentAmountDue: Z.getAmountDue() }),
                    onCancel: eo,
                    options: eu,
                }),
            }),
        ],
    });
}
function D() {
    return (0, l.jsxs)("div", {
        className: b.ps,
        children: [
            (0, l.jsx)("span", { className: b.ao, "aria-hidden": "true" }),
            (0, l.jsx)(c.E, {
                variant: "body-sm/normal",
                color: "text-muted",
                children: j.intl.string(L.default.N4EAHm),
            }),
            (0, l.jsx)("span", { className: b.ao, "aria-hidden": "true" }),
        ],
    });
}
a.d(
    t,
    {},
    {
        E1: function (e) {
            let t = (0, v.S)(),
                { elementsAppearance: a } = (0, A.E)(),
                i = (0, T.PU)(),
                { checkoutInvoicePreview: s, isPurchaseDisabled: o } = (0, I.t4)((e) => ({
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    isPurchaseDisabled: e.getIsPurchaseDisabled(),
                })),
                u = e.disablePurchase || o,
                { expressCheckoutType: c, makePurchase: h } = n.useMemo(
                    () => ({ expressCheckoutType: u ? "vault_only" : e.type, makePurchase: e.makePurchase ?? k.tEg }),
                    [e.makePurchase, e.type, u],
                ),
                d = n.useMemo(() => {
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
            return null == t || null == d
                ? null
                : (0, l.jsx)(r.Elements, {
                      stripe: t,
                      options: d,
                      children: (0, l.jsx)(U, { ...e, type: c, makePurchase: h, disablePurchase: u }),
                  });
        },
        Zr: function (e) {
            let { stripeExpressCheckoutComponent: t, fallbackComponent: a, showDividerBelow: n = !1 } = e,
                { shouldExpressCheckoutBeVisible: r } = (0, I.t4)((e) => ({
                    shouldExpressCheckoutBeVisible:
                        e.getExpressCheckoutVisibilityState().shouldExpressCheckoutBeVisible,
                }));
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsxs)("div", {
                        className: s()(b.n2, { [b.lX]: !r }),
                        children: [t, n ? (0, l.jsx)(D, {}) : null],
                    }),
                    !r && a,
                ],
            });
        },
        rI: function () {
            let e = (0, I.t4)((e) => e.checkoutInvoicePreview),
                t = n.useMemo(
                    () =>
                        null != e && e.hasGiftCardBalanceApplied
                            ? j.intl.format(L.default.BMVyQO, { amount: (0, _.$g)(e.getAmountDue(), e.currency) })
                            : j.intl.string(L.default.gVM8va),
                    [e],
                );
            return (0, l.jsx)(c.E, { variant: "body-sm/normal", color: "text-muted", className: b.OJ, children: t });
        },
    },
);
