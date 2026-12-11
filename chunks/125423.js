n.d(t, { Ni: () => eE, y$: () => eh, t4: () => ef, Q9: () => eA });
var i = n(882035),
    r = n(136857),
    a = n(428865),
    s = n(315069),
    l = n(570221),
    o = n(740286),
    d = n(737291),
    c = n.n(d),
    u = n(580630);
function _(e) {
    return new (c())(e.amount).dividedBy(10 ** e.exponent).toNumber();
}
function E(e) {
    return (0, u.$g)(_(e), e.currency, { convertToMajorUnits: !1 });
}
class A extends s.A {
    id;
    quantity;
    price;
    total;
    addOnPlans;
    discount;
    static createFromServer(e) {
        return new A({
            id: e.id,
            quantity: e.quantity,
            price: e.price,
            total: e.total,
            addOnPlans: e.add_on_plans ?? [],
            discount: e.discount ?? null,
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.quantity = e.quantity),
            (this.price = e.price),
            (this.total = e.total),
            (this.addOnPlans = e.addOnPlans ?? []),
            (this.discount = e.discount ?? null));
    }
    getPlanQuantities() {
        let e = new Map([[this.id, this.quantity]]);
        for (let t of this.addOnPlans) e.set(t.id, (e.get(t.id) ?? 0) + t.quantity);
        return e;
    }
    matchesItems(e) {
        var t = this.getPlanQuantities(),
            n = (function (e) {
                let t = new Map();
                for (let { planId: n, quantity: i } of e) t.set(n, (t.get(n) ?? 0) + i);
                return t;
            })(e);
        if (t.size !== n.size) return !1;
        for (let [e, i] of t) if (n.get(e) !== i) return !1;
        return !0;
    }
    getPriceString() {
        return E(this.total);
    }
    getRegularPriceString() {
        return E(this.price);
    }
    getDiscountedPriceString() {
        return null != this.discount ? E(this.discount.discounted_price) : null;
    }
    getAddOnPrice() {
        if (0 === this.addOnPlans.length) return null;
        let { currency: e, exponent: t } = this.addOnPlans[0].price;
        return {
            majorUnits: _({
                currency: e,
                exponent: t,
                amount: this.addOnPlans.reduce((e, t) => e + t.price.amount * t.quantity, 0),
            }),
            currency: e,
        };
    }
}
class f extends s.A {
    paymentSources;
    storeCountry;
    allowedCurrencies;
    availablePlans;
    static createFromOrder(e) {
        let t = e?.checkout_context;
        return null == t
            ? null
            : new f({
                  paymentSources: t.payment_sources ?? [],
                  storeCountry: null != t.store_country ? t.store_country.country : null,
                  allowedCurrencies: t.allowed_currencies ?? [],
                  availablePlans: (t.available_plans ?? []).map(A.createFromServer),
              });
    }
    constructor(e) {
        (super(),
            (this.paymentSources = e.paymentSources ?? []),
            (this.storeCountry = e.storeCountry ?? null),
            (this.allowedCurrencies = e.allowedCurrencies ?? []),
            (this.availablePlans = e.availablePlans ?? []));
    }
    getAvailablePlanForItems(e) {
        return this.availablePlans.find((t) => t.matchesItems(e)) ?? null;
    }
}
class h extends s.A {
    subscriptionId;
    subscriptionPreview;
    updateType;
    resetBillingCycle;
    static createFromServer(e) {
        var t, n;
        return null == e
            ? null
            : new h({
                  subscriptionId: e.subscription_id ?? null,
                  subscriptionPreview:
                      null == (t = e.subscription_preview)
                          ? null
                          : {
                                currency: t.currency,
                                countryCode: t.country_code,
                                subscriptionTrialId: t.subscription_trial_id ?? null,
                                renewalInfo:
                                    null == (n = t.renewal_info)
                                        ? null
                                        : {
                                              price: n.price,
                                              currency: n.currency,
                                              renewalLineItems: (n.renewal_line_items ?? []).map((e) => ({
                                                  refOrderLineItemId: e.ref_order_line_item_id,
                                                  price: e.price,
                                              })),
                                          },
                                subscriptionType: t.subscription_type ?? null,
                            },
                  updateType: e.update_type ?? null,
                  resetBillingCycle: e.reset_billing_cycle ?? !1,
              });
    }
    constructor(e) {
        (super(),
            (this.subscriptionId = e.subscriptionId ?? null),
            (this.subscriptionPreview = e.subscriptionPreview ?? null),
            (this.updateType = e.updateType ?? null),
            (this.resetBillingCycle = e.resetBillingCycle ?? !1));
    }
}
var I = n(679677),
    p = n(818348);
