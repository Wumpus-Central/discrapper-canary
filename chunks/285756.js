n.d(t, { M: () => ek });
var l = n(477900),
    r = n(582128),
    i = n(688810),
    a = n(18172),
    s = n(669874),
    u = n(202475),
    c = n(883645),
    o = n(601194),
    d = n(682689),
    p = n(115560),
    h = n(444927),
    f = n(856383),
    m = n(120700),
    C = n(73153);
let y = ["USER_PAYMENT_SOURCES_UPDATE"];
function _() {
    let e = (0, d.t4)((e) => e.refreshCheckoutContext);
    return (
        r.useEffect(() => {
            for (let t of y) C.h.subscribe(t, e);
            return () => {
                for (let t of y) C.h.unsubscribe(t, e);
            };
        }, [e]),
        null
    );
}
var E = n(855986),
    g = n(669815),
    S = n(202613),
    I = n(67480);
function A(e, t) {
    let { paymentSources: n, eligiblePaymentGateways: l } = t;
    return !!(null != e && e in n && (null == l || 0 === l.length || l.includes(n[e].paymentGateway)));
}
function P(e) {
    let {
        isGift: t,
        activeSubscription: n,
        defaultPaymentSourceId: l,
        paymentSources: r,
        eligiblePaymentGateways: i,
    } = e;
    if (!t && n?.paymentSourceId != null) return n.paymentSourceId;
    if (null != i && i.length > 0) {
        if (null != l && l in r && i.includes(r[l].paymentGateway)) return l;
        for (let e in r) {
            let t = r[e];
            if (i.includes(t.paymentGateway)) return e;
        }
        return null;
    }
    return l;
}
let x = (e) => {
    let {
            isGift: t,
            activeSubscription: n,
            defaultPaymentSourceId: l,
            eligiblePaymentGateways: i,
            hasFetchedPaymentSources: a,
            paymentSources: s,
            initialPaymentSourceId: u,
        } = e,
        {
            setPaymentSourceId: c,
            setPendingPaymentSourceId: o,
            setHasAddedPaymentSourceThisSession: p,
        } = (0, d.t4)((e) => ({
            setPaymentSourceId: e.setPaymentSourceId,
            setPendingPaymentSourceId: e.setPendingPaymentSourceId,
            setHasAddedPaymentSourceThisSession: e.setHasAddedPaymentSourceThisSession,
        })),
        h = (0, d.Q9)(),
        f = r.useRef(!1),
        m = r.useRef(!1),
        y = r.useCallback(() => {
            if (f.current || m.current) return;
            if (A(u, { paymentSources: s, eligiblePaymentGateways: i })) {
                (c(u), (f.current = !0));
                return;
            }
            let e = P({
                isGift: t,
                activeSubscription: n,
                defaultPaymentSourceId: l,
                eligiblePaymentGateways: i,
                paymentSources: s,
            });
            (null != e && s[e] instanceof S.LQ && h.getState().getAppliesWalletBalanceSeparately()) || c(e);
        }, [t, n, l, i, c, u, h]);
    r.useEffect(() => {
        a ? y() : (0, g.$o)();
    }, [a, y]);
    let _ = r.useCallback(
        (e) => {
            let { paymentSource: t } = e;
            ((m.current = !0), p(), o(t.id), c(t.id));
        },
        [c, o, p],
    );
    return (
        r.useEffect(
            () => (
                C.h.subscribe("BILLING_PAYMENT_SOURCE_CREATE_SUCCESS", _),
                () => {
                    C.h.unsubscribe("BILLING_PAYMENT_SOURCE_CREATE_SUCCESS", _);
                }
            ),
            [_],
        ),
        null
    );
};
var v = n(531260);
function R(e) {
    let { hasFetchedPaymentSources: t, hasPaymentSources: n } = e,
        {
            activeSubscription: l,
            startedPaymentFlowWithPaymentSources: i,
            captureStartingPremiumSubscriptionPlanId: a,
            captureStartingFractionalPremiumEndsAt: s,
            captureStartingPaymentFlowWithPaymentSources: u,
        } = (0, d.t4)((e) => ({
            startedPaymentFlowWithPaymentSources: e.startedPaymentFlowWithPaymentSources,
            activeSubscription: e.activeSubscription,
            captureStartingPremiumSubscriptionPlanId: e.captureStartingPremiumSubscriptionPlanId,
            captureStartingFractionalPremiumEndsAt: e.captureStartingFractionalPremiumEndsAt,
            captureStartingPaymentFlowWithPaymentSources: e.captureStartingPaymentFlowWithPaymentSources,
        }));
    (r.useEffect(() => {
        t && null == i && u(n);
    }, [t, n, u, i]),
        r.useEffect(() => {
            null != l && a(l.planId);
        }, [l, a]));
    let { endsAt: c } = (0, v.A)({ forceFetch: !1, excludeReverseTrial: !0 });
    return (
        r.useEffect(() => {
            null != c && 0 !== c.valueOf() && s(c);
        }, [c, s]),
        null
    );
}
var T = n(800342),
    b = n(328968),
    M = n(682901);
