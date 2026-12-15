n.d(t, { M: () => eL });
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
    I = n(67480),
    A = n(712868);
function x(e, t) {
    let { paymentSources: n, eligiblePaymentGateways: r } = t;
    return !!(null != e && e in n && (null == r || 0 === r.length || r.includes(n[e].paymentGateway)));
}
function P(e) {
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
let v = (e) => {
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
        f = (0, A.Y)(),
        m = l.useRef(!1),
        y = l.useRef(!1),
        E = l.useCallback(() => {
            if (m.current || y.current) return;
            if (f) {
                m.current = !0;
                return;
            }
            if (x(u, { paymentSources: s, eligiblePaymentGateways: i })) {
                (o(u), (m.current = !0));
                return;
            }
            let e = P({
                isGift: t,
                activeSubscription: n,
                defaultPaymentSourceId: r,
                eligiblePaymentGateways: i,
                paymentSources: s,
            });
            (null != e && s[e] instanceof S.LQ && h.getState().getAppliesWalletBalanceSeparately()) || o(e);
        }, [t, n, r, i, o, u, h, f]);
    l.useEffect(() => {
        a ? E() : (0, g.$o)();
    }, [a, E]);
    let _ = l.useCallback(
        (e) => {
            let { paymentSource: t } = e;
            ((y.current = !0), p(), c(t.id), o(t.id));
        },
        [o, c, p],
    );
    return (
        l.useEffect(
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
var R = n(531260);
function T(e) {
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
    let { endsAt: o } = (0, R.A)({ forceFetch: !1, excludeReverseTrial: !0 });
    return (
        l.useEffect(() => {
            null != o && 0 !== o.valueOf() && s(o);
        }, [o, s]),
        null
    );
}
var b = n(800342),
    M = n(328968),
    k = n(682901);
function L() {
    let e = (0, d.t4)((e) => e.skuIds),
        t = l.useMemo(() => e.filter((e) => !k.oz.includes(e)), [e]),
        n = (0, _.bG)([M.A], () => t.filter((e) => null == M.A.getForSKU(e) && !M.A.isFetchingForSKU(e)), [t]);
    return (
        l.useEffect(() => {
            for (let e of n) (0, b.QB)(e);
        }, [n]),
        null
    );
}
var N = n(459357),
    j = n(566980),
    w = n(830382),
    U = n(543767),
    H = n(570221);
function O(e) {
    return JSON.stringify({ ...e, paymentSourceId: void 0, previousTotal: void 0 });
}
var F = n(666646),
    B = n(11939);
function D(e) {
    let { currency: t } = e,
        { giftCardCurrency: n } = (0, B.h)(),
        { applyWalletBalance: r, previewApplyWalletBalance: l } = (0, d.t4)((e) => ({
            applyWalletBalance: e.applyWalletBalance,
            previewApplyWalletBalance: e.checkoutInvoicePreview?.applyWalletBalance,
        }));
    return { applyWalletBalance: r ?? void 0, currency: (r ?? l) === !0 && null != n ? n : t };
}
function G() {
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
        m = o === j.h.PURCHASING || o === j.h.COMPLETED,
        { applyWalletBalance: C, currency: y } = D({ currency: c.loaded ? c.currency : void 0 }),
        { enabled: E } = (0, N.c)({ location: "HeadlessCheckoutStoreOTPInvoiceFetcher" }),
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
                            if (null != r && r.pricingKey === O(n) && r.paymentSourceId !== n.paymentSourceId)
                                return t.total;
                        })(r.current, e, s),
                        o = await (0, w.NY)({ ...s, previousTotal: u }),
                        c = null != o ? H.A.createFromOTPPreview(o) : null;
                    return (
                        (l = r.current),
                        null != c &&
                            null != s.paymentSourceId &&
                            l.set(c, { paymentSourceId: s.paymentSourceId, pricingKey: O(s) }),
                        c
                    );
                },
                [i],
            )),
            (0, U.$n)(e, a, f));
    return (
        (0, F.F)(g, S),
        l.useEffect(() => {
            h(S);
        }, [S, h]),
        null
    );
}
var K = n(120992);
function Z() {
    let { applicationId: e, skuIds: t } = (0, d.t4)((e) => ({ applicationId: e.applicationId, skuIds: e.skuIds }));
    return ((0, K.c)({ applicationId: e, skuIDs: t }), null);
}
var W = n(166532);
function Y(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [r, i] = (0, U.YV)(t, n),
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
        [r, i] = (0, U.C8)(t, n),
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
function q(e) {
    let { fetchParams: t, refetchKey: n } = e,
        { applyWalletBalance: r, currency: i } = D({ currency: t.currency }),
        { enabled: a } = (0, N.c)({ location: "HeadlessFetchPremiumGiftCheckoutInvoicePreview" }),
        { isSplitPaymentMode: s, giftCardWalletId: u } = (0, d.t4)((e) => ({
            isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: a }),
            giftCardWalletId: e.getGiftCardWallet()?.id,
        })),
        o = null != u && t.paymentSourceId === u,
        c = s && o ? null : t.paymentSourceId,
        [p, h] = (0, U.QQ)({ ...t, paymentSourceId: c, currency: i, applyWalletBalance: r }, n),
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
function Q(e) {
    let { fetchParams: t, refetchKey: n } = e,
        [r, i] = (0, U.YV)(t, n),
        { setRenewalInvoicePreview: a } = (0, d.t4)((e) => ({ setRenewalInvoicePreview: e.setRenewalInvoicePreview }));
    return (
        l.useEffect(() => {
            a(r, i);
        }, [r, i, a]),
        null
    );
}
function V() {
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
        ((t.current = e), n === W.pn.REVIEW && e !== W.pn.REVIEW && (a(null), s(null)));
    }, [e, a, s]),
    null == n && null == i)
        ? null
        : (null != i && i.type,
          (0, r.jsxs)(r.Fragment, {
              children: [
                  null != n &&
                      "subscription_checkout_invoice" === n.type &&
                      (0, r.jsx)(Y, { fetchParams: n.params, refetchKey: u }),
                  null != n &&
                      "subscription_checkout_invoice_get_request" === n.type &&
                      (0, r.jsx)(z, { fetchParams: n.params, refetchKey: u }),
                  null != n &&
                      "premium_one_time_gift_purchase_invoice" === n.type &&
                      (0, r.jsx)(q, { fetchParams: n.params, refetchKey: u }),
                  null != i && (0, r.jsx)(Q, { fetchParams: i.params, refetchKey: u }),
              ],
          }));
}
var X = n(101502),
    J = n(708146),
    $ = n(158317),
    ee = n(428865),
    et = n(624210);