let m = new Set([I.j.PAYMENT_SOURCE_INVALID_BILLING_ADDRESS, I.j.PAYMENT_SOURCE_REQUIRED]);
class g extends s.A {
    paymentGateway;
    paymentSourceId;
    currency;
    pricingOption;
    invoicePreview;
    static createFromOrder(e) {
        let t = e.billing_facet;
        return null == t
            ? null
            : new g({
                  paymentGateway: t.payment_gateway,
                  paymentSourceId: t.payment_source_id ?? null,
                  currency: t.currency ?? null,
                  pricingOption: t.pricing_option ?? null,
                  invoicePreview: l.Y.createInvoiceFromOrder(e),
              });
    }
    constructor(e) {
        (super(),
            (this.paymentGateway = e.paymentGateway),
            (this.paymentSourceId = e.paymentSourceId ?? null),
            (this.currency = e.currency ?? null),
            (this.pricingOption = e.pricingOption ?? null),
            (this.invoicePreview = e.invoicePreview ?? null));
    }
    get fiatCurrency() {
        return this.paymentGateway === p.kM.VIRTUAL_CURRENCY ? null : this.currency;
    }
}
class T extends s.A {
    id;
    status;
    revision;
    orderLineItems;
    billingFacetRecord;
    externalGatewayFacet;
    giftingFacet;
    subscriptionFacet;
    promotionsFacet;
    checkoutContextRecord;
    createdAt;
    unsatisfiedConstraints;
    static createFromServer(e) {
        return new T({
            id: e.id,
            status: e.status,
            revision: e.revision,
            orderLineItems: e.order_line_items,
            billingFacetRecord: g.createFromOrder(e),
            externalGatewayFacet: e.external_gateway_facet ?? null,
            giftingFacet: e.gifting_facet ?? null,
            checkoutContextRecord: f.createFromOrder(e),
            createdAt: e.created_at,
            unsatisfiedConstraints: e.unsatisfied_constraints ?? [],
            subscriptionFacet: h.createFromServer(e.subscription_facet),
            promotionsFacet: e.promotions_facet ?? null,
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.status = e.status),
            (this.revision = e.revision),
            (this.orderLineItems = e.orderLineItems ?? []),
            (this.billingFacetRecord = e.billingFacetRecord ?? null),
            (this.externalGatewayFacet = e.externalGatewayFacet ?? null),
            (this.giftingFacet = e.giftingFacet ?? null),
            (this.subscriptionFacet = e.subscriptionFacet ?? null),
            (this.promotionsFacet = e.promotionsFacet ?? null),
            (this.checkoutContextRecord = e.checkoutContextRecord ?? null),
            (this.createdAt = e.createdAt),
            (this.unsatisfiedConstraints = e.unsatisfiedConstraints ?? []));
    }
    getInvoicePreview() {
        return null == this.billingFacetRecord ? null : this.billingFacetRecord.invoicePreview;
    }
    getGoogleOfferId() {
        let e = this.promotionsFacet?.applied_promotions ?? [];
        return e.find((e) => null != e.google_offer_id)?.google_offer_id ?? null;
    }
    getBlockingConstraint() {
        return (0, o.VX)(this.status, this.unsatisfiedConstraints);
    }
    getBlockingConstraintMessage(e) {
        let t = this.getBlockingConstraint();
        return null != t ? (0, o.f$)(t, e) : null;
    }
    getMissingPreviewReasonCode() {
        for (let { reason_code: e } of this.unsatisfiedConstraints) if (m.has(e)) return e;
        return null;
    }
}
var S = n(566980),
    N = n(371710),
    C = n(424776),
    O = n(786300);
n(205816);
var R = n(462180);
function L(e, t) {
    if ((0, R.x)(e, t)) return !0;
    if (y(e) && y(t)) {
        let n = Object.keys(e);
        if (n.length !== Object.keys(t).length) return !1;
        for (let i of n) if (!Object.hasOwn(t, i) || !(0, R.x)(e[i], t[i])) return !1;
        return !0;
    }
    return !1;
}
function y(e) {
    if ("object" != typeof e || null == e) return !1;
    let t = Object.getPrototypeOf(e);
    return t === Object.prototype || null === t;
}
var b = n(563020),
    D = n(826469),
    v = n(927578),
    P = n(652215),
    M = n(682901);
function U(e, t) {
    return null != e && null != e.checkout_context
        ? e.checkout_context
        : null != t && null != t.checkoutContext
          ? t.checkoutContext
          : null;
}
function w(e) {
    return null == e
        ? { isPremiumPurchase: !0, isPremiumGroupPurchase: !1 }
        : { isPremiumPurchase: (0, v.ys)(e), isPremiumGroupPurchase: e === M.gD.PREMIUM_GROUP_MONTH };
}
function G(e) {
    return e.type !== P.hes.TDS_WALLET;
}
function x(e, t) {
    if (null == e) return null;
    if ("subscription_checkout_invoice_get_request" === e.type) return e;
    let n = t().contextMetadata.loadId;
    return e.params.loadId !== n ? { ...e, params: { loadId: n, ...e.params } } : e;
}
var k = n(260273),
    F = n(219538),
    B = n(811315),
    V = n.n(B),
    H = n(158317),
    j = n(26279);
let W = { lastOrderUpdateRevision: 0 };
var Y = n(158032),
    K = n(830382),
    $ = n(708146),
    z = n(558740),
    X = n(146587);
let q = [P.__0.COMPLETED, P.__0.FAILED, P.__0.CANCELED],
    Q = {
        paymentAuthError: null,
        isAwaitingPaymentAuthentication: !1,
        awaitingPaymentId: null,
        paymentAuthWasCancelled: !1,
    };
(j.u4.ORBS, j.u4.SPLIT_FIAT_ORBS);
var Z = n(155718),
    J = n(202613);
function ee(e) {
    return null == e ? null : e.taxInclusive ? e.total : e.total - e.tax;
}
function et(e) {
    let { checkoutInvoicePreview: t, renewalInvoicePreview: n } = e,
        i = ee(t),
        r = ee(n);
    return 0 === i && null != r ? { subtotal: r, total: n?.total ?? null } : { subtotal: i, total: t?.total ?? null };
}
var en = n(442467),
    ei = n(120700),
    er = n(60498),
    ea = n(705822),
    es = n(800471),
    el = n(416226),
    eo = n(600534),
    ed = n(113457),
    ec = n(742655),
    eu = n(998312),
    e_ = n(860841);