function k() {
    let e = (0, d.t4)((e) => e.skuIds),
        t = r.useMemo(() => e.filter((e) => !M.oz.includes(e)), [e]),
        n = (0, E.bG)([b.A], () => t.filter((e) => null == b.A.getForSKU(e) && !b.A.isFetchingForSKU(e)), [t]);
    return (
        r.useEffect(() => {
            for (let e of n) (0, T.QB)(e);
        }, [n]),
        null
    );
}
var L = n(459357),
    N = n(566980),
    j = n(830382),
    U = n(543767),
    w = n(570221);
function H(e) {
    return JSON.stringify({ ...e, paymentSourceId: void 0, previousTotal: void 0 });
}
var O = n(666646),
    F = n(11939);
function D(e) {
    let { currency: t } = e,
        { giftCardCurrency: n } = (0, F.h)(),
        { applyWalletBalance: l, previewApplyWalletBalance: r } = (0, d.t4)((e) => ({
            applyWalletBalance: e.applyWalletBalance,
            previewApplyWalletBalance: e.checkoutInvoicePreview?.applyWalletBalance,
        }));
    return { applyWalletBalance: l ?? void 0, currency: (l ?? r) === !0 && null != n ? n : t };
}
function B() {
    var e;
    let t,
        n,
        l,
        i,
        a,
        {
            isGift: s,
            applicationId: u,
            purchaseState: c,
            priceOptions: o,
            selectedSkuId: p,
            setPurchasePreviewError: h,
            invoicePreviewRefetchKey: f,
        } = (0, d.t4)((e) => ({
            purchaseState: e.purchaseState,
            applicationId: e.applicationId,
            isGift: e.isGift,
            priceOptions: e.checkoutPriceOptions,
            selectedSkuId: e.selectedSkuId,
            setPurchasePreviewError: e.setPurchasePreviewError,
            invoicePreviewRefetchKey: e.invoicePreviewRefetchKey,
        })),
        m = c === N.h.PURCHASING || c === N.h.COMPLETED,
        { applyWalletBalance: C, currency: y } = D({ currency: o.loaded ? o.currency : void 0 }),
        { enabled: _ } = (0, L.c)({ location: "HeadlessCheckoutStoreOTPInvoiceFetcher" }),
        E = (0, d.t4)((e) =>
            e.getEffectivePaymentSourceId({ isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: _ }) }),
        ),
        [g, S] =
            ((e = r.useMemo(
                () => ({
                    applicationId: u,
                    skuId: p,
                    paymentSourceId: E,
                    isGift: s,
                    currency: y,
                    preventFetch: m,
                    applyWalletBalance: C,
                }),
                [u, p, E, s, y, m, C],
            )),
            (t = (0, r.useRef)(e)),
            (n = (0, r.useRef)(!1)),
            (l = (0, r.useRef)(new WeakMap())),
            (0, r.useEffect)(() => {
                t.current = e;
            }),
            (i = JSON.stringify(e)),
            (a = (0, r.useCallback)(
                async (e) => {
                    var r;
                    let i = t.current;
                    if (null == i.skuId) return null;
                    let a = {
                            applicationId: i.applicationId,
                            skuId: i.skuId,
                            paymentSourceId: i.paymentSourceId,
                            isGift: i.isGift,
                            currency: i.currency,
                            applyWalletBalance: i.applyWalletBalance ?? void 0,
                        },
                        s = n.current ? a : { ...a, paymentSourceId: null, applyWalletBalance: void 0 };
                    n.current = !0;
                    let u = (function (e, t, n) {
                            if (null == t) return;
                            let l = e.get(t);
                            if (null != l && l.pricingKey === H(n) && l.paymentSourceId !== n.paymentSourceId)
                                return t.total;
                        })(l.current, e, s),
                        c = await (0, j.NY)({ ...s, previousTotal: u }),
                        o = null != c ? w.A.createFromOTPPreview(c) : null;
                    return (
                        (r = l.current),
                        null != o &&
                            null != s.paymentSourceId &&
                            r.set(o, { paymentSourceId: s.paymentSourceId, pricingKey: H(s) }),
                        o
                    );
                },
                [i],
            )),
            (0, U.$n)(e, a, f));
    return (
        (0, O.F)(g, S),
        r.useEffect(() => {
            h(S);
        }, [S, h]),
        null
    );
}
var G = n(120992);
function K() {
    let { applicationId: e, skuIds: t } = (0, d.t4)((e) => ({ applicationId: e.applicationId, skuIds: e.skuIds }));
    return ((0, G.c)({ applicationId: e, skuIDs: t }), null);
}
var Z = n(166532);
function W(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [l, i] = (0, U.YV)(t, n),
        { setCheckoutInvoicePreview: a } = (0, d.t4)((e) => ({
            setCheckoutInvoicePreview: e.setCheckoutInvoicePreview,
        }));
    return (
        r.useEffect(() => {
            a(l, i);
        }, [l, i, a]),
        null
    );
}
function Y(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [l, i] = (0, U.C8)(t, n),
        { setCheckoutInvoicePreview: a } = (0, d.t4)((e) => ({
            setCheckoutInvoicePreview: e.setCheckoutInvoicePreview,
        }));
    return (
        r.useEffect(() => {
            a(l, i);
        }, [l, i, a]),
        null
    );
}
function z(e) {
    let { fetchParams: t, refetchKey: n } = e,
        { applyWalletBalance: l, currency: i } = D({ currency: t.currency }),
        { enabled: a } = (0, L.c)({ location: "HeadlessFetchPremiumGiftCheckoutInvoicePreview" }),
        { isSplitPaymentMode: s, giftCardWalletId: u } = (0, d.t4)((e) => ({
            isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: a }),
            giftCardWalletId: e.getGiftCardWallet()?.id,
        })),
        c = null != u && t.paymentSourceId === u,
        o = s && c ? null : t.paymentSourceId,
        [p, h] = (0, U.QQ)({ ...t, paymentSourceId: o, currency: i, applyWalletBalance: l }, n),
        { setCheckoutInvoicePreview: f } = (0, d.t4)((e) => ({
            setCheckoutInvoicePreview: e.setCheckoutInvoicePreview,
        }));
    return (
        r.useEffect(() => {
            f(p, h);
        }, [p, h, f]),
        null
    );
}
function q(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [l, i] = (0, U.YV)(t, n),
        { setRenewalInvoicePreview: a } = (0, d.t4)((e) => ({ setRenewalInvoicePreview: e.setRenewalInvoicePreview }));
    return (
        r.useEffect(() => {
            a(l, i);
        }, [l, i, a]),
        null
    );
}
function Q() {
    let e = (0, c.Ay)((e) => e.step),
        t = r.useRef(e),
        {
            fetchCheckoutInvoicePreviewRequest: n,
            fetchRenewalInvoicePreviewRequest: i,
            setFetchCheckoutInvoicePreviewRequest: a,
            setFetchRenewalInvoicePreviewRequest: s,
            invoicePreviewRefetchKey: u,
        } = (0, d.t4)((e) => ({
            setFetchCheckoutInvoicePreviewRequest: e.setFetchCheckoutInvoicePreviewRequest,
            setFetchRenewalInvoicePreviewRequest: e.setFetchRenewalInvoicePreviewRequest,
            fetchCheckoutInvoicePreviewRequest: e.fetchCheckoutInvoicePreviewRequest,
            fetchRenewalInvoicePreviewRequest: e.fetchRenewalInvoicePreviewRequest,
            invoicePreviewRefetchKey: e.invoicePreviewRefetchKey,
        }));
    return (r.useEffect(() => {
        let n = t.current;
        ((t.current = e), n === Z.pn.REVIEW && e !== Z.pn.REVIEW && (a(null), s(null)));
    }, [e, a, s]),
    null == n && null == i)
        ? null
        : (null != i && i.type,
          (0, l.jsxs)(l.Fragment, {
              children: [
                  null != n &&
                      "subscription_checkout_invoice" === n.type &&
                      (0, l.jsx)(W, { fetchParams: n.params, refetchKey: u }),
                  null != n &&
                      "subscription_checkout_invoice_get_request" === n.type &&
                      (0, l.jsx)(Y, { fetchParams: n.params, refetchKey: u }),
                  null != n &&
                      "premium_one_time_gift_purchase_invoice" === n.type &&
                      (0, l.jsx)(z, { fetchParams: n.params, refetchKey: u }),
                  null != i && (0, l.jsx)(q, { fetchParams: i.params, refetchKey: u }),
              ],
          }));
}
var V = n(407172),
    X = n(708146),
    $ = n(158317),
    J = n(428865),
    ee = n(624210);
