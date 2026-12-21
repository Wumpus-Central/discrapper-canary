n.d(t, { A: () => J });
var l,
    i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    o = n(860841),
    u = n(886767),
    c = n(202475),
    d = n(558620),
    m = n(682689),
    p = n(773444),
    h = n(566980),
    f = n(146587);
n(625079);
var C =
        (((l = {}).SELECT_PAYMENT_METHOD = "SELECT_PAYMENT_METHOD"),
        (l.ADD_NEW_PAYMENT_METHOD = "ADD_NEW_PAYMENT_METHOD"),
        l),
    g = n(809107),
    E = n(216641),
    S = n(615396),
    I = n(536637),
    y = n.n(I),
    A = n(333007),
    v = n(289873),
    P = n(793574),
    x = n(688810),
    _ = n(482419),
    T = n(666646),
    b = n(473617),
    N = n(744615),
    j = n(232423),
    R = n(927578),
    O = n(24659),
    M = n(682901),
    L = n(652215),
    k = n(330446);
function w(e) {
    let { children: t, containerNode: n } = e;
    return null == n ? null : A.createPortal(t, n);
}
function D() {
    return (0, i.jsx)(v.y, { type: v.y.Type.PULSING_ELLIPSIS });
}
function U(e, t) {
    let { noticeCopy: n } = t;
    r.useEffect(() => {
        null != n ? e(n) : e(null);
    }, [e, n]);
}
function G(e) {
    let {
            premiumSubscription: t,
            priceOptions: n,
            preventFetch: l,
            fractionalPremiumInfo: a,
            unifiedSubscriptionDetailsNode: s,
            setOverrideRenewalDate: o,
        } = e,
        u = r.useMemo(
            () => ({
                fetchCheckoutInvoicePreviewRequest: {
                    type: "subscription_checkout_invoice_get_request",
                    params: { subscriptionId: t.id, preventFetch: l, selectedPaymentSourceId: n.paymentSourceId },
                },
                fetchRenewalInvoicePreviewRequest: null,
                shouldAllowNullState: !0,
            }),
            [t.id, l, n.paymentSourceId],
        );
    (0, b.E)(u);
    let { checkoutInvoicePreview: c, checkoutInvoiceError: d } = (0, m.t4)((e) => ({
        checkoutInvoicePreview: e.checkoutInvoicePreview,
        checkoutInvoiceError: e.checkoutInvoiceError,
    }));
    (0, T.T)(c, d);
    let p = (0, R.J$)(n.paymentSourceId);
    if (null != c) {
        let e = t.items.length > 1;
        return (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(O._J, { invoice: c, isPrepaidPaymentSource: p }),
                (0, i.jsx)(w, {
                    containerNode: s.current,
                    children: (0, i.jsx)(O.Hc, {
                        currentInvoice: c,
                        renewalInvoice: c,
                        fractionalPremiumInfo: a,
                        isUpdate: !0,
                        defaultExpanded: e,
                        onComputeRenewalDate: o,
                    }),
                }),
            ],
        });
    }
    return (0, i.jsx)(D, {});
}
function F(e) {
    let {
            premiumSubscription: t,
            newPlan: n,
            planGroup: l,
            priceOptions: a,
            fractionalPremiumInfo: s,
            preventFetch: u,
            unifiedSubscriptionDetailsNode: c,
            setUnifiedPlainNoticeText: d,
            setOverrideRenewalDate: p,
        } = e,
        { analyticsLocations: h } = (0, x.Ay)(),
        f = (0, R.Pg)(t, n.id, 1, new Set(l)),
        {
            proratedInvoicePreview: C,
            renewalInvoicePreview: g,
            primaryInvoiceError: E,
        } = (function (e) {
            let { premiumSubscription: t, newItems: n, priceOptions: l, preventFetch: i, analyticsLocations: a } = e,
                s = r.useMemo(
                    () => ({
                        subscriptionId: t.id,
                        items: n,
                        paymentSourceId: l.paymentSourceId,
                        currency: l.currency,
                        preventFetch: i,
                        analyticsLocations: a,
                        analyticsLocation: P.A.BILLING_SWITCH_PLAN_IMMEDIATE_PRORATED_INVOICE_PREVIEW,
                    }),
                    [t.id, n, l.paymentSourceId, l.currency, i, a],
                ),
                { checkoutInvoicePreviewRequest: o, renewalInvoicePreviewRequest: u } = r.useMemo(
                    () => ({
                        checkoutInvoicePreviewRequest: {
                            type: "subscription_checkout_invoice",
                            params: { ...s, renewal: !1, applyEntitlements: !0 },
                        },
                        renewalInvoicePreviewRequest: {
                            type: "subscription_renewal_invoice",
                            params: { ...s, renewal: !0 },
                        },
                    }),
                    [s],
                );
            (0, b.E)({ fetchCheckoutInvoicePreviewRequest: o, fetchRenewalInvoicePreviewRequest: u });
            let {
                checkoutInvoicePreview: c,
                checkoutInvoiceError: d,
                renewalInvoicePreview: p,
                renewalInvoiceError: h,
            } = (0, m.t4)((e) => ({
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                checkoutInvoiceError: e.checkoutInvoiceError,
                renewalInvoicePreview: e.renewalInvoicePreview,
                renewalInvoiceError: e.renewalInvoiceError,
            }));
            return {
                primaryInvoiceError: r.useMemo(() => d ?? h, [d, h]),
                proratedInvoicePreview: c,
                proratedInvoiceError: d,
                renewalInvoicePreview: p,
                renewalInvoiceError: h,
            };
        })({ premiumSubscription: t, newItems: f, priceOptions: a, preventFetch: u, analyticsLocations: h }),
        S = (0, m.t4)((e) => e.getIsPlanSwitchLoading()),
        { planSwitchNoticeCopy: I, overrideRenewalDate: y } = r.useMemo(() => {
            let e;
            return (null !== s &&
                null !== C &&
                (e = (0, R._e)(C.subscriptionPeriodEnd, s.unactivatedUnits, s.currentEntitlementEndsAt)),
            null != C && null != g)
                ? {
                      overrideRenewalDate: e,
                      planSwitchNoticeCopy: (0, O.DK)({
                          proratedInvoice: C,
                          renewalInvoice: g,
                          overrideRenewalDate: e,
                      }),
                  }
                : { overrideRenewalDate: e, planSwitchNoticeCopy: null };
        }, [C, g, s]);
    if ((U(d, { noticeCopy: I }), null != E)) return null;
    if (null == C || null == g || S) return (0, i.jsx)(D, {});
    let A = (0, R.J$)(a.paymentSourceId);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(_.k, {
                discriminatedInvoicePreview: {
                    type: o.u$.SUBSCRIPTION_SWITCH_PLAN,
                    invoicePreview: C,
                    renewalInvoicePreview: g,
                },
                subscriptionPlan: n,
                isPrepaidPaymentSource: A,
                subscriptionTrial: null,
            }),
            (0, i.jsx)(w, {
                containerNode: c.current,
                children: (0, i.jsx)(O.Hc, {
                    currentInvoice: C,
                    renewalInvoice: g,
                    overrideRenewalDate: y,
                    fractionalPremiumInfo: s,
                    onComputeRenewalDate: p,
                    isUpdate: !0,
                }),
            }),
        ],
    });
}
function B(e) {
    let {
            premiumSubscription: t,
            newPlan: n,
            planGroup: l,
            fractionalPremiumInfo: a,
            priceOptions: s,
            preventFetch: o,
            setUnifiedPlainNoticeText: u,
            setOverrideRenewalDate: c,
            unifiedSubscriptionDetailsNode: d,
        } = e,
        { analyticsLocations: p } = (0, x.Ay)(),
        { renewalInvoicePreview: h, renewalInvoiceError: C } = (0, m.t4)((e) => ({
            renewalInvoicePreview: e.renewalInvoicePreview,
            renewalInvoiceError: e.renewalInvoiceError,
        })),
        g = r.useMemo(
            () => ({
                fetchCheckoutInvoicePreviewRequest: null,
                fetchRenewalInvoicePreviewRequest: {
                    type: "subscription_renewal_invoice",
                    params: {
                        subscriptionId: t.id,
                        items: (0, R.Pg)(t, n.id, 1, new Set(l)),
                        renewal: !0,
                        applyEntitlements: !1,
                        paymentSourceId: s.paymentSourceId,
                        currency: s.currency,
                        preventFetch: o,
                        analyticsLocations: p,
                        analyticsLocation: "billing_switch_plan_renewal_mutation_renewal_invoice_preview",
                    },
                },
                shouldAllowNullState: !0,
            }),
            [t, n.id, l, s.paymentSourceId, s.currency, o, p],
        );
    ((0, b.E)(g), (0, T.F)(h, C));
    let { renewalDate: E, planSwitchNoticeCopy: S } = r.useMemo(() => {
        if (null == h) return { renewalDate: void 0, planSwitchNoticeCopy: null };
        let e = h.subscriptionPeriodStart;
        return (
            a.fractionalState === M.xc.FP_SUB_PAUSED && (e = a.endsAt.toDate()),
            { renewalDate: e, planSwitchNoticeCopy: f.intl.format(f.t["+y0Tjy"], { renewalDate: e }) }
        );
    }, [h, a.fractionalState, a.endsAt]);
    if ((U(u, { noticeCopy: S }), null != C)) return null;
    if (null == h) return (0, i.jsx)(D, {});
    let I = (0, R.J$)(s.paymentSourceId),
        { lineItems: y } = (0, j.Ig)(h, {
            includeTaxLineItem: !0,
            isPrepaidPaymentSource: I,
            excludeDiscountsAndAdjustments: !0,
        });
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(N.Vm, { label: f.intl.string(k.default.eoXh7B), lineItems: y, currency: h.currency }),
            (0, i.jsx)(w, {
                containerNode: d.current,
                children: (0, i.jsx)(O.Hc, {
                    renewalInvoice: h,
                    isUpdate: !0,
                    fractionalPremiumInfo: a,
                    overrideRenewalDate: E,
                    onComputeRenewalDate: c,
                    defaultExpanded: !0,
                }),
            }),
        ],
    });
}
function H(e) {
    let {
            premiumSubscription: t,
            priceOptions: n,
            preventFetch: l,
            fractionalPremiumInfo: a,
            unifiedSubscriptionDetailsNode: s,
            setUnifiedPlainNoticeText: o,
        } = e,
        { analyticsLocations: u } = (0, x.Ay)(),
        c = r.useMemo(
            () => ({
                fetchCheckoutInvoicePreviewRequest: {
                    type: "subscription_checkout_invoice",
                    params: {
                        subscriptionId: t.id,
                        renewal: !0,
                        applyEntitlements: !0,
                        paymentSourceId: n.paymentSourceId,
                        currency: n.currency,
                        preventFetch: l,
                        analyticsLocations: u,
                        analyticsLocation: P.A.BILLING_PAUSED_SUBSCRIPTION_INVOICE_RESUME_PREVIEW,
                    },
                },
                fetchRenewalInvoicePreviewRequest: {
                    type: "subscription_renewal_invoice",
                    params: {
                        subscriptionId: t.id,
                        renewal: !0,
                        paymentSourceId: n.paymentSourceId,
                        currency: n.currency,
                        preventFetch: l,
                        analyticsLocations: u,
                        analyticsLocation: P.A.BILLING_PAUSED_SUBSCRIPTION_INVOICE_RENEWAL_PREVIEW,
                    },
                },
            }),
            [t.id, n.paymentSourceId, n.currency, l, u],
        );
    (0, b.E)(c);
    let {
        resumeInvoicePreview: d,
        renewalInvoicePreview: p,
        primaryInvoiceError: h,
    } = (0, m.t4)((e) => ({
        resumeInvoicePreview: e.checkoutInvoicePreview,
        renewalInvoicePreview: e.renewalInvoicePreview,
        primaryInvoiceError: e.checkoutInvoiceError ?? e.renewalInvoiceError,
    }));
    if ((U(o, { noticeCopy: r.useMemo(() => f.intl.string(f.t.spIYou), []) }), null != h)) return null;
    if (null == d || null == p) return (0, i.jsx)(D, {});
    let C = (0, R.J$)(n.paymentSourceId);
    return (0, i.jsxs)(i.Fragment, {
        children: [
            (0, i.jsx)(O._J, { invoice: d, isPrepaidPaymentSource: C }),
            (0, i.jsx)(w, {
                containerNode: s.current,
                children: (0, i.jsx)(O.Hc, { renewalInvoice: p, isUpdate: !0, fractionalPremiumInfo: a }),
            }),
        ],
    });
}
let W = {
    isFractionalPremiumActive: !1,
    fetched: !0,
    fractionalState: M.xc.NONE,
    startsAt: y()(0),
    endsAt: y()(0),
    currentEntitlementId: "",
    currentEntitlementEndsAt: y()(0),
    unactivatedUnits: [],
};
function V(e, t) {
    return e?.type === L.rzx.PREMIUM ? t : W;
}
n(321073);
var Y = n(69882),
    K = n(480060),
    Z = n(770020),
    q = n(84674),
    z = n(71766);