class en {
    checkoutStore;
    isPatchingRef;
    constructor(e, t) {
        ((this.checkoutStore = e), (this.isPatchingRef = t));
    }
    shouldPatchOrder(e) {
        return !(0, ee.L)(e);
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
            let e = await (0, et.iY)({ orderId: t.id, updates: l, expectedRevision: t.revision });
            if (null != e) {
                i(e);
                let { currency: n, ...r } = l;
                if (null != this.pendingOrderUpdates(e, r)) {
                    let e = J.r.report({ site: "order_sync", extra: { orderId: t.id } }, "Order patch was not applied");
                    s(e);
                }
            }
        } catch (e) {
            if (null != (0, $.Bs)(e)) return void (await u(t.id));
            s(J.r.report({ site: "order_sync", extra: { orderId: t.id } }, e));
        } finally {
            ((this.isPatchingRef.current = !1), a(!1));
        }
    }
}
function er() {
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
        s = (0, X.U)({ trackExposure: !1 }),
        u = null != s && s.showPricingOptionToggle;
    return (
        !(function (e) {
            let t = (0, d.Q9)(),
                n = (0, l.useRef)(!1),
                r = (0, l.useMemo)(() => new en(t, n), [t]),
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
                    ...(u && null != i ? { pricingOption: i } : {}),
                    loadId: a.loadId,
                }),
                [e, t, n, r, u, i, a.loadId],
            ),
        ),
        null
    );
}
var el = n(991690),
    ei = n(10716),
    ea = n(578983),
    es = n(627363),
    eu = n(253932);