class et {
    checkoutStore;
    isPatchingRef;
    constructor(e, t) {
        ((this.checkoutStore = e), (this.isPatchingRef = t));
    }
    shouldPatchOrder(e) {
        return !(0, J.L)(e);
    }
    persistedPaymentSourceId(e) {
        let t = e.billing_facet;
        return null == t || null == t.payment_source_id ? null : t.payment_source_id;
    }
    persistedCurrency(e) {
        let t = e.billing_facet;
        return null == t || null == t.currency ? null : t.currency;
    }
    persistedApplyWalletBalance(e) {
        let t = e.billing_facet;
        return null == t || null == t.apply_wallet_balance ? null : t.apply_wallet_balance;
    }
    persistedPricingOption(e) {
        let t = e.billing_facet;
        return null == t || null == t.pricing_option ? null : t.pricing_option;
    }
    pendingOrderUpdates(e, t) {
        let n = {};
        return (
            null != t.paymentSourceId &&
                this.persistedPaymentSourceId(e) !== t.paymentSourceId &&
                (n.paymentSourceId = t.paymentSourceId),
            null != t.currency && this.persistedCurrency(e) !== t.currency && (n.currency = t.currency),
            null != t.applyWalletBalance &&
                this.persistedApplyWalletBalance(e) !== t.applyWalletBalance &&
                (n.applyWalletBalance = t.applyWalletBalance),
            null != t.pricingOption &&
                this.persistedPricingOption(e) !== t.pricingOption &&
                (n.pricingOption = t.pricingOption),
            Object.keys(n).length > 0 ? n : null
        );
    }
    async syncOrder(e) {
        let { order: t, orderUpdates: n, orderSyncError: l } = e;
        if (null == t || !this.shouldPatchOrder(t) || null != l) return;
        let r = this.pendingOrderUpdates(t, n);
        if (null == r || this.isPatchingRef.current) return;
        let {
            setOrder: i,
            setIsOrderSyncing: a,
            setOrderSyncError: s,
            fetchAndStoreOrder: u,
        } = this.checkoutStore.getState();
        ((this.isPatchingRef.current = !0), a(!0));
        try {
            let e = await (0, ee.iY)({ orderId: t.id, updates: r, expectedRevision: t.revision });
            if (null != e) {
                i(e);
                let { currency: n, ...l } = r;
                if (null != this.pendingOrderUpdates(e, l)) {
                    let e = X.r.report({ site: "order_sync", extra: { orderId: t.id } }, "Order patch was not applied");
                    s(e);
                }
            }
        } catch (e) {
            if (null != (0, $.Bs)(e)) return void (await u(t.id));
            s(X.r.report({ site: "order_sync", extra: { orderId: t.id } }, e));
        } finally {
            ((this.isPatchingRef.current = !1), a(!1));
        }
    }
}
function en() {
    let {
            paymentSourceId: e,
            paymentGateway: t,
            selectedCurrency: n,
            applyWalletBalance: l,
            pricingOption: i,
            contextMetadata: a,
        } = (0, d.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            paymentGateway: e.paymentGateway,
            selectedCurrency: e.get("checkoutSelectedCurrency"),
            applyWalletBalance: e.applyWalletBalance,
            pricingOption: e.pricingOption,
            contextMetadata: e.contextMetadata,
        })),
        s = (0, V.U)({ trackExposure: !1 }),
        u = null != s && s.showPricingOptionToggle;
    return (
        !(function (e) {
            let t = (0, d.Q9)(),
                n = (0, r.useRef)(!1),
                l = (0, r.useMemo)(() => new et(t, n), [t]),
                { order: i, orderSyncError: a } = (0, d.t4)((e) => ({
                    order: e.order,
                    orderSyncError: e.orderSyncError,
                }));
            (0, r.useEffect)(() => {
                l.syncOrder({ order: i, orderUpdates: e, orderSyncError: a });
            }, [l, i, e, a]);
        })(
            r.useMemo(
                () => ({
                    paymentSourceId: e,
                    paymentGateway: t,
                    currency: n,
                    applyWalletBalance: l,
                    pricingOption: u && null != i ? i : void 0,
                    loadId: a.loadId,
                }),
                [e, t, n, l, u, i, a.loadId],
            ),
        ),
        null
    );
}
var el = n(991690),
    er = n(10716),
    ei = n(578983),
    ea = n(627363),
    es = n(253932);
