n(321073);
var l = n(477900),
    r = n(582128),
    i = n(115560),
    o = n(192308),
    a = n(231723),
    s = n(73153),
    u = n(166532),
    c = n(925847),
    d = n(310829),
    C = n(505274),
    h = n(129230),
    m = n(998312),
    E = n(145659),
    p = n(241440),
    f = n(355610),
    _ = n(982291),
    A = n(615456),
    g = n(331611),
    S = n(169797),
    N = n(260273),
    T = n(652215);
n(322076);
var I = n(682901),
    y = n(146587);
let O = {
        [m.C.ORB_CHECKOUT]: { allowGiftCustomization: !1, excludePaymentAuthSteps: !0, predicateStepType: "unified" },
        [m.C.COLLECTIBLES_CHECKOUT]: { allowGiftCustomization: !0, predicateStepType: "one_time_payment" },
        [m.C.SLAYER_STOREFRONT_CHECKOUT]: { allowGiftCustomization: !0, predicateStepType: "one_time_payment" },
        [m.C.PREMIUM_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "subscription" },
        [m.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT]: { allowGiftCustomization: !1 },
        [m.C.PREMIUM_APPS_OTP_CHECKOUT]: { allowGiftCustomization: !0, predicateStepType: "one_time_payment" },
        [m.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT]: { allowGiftCustomization: !1 },
        [m.C.GUILD_BOOST_CHECKOUT]: { allowGiftCustomization: !1 },
        [m.C.GUILD_PRODUCT_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "one_time_payment" },
        [m.C.GUILD_ROLE_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "subscription" },
        [m.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "subscription" },
        [m.C.PAST_DUE_MAGIC_LINK_CHECKOUT]: { allowGiftCustomization: !1 },
    },
    R = (0, r.lazy)(() =>
        Promise.all([n.e(284634), n.e(154791), n.e(725246), n.e(476375), n.e(208430)])
            .then(n.bind(n, 427325))
            .then((e) => {
                let { UnifiedCheckoutInstance: t } = e;
                return { default: t };
            }),
    );