function $(e) {
    let {
            loading: t,
            disabled: n,
            showFractionalPremiumBanner: l,
            fractionalPremiumInfo: a,
            isPremiumGroupPurchase: s,
            paymentRestrictionBannerType: u,
            invoiceError: c,
            unifiedPlainNoticeText: d,
            invoicePreview: m,
            invoicePreviewComponent: h,
            shouldShowPlanSelectAndPromoBanner: C,
            newPlan: g,
            planId: E,
            priceOptions: S,
            premiumPlanOptions: I,
            subscriptionDetailsContent: y,
            isInvoiceBilledImmediately: A,
            paymentMethodContent: v,
            legalContent: P,
            isInPastDueCheckout: x,
        } = e,
        _ = r.useMemo(() => {
            let e = [];
            return (
                x &&
                    e.push({
                        type: "warning",
                        message: f.intl.string(k.default["yrk+N6"]),
                        role: "none",
                        key: "past-due-restore-notice",
                    }),
                l &&
                    e.push({
                        directContent: (0, i.jsx)(K.l, { fractionalPremiumInfo: a }),
                        key: "fractional-premium-notice",
                    }),
                s && e.push({ type: "info", message: (0, p.Nn)(), role: "none", key: "premium-group-purchase-notice" }),
                null != u &&
                    e.push({
                        type: "warning",
                        message: (function (e) {
                            switch (e) {
                                case "SELECT_PAYMENT_METHOD":
                                    return f.intl.string(f.t.Tdb5qb);
                                case "ADD_NEW_PAYMENT_METHOD":
                                    return f.intl.string(f.t["6d44F5"]);
                            }
                        })(u),
                        role: "status",
                        key: "payment-restriction-banner-notice",
                    }),
                null != c &&
                    e.push({ type: "critical", message: c.message, role: "alert", key: "invoice-error-notice" }),
                e
            );
        }, [x, s, u, c, l, a]),
        { priceOptions: T, planPricesLoading: b } = (0, R.Pr)(S, m, c),
        N = (0, q.i)({ planSkuId: g.skuId }),
        j = r.useMemo(() => (C && null != N ? N : null), [C, N]),
        M = r.useMemo(() => (null != j ? j : null), [j]),
        L = (0, R.J$)(S.paymentSourceId),
        w = null,
        D = null,
        U = x ? null : d;
    return (
        C
            ? (D = (0, i.jsx)(Z.X, {
                  disabled: n,
                  headingSubText: U,
                  planOptions: I,
                  selectedPlanId: E,
                  showPlanStatusSubText: !0,
                  priceOptions: T,
                  planPricesLoading: b,
              }))
            : null != m &&
              (w = (0, i.jsx)(z._, {
                  type: o.u$.SUBSCRIPTION_SWITCH_PLAN,
                  invoicePreview: m,
                  subscriptionPlan: g,
                  isPrepaidPaymentSource: L,
                  isPremiumGroupPurchase: s,
                  bottomSubText: U,
              })),
        (0, i.jsx)(Y.T_, {
            isStepLoading: t,
            shouldShowGlobalNotices: !0,
            showUpperNoticesAboveGlobalNotices: x,
            upperInlineNoticeProps: _,
            paymentMethodContent: v,
            subscriptionDetailsContent: y,
            purchaseItemContent: w,
            planSelectContent: D,
            invoiceSummaryContent: h,
            legalContent: P,
            invoiceTotalDueLabel: A ? f.intl.string(k.default.R0cZsM) : f.intl.string(k.default["11g67A"]),
            invoiceTotalDueValue: null != m ? (0, O.U5)(m) : void 0,
            promotionalNoticeContent: M,
        })
    );
}
var Q = n(942537);
function J(e) {
    let { handlePaymentSourceAdd: t, planGroup: n, hasOpenInvoice: l, isInPastDueCheckout: a } = e,
        { invoiceError: I } = (0, m.t4)((e) => ({ invoiceError: e.get("primaryInvoicesError") })),
        { paymentSources: y, hasPaymentSources: A } = (0, c.j)(),
        { selectedPlanFromFluxStore: v, selectedPlanId: P } = (0, d.D)(),
        {
            purchaseState: x,
            paymentSourceId: _,
            priceOptions: T,
            renewalInvoicePreview: b,
            checkoutInvoicePreview: N,
            isCheckoutInvoicePreviewLoading: j,
            checkoutInvoiceError: R,
            activeSubscription: O,
            premiumPlanOptions: M,
            isInOneStepSubscriptionCheckout: L,
            shouldDisallowPlanSelection: w,
        } = (0, m.t4)((e) => ({
            purchaseState: e.purchaseState,
            paymentSourceId: e.paymentSourceId,
            priceOptions: e.checkoutPriceOptions,
            renewalInvoicePreview: e.renewalInvoicePreview,
            checkoutInvoicePreview: e.checkoutInvoicePreview,
            isCheckoutInvoicePreviewLoading: e.get("isCheckoutInvoicePreviewLoading"),
            checkoutInvoiceError: e.checkoutInvoiceError,
            activeSubscription: e.activeSubscription,
            premiumPlanOptions: e.getPremiumPlanOptionsOrNull() ?? [],
            isInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout({ isTrial: !1 }),
            shouldDisallowPlanSelection: e.getShouldDisallowPlanSelection(),
        })),
        { isPremiumPurchase: D, isPremiumGroupPurchase: U } = (0, m.t4)((e) => e.get("selectedPlanAttributes")),
        W = (0, E.g)(y, _),
        { showFractionalPremiumBanner: Y, fractionalPremiumInfo: K } = (0, p._V)({
            premiumSubscription: O,
            selectedPlanId: P,
            planGroup: n,
            isGift: !1,
        }),
        Z = x === h.h.PURCHASING || x === h.h.COMPLETED,
        q = O?.isPausedAllowsResumeButNotUpdates,
        z = r.useRef(null),
        [J, X] = r.useState(null),
        [ee, et] = r.useState(void 0),
        en = r.useMemo(
            () => ({ unifiedSubscriptionDetailsNode: z, setUnifiedPlainNoticeText: X, setOverrideRenewalDate: et }),
            [],
        ),
        { content: el, isInvoiceBilledImmediately: ei } =
            null != O
                ? (function (e, t, n) {
                      let { hasOpenInvoice: l, showResumeSubscriptionView: r, planId: a } = e,
                          {
                              disabled: s,
                              premiumSubscription: o,
                              newPlan: u,
                              planGroup: c,
                              fractionalPremiumInfo: d,
                              priceOptions: m,
                          } = t,
                          p = V(o, d);
                      return l
                          ? {
                                content: (0, i.jsx)(G, {
                                    premiumSubscription: o,
                                    priceOptions: m,
                                    preventFetch: !1,
                                    fractionalPremiumInfo: p,
                                    ...n,
                                }),
                                isInvoiceBilledImmediately: !0,
                            }
                          : r
                            ? {
                                  content: (0, i.jsx)(H, {
                                      premiumSubscription: o,
                                      priceOptions: m,
                                      preventFetch: s,
                                      fractionalPremiumInfo: p,
                                      ...n,
                                  }),
                                  isInvoiceBilledImmediately: !0,
                              }
                            : (0, S.Ge)(o, a, c)
                              ? {
                                    content: (0, i.jsx)(F, {
                                        premiumSubscription: o,
                                        newPlan: u,
                                        planGroup: c,
                                        priceOptions: m,
                                        fractionalPremiumInfo: p,
                                        preventFetch: s,
                                        ...n,
                                    }),
                                    isInvoiceBilledImmediately: !0,
                                }
                              : {
                                    isInvoiceBilledImmediately: !1,
                                    content: (0, i.jsx)(B, {
                                        premiumSubscription: o,
                                        newPlan: u,
                                        planGroup: c,
                                        fractionalPremiumInfo: p,
                                        priceOptions: m,
                                        preventFetch: s,
                                        ...n,
                                    }),
                                };
                  })(
                      { hasOpenInvoice: l, showResumeSubscriptionView: q, planId: P },
                      {
                          disabled: Z,
                          premiumSubscription: O,
                          newPlan: v,
                          planGroup: n,
                          fractionalPremiumInfo: K,
                          priceOptions: T,
                      },
                      en,
                  )
                : { content: null, isInvoiceBilledImmediately: !0 },
        er = O?.eligiblePaymentGateways,
        ea = null != er && er.length > 0 && (null == _ || null === W) && A ? C.SELECT_PAYMENT_METHOD : void 0,
        es = null != O ? O.paymentSourceId : null,
        eo = r.useMemo(
            () => ({
                paymentGatewayRestrictions: O?.eligiblePaymentGateways,
                resolvePaymentSourceOptions: a
                    ? (e) => e.map((e) => (e.id === es ? { ...e, tooltipText: f.intl.string(k.default["hjsn+s"]) } : e))
                    : void 0,
                className: s()({ [Q.E]: D }),
            }),
            [O?.eligiblePaymentGateways, D, a, es],
        ),
        eu = null != N || null != R,
        ec = r.useMemo(
            () =>
                eu
                    ? (0, i.jsx)(u.N, {
                          label: f.intl.string(f.t["mmDvV+"]),
                          onPaymentSourceAdd: t,
                          disabled: Z,
                          additionalPaymentSourceDropdownProps: eo,
                          location: "PremiumSwitchPlanReview",
                          subscriptionPaymentSourceId: T.paymentSourceId,
                      })
                    : null,
            [eu, T.paymentSourceId, eo, t, Z],
        ),
        ed = null != O && (0, S.Ge)(O, P, n),
        em = !q && L && !U && !a && !w,
        ep = ed && null != I,
        eh = r.useMemo(
            () =>
                null == N || null == b || ep
                    ? null
                    : (0, i.jsx)(g.P, {
                          fractionalPremiumInfo: V(O, K),
                          overrideRenewalDate: ee,
                          activeSubscription: O,
                          isTrial: !1,
                          plan: v,
                          isGift: !1,
                          paymentSourceType: W,
                          isInvoiceBilledImmediately: ei,
                          discriminatedInvoicePreview: {
                              type: o.u$.SUBSCRIPTION_SWITCH_PLAN,
                              invoicePreview: N,
                              renewalInvoicePreview: b,
                          },
                      }),
            [K, N, b, ep, ee, O, v, W, ei],
        );
    return (0, i.jsx)($, {
        loading: j,
        disabled: Z,
        isInPastDueCheckout: a,
        showFractionalPremiumBanner: Y,
        fractionalPremiumInfo: K,
        isPremiumGroupPurchase: U,
        paymentRestrictionBannerType: ea,
        invoiceError: I,
        unifiedPlainNoticeText: J,
        invoicePreview: N,
        invoicePreviewComponent: el,
        shouldShowPlanSelectAndPromoBanner: em,
        newPlan: v,
        planId: P,
        priceOptions: T,
        premiumPlanOptions: M,
        subscriptionDetailsContent: (0, i.jsx)("div", { ref: z }),
        isInvoiceBilledImmediately: ei,
        paymentMethodContent: ec,
        legalContent: eh,
    });
}