function eu() {
    let e = (0, d.t4)((e) => e.applicationId),
        { data: t } = (0, ea.YY)(e),
        n = es.Q_.useSetting(),
        l = (0, E.bG)([er.A], () => er.A.getFetchState());
    return (
        r.useEffect(() => {
            null != t && t.supportsEmbeddedSurface(el.U.MAIN) && n && null == l && (0, ei.S)();
        }, [t, n, l]),
        null
    );
}
function ec() {
    let {
            orderRecord: e,
            orderSyncError: t,
            setOrderSyncError: n,
            setPaymentSourceId: l,
            setCheckoutCurrency: i,
            setApplyWalletBalance: a,
            setPricingOption: s,
            setPurchaseError: u,
        } = (0, d.t4)((e) => ({
            orderRecord: e.orderRecord,
            orderSyncError: e.orderSyncError,
            setOrderSyncError: e.setOrderSyncError,
            setPaymentSourceId: e.setPaymentSourceId,
            setCheckoutCurrency: e.setCheckoutCurrency,
            setApplyWalletBalance: e.setApplyWalletBalance,
            setPricingOption: e.setPricingOption,
            setPurchaseError: e.setPurchaseError,
        })),
        c = null != e ? e.billingFacetRecord : null,
        o = null != c ? c.paymentSourceId : null,
        p = null != c ? c.fiatCurrency : null;
    return (
        r.useEffect(() => {
            null != e &&
                null != t &&
                (l(o), i(p), a(null), s(null), u(t.getUserFacingApiError({ returnFallbackBillingError: !0 })), n(null));
        }, [e, t, o, p, l, i, a, s, u, n]),
        null
    );
}
function eo() {
    let {
            order: e,
            lastOrderUpdateRevision: t,
            fetchAndStoreOrder: n,
        } = (0, d.t4)((e) => ({
            order: e.order,
            lastOrderUpdateRevision: e.lastOrderUpdateRevision,
            fetchAndStoreOrder: e.fetchAndStoreOrder,
        })),
        l = null != e ? e.id : null,
        i = null != e ? e.revision : 0;
    return (
        r.useEffect(() => {
            null == l || t <= i || n(l);
        }, [l, t, i, n]),
        null
    );
}
function ed() {
    let e = (0, d.t4)((e) => e.handleOrderUpdate);
    return (
        r.useEffect(
            () => (
                C.h.subscribe("ORDER_UPDATE", e),
                () => {
                    C.h.unsubscribe("ORDER_UPDATE", e);
                }
            ),
            [e],
        ),
        null
    );
}
let ep = [
        "BILLING_SUBSCRIPTION_UPDATE_FAIL",
        "GIFT_CODE_REDEEM_FAILURE",
        "PREMIUM_PAYMENT_SUBSCRIBE_FAIL",
        "PREMIUM_PAYMENT_UPDATE_FAIL",
        "SKU_PURCHASE_FAIL",
    ],
    eh = ["BILLING_PAYMENT_FETCH_SUCCESS", "PAYMENT_UPDATE"],
    ef = [
        "BILLING_SUBSCRIPTION_UPDATE_START",
        "PAYMENT_AUTHENTICATION_CLEAR_ERROR",
        "PREMIUM_PAYMENT_ERROR_CLEAR",
        "PREMIUM_PAYMENT_SUBSCRIBE_START",
        "PREMIUM_PAYMENT_SUBSCRIBE_SUCCESS",
        "PREMIUM_PAYMENT_UPDATE_SUCCESS",
        "SKU_PURCHASE_START",
        "SKU_PURCHASE_SUCCESS",
    ];