function eo() {
    let e = (0, d.t4)((e) => e.applicationId),
        { data: t } = (0, es.YY)(e),
        n = eu.Q_.useSetting(),
        r = (0, _.bG)([ei.A], () => ei.A.getFetchState());
    return (
        l.useEffect(() => {
            null != t && t.supportsEmbeddedSurface(el.U.MAIN) && n && null == r && (0, ea.S)();
        }, [t, n, r]),
        null
    );
}
function ec() {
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
function ed() {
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
function ep() {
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
let eh = [
        "BILLING_SUBSCRIPTION_UPDATE_FAIL",
        "GIFT_CODE_REDEEM_FAILURE",
        "PREMIUM_PAYMENT_SUBSCRIBE_FAIL",
        "PREMIUM_PAYMENT_UPDATE_FAIL",
        "SKU_PURCHASE_FAIL",
    ],
    ef = ["BILLING_PAYMENT_FETCH_SUCCESS", "PAYMENT_UPDATE"],
    em = [
        "BILLING_SUBSCRIPTION_UPDATE_START",
        "PAYMENT_AUTHENTICATION_CLEAR_ERROR",
        "PREMIUM_PAYMENT_ERROR_CLEAR",
        "PREMIUM_PAYMENT_SUBSCRIBE_START",
        "PREMIUM_PAYMENT_SUBSCRIBE_SUCCESS",
        "PREMIUM_PAYMENT_UPDATE_SUCCESS",
        "SKU_PURCHASE_START",
        "SKU_PURCHASE_SUCCESS",
    ];
function eC() {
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
            for (let t of eh) C.h.subscribe(t, e);
            for (let e of ef) C.h.subscribe(e, t);
            for (let e of em) C.h.subscribe(e, i);
            return (
                C.h.subscribe("PAYMENT_AUTHENTICATION_ERROR", n),
                C.h.subscribe("PAYMENT_AUTHENTICATION_CANCEL", r),
                () => {
                    for (let t of eh) C.h.unsubscribe(t, e);
                    for (let e of ef) C.h.unsubscribe(e, t);
                    for (let e of em) C.h.unsubscribe(e, i);
                    (C.h.unsubscribe("PAYMENT_AUTHENTICATION_ERROR", n),
                        C.h.unsubscribe("PAYMENT_AUTHENTICATION_CANCEL", r));
                }
            );
        }, [e, t, n, r, i]),
        null
    );
}
var ey = n(83617),
    eE = n(655857),
    e_ = n(652215);
function eg() {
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
        a = l.useMemo(() => (0, eE._r)(n), [n]),
        { subscriptionPlanIdForCurrency: s, hasFetchedRelatedSubscriptionPlans: u } = (0, eE.ow)({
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
                    n.length > 0 && !i && (await (0, ey.c_)(t, n));
                } catch (e) {
                    if (10027 !== e.code) throw e;
                }
                e({ paymentSourceId: t, currency: void 0, loaded: !0 });
            })().catch(e_.tEg);
        }, [t, o, i, e, s, u, r]),
        null
    );
}
let eS = [
        "BILLING_SUBSCRIPTION_UPDATE_START",
        "PAYMENT_AUTHENTICATION_CLEAR_ERROR",
        "PREMIUM_PAYMENT_ERROR_CLEAR",
        "PREMIUM_PAYMENT_SUBSCRIBE_START",
        "PREMIUM_PAYMENT_SUBSCRIBE_SUCCESS",
        "PREMIUM_PAYMENT_UPDATE_SUCCESS",
        "SKU_PURCHASE_START",
        "SKU_PURCHASE_SUCCESS",
    ],
    eI = ["SKU_PURCHASE_FAIL", "PREMIUM_PAYMENT_SUBSCRIBE_FAIL"],
    eA = ["USER_PAYMENT_CLIENT_ADD"];
