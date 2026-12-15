n.d(t, { M: () => ek });
var r = n(477900),
    l = n(582128),
    i = n(688810),
    a = n(18172),
    s = n(669874),
    u = n(202475),
    o = n(883645),
    c = n(601194),
    d = n(682689),
    p = n(115560),
    h = n(444927),
    f = n(856383),
    m = n(120700),
    C = n(73153);
let y = ["USER_PAYMENT_SOURCES_UPDATE"];
function E() {
    let e = (0, d.t4)((e) => e.refreshCheckoutContext);
    return (
        l.useEffect(() => {
            for (let t of y) C.h.subscribe(t, e);
            return () => {
                for (let t of y) C.h.unsubscribe(t, e);
            };
        }, [e]),
        null
    );
}
var _ = n(855986),
    g = n(669815),
    S = n(202613),
    I = n(67480);
function A(e, t) {
    let { paymentSources: n, eligiblePaymentGateways: r } = t;
    return !!(null != e && e in n && (null == r || 0 === r.length || r.includes(n[e].paymentGateway)));
}
function x(e) {
    let {
        isGift: t,
        activeSubscription: n,
        defaultPaymentSourceId: r,
        paymentSources: l,
        eligiblePaymentGateways: i,
    } = e;
    if (!t && n?.paymentSourceId != null) return n.paymentSourceId;
    if (null != i && i.length > 0) {
        if (null != r && r in l && i.includes(l[r].paymentGateway)) return r;
        for (let e in l) {
            let t = l[e];
            if (i.includes(t.paymentGateway)) return e;
        }
        return null;
    }
    return r;
}
let P = (e) => {
    let {
            isGift: t,
            activeSubscription: n,
            defaultPaymentSourceId: r,
            eligiblePaymentGateways: i,
            hasFetchedPaymentSources: a,
            paymentSources: s,
            initialPaymentSourceId: u,
        } = e,
        {
            setPaymentSourceId: o,
            setPendingPaymentSourceId: c,
            setHasAddedPaymentSourceThisSession: p,
        } = (0, d.t4)((e) => ({
            setPaymentSourceId: e.setPaymentSourceId,
            setPendingPaymentSourceId: e.setPendingPaymentSourceId,
            setHasAddedPaymentSourceThisSession: e.setHasAddedPaymentSourceThisSession,
        })),
        h = (0, d.Q9)(),
        f = l.useRef(!1),
        m = l.useRef(!1),
        y = l.useCallback(() => {
            if (f.current || m.current) return;
            if (A(u, { paymentSources: s, eligiblePaymentGateways: i })) {
                (o(u), (f.current = !0));
                return;
            }
            let e = x({
                isGift: t,
                activeSubscription: n,
                defaultPaymentSourceId: r,
                eligiblePaymentGateways: i,
                paymentSources: s,
            });
            (null != e && s[e] instanceof S.LQ && h.getState().getAppliesWalletBalanceSeparately()) || o(e);
        }, [t, n, r, i, o, u, h]);
    l.useEffect(() => {
        a ? y() : (0, g.$o)();
    }, [a, y]);
    let E = l.useCallback(
        (e) => {
            let { paymentSource: t } = e;
            ((m.current = !0), p(), c(t.id), o(t.id));
        },
        [o, c, p],
    );
    return (
        l.useEffect(
            () => (
                C.h.subscribe("BILLING_PAYMENT_SOURCE_CREATE_SUCCESS", E),
                () => {
                    C.h.unsubscribe("BILLING_PAYMENT_SOURCE_CREATE_SUCCESS", E);
                }
            ),
            [E],
        ),
        null
    );
};
var v = n(531260);
function R(e) {
    let { hasFetchedPaymentSources: t, hasPaymentSources: n } = e,
        {
            activeSubscription: r,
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
    (l.useEffect(() => {
        t && null == i && u(n);
    }, [t, n, u, i]),
        l.useEffect(() => {
            null != r && a(r.planId);
        }, [r, a]));
    let { endsAt: o } = (0, v.A)({ forceFetch: !1, excludeReverseTrial: !0 });
    return (
        l.useEffect(() => {
            null != o && 0 !== o.valueOf() && s(o);
        }, [o, s]),
        null
    );
}
var T = n(800342),
    b = n(328968),
    M = n(682901);
function k() {
    let e = (0, d.t4)((e) => e.skuIds),
        t = l.useMemo(() => e.filter((e) => !M.oz.includes(e)), [e]),
        n = (0, _.bG)([b.A], () => t.filter((e) => null == b.A.getForSKU(e) && !b.A.isFetchingForSKU(e)), [t]);
    return (
        l.useEffect(() => {
            for (let e of n) (0, T.QB)(e);
        }, [n]),
        null
    );
}
var L = n(459357),
    N = n(566980),
    j = n(830382),
    w = n(543767),
    U = n(570221);
function H(e) {
    return JSON.stringify({ ...e, paymentSourceId: void 0, previousTotal: void 0 });
}
var O = n(666646),
    F = n(11939);
function B(e) {
    let { currency: t } = e,
        { giftCardCurrency: n } = (0, F.h)(),
        { applyWalletBalance: r, previewApplyWalletBalance: l } = (0, d.t4)((e) => ({
            applyWalletBalance: e.applyWalletBalance,
            previewApplyWalletBalance: e.checkoutInvoicePreview?.applyWalletBalance,
        }));
    return { applyWalletBalance: r ?? void 0, currency: (r ?? l) === !0 && null != n ? n : t };
}
function D() {
    var e;
    let t,
        n,
        r,
        i,
        a,
        {
            isGift: s,
            applicationId: u,
            purchaseState: o,
            priceOptions: c,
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
        m = o === N.h.PURCHASING || o === N.h.COMPLETED,
        { applyWalletBalance: C, currency: y } = B({ currency: c.loaded ? c.currency : void 0 }),
        { enabled: E } = (0, L.c)({ location: "HeadlessCheckoutStoreOTPInvoiceFetcher" }),
        _ = (0, d.t4)((e) =>
            e.getEffectivePaymentSourceId({ isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: E }) }),
        ),
        [g, S] =
            ((e = l.useMemo(
                () => ({
                    applicationId: u,
                    skuId: p,
                    paymentSourceId: _,
                    isGift: s,
                    currency: y,
                    preventFetch: m,
                    applyWalletBalance: C,
                }),
                [u, p, _, s, y, m, C],
            )),
            (t = (0, l.useRef)(e)),
            (n = (0, l.useRef)(!1)),
            (r = (0, l.useRef)(new WeakMap())),
            (0, l.useEffect)(() => {
                t.current = e;
            }),
            (i = JSON.stringify(e)),
            (a = (0, l.useCallback)(
                async (e) => {
                    var l;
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
                            let r = e.get(t);
                            if (null != r && r.pricingKey === H(n) && r.paymentSourceId !== n.paymentSourceId)
                                return t.total;
                        })(r.current, e, s),
                        o = await (0, j.NY)({ ...s, previousTotal: u }),
                        c = null != o ? U.A.createFromOTPPreview(o) : null;
                    return (
                        (l = r.current),
                        null != c &&
                            null != s.paymentSourceId &&
                            l.set(c, { paymentSourceId: s.paymentSourceId, pricingKey: H(s) }),
                        c
                    );
                },
                [i],
            )),
            (0, w.$n)(e, a, f));
    return (
        (0, O.F)(g, S),
        l.useEffect(() => {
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
        [r, i] = (0, w.YV)(t, n),
        { setCheckoutInvoicePreview: a } = (0, d.t4)((e) => ({
            setCheckoutInvoicePreview: e.setCheckoutInvoicePreview,
        }));
    return (
        l.useEffect(() => {
            a(r, i);
        }, [r, i, a]),
        null
    );
}
function Y(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [r, i] = (0, w.C8)(t, n),
        { setCheckoutInvoicePreview: a } = (0, d.t4)((e) => ({
            setCheckoutInvoicePreview: e.setCheckoutInvoicePreview,
        }));
    return (
        l.useEffect(() => {
            a(r, i);
        }, [r, i, a]),
        null
    );
}
function z(e) {
    let { fetchParams: t, refetchKey: n } = e,
        { applyWalletBalance: r, currency: i } = B({ currency: t.currency }),
        { enabled: a } = (0, L.c)({ location: "HeadlessFetchPremiumGiftCheckoutInvoicePreview" }),
        { isSplitPaymentMode: s, giftCardWalletId: u } = (0, d.t4)((e) => ({
            isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: a }),
            giftCardWalletId: e.getGiftCardWallet()?.id,
        })),
        o = null != u && t.paymentSourceId === u,
        c = s && o ? null : t.paymentSourceId,
        [p, h] = (0, w.QQ)({ ...t, paymentSourceId: c, currency: i, applyWalletBalance: r }, n),
        { setCheckoutInvoicePreview: f } = (0, d.t4)((e) => ({
            setCheckoutInvoicePreview: e.setCheckoutInvoicePreview,
        }));
    return (
        l.useEffect(() => {
            f(p, h);
        }, [p, h, f]),
        null
    );
}
function q(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [r, i] = (0, w.YV)(t, n),
        { setRenewalInvoicePreview: a } = (0, d.t4)((e) => ({ setRenewalInvoicePreview: e.setRenewalInvoicePreview }));
    return (
        l.useEffect(() => {
            a(r, i);
        }, [r, i, a]),
        null
    );
}
function Q() {
    let e = (0, o.Ay)((e) => e.step),
        t = l.useRef(e),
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
    return (l.useEffect(() => {
        let n = t.current;
        ((t.current = e), n === Z.pn.REVIEW && e !== Z.pn.REVIEW && (a(null), s(null)));
    }, [e, a, s]),
    null == n && null == i)
        ? null
        : (null != i && i.type,
          (0, r.jsxs)(r.Fragment, {
              children: [
                  null != n &&
                      "subscription_checkout_invoice" === n.type &&
                      (0, r.jsx)(W, { fetchParams: n.params, refetchKey: u }),
                  null != n &&
                      "subscription_checkout_invoice_get_request" === n.type &&
                      (0, r.jsx)(Y, { fetchParams: n.params, refetchKey: u }),
                  null != n &&
                      "premium_one_time_gift_purchase_invoice" === n.type &&
                      (0, r.jsx)(z, { fetchParams: n.params, refetchKey: u }),
                  null != i && (0, r.jsx)(q, { fetchParams: i.params, refetchKey: u }),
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
        let { order: t, orderUpdates: n, orderSyncError: r } = e;
        if (null == t || !this.shouldPatchOrder(t) || null != r) return;
        let l = this.pendingOrderUpdates(t, n);
        if (null == l || this.isPatchingRef.current) return;
        let {
            setOrder: i,
            setIsOrderSyncing: a,
            setOrderSyncError: s,
            fetchAndStoreOrder: u,
        } = this.checkoutStore.getState();
        ((this.isPatchingRef.current = !0), a(!0));
        try {
            let e = await (0, ee.iY)({ orderId: t.id, updates: l, expectedRevision: t.revision });
            if (null != e) {
                i(e);
                let { currency: n, ...r } = l;
                if (null != this.pendingOrderUpdates(e, r)) {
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
            applyWalletBalance: r,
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
                n = (0, l.useRef)(!1),
                r = (0, l.useMemo)(() => new et(t, n), [t]),
                { order: i, orderSyncError: a } = (0, d.t4)((e) => ({
                    order: e.order,
                    orderSyncError: e.orderSyncError,
                }));
            (0, l.useEffect)(() => {
                r.syncOrder({ order: i, orderUpdates: e, orderSyncError: a });
            }, [r, i, e, a]);
        })(
            l.useMemo(
                () => ({
                    paymentSourceId: e,
                    paymentGateway: t,
                    currency: n,
                    applyWalletBalance: r,
                    pricingOption: u && null != i ? i : void 0,
                    loadId: a.loadId,
                }),
                [e, t, n, r, u, i, a.loadId],
            ),
        ),
        null
    );
}
var er = n(991690),
    el = n(10716),
    ei = n(578983),
    ea = n(627363),
    es = n(253932);
function eu() {
    let e = (0, d.t4)((e) => e.applicationId),
        { data: t } = (0, ea.YY)(e),
        n = es.Q_.useSetting(),
        r = (0, _.bG)([el.A], () => el.A.getFetchState());
    return (
        l.useEffect(() => {
            null != t && t.supportsEmbeddedSurface(er.U.MAIN) && n && null == r && (0, ei.S)();
        }, [t, n, r]),
        null
    );
}
function eo() {
    let {
            orderRecord: e,
            orderSyncError: t,
            setOrderSyncError: n,
            setPaymentSourceId: r,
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
        o = null != e ? e.billingFacetRecord : null,
        c = null != o ? o.paymentSourceId : null,
        p = null != o ? o.fiatCurrency : null;
    return (
        l.useEffect(() => {
            null != e &&
                null != t &&
                (r(c), i(p), a(null), s(null), u(t.getUserFacingApiError({ returnFallbackBillingError: !0 })), n(null));
        }, [e, t, c, p, r, i, a, s, u, n]),
        null
    );
}
function ec() {
    let {
            order: e,
            lastOrderUpdateRevision: t,
            fetchAndStoreOrder: n,
        } = (0, d.t4)((e) => ({
            order: e.order,
            lastOrderUpdateRevision: e.lastOrderUpdateRevision,
            fetchAndStoreOrder: e.fetchAndStoreOrder,
        })),
        r = null != e ? e.id : null,
        i = null != e ? e.revision : 0;
    return (
        l.useEffect(() => {
            null == r || t <= i || n(r);
        }, [r, t, i, n]),
        null
    );
}
function ed() {
    let e = (0, d.t4)((e) => e.handleOrderUpdate);
    return (
        l.useEffect(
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
        handlePaymentAuthenticationCancel: r,
        resetPaymentAuthentication: i,
    } = (0, d.t4)((e) => ({
        handlePaymentFailure: e.handlePaymentFailure,
        handlePaymentUpdate: e.handlePaymentUpdate,
        handlePaymentAuthenticationError: e.handlePaymentAuthenticationError,
        handlePaymentAuthenticationCancel: e.handlePaymentAuthenticationCancel,
        resetPaymentAuthentication: e.resetPaymentAuthentication,
    }));
    return (
        l.useEffect(() => {
            for (let t of ep) C.h.subscribe(t, e);
            for (let e of eh) C.h.subscribe(e, t);
            for (let e of ef) C.h.subscribe(e, i);
            return (
                C.h.subscribe("PAYMENT_AUTHENTICATION_ERROR", n),
                C.h.subscribe("PAYMENT_AUTHENTICATION_CANCEL", r),
                () => {
                    for (let t of ep) C.h.unsubscribe(t, e);
                    for (let e of eh) C.h.unsubscribe(e, t);
                    for (let e of ef) C.h.unsubscribe(e, i);
                    (C.h.unsubscribe("PAYMENT_AUTHENTICATION_ERROR", n),
                        C.h.unsubscribe("PAYMENT_AUTHENTICATION_CANCEL", r));
                }
            );
        }, [e, t, n, r, i]),
        null
    );
}
var eC = n(83617),
    ey = n(655857),
    eE = n(652215);
function e_() {
    let {
            setCheckoutPriceOptions: e,
            paymentSourceId: t,
            skuIds: n,
            isGift: r,
            excludeSubscriptionPlansBySKU: i,
        } = (0, d.t4)((e) => ({
            setCheckoutPriceOptions: e.setCheckoutPriceOptions,
            paymentSourceId: e.paymentSourceId,
            skuIds: e.skuIds,
            isGift: e.isGift,
            excludeSubscriptionPlansBySKU: e.excludeSubscriptionPlansBySKU,
        })),
        a = l.useMemo(() => (0, ey._r)(n), [n]),
        { subscriptionPlanIdForCurrency: s, hasFetchedRelatedSubscriptionPlans: u } = (0, ey.ow)({
            skuIDs: a,
            paymentSourceId: t,
            isGift: r,
        }),
        o = JSON.stringify(a),
        c = l.useRef(a);
    return (
        l.useEffect(() => {
            c.current = a;
        }),
        l.useEffect(() => {
            (async function () {
                let { current: n } = c;
                try {
                    n.length > 0 && !i && (await (0, eC.c_)(t, n));
                } catch (e) {
                    if (10027 !== e.code) throw e;
                }
                e({ paymentSourceId: t, currency: void 0, loaded: !0 });
            })().catch(eE.tEg);
        }, [t, o, i, e, s, u, r]),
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
        l.useEffect(() => {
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
function ex() {
    let e = (0, d.t4)((e) => e.repriceIfWalletBalanceChanged);
    return (
        l.useEffect(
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
var eP = n(638398),
    ev = n(260273);
function eR() {
    return (
        !(function () {
            let e = (0, o.s2)(),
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
    let { checkoutInitParameters: i = ev.rc, loadId: a, discoverySessionId: s, children: o } = e,
        { order: c, isOrderCreationEnabled: C } = (0, eP._5)(),
        y = (0, h.A)(() => {
            let e = c?.id ?? a ?? (0, p.A)();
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
            let { skuId: t, isGift: n, activeSubscription: r, initialPaymentSourceId: i } = e,
                a = (0, _.bG)([I.A], () => I.A.get(t), [t]),
                s = null != a ? a.eligiblePaymentGateways : null,
                {
                    defaultPaymentSourceId: o,
                    paymentSources: c,
                    hasFetchedPaymentSources: d,
                    hasPaymentSources: p,
                } = (0, u.j)();
            return {
                initialCheckoutPaymentSourceId: l.useMemo(() => {
                    var e;
                    return A(
                        (e = {
                            isGift: n,
                            activeSubscription: r,
                            defaultPaymentSourceId: o,
                            eligiblePaymentGateways: s,
                            paymentSources: c,
                            initialPaymentSourceId: i,
                        }).initialPaymentSourceId,
                        e,
                    )
                        ? (e.initialPaymentSourceId ?? null)
                        : (x(e) ?? null);
                }, [n, r, o, s, c, i]),
                defaultPaymentSourceId: o,
                eligiblePaymentGateways: s,
                hasFetchedPaymentSources: d,
                paymentSources: c,
                hasPaymentSources: p,
            };
        })({
            skuId: i.skuIds[0],
            isGift: i.isGift,
            activeSubscription: i.activeSubscription,
            initialPaymentSourceId: i.sharedCheckoutParams.initialPaymentSourceId,
        }),
        [L] = l.useState(() => {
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
                    order: c,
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
    l.useEffect(() => {
        L.getState().setCheckoutInitParameters(i);
    }, [L, i]);
    let N = ((t = i.purchaseType), null != (n = i.unifiedCheckoutFlow) && t === eE.VVm.SUBSCRIPTION && eT.includes(n)),
        j = i.unifiedCheckoutFlow === m.C.GUILD_ROLE_CHECKOUT,
        w = i.purchaseType === eE.VVm.ONE_TIME && i.unifiedCheckoutFlow !== m.C.ORB_CHECKOUT,
        U = !C && w;
    return (0, r.jsxs)(d.Ni, {
        value: L,
        children: [
            (0, r.jsx)(R, { hasFetchedPaymentSources: T, hasPaymentSources: M }),
            (0, r.jsx)(eR, {}),
            (0, r.jsx)(em, {}),
            i.unifiedCheckoutFlow !== m.C.ORB_CHECKOUT && (0, r.jsx)(eA, {}),
            (0, r.jsx)(ex, {}),
            (0, r.jsx)(eu, {}),
            (0, r.jsx)(e_, {}),
            (0, r.jsx)(en, {}),
            (0, r.jsx)(eo, {}),
            (0, r.jsx)(ed, {}),
            (0, r.jsx)(ec, {}),
            (0, r.jsx)(E, {}),
            (0, r.jsx)(P, {
                isGift: i.isGift,
                activeSubscription: i.activeSubscription,
                defaultPaymentSourceId: S,
                eligiblePaymentGateways: v,
                hasFetchedPaymentSources: T,
                paymentSources: b,
                initialPaymentSourceId: i.sharedCheckoutParams.initialPaymentSourceId,
            }),
            N && (0, r.jsx)(Q, {}),
            j && (0, r.jsx)(k, {}),
            w && (0, r.jsx)(K, {}),
            U && (0, r.jsx)(D, {}),
            o,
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
            purchaseType: u = eE.VVm.SUBSCRIPTION,
            overrideCustomCheckoutFlow: c,
            ...d
        } = e,
        p = JSON.stringify(d.skuIDs),
        h = l.useMemo(() => d.skuIDs, [p]),
        f = (0, a.$w)(),
        m = l.useMemo(
            () => ({
                skuIds: h,
                isGift: d.isGift ?? !1,
                sharedCheckoutParams: d.sharedCheckoutParams ?? ev.iz,
                activeSubscription: d.activeSubscription ?? null,
                excludeSubscriptionPlansBySKU: d.excludeSubscriptionPlansBySKU ?? !1,
                purchaseType: u,
                defaultPlanId: d.defaultPlanId,
                customCheckoutFlow: c ?? f,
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
                c,
                f,
                d.unifiedCheckoutFlow,
                d.paymentGateway,
                d.tenantParamsMap,
            ],
        );
    return (0, r.jsx)(o.Gf, {
        stepConfigs: t,
        breadcrumbs: n,
        children: (0, r.jsx)(eb, {
            loadId: i,
            discoverySessionId: s,
            checkoutInitParameters: m,
            children: (0, r.jsx)(eL, { ...d, skuIDs: h, purchaseType: u }),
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
            selectedSkuId: E,
            selectedPlanId: _,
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
        A = l.useMemo(
            () => ({ payment_source_id: g, payment_gateway: S, payment_source_type: I, checkout_flow: m, is_gift: y }),
            [g, S, I, m, y],
        ),
        x = (0, i.Db)(),
        P = (0, o.BQ)();
    return (0, r.jsx)(c.yv, {
        children: (0, r.jsx)(eM.R, {
            children: (0, r.jsx)(s.j, {
                errorHandlingBehavior: t,
                locationStack: x,
                onErrorReported: n,
                loadId: f.loadId,
                selectedSkuId: E ?? null,
                selectedPlanId: _ ?? null,
                isGift: y,
                skuIds: a,
                purchaseType: C,
                checkoutStepsHistory: P,
                additionalAnalyticsData: A,
                children: p,
            }),
        }),
    });
}