function em() {
    let {
        handlePaymentFailure: e,
        handlePaymentUpdate: t,
        handlePaymentAuthenticationError: n,
        handlePaymentAuthenticationCancel: l,
        resetPaymentAuthentication: i,
    } = (0, d.t4)((e) => ({
        handlePaymentFailure: e.handlePaymentFailure,
        handlePaymentUpdate: e.handlePaymentUpdate,
        handlePaymentAuthenticationError: e.handlePaymentAuthenticationError,
        handlePaymentAuthenticationCancel: e.handlePaymentAuthenticationCancel,
        resetPaymentAuthentication: e.resetPaymentAuthentication,
    }));
    return (
        r.useEffect(() => {
            for (let t of ep) C.h.subscribe(t, e);
            for (let e of eh) C.h.subscribe(e, t);
            for (let e of ef) C.h.subscribe(e, i);
            return (
                C.h.subscribe("PAYMENT_AUTHENTICATION_ERROR", n),
                C.h.subscribe("PAYMENT_AUTHENTICATION_CANCEL", l),
                () => {
                    for (let t of ep) C.h.unsubscribe(t, e);
                    for (let e of eh) C.h.unsubscribe(e, t);
                    for (let e of ef) C.h.unsubscribe(e, i);
                    (C.h.unsubscribe("PAYMENT_AUTHENTICATION_ERROR", n),
                        C.h.unsubscribe("PAYMENT_AUTHENTICATION_CANCEL", l));
                }
            );
        }, [e, t, n, l, i]),
        null
    );
}
var eC = n(83617),
    ey = n(655857),
    e_ = n(652215);