function ex() {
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
            for (let e of eS) C.h.subscribe(e, n);
            for (let t of eI) C.h.subscribe(t, e);
            for (let e of eA) C.h.subscribe(e, t);
            return () => {
                for (let e of eS) C.h.unsubscribe(e, n);
                for (let t of eI) C.h.unsubscribe(t, e);
                for (let e of eA) C.h.unsubscribe(e, t);
            };
        }, [n, e, t]),
        null
    );
}
function eP() {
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
var ev = n(638398),
    eR = n(260273);
function eT() {
    return (
        !(function () {
            let e = (0, o.s2)(),
                { purchaseState: t, setPurchaseState: n } = (0, d.t4)((e) => ({
                    purchaseState: e.purchaseState,
                    setPurchaseState: e.setPurchaseState,
                }));
            (0, W.zT)(e, t, n);
        })(),
        null
    );
}
let eb = [
    m.C.PREMIUM_CHECKOUT,
    m.C.GUILD_ROLE_CHECKOUT,
    m.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT,
    m.C.GUILD_BOOST_CHECKOUT,
    m.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT,
];
function eM(e) {
    var t, n;
    let { checkoutInitParameters: i = eR.rc, loadId: a, discoverySessionId: s, children: o } = e,
        { order: c, isOrderCreationEnabled: C } = (0, ev._5)(),
        y = (0, A.d)(),
        g = (0, h.A)(() => {
            let e = c?.id ?? a ?? (0, p.A)();
            return (
                f.A.addBreadcrumb({ message: `Checkout session ID: ${e}` }),
                { loadId: e, discoverySessionId: s, startTime: Date.now() }
            );
        }),
        {
            initialCheckoutPaymentSourceId: S,
            defaultPaymentSourceId: R,
            eligiblePaymentGateways: b,
            hasFetchedPaymentSources: M,
            paymentSources: k,
            hasPaymentSources: N,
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
                    return x(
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
                        : (P(e) ?? null);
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
        [j] = l.useState(() => {
            let e = {
                startedPaymentFlowWithPaymentSources: null,
                startingPremiumSubscriptionPlanId: null != i.activeSubscription ? i.activeSubscription?.planId : null,
            };
            return (
                M && (e.startedPaymentFlowWithPaymentSources = N),
                (0, d.y$)({
                    checkoutInitParameters: i,
                    startingValues: e,
                    contextMetadata: g,
                    order: c,
                    initialPaymentSourceId: y && null != c ? (c.billing_facet?.payment_source_id ?? null) : S,
                    initialCurrency: C
                        ? void 0
                        : (0, eE.el)({
                              activeSubscription: i.activeSubscription,
                              skuIds: i.skuIds,
                              paymentSourceId: S,
                              isGift: i.isGift,
                          }),
                })
            );
        });
    l.useEffect(() => {
        j.getState().setCheckoutInitParameters(i);
    }, [j, i]);
    let w = ((t = i.purchaseType), null != (n = i.unifiedCheckoutFlow) && t === e_.VVm.SUBSCRIPTION && eb.includes(n)),
        U = i.unifiedCheckoutFlow === m.C.GUILD_ROLE_CHECKOUT,
        H = i.purchaseType === e_.VVm.ONE_TIME && i.unifiedCheckoutFlow !== m.C.ORB_CHECKOUT,
        O = !C && H;
    return (0, r.jsxs)(d.Ni, {
        value: j,
        children: [
            (0, r.jsx)(T, { hasFetchedPaymentSources: M, hasPaymentSources: N }),
            (0, r.jsx)(eT, {}),
            (0, r.jsx)(eC, {}),
            i.unifiedCheckoutFlow !== m.C.ORB_CHECKOUT && (0, r.jsx)(ex, {}),
            (0, r.jsx)(eP, {}),
            (0, r.jsx)(eo, {}),
            (0, r.jsx)(eg, {}),
            (0, r.jsx)(er, {}),
            (0, r.jsx)(ec, {}),
            (0, r.jsx)(ep, {}),
            (0, r.jsx)(ed, {}),
            (0, r.jsx)(E, {}),
            (0, r.jsx)(v, {
                isGift: i.isGift,
                activeSubscription: i.activeSubscription,
                defaultPaymentSourceId: R,
                eligiblePaymentGateways: b,
                hasFetchedPaymentSources: M,
                paymentSources: k,
                initialPaymentSourceId: i.sharedCheckoutParams.initialPaymentSourceId,
            }),
            w && (0, r.jsx)(V, {}),
            U && (0, r.jsx)(L, {}),
            H && (0, r.jsx)(Z, {}),
            O && (0, r.jsx)(G, {}),
            o,
        ],
    });
}
var ek = n(783327);
function eL(e) {
    let {
            stepConfigs: t,
            breadcrumbs: n,
            loadId: i,
            discoverySessionId: s,
            purchaseType: u = e_.VVm.SUBSCRIPTION,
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
                sharedCheckoutParams: d.sharedCheckoutParams ?? eR.iz,
                activeSubscription: d.activeSubscription ?? null,
                excludeSubscriptionPlansBySKU: d.excludeSubscriptionPlansBySKU ?? !1,
                purchaseType: u,
                defaultPlanId: d.defaultPlanId,
                customCheckoutFlow: c ?? f,
                unifiedCheckoutFlow: d.unifiedCheckoutFlow,
                paymentGateway: d.paymentGateway,
                applicationId: d.applicationId ?? k.tv,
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
        children: (0, r.jsx)(eM, {
            loadId: i,
            discoverySessionId: s,
            checkoutInitParameters: m,
            children: (0, r.jsx)(eN, { ...d, skuIDs: h, purchaseType: u }),
        }),
    });
}
function eN(e) {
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
        children: (0, r.jsx)(ek.R, {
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