let [eE, eA] = (0, O.A)();
function ef(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : L;
    return eA()(e, t);
}
function eh(e) {
    let {
        checkoutInitParameters: t,
        startingValues: n,
        contextMetadata: s,
        order: d,
        initialPaymentSourceId: c,
        initialCurrency: u,
    } = e;
    return (0, i.h)((e, i) => {
        let _,
            E,
            A =
                ((_ = { checkoutContext: null, checkoutPaymentSources: [] }),
                {
                    isPremiumPurchase: () => w(i().selectedPlanId).isPremiumPurchase,
                    isPremiumGroupPurchase: () => w(i().selectedPlanId).isPremiumGroupPurchase,
                    selectedPlanAttributes: () => w(i().selectedPlanId),
                    premiumDiscountOffer: () => i().premiumDiscountInfo.discountOffer ?? null,
                    premiumDiscountPercent: () => {
                        let e = i().premiumDiscountInfo.discountOffer;
                        return null != e ? e.discount.amount : null;
                    },
                    isPremiumDiscountAppliedToCheckoutInvoice: () => {
                        let { discountOffer: e } = i().premiumDiscountInfo,
                            t = i().checkoutInvoicePreview;
                        return null != e && null != e.discount && null != t && (0, b.Ro)(t, e.discount.id);
                    },
                    isCheckoutInvoicePreviewLoading: () => {
                        let e = i().fetchCheckoutInvoicePreviewRequest,
                            t = null == i().checkoutInvoicePreview && null == i().checkoutInvoiceError;
                        return null != e && t;
                    },
                    checkoutContext: () => {
                        let { order: e, checkoutInvoicePreview: t } = i();
                        return U(e, t);
                    },
                    hasCheckoutContextLoaded: () => null != i().get("checkoutContext"),
                    checkoutStoreCountry: () => {
                        let e = i().get("checkoutContext");
                        return null == e ? null : null != e.store_country ? e.store_country.country : null;
                    },
                    checkoutPaymentOptions: () => i().order?.checkout_context?.payment_options ?? null,
                    checkoutOrderSummary: () => i().order?.billing_facet?.invoice_preview?.order_summary ?? null,
                    checkoutSelectedPricingOption: () => {
                        let { pricingOption: e, orderRecord: t } = i();
                        return e ?? t?.billingFacetRecord?.pricingOption ?? null;
                    },
                    checkoutSelectedCurrency: () => i().checkoutPriceOptions.currency ?? null,
                    checkoutPaymentSources: () => {
                        let e = i().get("checkoutContext");
                        e !== _.checkoutContext &&
                            ((_.checkoutContext = e),
                            (_.checkoutPaymentSources =
                                null == e || null == e.payment_sources
                                    ? []
                                    : e.payment_sources.map(D.A.createFromCheckoutContext)));
                        return _.checkoutPaymentSources;
                    },
                    checkoutSelectedPaymentSource: () => {
                        let { get: e, paymentSourceId: t } = i();
                        return e("checkoutPaymentSources").find((e) => e.id === t) ?? null;
                    },
                    hasFiatCheckoutPaymentSources: () => i().get("checkoutPaymentSources").some(G),
                    isCheckoutDataLoading: () => {
                        let {
                            order: e,
                            checkoutInvoicePreview: t,
                            checkoutInvoiceError: n,
                            purchasePreviewError: r,
                            getMissingPreviewReasonCode: a,
                        } = i();
                        return null == n && null == r && ((null == t && null == a()) || null == U(e, t));
                    },
                    primaryInvoicesError: () => i().checkoutInvoiceError ?? i().renewalInvoiceError,
                });
        return {
            ...(0, k.p5)(e, i, t),
            ...{
                startedPaymentFlowWithPaymentSources: n.startedPaymentFlowWithPaymentSources,
                startingPremiumSubscriptionPlanId: n.startingPremiumSubscriptionPlanId,
                startingFractionalPremiumEndsAt: null,
                captureStartingPremiumSubscriptionPlanId: (t) => {
                    null == i().startingPremiumSubscriptionPlanId && e({ startingPremiumSubscriptionPlanId: t });
                },
                captureStartingFractionalPremiumEndsAt: (t) => {
                    null == i().startingFractionalPremiumEndsAt && e({ startingFractionalPremiumEndsAt: t });
                },
                captureStartingPaymentFlowWithPaymentSources: (t) => {
                    null == i().startedPaymentFlowWithPaymentSources && e({ startedPaymentFlowWithPaymentSources: t });
                },
                startingIsInPastDueCheckout: null,
                setStartingIsInPastDueCheckout: (t) => {
                    null == i().startingIsInPastDueCheckout && e({ startingIsInPastDueCheckout: t });
                },
            },
            ...{
                fetchSetupIntentRequestKey: null,
                fetchSetupIntentPromise: null,
                getOrCreateSetupIntent: function (t) {
                    let { forceRecreate: n = !1 } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                        r = JSON.stringify(t),
                        { fetchSetupIntentRequestKey: a, fetchSetupIntentPromise: s, clearFetchSetupIntent: l } = i();
                    if (!n && null != s && a === r) return s;
                    let o = (0, F.w)({ body: t });
                    return (
                        e({ fetchSetupIntentRequestKey: r, fetchSetupIntentPromise: o }),
                        o.catch(() => {
                            i().fetchSetupIntentPromise === o && l();
                        }),
                        o
                    );
                },
                clearFetchSetupIntent: () => {
                    e({ fetchSetupIntentRequestKey: null, fetchSetupIntentPromise: null });
                },
                linkWalletEnabled: !0,
                setLinkWalletEnabled: (t) => {
                    e({ linkWalletEnabled: t });
                },
            },
            ...(function (e, t) {
                let n = !1,
                    i = !1,
                    r = 0,
                    a = new Map();
                async function s(e) {
                    let n = (r += 1),
                        i = await (0, H.r$)(e),
                        { order: s, storeServerOrder: l } = t();
                    if (null == i || null == s || i.id !== s.id || i.revision < s.revision) return;
                    let o = a.get(i.id);
                    (i.revision === s.revision && null != o && o.revision === i.revision && n < o.fetchNumber) ||
                        (null != i.checkout_context && a.set(i.id, { revision: i.revision, fetchNumber: n }), l(i));
                }
                return {
                    ...W,
                    handleOrderUpdate: (n) => {
                        let { orderId: i, revision: r } = n,
                            { order: a } = t();
                        null != i &&
                            null != r &&
                            null != a &&
                            a.id === i &&
                            e((e) => (r > e.lastOrderUpdateRevision ? { lastOrderUpdateRevision: r } : e));
                    },
                    storeServerOrder: (e) => {
                        let { order: n, setOrder: i, setOrderCheckoutContext: r } = t();
                        null != n &&
                            n.id === e.id &&
                            (e.revision > n.revision
                                ? i(e)
                                : e.revision !== n.revision ||
                                  null == e.checkout_context ||
                                  V()(e.checkout_context, n.checkout_context) ||
                                  r(e.checkout_context));
                    },
                    fetchAndStoreOrder: s,
                    refreshCheckoutContext: async function e() {
                        let { order: r } = t();
                        if (null != r) {
                            if (n) {
                                i = !0;
                                return;
                            }
                            n = !0;
                            try {
                                await s(r.id);
                            } finally {
                                n = !1;
                            }
                            i && ((i = !1), await e());
                        }
                    },
                    getIsOrderLocked: () => {
                        let { order: e, isOrderSyncing: n, isOrderSigning: i } = t();
                        return null != e && (n || i);
                    },
                    getIsOrderSigningInProgress: () => {
                        let { order: e } = t();
                        return null != e && e.status === j.Re.SIGNING_IN_PROGRESS;
                    },
                    getIsOrderAwaitingSettlement: () => t().isOrderSigning && t().getIsOrderSigningInProgress(),
                    getBlockingOrderConstraint: () => {
                        let { orderRecord: e, purchaseError: n } = t();
                        if (null == e) return null;
                        if (n instanceof H.FY) {
                            let t = n.order;
                            if (t.id === e.id && t.revision >= e.revision)
                                return (0, o.VX)(
                                    t.status,
                                    null != t.unsatisfied_constraints ? t.unsatisfied_constraints : [],
                                );
                        }
                        return e.getBlockingConstraint();
                    },
                    getBlockingOrderConstraintReasonCode: () => {
                        let e = t().getBlockingOrderConstraint();
                        return null != e ? e.reason_code : null;
                    },
                    getBlockingOrderConstraintMessage: (e) => {
                        let n = t().getBlockingOrderConstraint();
                        return null != n ? (0, o.f$)(n, e) : null;
                    },
                    getMissingPreviewReasonCode: () => t().orderRecord?.getMissingPreviewReasonCode() ?? null,
                };
            })(e, i),
            ...{
                ...Q,
                handlePaymentFailure: (t) => {
                    let { error: n, loadId: a } = t;
                    if (a !== i().contextMetadata.loadId) return;
                    let { code: s, paymentId: l } = n;
                    if (s !== r.tG.CONFIRMATION_REQUIRED && s !== r.tG.AUTHENTICATION_REQUIRED) {
                        i().isAwaitingPaymentAuthentication && e({ isAwaitingPaymentAuthentication: !1 });
                        return;
                    }
                    i().isAwaitingPaymentAuthentication ||
                        (e({
                            isAwaitingPaymentAuthentication: !0,
                            awaitingPaymentId: l ?? null,
                            paymentAuthWasCancelled: !1,
                        }),
                        s === r.tG.AUTHENTICATION_REQUIRED &&
                            (async function (e) {
                                if (null == e) return;
                                let t = z.w1.getPendingPaymentChallenge(),
                                    { error: n } = await (0, z.ap)(e);
                                null != n &&
                                    $.r.report(
                                        {
                                            site: "payment_authentication",
                                            extra: {
                                                paymentId: e,
                                                ...(null != t
                                                    ? {
                                                          pending_challenge_payment_id: t.paymentId,
                                                          pending_challenge_same_payment: t.paymentId === e,
                                                          pending_challenge_for_ms: Date.now() - t.startedAt,
                                                      }
                                                    : {}),
                                            },
                                        },
                                        n,
                                    );
                            })(l));
                },
                handlePaymentUpdate: (t) => {
                    let { payment: n } = t;
                    if (i().isAwaitingPaymentAuthentication && n.id === i().awaitingPaymentId && q.includes(n.status)) {
                        if (n.status === P.__0.FAILED) {
                            let t = n.metadata?.billing_error_code,
                                i = t === r.tG.BILLING_INSUFFICIENT_FUNDS ? t : null;
                            e({
                                isAwaitingPaymentAuthentication: !1,
                                awaitingPaymentId: null,
                                paymentAuthError: new r.Ay(X.intl.string(X.t.khEaRI), i),
                            });
                            return;
                        }
                        (e({ isAwaitingPaymentAuthentication: !1, awaitingPaymentId: null, paymentAuthError: null }),
                            (0, Y.ET)(),
                            (0, K.T3)());
                    }
                },
                handlePaymentAuthenticationError: (t) => {
                    let { error: n } = t;
                    e({ paymentAuthError: n, isAwaitingPaymentAuthentication: !1 });
                },
                handlePaymentAuthenticationCancel: () => {
                    e({
                        isAwaitingPaymentAuthentication: !1,
                        awaitingPaymentId: null,
                        paymentAuthError: null,
                        paymentAuthWasCancelled: !0,
                    });
                },
                resetPaymentAuthentication: () => e({ ...Q }),
            },
            ...(0, ea.e)(e, i),
            ...{
                getPaymentOptionsDisplay: (e) => {
                    var t;
                    let { isOneButtonOneCheckoutEnabled: n } = e;
                    return (
                        (t = i().get("checkoutPaymentOptions")),
                        n && null != t
                            ? {
                                  showGiftCardToggle: t.allow_gift_card_payment,
                                  showPaymentSourceDropdown: t.allow_payment_source_dropdown,
                                  showCurrencySelect: t.allow_currency_selection,
                              }
                            : null
                    );
                },
            },
            ...((E = []),
            {
                getPaymentSourceNotices: () => {
                    let e = i().get("checkoutContext")?.payment_notices;
                    return null == e ? E : e.filter((e) => e.subject_type === Z.SV.PAYMENT_SOURCE);
                },
                getDropdownPaymentSources: () => i().get("checkoutPaymentSources").filter(G),
                getGiftCardWallet: () =>
                    i()
                        .get("checkoutPaymentSources")
                        .find((e) => e.source instanceof J.LQ) ?? null,
                getWalletCoverageSubtotal: () => et(i()).subtotal,
                getWalletCoverageTotal: () => et(i()).total,
                getIsWalletCoverageLoading: () => {
                    let e = i();
                    return (
                        0 === ee(e.checkoutInvoicePreview) &&
                        (function (e) {
                            let {
                                fetchRenewalInvoicePreviewRequest: t,
                                renewalInvoicePreview: n,
                                renewalInvoiceError: i,
                            } = e;
                            return null != t && null == n && null == i;
                        })(e)
                    );
                },
                getWalletLegBalance: () => {
                    let e = i().checkoutInvoicePreview?.paymentLegs;
                    if (null == e) return null;
                    let t = e.find((e) => e.payment_gateway === P.kM_.TDS && null != e.available_balance);
                    return t?.available_balance ?? null;
                },
                getIsSplitPaymentMode: (e) => {
                    let { giftCardsEnabled: t } = e,
                        n = i();
                    return t && null != n.getGiftCardWallet() && n.getAppliesWalletBalanceSeparately();
                },
                getAppliesWalletBalanceSeparately: () => {
                    let e = i();
                    return (
                        null !=
                        (e.checkoutInvoicePreview?.applyWalletBalance ?? e.order?.billing_facet?.apply_wallet_balance)
                    );
                },
                getEffectivePaymentSourceId: (e) => {
                    let { isSplitPaymentMode: t } = e,
                        n = i(),
                        { paymentSourceId: r, pendingPaymentSourceId: a } = n;
                    if (null != a && r === a) return a;
                    let s = (function (e) {
                        let { paymentSourceId: t } = e;
                        if (null == t) return null;
                        let n = e.getDropdownPaymentSources().find((e) => e.id === t);
                        return null != n && n.enabled ? n.id : null;
                    })(n);
                    if (t) return s;
                    let l = n.getGiftCardWallet();
                    return null != l && l.enabled && r === l.id ? l.id : s;
                },
                getWalletSettlesCheckoutAlone: (e) => {
                    let { isSplitPaymentMode: t, walletCoversTotal: n } = e,
                        r = i(),
                        a = r.getGiftCardWallet();
                    return (
                        !!t &&
                        null != a &&
                        !!a.enabled &&
                        !!n &&
                        (r.applyWalletBalance ?? r.checkoutInvoicePreview?.applyWalletBalance) === !0 &&
                        !r.getDropdownPaymentSources().some((e) => e.enabled)
                    );
                },
                getIsInvoiceTotalPaidByWallet: () => {
                    let e = i(),
                        t = e.getGiftCardWallet();
                    if (null == t || !t.enabled) return !1;
                    let { checkoutInvoicePreview: n, paymentSourceId: r, applyWalletBalance: a } = e,
                        s =
                            (null === a || !0 === a) &&
                            null != n &&
                            n.hasGiftCardBalanceApplied &&
                            0 >= n.getAmountDue(),
                        l = r === t.id;
                    return s || l;
                },
            }),
            ...(function (e) {
                let t = [],
                    n = { premiumPlanOptions: null };
                function i(t) {
                    let { defaultPlanId: n, isGift: i, get: r } = e();
                    try {
                        return (0, v.Tm)({
                            skuId: t,
                            isPremium: r("isPremiumPurchase"),
                            defaultPlanId: n,
                            isThreeMonthGiftingEnabled:
                                i && t === M.pe.TIER_2 && (0, eo.J)({ location: "PremiumCheckoutStoreSlice" }),
                        });
                    } catch (e) {
                        return null;
                    }
                }
                return {
                    getPremiumInvoicePlanId: () => {
                        let { selectedPlanId: t, getGiftSubscriptionPlanId: n } = e();
                        return n() ?? t ?? null;
                    },
                    getIsPlanSwitchLoading: () => {
                        let { checkoutInvoicePreview: t, getPremiumInvoicePlanId: n } = e(),
                            i = n();
                        return null != t && null != i && null == t.findInvoiceItemByPlanId(i);
                    },
                    getShouldDisallowPlanSelection: () => {
                        let t = e().getTenantParams(eu.C.PREMIUM_CHECKOUT);
                        return null != t && (t.shouldDisallowPlanSelection ?? !1);
                    },
                    getHasPreviousStepOutsideCheckout: () => {
                        let t = e().getTenantParams(eu.C.PREMIUM_CHECKOUT);
                        return null != t && (t.hasPreviousStepOutsideCheckout ?? !1);
                    },
                    getIsInOneStepSubscriptionCheckout: (t) => {
                        let { isTrial: n, selectedSkuId: i } = t,
                            {
                                isGift: r,
                                selectedSkuId: a,
                                startedPaymentFlowWithPaymentSources: s,
                                getShouldDisallowPlanSelection: l,
                                getIsExpressCheckoutEnabled: o,
                            } = e();
                        return (
                            !!l() ||
                            (function (e) {
                                let {
                                    isTrial: t,
                                    isGift: n,
                                    selectedSkuId: i,
                                    startedPaymentFlowWithPaymentSources: r,
                                    canPayWithoutSavedPaymentSource: a = !1,
                                } = e;
                                return !t && !n && null != i && M.oz.includes(i) && (!!r || a);
                            })({
                                isTrial: n,
                                isGift: r,
                                selectedSkuId: i ?? a,
                                startedPaymentFlowWithPaymentSources: s,
                                canPayWithoutSavedPaymentSource: o(),
                            })
                        );
                    },
                    getVerifiedTrialId: () => {
                        let {
                                sharedCheckoutParams: { trialId: t },
                                selectedSkuId: n,
                                get: i,
                                getTenantParams: r,
                            } = e(),
                            a = r(eu.C.PREMIUM_CHECKOUT),
                            s = null != a ? a.referralTrialOfferId : void 0,
                            l = i("isPremiumPurchase"),
                            o = t ?? s ?? null,
                            d = null != o ? (0, el.m)(o) : [];
                        return null != o && (!l || d.includes(n)) ? o : null;
                    },
                    getEffectivePlanGroup: () => {
                        let {
                            sharedCheckoutParams: { planGroup: n },
                            selectedPlanId: i,
                        } = e();
                        if (null != n && (null == i || n.includes(i))) return n;
                        if (null != i) {
                            if ((0, v.xq)(i)) return M.LE;
                            if ((0, v.z4)(i)) return M.DA;
                        }
                        return t;
                    },
                    getPremiumPlanOptionsOrNull: () => {
                        let t = i(e().selectedSkuId);
                        return null == t
                            ? null
                            : V()(t, n.premiumPlanOptions)
                              ? n.premiumPlanOptions
                              : ((n.premiumPlanOptions = t), t);
                    },
                    getInitialPlanId: (t) => {
                        let {
                                defaultPlanId: n,
                                selectedSkuId: i,
                                activeSubscription: r,
                                sharedCheckoutParams: a,
                                getAvailableDefaultPlanId: s,
                            } = e(),
                            { initialPlanId: l, continueSessionToInitialStep: o } = a;
                        if (null == n || null == o) return l === M.gD.PREMIUM_GROUP_MONTH ? void 0 : l;
                        let d = t ?? i;
                        return s({ skuId: d }) ?? (0, es.x)(d, r);
                    },
                    getAvailableDefaultPlanId: function () {
                        let { skuId: t } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                            { defaultPlanId: n, selectedSkuId: r } = e();
                        if (null == n) return;
                        let a = i(t ?? r);
                        return null == a || 0 === a.length || a.includes(n) ? n : void 0;
                    },
                    getPremiumInvoiceDiscriminator: (t) => {
                        let { isTrial: n } = t,
                            { isGift: i, getGiftSubscriptionPlanId: r } = e();
                        return null != r()
                            ? e_.u$.SUBSCRIPTION_NEW_PURCHASE
                            : i
                              ? e_.u$.PREMIUM_GIFT
                              : n
                                ? e_.u$.PREMIUM_WITH_TRIAL
                                : e_.u$.SUBSCRIPTION_NEW_PURCHASE;
                    },
                    getPremiumDiscriminatedInvoicePreview: (t) => {
                        let { invoiceError: n, isTrial: i } = t,
                            { getPremiumInvoiceDiscriminator: r, getGenericDiscriminatedInvoicePreview: a } = e();
                        return a({ invoiceTypeDiscriminator: r({ isTrial: i }), invoiceError: n });
                    },
                    getGenericDiscriminatedInvoicePreview: (t) => {
                        let { invoiceTypeDiscriminator: n, invoiceError: i } = t,
                            {
                                checkoutInvoicePreview: r,
                                renewalInvoicePreview: a,
                                getIsPlanSwitchLoading: s,
                                get: l,
                            } = e(),
                            o = l("primaryInvoicesError");
                        return null == r
                            ? null
                            : (0, e_.Qh)({
                                  invoiceTypeDiscriminator: n,
                                  checkoutInvoicePreview: r,
                                  renewalInvoicePreview: a,
                                  planSwitchLoading: s(),
                                  error: o ?? i,
                              });
                    },
                    getInvoiceSubscriptionPeriodEnd: () => {
                        let { checkoutInvoicePreview: t } = e();
                        if (null != t) return t.subscriptionPeriodEnd;
                    },
                    getInvoiceHasQuantityDiscount: () => {
                        let { checkoutInvoicePreview: t, getPremiumInvoicePlanId: n } = e(),
                            i = n();
                        if (null == t || null == i) return !1;
                        let { subscriptionPlanInvoiceItem: r } = (0, b.Sb)(t, i);
                        return r?.discounts.some((e) => e.type === Z.iS.QUANTITY_DISCOUNT) ?? !1;
                    },
                    getHasQuantityDiscount: () => {
                        let { isGift: t, quantity: n, getInvoiceHasQuantityDiscount: i } = e();
                        return i() || (t && null != (0, ec.t8)(n));
                    },
                    getShouldShowSelectFreeSkuStep: () => {
                        let { isGift: t, selectedPlanId: n, claimableGiftingPromotionRewards: i } = e(),
                            r = null != i && i.length > 0;
                        return t && (0, ed.H)(n) && r;
                    },
                };
            })(i),
            ...{
                orbBalanceOnCheckout: null,
                setOrbBalanceOnCheckout: (t) => e({ orbBalanceOnCheckout: t }),
                getOrbBalanceOnCheckout: () => i().orbBalanceOnCheckout,
            },
            ...{
                isRecurringGift: !1,
                hasClearedDefaultGiftMessage: !1,
                claimableGiftingPromotionRewards: void 0,
                setIsRecurringGift: (t) => e({ isRecurringGift: t }),
                setHasClearedDefaultGiftMessage: (t) => e({ hasClearedDefaultGiftMessage: t }),
                setClaimableGiftingPromotionRewards: (t) => e({ claimableGiftingPromotionRewards: t }),
                getIsRecurringGiftCheckout: () => {
                    let { isRecurringGift: e, selectedPlanId: t } = i();
                    return e && null != t && (0, N.dI)(t);
                },
                getGiftSubscriptionPlanId: () => {
                    let { selectedPlanId: e, getIsRecurringGiftCheckout: t } = i();
                    return null != e && t() ? (0, N.o_)(e) : null;
                },
            },
            ...{
                getIsSelectedPaymentSourceDisabled: () => {
                    let { paymentSourceId: e, get: t } = i(),
                        n = t("hasCheckoutContextLoaded"),
                        r = t("checkoutPaymentSources");
                    if (null == e) return !1;
                    if (!n) return !0;
                    let a = r.find((t) => t.id === e);
                    return null != a && !a.enabled;
                },
                getIsPurchaseDisabled: function () {
                    let { isWalletPurchaseDisabled: e } =
                            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                        {
                            hasAcceptedTerms: t,
                            checkoutInvoicePreview: n,
                            customCheckoutFlow: r,
                            get: a,
                            getIsOrderLocked: s,
                            getBlockingOrderConstraintReasonCode: l,
                        } = i(),
                        o = s(),
                        d = a("primaryInvoicesError");
                    return (
                        r === j.uH.DEV_STORYBOOK_CHECKOUT ||
                        null == n ||
                        !!o ||
                        null != d ||
                        null != l() ||
                        !t ||
                        !!e ||
                        !1
                    );
                },
                getIsReviewSubmitDisabled: (e) => {
                    let { paymentSource: t, isWalletPurchaseDisabled: n, isTrial: r } = e,
                        {
                            unifiedCheckoutFlow: a,
                            checkoutInvoicePreview: s,
                            renewalInvoicePreview: l,
                            purchasePreviewError: o,
                            purchaseType: d,
                            isGift: c,
                            getIsPurchaseDisabled: u,
                            getIsSelectedPaymentSourceDisabled: _,
                            getGiftSubscriptionPlanId: E,
                            getIsRecurringGiftCheckout: A,
                        } = i();
                    if (u({ isWalletPurchaseDisabled: n })) return !0;
                    if (d === P.VVm.ONE_TIME) {
                        if (_() || null != o) return !0;
                    } else {
                        if (A()) {
                            let e = E();
                            if (
                                null == e ||
                                s?.findInvoiceItemByPlanId(e) == null ||
                                l?.findInvoiceItemByPlanId(e) == null
                            )
                                return !0;
                        }
                        if (
                            ((r && !c) || a === ei.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT) &&
                            (null == t || !t.canRedeemTrial())
                        )
                            return !0;
                    }
                    return !1;
                },
                getCheckoutReviewButtonText: (e) => {
                    let { hasPaymentSources: t, tenantProvidedButtonText: n } = e,
                        { paymentSourceId: r, get: a } = i(),
                        s = a("checkoutPaymentSources"),
                        l = null != r && s.some((e) => e.id === r && null != e.relocationCountry);
                    return null === r && t
                        ? X.intl.string(X.t.CpOiEO)
                        : l
                          ? X.intl.string(er.default["7r4HPu"])
                          : null != n
                            ? n
                            : X.intl.string(er.default.BPzQj4);
                },
                getCheckoutReviewButtonProps: (e) => {
                    let {
                            isReviewButtonDisabled: t,
                            isReviewButtonLoading: n,
                            needsPaymentSource: r,
                            hasPaymentSources: a,
                            handlePaymentSourceAdd: s,
                            tenantProvidedReviewButtonProps: l,
                            onReviewButtonClick: o,
                            isApplicationDevShelfLoading: d,
                        } = e,
                        { getCheckoutReviewButtonText: c, purchaseType: u, hasAcceptedTerms: _, get: E } = i(),
                        A = !_ && !E("isCheckoutDataLoading"),
                        f = i().getBlockingOrderConstraintMessage(X.intl.string(X.t["P/VP9v"])),
                        h = l?.text;
                    null == h &&
                        (h = u === P.VVm.SUBSCRIPTION ? X.intl.string(X.t.YScQSF) : X.intl.string(er.default.BPzQj4));
                    let I = l?.variant,
                        p = c({ hasPaymentSources: a, tenantProvidedButtonText: h }),
                        m = {
                            variant: I ?? "active",
                            dataTestId: "purchase",
                            onClick: o,
                            disabled: t,
                            loading: n,
                            ...l,
                            text: p,
                        };
                    return null != f
                        ? { ...m, tooltipText: f, disabled: !0, onClick: void 0, dataTestId: "submitButton" }
                        : r
                          ? {
                                text: p,
                                tooltipText: X.intl.string(X.t.L7jbQV),
                                type: "submit",
                                dataTestId: "submitButton",
                                loading: n,
                                ...(null != I ? { variant: I } : { variant: a ? "primary" : "active" }),
                                ...(a ? { onClick: s } : { disabled: !0 }),
                            }
                          : d
                            ? {
                                  text: p,
                                  tooltipText: X.intl.string(X.t.cjA5tj),
                                  variant: "active",
                                  type: "submit",
                                  dataTestId: "submitButton",
                                  disabled: !0,
                              }
                            : t
                              ? {
                                    ...m,
                                    ...(A ? { tooltipText: X.intl.string(X.t.XdvBLS) } : {}),
                                    disabled: !0,
                                    onClick: void 0,
                                    dataTestId: "submitButton",
                                }
                              : _
                                ? m
                                : {
                                      ...m,
                                      tooltipText: X.intl.string(X.t.XdvBLS),
                                      disabled: !0,
                                      onClick: void 0,
                                      dataTestId: "submitButton",
                                  };
                },
            },
            ...(0, en.d)(e, i),
            get: (e) => (null != A[e] ? A[e]() : null),
            contextMetadata: s,
            order: d,
            orderRecord: null != d ? T.createFromServer(d) : null,
            setOrder: (t) =>
                e((e) => {
                    let n, i;
                    return (
                        (n = T.createFromServer(t)),
                        (i = (0, a.L)(t) ? null : l.A.createFromOrder(t)),
                        {
                            order: t,
                            orderRecord: n,
                            ...(null != i || null != n.getMissingPreviewReasonCode()
                                ? { checkoutInvoicePreview: i }
                                : {}),
                            pendingPaymentSourceId: null,
                            ...(function (e, t) {
                                let n = e.orderRecord,
                                    i = null != n && n.id === t.id;
                                if (i && t.revision <= n.revision) return {};
                                let r = i ? n.billingFacetRecord : null,
                                    a = null != r ? r.paymentSourceId : null,
                                    s = null != r ? r.fiatCurrency : null,
                                    l = t.billingFacetRecord,
                                    o = null != l ? l.paymentSourceId : null,
                                    d = null != l ? l.fiatCurrency : null,
                                    c = null != l ? l.pricingOption : null,
                                    u = {};
                                return (
                                    o !== a && (u.paymentSourceId = o),
                                    d !== s &&
                                        (u.checkoutPriceOptions = { ...e.checkoutPriceOptions, currency: d ?? void 0 }),
                                    (i && c !== e.pricingOption) || (u.pricingOption = null),
                                    u
                                );
                            })(e, n),
                        }
                    );
                }),
            setOrderCheckoutContext: (t) =>
                e((e) => (null != e.order ? { order: { ...e.order, checkout_context: t } } : {})),
            selectedSkuId: void 0,
            selectedPlanId: void 0,
            setSelectedSkuId: (t) =>
                e((e) => {
                    let n = t ?? void 0;
                    return n === e.selectedSkuId ? e : { selectedSkuId: n, quantity: 1 };
                }),
            setSelectedPlanId: function (t) {
                let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : { shouldUpdateQuantity: !0 },
                    i = t ?? void 0;
                e((e) => ({
                    selectedPlanId: i,
                    isRecurringGift: e.isRecurringGift && null != i && (0, N.dI)(i),
                    ...(n.shouldUpdateQuantity ? { quantity: 1 } : {}),
                }));
            },
            quantity: 1,
            setQuantity: (t) => e({ quantity: t }),
            fetchCheckoutInvoicePreviewRequest: null,
            setFetchCheckoutInvoicePreviewRequest: (t) => e({ fetchCheckoutInvoicePreviewRequest: x(t, i) }),
            checkoutInvoicePreview: null == d || (0, a.L)(d) ? null : l.A.createFromOrder(d),
            checkoutInvoiceError: null,
            setCheckoutInvoicePreview: (t, n) =>
                e((e) => ({
                    checkoutInvoicePreview: t ?? null,
                    checkoutInvoiceError: n ?? null,
                    pendingPaymentSourceId: null != t && null == e.order ? null : e.pendingPaymentSourceId,
                })),
            invoicePreviewRefetchKey: 0,
            refetchInvoicePreviews: () => e((e) => ({ invoicePreviewRefetchKey: e.invoicePreviewRefetchKey + 1 })),
            repriceIfWalletBalanceChanged: (t) => {
                let { error: n } = t;
                n.code === r.tG.BILLING_WALLET_BALANCE_CHANGED &&
                    e((e) => ({ invoicePreviewRefetchKey: e.invoicePreviewRefetchKey + 1 }));
            },
            fetchRenewalInvoicePreviewRequest: null,
            setFetchRenewalInvoicePreviewRequest: (t) => e({ fetchRenewalInvoicePreviewRequest: x(t, i) }),
            renewalInvoicePreview: null,
            renewalInvoiceError: null,
            setRenewalInvoicePreview: (t, n) => e({ renewalInvoicePreview: t ?? null, renewalInvoiceError: n ?? null }),
            premiumDiscountInfo: C.T,
            setPremiumDiscountInfo: (t) => e({ premiumDiscountInfo: t }),
            entitlementsGranted: [],
            setEntitlementsGranted: (t) => e({ entitlementsGranted: t }),
            hasAcceptedTerms: !1,
            setHasAcceptedTerms: (t) => e({ hasAcceptedTerms: t }),
            checkoutReviewButtonLabel: "",
            setCheckoutReviewButtonLabel: (t) => e({ checkoutReviewButtonLabel: t }),
            paymentSourceId: c,
            setPaymentSourceId: (t) => e({ paymentSourceId: t ?? null }),
            applyWalletBalance: null,
            setApplyWalletBalance: (t) => e({ applyWalletBalance: t }),
            pricingOption: null,
            setPricingOption: (t) => e({ pricingOption: t }),
            pendingPaymentSourceId: null,
            setPendingPaymentSourceId: (t) => e({ pendingPaymentSourceId: t ?? null }),
            hasAddedPaymentSourceThisSession: !1,
            setHasAddedPaymentSourceThisSession: () => e({ hasAddedPaymentSourceThisSession: !0 }),
            isOrderSyncing: !1,
            setIsOrderSyncing: (t) => e({ isOrderSyncing: t }),
            isOrderSigning: !1,
            setIsOrderSigning: (t) => e({ isOrderSigning: t }),
            orderSigningError: null,
            setOrderSigningError: (t) => e({ orderSigningError: t ?? null }),
            orderSyncError: null,
            setOrderSyncError: (t) => e({ orderSyncError: t ?? null }),
            checkoutPriceOptions: { paymentSourceId: c ?? void 0, currency: u, loaded: !1 },
            setCheckoutPriceOptions: (t) => e((e) => ({ checkoutPriceOptions: { ...e.checkoutPriceOptions, ...t } })),
            setCheckoutCurrency: (t) =>
                e((e) => ({ checkoutPriceOptions: { ...e.checkoutPriceOptions, currency: t ?? void 0 } })),
            purchaseState: S.h.WAITING,
            setPurchaseState: (t) => e({ purchaseState: t }),
            appliedUserDiscounts: [],
            setAppliedUserDiscounts: (t) => e({ appliedUserDiscounts: t }),
            purchaseError: null,
            setPurchaseError: (t) => e({ purchaseError: t ?? null }),
            purchasePreviewError: null,
            setPurchasePreviewError: (t) => e({ purchasePreviewError: t ?? null }),
            updatedSubscription: null,
            setUpdatedSubscription: (t) => e({ updatedSubscription: t }),
            readySlideId: null,
            setReadySlideId: (t) => e({ readySlideId: t ?? null }),
        };
    }, L);
}