function eE() {
    let {
            setCheckoutPriceOptions: e,
            paymentSourceId: t,
            skuIds: n,
            isGift: l,
            excludeSubscriptionPlansBySKU: i,
        } = (0, d.t4)((e) => ({
            setCheckoutPriceOptions: e.setCheckoutPriceOptions,
            paymentSourceId: e.paymentSourceId,
            skuIds: e.skuIds,
            isGift: e.isGift,
            excludeSubscriptionPlansBySKU: e.excludeSubscriptionPlansBySKU,
        })),
        a = r.useMemo(() => (0, ey._r)(n), [n]),
        { subscriptionPlanIdForCurrency: s, hasFetchedRelatedSubscriptionPlans: u } = (0, ey.ow)({
            skuIDs: a,
            paymentSourceId: t,
            isGift: l,
        }),
        c = JSON.stringify(a),
        o = r.useRef(a);
    return (
        r.useEffect(() => {
            o.current = a;
        }),
        r.useEffect(() => {
            (async function () {
                let { current: n } = o;
                try {
                    n.length > 0 && !i && (await (0, eC.c_)(t, n));
                } catch (e) {
                    if (10027 !== e.code) throw e;
                }
                e({ paymentSourceId: t, currency: void 0, loaded: !0 });
            })().catch(e_.tEg);
        }, [t, c, i, e, s, u, l]),
        null
    );
}
let eg = [
        "BILLING_SUBSCRIPTION_UPDATE_START",
        "PAYMENT_AUTHENTICATION_CLEAR_ERROR",
        "PREMIUM_PAYMENT_ERROR_CLEAR",
        "PREMIUM_PAYMENT_SUBSCRIBE_START",
        "PREMIUM_PAYMENT_SUBSCRIBE_SUCCESS",
        "PREMIUM_PAYMENT_UPDATE_SUCCESS",
        "SKU_PURCHASE_START",
        "SKU_PURCHASE_SUCCESS",
    ],
    eS = ["SKU_PURCHASE_FAIL", "PREMIUM_PAYMENT_SUBSCRIBE_FAIL"],
    eI = ["USER_PAYMENT_CLIENT_ADD"];
function eA() {
    let {
        handlePaymentFailureForPurchaseTokenAuth: e,
        handlePurchaseTokenAuth: t,
        resetPurchaseTokenState: n,
    } = (0, d.t4)((e) => ({
        purchaseTokenAuthState: e.purchaseTokenAuthState,
        handlePaymentFailureForPurchaseTokenAuth: e.handlePaymentFailureForPurchaseTokenAuth,
        handlePurchaseTokenAuth: e.handlePurchaseTokenAuth,
        resetPurchaseTokenState: e.resetPurchaseTokenState,
    }));
    return (
        r.useEffect(() => {
            for (let e of eg) C.h.subscribe(e, n);
            for (let t of eS) C.h.subscribe(t, e);
            for (let e of eI) C.h.subscribe(e, t);
            return () => {
                for (let e of eg) C.h.unsubscribe(e, n);
                for (let t of eS) C.h.unsubscribe(t, e);
                for (let e of eI) C.h.unsubscribe(e, t);
            };
        }, [n, e, t]),
        null
    );
}
function eP() {
    let e = (0, d.t4)((e) => e.repriceIfWalletBalanceChanged);
    return (
        r.useEffect(
            () => (
                C.h.subscribe("SKU_PURCHASE_FAIL", e),
                () => {
                    C.h.unsubscribe("SKU_PURCHASE_FAIL", e);
                }
            ),
            [e],
        ),
        null
    );
}
var ex = n(638398),
    ev = n(260273);
