a(321073);
var l = a(477900),
    n = a(582128),
    r = a(115560),
    i = a(192308),
    s = a(231723),
    o = a(73153),
    u = a(166532),
    c = a(925847),
    d = a(310829),
    h = a(505274),
    m = a(129230),
    p = a(998312),
    C = a(145659),
    A = a(241440),
    E = a(355610),
    y = a(982291),
    f = a(615456),
    g = a(331611),
    P = a(169797),
    _ = a(260273),
    T = a(652215);
a(322076);
var S = a(682901),
    x = a(146587);
let M = {
        [p.C.ORB_CHECKOUT]: { allowGiftCustomization: !1, excludePaymentAuthSteps: !0, predicateStepType: "unified" },
        [p.C.COLLECTIBLES_CHECKOUT]: { allowGiftCustomization: !0, predicateStepType: "one_time_payment" },
        [p.C.SLAYER_STOREFRONT_CHECKOUT]: { allowGiftCustomization: !0, predicateStepType: "one_time_payment" },
        [p.C.PREMIUM_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "subscription" },
        [p.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT]: { allowGiftCustomization: !1 },
        [p.C.PREMIUM_APPS_OTP_CHECKOUT]: { allowGiftCustomization: !0, predicateStepType: "one_time_payment" },
        [p.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT]: { allowGiftCustomization: !1 },
        [p.C.GUILD_BOOST_CHECKOUT]: { allowGiftCustomization: !1 },
        [p.C.GUILD_PRODUCT_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "one_time_payment" },
        [p.C.GUILD_ROLE_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "subscription" },
        [p.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT]: { allowGiftCustomization: !1, predicateStepType: "subscription" },
        [p.C.PAST_DUE_MAGIC_LINK_CHECKOUT]: { allowGiftCustomization: !1 },
    },
    I = (0, n.lazy)(() =>
        Promise.all([a.e(284634), a.e(154791), a.e(725246), a.e(476375), a.e(208430)])
            .then(a.bind(a, 427325))
            .then((e) => {
                let { UnifiedCheckoutInstance: t } = e;
                return { default: t };
            }),
    );