function k(e) {
    return (0, l.jsx)(R, { ...e });
}
n.d(
    t,
    {},
    {
        od: class {
            checkoutFlow;
            checkoutFlowConfiguration;
            tenantCheckoutFlowConfig;
            internalCheckoutFlowControls;
            override_analytic_params;
            constructor({ checkoutFlow: e }) {
                this.checkoutFlow = e;
                let t = f.Y[e];
                if (null == t || !t.implemented || t.flowType !== e)
                    throw Error(`Checkout flow ${e} is not implemented`);
                ((this.checkoutFlowConfiguration = t),
                    (this.tenantCheckoutFlowConfig = t.TENANT_CHECKOUT_FLOW_CONFIG),
                    (this.internalCheckoutFlowControls = O[e]),
                    (this.override_analytic_params =
                        this.tenantCheckoutFlowConfig.TENANT_PROVIDER_CONFIGS.overrideAnalyticParams));
            }
            getCheckoutStep(e) {
                return this.tenantCheckoutFlowConfig.CHECKOUT_STEPS[e];
            }
            generateRenderHeader() {
                let { CustomHeaderComponent: e } = this.tenantCheckoutFlowConfig;
                if (null != e)
                    return (t) => {
                        let { handleClose: n, step: r } = t;
                        return (0, l.jsx)(e, { onClose: n, step: r });
                    };
            }
            getPredicateStepConfig() {
                let { CUSTOM_PREDICATE_STEP_CONFIG: e } = this.tenantCheckoutFlowConfig,
                    { predicateStepType: t } = this.internalCheckoutFlowControls;
                return null != e
                    ? { key: null, renderStep: e.renderStep, options: e.options }
                    : "one_time_payment" === t
                      ? A.kO
                      : "subscription" === t
                        ? A.r3
                        : {
                              key: null,
                              renderStep: (e) =>
                                  (0, l.jsx)(g.e, { paymentModalStepProps: e, defaultStep: u.pn.REVIEW }),
                          };
            }
            getAddPaymentStepConfig(e) {
                let { isGift: t } = e,
                    { allowGiftCustomization: n } = this.internalCheckoutFlowControls;
                if (this.checkoutFlow !== m.C.ORB_CHECKOUT)
                    return {
                        key: u.pn.ADD_PAYMENT_STEPS,
                        renderStep: (e) =>
                            (0, l.jsx)(_.c, {
                                checkoutFlow: this.checkoutFlow,
                                paymentModalStepProps: e,
                                returnStep: u.pn.REVIEW,
                                isGiftCustomizationEnabled: t && n,
                            }),
                        options: { renderHeader: !0 },
                    };
            }
            getGiftCustomizationStepConfig(e) {
                let { isGift: t } = e,
                    { allowGiftCustomization: n } = this.internalCheckoutFlowControls,
                    r = this.getCheckoutStep(u.pn.GIFT_CUSTOMIZATION);
                if (t && n && null != r)
                    return {
                        key: u.pn.GIFT_CUSTOMIZATION,
                        renderStep: (e) => (0, l.jsx)(r, { ...e }),
                        options: {
                            modalSizeGetter: () => "xl",
                            useBreadcrumbLabel: () => y.intl.string(y.t["W685+b"]),
                        },
                    };
            }
            getReviewStepConfig() {
                let e = this.getCheckoutStep(u.pn.REVIEW);
                return {
                    key: u.pn.REVIEW,
                    renderStep: (t) => (0, l.jsx)(e, { ...t }),
                    options: { useBreadcrumbLabel: () => y.intl.string(y.t.QBnNHq) },
                };
            }
            createDefinedStepConfigsArray(e) {
                return e.filter((e) => null != e);
            }
            generateCheckoutStepConfigs(e) {
                let { isGift: t } = e,
                    { CUSTOM_CONFIRM_STEP_CONFIG: n, STEPS_BEFORE_CHECKOUT: l = [] } = this.tenantCheckoutFlowConfig,
                    { excludePaymentAuthSteps: r } = this.internalCheckoutFlowControls,
                    i = this.getPredicateStepConfig(),
                    o = this.getGiftCustomizationStepConfig({ isGift: t }),
                    a = this.getAddPaymentStepConfig({ isGift: t }),
                    s = this.getReviewStepConfig(),
                    c = this.createDefinedStepConfigsArray([
                        i,
                        ...(null != o ? [o] : []),
                        ...l,
                        a,
                        ...(r ? [] : A.PL),
                        s,
                    ]);
                return (null != n && c.push({ key: u.pn.CONFIRM, renderStep: n.renderStep, options: n.options }), c);
            }
            getApplicationId(e) {
                return this.checkoutFlow === m.C.ORB_CHECKOUT && null != e
                    ? (0, d.P)(e)
                    : this.checkoutFlow === m.C.COLLECTIBLES_CHECKOUT
                      ? T.FYj
                      : this.checkoutFlow === m.C.PREMIUM_CHECKOUT
                        ? I.tv
                        : void 0;
            }
            trackPaymentFlowCanceled(e) {
                let {
                        loadId: t,
                        skuId: n,
                        skuProductLine: l,
                        applicationId: r,
                        discoverySessionId: i,
                        analyticsLocation: o,
                        analyticsLocations: a,
                        analyticsObject: s,
                        analyticsSourceLocation: u,
                        isGift: c,
                        eligibleForTrial: d,
                    } = e,
                    p = C.A.balance;
                h.default.track(T.HAw.PAYMENT_FLOW_CANCELED, {
                    load_id: t,
                    discovery_session_id: i,
                    payment_type: T.frM[this.checkoutFlowConfiguration.purchaseType],
                    is_gift: c,
                    sku_id: n,
                    sku_product_line: l,
                    application_id: r,
                    location: o ?? s,
                    location_stack: a,
                    source: u,
                    eligible_for_trial: d,
                    payment_modal_version: "v2",
                    checkout_design: E.r.UNIFIED,
                    checkout_flow: this.checkoutFlow,
                    virtual_currency_balance: p,
                    ...(this.checkoutFlow === m.C.PREMIUM_CHECKOUT ? { subscription_type: T.rzx.PREMIUM } : {}),
                    ...this.override_analytic_params,
                });
            }
            getStandaloneLoadId() {
                return (0, c.A)() ?? (0, i.A)();
            }
            renderCheckoutInstance(e) {
                let {
                        giftContextProps: t,
                        checkoutHandlers: { onComplete: u, onClose: c } = {},
                        checkoutConfiguration: {
                            skuId: d,
                            skuProductLine: C,
                            discoverySessionId: h,
                            applicationId: m,
                            activeSubscription: E,
                        },
                        sharedCheckoutParams: f = N.iz,
                        unifiedCheckoutProviderProps: { analyticsLocations: _, analyticsSourceLocation: A },
                        forwardedPaymentModalProps: { analyticsObject: g, ...T } = {},
                        tenantParams: I,
                    } = e,
                    y = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "modal",
                    O = arguments.length > 2 ? arguments[2] : void 0,
                    R = arguments.length > 3 ? arguments[3] : void 0,
                    x = { current: R ?? (0, i.A)() },
                    v = { current: null },
                    { modalKey: L } = O,
                    P = this.generateRenderHeader(),
                    G = m ?? this.getApplicationId(d),
                    U = !!(null != t && t.isGift),
                    w = !1,
                    j = {
                        ...T,
                        checkoutFlow: this.checkoutFlow,
                        checkoutFlowConfiguration: this.checkoutFlowConfiguration,
                        tenantCheckoutFlowConfig: this.tenantCheckoutFlowConfig,
                        stepConfigs: this.generateCheckoutStepConfigs({ isGift: U }),
                        onComplete: (e) => {
                            (null != u && u(e), (w = !0));
                        },
                        onClose: c,
                        renderHeader: P,
                        skuId: d ?? null,
                        tenantParams: I ?? {},
                        loadId: x.current,
                        onOrderCreated: function (e) {
                            ((x.current = e.id), (v.current = e));
                        },
                        discoverySessionId: h,
                        activeSubscription: E ?? null,
                        sharedCheckoutParams: f,
                        applicationId: G,
                        analyticsLocations: _,
                        analyticsObject: g,
                        analyticsSourceLocation: A,
                        giftContextProps: t,
                    };
                if ("modal" === y)
                    return (0, o.mM)(
                        async () => {
                            let { UnifiedCheckoutInstance: e } = await Promise.all([
                                n.e(284634),
                                n.e(154791),
                                n.e(725246),
                                n.e(476375),
                                n.e(208430),
                            ]).then(n.bind(n, 427325));
                            return (t) => (0, l.jsx)(e, { ...j, renderModalProps: t });
                        },
                        {
                            ...O,
                            onCloseRequest: () => {
                                (null != O.onCloseRequest && O.onCloseRequest(w, x.current),
                                    O.skipCloseModalOnCloseRequest || (0, o.Oo)(L, O.contextKey));
                            },
                            onCloseCallback: () => {
                                (s.h.dispatch({ type: "CHECKOUT_MODAL_CLOSE", didSucceed: w }),
                                    w ||
                                        ((0, p.S)({ checkoutSucceeded: w, order: v.current }),
                                        this.trackPaymentFlowCanceled({
                                            loadId: x.current,
                                            skuId: d,
                                            skuProductLine: C,
                                            applicationId: G,
                                            discoverySessionId: h,
                                            analyticsLocation: T.analyticsLocation,
                                            analyticsLocations: _,
                                            analyticsObject: g,
                                            analyticsSourceLocation: A,
                                            isGift: U,
                                            eligibleForTrial: null != f.trialId,
                                        })),
                                    null != O.onCloseCallback && O.onCloseCallback(w),
                                    null != c && c(w, d));
                            },
                            modalKey: L,
                        },
                    );
                {
                    let e = T.paymentModalOnClose ?? c,
                        t = { transitionState: a.ip.ENTERED, onClose: () => (null != e && e(!1), Promise.resolve()) };
                    return (0, l.jsx)(r.Suspense, {
                        fallback: (0, l.jsx)(S.KT, {}),
                        children: (0, l.jsx)(k, { ...j, paymentModalOnClose: e, renderModalProps: t }),
                    });
                }
            }
            openCheckoutModal(e) {
                let { modalAPIOptions: t } = e;
                return this.renderCheckoutInstance(e, "modal", t);
            }
            renderStandaloneCheckout(e, t) {
                return this.renderCheckoutInstance(e, "standalone", { modalKey: "standalone-checkout" }, t);
            }
        },
    },
);