function eR() {
    return (
        !(function () {
            let e = (0, c.s2)(),
                { purchaseState: t, setPurchaseState: n } = (0, d.t4)((e) => ({
                    purchaseState: e.purchaseState,
                    setPurchaseState: e.setPurchaseState,
                }));
            (0, Z.zT)(e, t, n);
        })(),
        null
    );
}
let eT = [
    m.C.PREMIUM_CHECKOUT,
    m.C.GUILD_ROLE_CHECKOUT,
    m.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT,
    m.C.GUILD_BOOST_CHECKOUT,
    m.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT,
];
function eb(e) {
    var t, n;
    let { checkoutInitParameters: i = ev.rc, loadId: a, discoverySessionId: s, children: c } = e,
        { order: o, isOrderCreationEnabled: C } = (0, ex._5)(),
        y = (0, h.A)(() => {
            let e = o?.id ?? a ?? (0, p.A)();
            return (
                f.A.addBreadcrumb({ message: `Checkout session ID: ${e}` }),
                { loadId: e, discoverySessionId: s, startTime: Date.now() }
            );
        }),
        {
            initialCheckoutPaymentSourceId: g,
            defaultPaymentSourceId: S,
            eligiblePaymentGateways: v,
            hasFetchedPaymentSources: T,
            paymentSources: b,
            hasPaymentSources: M,
        } = (function (e) {
            let { skuId: t, isGift: n, activeSubscription: l, initialPaymentSourceId: i } = e,
                a = (0, E.bG)([I.A], () => I.A.get(t), [t]),
                s = null != a ? a.eligiblePaymentGateways : null,
                {
                    defaultPaymentSourceId: c,
                    paymentSources: o,
                    hasFetchedPaymentSources: d,
                    hasPaymentSources: p,
                } = (0, u.j)();
            return {
                initialCheckoutPaymentSourceId: r.useMemo(() => {
                    var e;
                    return A(
                        (e = {
                            isGift: n,
                            activeSubscription: l,
                            defaultPaymentSourceId: c,
                            eligiblePaymentGateways: s,
                            paymentSources: o,
                            initialPaymentSourceId: i,
                        }).initialPaymentSourceId,
                        e,
                    )
                        ? (e.initialPaymentSourceId ?? null)
                        : (P(e) ?? null);
                }, [n, l, c, s, o, i]),
                defaultPaymentSourceId: c,
                eligiblePaymentGateways: s,
                hasFetchedPaymentSources: d,
                paymentSources: o,
                hasPaymentSources: p,
            };
        })({
            skuId: i.skuIds[0],
            isGift: i.isGift,
            activeSubscription: i.activeSubscription,
            initialPaymentSourceId: i.sharedCheckoutParams.initialPaymentSourceId,
        }),
        [L] = r.useState(() => {
            let e = {
                startedPaymentFlowWithPaymentSources: null,
                startingPremiumSubscriptionPlanId: null != i.activeSubscription ? i.activeSubscription?.planId : null,
            };
            return (
                T && (e.startedPaymentFlowWithPaymentSources = M),
                (0, d.y$)({
                    checkoutInitParameters: i,
                    startingValues: e,
                    contextMetadata: y,
                    order: o,
                    initialPaymentSourceId: g,
                    initialCurrency: C
                        ? void 0
                        : (0, ey.el)({
                              activeSubscription: i.activeSubscription,
                              skuIds: i.skuIds,
                              paymentSourceId: g,
                              isGift: i.isGift,
                          }),
                })
            );
        });
    r.useEffect(() => {
        L.getState().setCheckoutInitParameters(i);
    }, [L, i]);
    let N = ((t = i.purchaseType), null != (n = i.unifiedCheckoutFlow) && t === e_.VVm.SUBSCRIPTION && eT.includes(n)),
        j = i.unifiedCheckoutFlow === m.C.GUILD_ROLE_CHECKOUT,
        U = i.purchaseType === e_.VVm.ONE_TIME && i.unifiedCheckoutFlow !== m.C.ORB_CHECKOUT,
        w = !C && U;
    return (0, l.jsxs)(d.Ni, {
        value: L,
        children: [
            (0, l.jsx)(R, { hasFetchedPaymentSources: T, hasPaymentSources: M }),
            (0, l.jsx)(eR, {}),
            (0, l.jsx)(em, {}),
            i.unifiedCheckoutFlow !== m.C.ORB_CHECKOUT && (0, l.jsx)(eA, {}),
            (0, l.jsx)(eP, {}),
            (0, l.jsx)(eu, {}),
            (0, l.jsx)(eE, {}),
            (0, l.jsx)(en, {}),
            (0, l.jsx)(ec, {}),
            (0, l.jsx)(ed, {}),
            (0, l.jsx)(eo, {}),
            (0, l.jsx)(_, {}),
            (0, l.jsx)(x, {
                isGift: i.isGift,
                activeSubscription: i.activeSubscription,
                defaultPaymentSourceId: S,
                eligiblePaymentGateways: v,
                hasFetchedPaymentSources: T,
                paymentSources: b,
                initialPaymentSourceId: i.sharedCheckoutParams.initialPaymentSourceId,
            }),
            N && (0, l.jsx)(Q, {}),
            j && (0, l.jsx)(k, {}),
            U && (0, l.jsx)(K, {}),
            w && (0, l.jsx)(B, {}),
            c,
        ],
    });
}
var eM = n(783327);
function ek(e) {
    let {
            stepConfigs: t,
            breadcrumbs: n,
            loadId: i,
            discoverySessionId: s,
            purchaseType: u = e_.VVm.SUBSCRIPTION,
            overrideCustomCheckoutFlow: o,
            ...d
        } = e,
        p = JSON.stringify(d.skuIDs),
        h = r.useMemo(() => d.skuIDs, [p]),
        f = (0, a.$w)(),
        m = r.useMemo(
            () => ({
                skuIds: h,
                isGift: d.isGift ?? !1,
                sharedCheckoutParams: d.sharedCheckoutParams ?? ev.iz,
                activeSubscription: d.activeSubscription ?? null,
                excludeSubscriptionPlansBySKU: d.excludeSubscriptionPlansBySKU ?? !1,
                purchaseType: u,
                defaultPlanId: d.defaultPlanId,
                customCheckoutFlow: o ?? f,
                unifiedCheckoutFlow: d.unifiedCheckoutFlow,
                paymentGateway: d.paymentGateway,
                applicationId: d.applicationId ?? M.tv,
                tenantParamsMap: d.tenantParamsMap ?? {},
            }),
            [
                h,
                u,
                d.isGift,
                d.sharedCheckoutParams,
                d.activeSubscription,
                d.excludeSubscriptionPlansBySKU,
                d.applicationId,
                d.defaultPlanId,
                o,
                f,
                d.unifiedCheckoutFlow,
                d.paymentGateway,
                d.tenantParamsMap,
            ],
        );
    return (0, l.jsx)(c.Gf, {
        stepConfigs: t,
        breadcrumbs: n,
        children: (0, l.jsx)(eb, {
            loadId: i,
            discoverySessionId: s,
            checkoutInitParameters: m,
            children: (0, l.jsx)(eL, { ...d, skuIDs: h, purchaseType: u }),
        }),
    });
}
function eL(e) {
    let { errorHandlingBehavior: t = "close-and-alert", onErrorReported: n, skuIDs: a, children: p } = e,
        { paymentSources: h } = (0, u.j)(),
        {
            contextMetadata: f,
            unifiedCheckoutFlow: m,
            purchaseType: C,
            isGift: y,
            selectedSkuId: _,
            selectedPlanId: E,
            paymentSourceId: g,
            paymentGateway: S,
        } = (0, d.t4)((e) => ({
            contextMetadata: e.contextMetadata,
            unifiedCheckoutFlow: e.unifiedCheckoutFlow,
            purchaseType: e.purchaseType,
            isGift: e.isGift,
            selectedSkuId: e.selectedSkuId,
            selectedPlanId: e.selectedPlanId,
            paymentSourceId: e.paymentSourceId,
            paymentGateway: e.paymentGateway,
        })),
        I = null != g && null != h[g] ? h[g]?.type : null,
        A = r.useMemo(
            () => ({ payment_source_id: g, payment_gateway: S, payment_source_type: I, checkout_flow: m, is_gift: y }),
            [g, S, I, m, y],
        ),
        P = (0, i.Db)(),
        x = (0, c.BQ)();
    return (0, l.jsx)(o.yv, {
        children: (0, l.jsx)(eM.R, {
            children: (0, l.jsx)(s.j, {
                errorHandlingBehavior: t,
                locationStack: P,
                onErrorReported: n,
                loadId: f.loadId,
                selectedSkuId: _ ?? null,
                selectedPlanId: E ?? null,
                isGift: y,
                skuIds: a,
                purchaseType: C,
                checkoutStepsHistory: x,
                additionalAnalyticsData: A,
                children: p,
            }),
        }),
    });
}