function v(e) {
    return (0, l.jsx)(I, { ...e });
}
class R {
    checkoutFlow;
    checkoutFlowConfiguration;
    tenantCheckoutFlowConfig;
    internalCheckoutFlowControls;
    override_analytic_params;
    constructor({ checkoutFlow: e }) {
        this.checkoutFlow = e;
        let t = E.Y[e];
        if (null == t || !t.implemented || t.flowType !== e) throw Error(`Checkout flow ${e} is not implemented`);
        ((this.checkoutFlowConfiguration = t),
            (this.tenantCheckoutFlowConfig = t.TENANT_CHECKOUT_FLOW_CONFIG),
            (this.internalCheckoutFlowControls = M[e]),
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
                let { handleClose: a, step: n } = t;
                return (0, l.jsx)(e, { onClose: a, step: n });
            };
    }
    getPredicateStepConfig() {
        let { CUSTOM_PREDICATE_STEP_CONFIG: e } = this.tenantCheckoutFlowConfig,
            { predicateStepType: t } = this.internalCheckoutFlowControls;
        return null != e
            ? { key: null, renderStep: e.renderStep, options: e.options }
            : "one_time_payment" === t
              ? f.kO
              : "subscription" === t
                ? f.r3
                : {
                      key: null,
                      renderStep: (e) => (0, l.jsx)(g.e, { paymentModalStepProps: e, defaultStep: u.pn.REVIEW }),
                  };
    }
    getAddPaymentStepConfig(e) {
        let { isGift: t } = e,
            { allowGiftCustomization: a } = this.internalCheckoutFlowControls;
        if (this.checkoutFlow !== p.C.ORB_CHECKOUT)
            return {
                key: u.pn.ADD_PAYMENT_STEPS,
                renderStep: (e) =>
                    (0, l.jsx)(y.c, {
                        checkoutFlow: this.checkoutFlow,
                        paymentModalStepProps: e,
                        returnStep: u.pn.REVIEW,
                        isGiftCustomizationEnabled: t && a,
                    }),
                options: { renderHeader: !0 },
            };
    }
    getGiftCustomizationStepConfig(e) {
        let { isGift: t } = e,
            { allowGiftCustomization: a } = this.internalCheckoutFlowControls,
            n = this.getCheckoutStep(u.pn.GIFT_CUSTOMIZATION);
        if (t && a && null != n)
            return {
                key: u.pn.GIFT_CUSTOMIZATION,
                renderStep: (e) => (0, l.jsx)(n, { ...e }),
                options: { modalSizeGetter: () => "xl", useBreadcrumbLabel: () => x.intl.string(x.t["W685+b"]) },
            };
    }
    getReviewStepConfig() {
        let e = this.getCheckoutStep(u.pn.REVIEW);
        return {
            key: u.pn.REVIEW,
            renderStep: (t) => (0, l.jsx)(e, { ...t }),
            options: { useBreadcrumbLabel: () => x.intl.string(x.t.QBnNHq) },
        };
    }
    createDefinedStepConfigsArray(e) {
        return e.filter((e) => null != e);
    }
    generateCheckoutStepConfigs(e) {
        let { isGift: t } = e,
            { CUSTOM_CONFIRM_STEP_CONFIG: a, STEPS_BEFORE_CHECKOUT: l = [] } = this.tenantCheckoutFlowConfig,
            { excludePaymentAuthSteps: n } = this.internalCheckoutFlowControls,
            r = this.getPredicateStepConfig(),
            i = this.getGiftCustomizationStepConfig({ isGift: t }),
            s = this.getAddPaymentStepConfig({ isGift: t }),
            o = this.getReviewStepConfig(),
            c = this.createDefinedStepConfigsArray([r, ...(null != i ? [i] : []), ...l, s, ...(n ? [] : f.PL), o]);
        return (null != a && c.push({ key: u.pn.CONFIRM, renderStep: a.renderStep, options: a.options }), c);
    }
    getApplicationId(e) {
        return this.checkoutFlow === p.C.ORB_CHECKOUT && null != e
            ? (0, d.P)(e)
            : this.checkoutFlow === p.C.COLLECTIBLES_CHECKOUT
              ? T.FYj
              : this.checkoutFlow === p.C.PREMIUM_CHECKOUT
                ? S.tv
                : void 0;
    }
    trackPaymentFlowCanceled(e) {
        let {
                loadId: t,
                skuId: a,
                skuProductLine: l,
                applicationId: n,
                discoverySessionId: r,
                analyticsLocation: i,
                analyticsLocations: s,
                analyticsObject: o,
                analyticsSourceLocation: u,
                isGift: c,
                eligibleForTrial: d,
            } = e,
            A = h.A.balance;
        m.default.track(T.HAw.PAYMENT_FLOW_CANCELED, {
            load_id: t,
            discovery_session_id: r,
            payment_type: T.frM[this.checkoutFlowConfiguration.purchaseType],
            is_gift: c,
            sku_id: a,
            sku_product_line: l,
            application_id: n,
            location: i ?? o,
            location_stack: s,
            source: u,
            eligible_for_trial: d,
            payment_modal_version: "v2",
            checkout_design: C.r.UNIFIED,
            checkout_flow: this.checkoutFlow,
            virtual_currency_balance: A,
            ...(this.checkoutFlow === p.C.PREMIUM_CHECKOUT ? { subscription_type: T.rzx.PREMIUM } : {}),
            ...this.override_analytic_params,
        });
    }
    getStandaloneLoadId() {
        return (0, c.A)() ?? (0, r.A)();
    }
    renderCheckoutInstance(e) {
        let {
                giftContextProps: t,
                checkoutHandlers: { onComplete: u, onClose: c } = {},
                checkoutConfiguration: {
                    skuId: d,
                    skuProductLine: h,
                    discoverySessionId: m,
                    applicationId: p,
                    activeSubscription: C,
                },
                sharedCheckoutParams: E = _.iz,
                unifiedCheckoutProviderProps: { analyticsLocations: y, analyticsSourceLocation: f },
                forwardedPaymentModalProps: { analyticsObject: g, ...T } = {},
                tenantParams: S,
            } = e,
            x = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "modal",
            M = arguments.length > 2 ? arguments[2] : void 0,
            I = arguments.length > 3 ? arguments[3] : void 0,
            R = { current: I ?? (0, r.A)() },
            N = { current: null },
            { modalKey: k } = M,
            O = this.generateRenderHeader(),
            L = p ?? this.getApplicationId(d),
            j = !!(null != t && t.isGift),
            w = !1,
            b = {
                ...T,
                checkoutFlow: this.checkoutFlow,
                checkoutFlowConfiguration: this.checkoutFlowConfiguration,
                tenantCheckoutFlowConfig: this.tenantCheckoutFlowConfig,
                stepConfigs: this.generateCheckoutStepConfigs({ isGift: j }),
                onComplete: (e) => {
                    (null != u && u(e), (w = !0));
                },
                onClose: c,
                renderHeader: O,
                skuId: d ?? null,
                tenantParams: S ?? {},
                loadId: R.current,
                onOrderCreated: function (e) {
                    ((R.current = e.id), (N.current = e));
                },
                discoverySessionId: m,
                activeSubscription: C ?? null,
                sharedCheckoutParams: E,
                applicationId: L,
                analyticsLocations: y,
                analyticsObject: g,
                analyticsSourceLocation: f,
                giftContextProps: t,
            };
        if ("modal" === x)
            return (0, i.mM)(
                async () => {
                    let { UnifiedCheckoutInstance: e } = await Promise.all([
                        a.e(284634),
                        a.e(154791),
                        a.e(725246),
                        a.e(476375),
                        a.e(208430),
                    ]).then(a.bind(a, 427325));
                    return (t) => (0, l.jsx)(e, { ...b, renderModalProps: t });
                },
                {
                    ...M,
                    onCloseRequest: () => {
                        (null != M.onCloseRequest && M.onCloseRequest(w, R.current),
                            M.skipCloseModalOnCloseRequest || (0, i.Oo)(k, M.contextKey));
                    },
                    onCloseCallback: () => {
                        (o.h.dispatch({ type: "CHECKOUT_MODAL_CLOSE", didSucceed: w }),
                            w ||
                                ((0, A.S)({ checkoutSucceeded: w, order: N.current }),
                                this.trackPaymentFlowCanceled({
                                    loadId: R.current,
                                    skuId: d,
                                    skuProductLine: h,
                                    applicationId: L,
                                    discoverySessionId: m,
                                    analyticsLocation: T.analyticsLocation,
                                    analyticsLocations: y,
                                    analyticsObject: g,
                                    analyticsSourceLocation: f,
                                    isGift: j,
                                    eligibleForTrial: null != E.trialId,
                                })),
                            null != M.onCloseCallback && M.onCloseCallback(w),
                            null != c && c(w, d));
                    },
                    modalKey: k,
                },
            );
        {
            let e = T.paymentModalOnClose ?? c,
                t = { transitionState: s.ip.ENTERED, onClose: () => (null != e && e(!1), Promise.resolve()) };
            return (0, l.jsx)(n.Suspense, {
                fallback: (0, l.jsx)(P.KT, {}),
                children: (0, l.jsx)(v, { ...b, paymentModalOnClose: e, renderModalProps: t }),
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
}
let N =
    529845 == a.j
        ? n.memo(function (e) {
              let { checkoutFlow: t, params: a } = e,
                  l = n.useMemo(() => new R({ checkoutFlow: t }), [t]),
                  [r] = n.useState(() => l.getStandaloneLoadId());
              return l.renderStandaloneCheckout(a, r);
          })
        : null;
a.d(t, {}, { j9: N, od: R });
