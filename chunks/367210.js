(n.d(t, { M: () => eP }), n(321073));
var l = n(477900),
    i = n(582128),
    r = n(120700),
    a = n(860841),
    s = n(854354),
    o = n(987666),
    u = n(482419),
    c = n(69882),
    d = n(202475),
    m = n(855986),
    p = n(418200),
    h = n(97352),
    C = n(125423),
    f = n(764724),
    E = n(473617),
    S = n(558620),
    g = n(669510),
    I = n(927578),
    y = n(602787),
    A = n(683071),
    v = n(212739);
n(216238);
var P = n(682901),
    x = n(246317),
    _ = n(146587),
    T = n(814576),
    b = n(84674),
    N = n(480060),
    j = n(773444),
    R = n(503698),
    O = n.n(R),
    L = n(575593),
    M = n(403581),
    k = n(834730),
    w = n(262427),
    D = n(674658),
    U = n(474012),
    G = n(607123),
    F = n(287809),
    B = n(67640),
    H = n(189399);
function W(e) {
    let { Icon: t = M.NitroWheelIcon, iconSize: n, customGraphic: i, gradientColor: r = "nitro-pink", ...a } = e;
    return (0, l.jsx)(w.J, {
        gradientColor: r,
        ...(null != i ? { customGraphic: i } : { Icon: t, iconSize: n }),
        ...a,
    });
}
function V(e) {
    let { skuIds: t, text: n, gradientColor: r = "nitro-pink" } = e,
        a = (0, m.bG)([F.default], () => F.default.getCurrentUser()),
        { product: s } = (0, D.q)(t[0]),
        o = i.useMemo(
            () =>
                null != s && t.length > 1
                    ? _.intl.format(B.default.XoHiqS, { name: s.name, count: t.length - 1 })
                    : s?.name,
            [s, t.length],
        ),
        u = (0, U.tP)(s);
    return null == u
        ? null
        : (0, l.jsx)(w.A, {
              className: H.Xx,
              gradientColor: r,
              customGraphic: (0, l.jsx)("div", {
                  className: H.yn,
                  children: (0, l.jsx)("div", {
                      className: O()(H.ML, {
                          [H.M]: s?.type === L.R.AVATAR_DECORATION,
                          [H.Hm]: s?.type === L.R.PROFILE_EFFECT,
                          [H.hH]: s?.type === L.R.PROFILE_FRAME,
                          [H.qF]: s?.type === L.R.NAMEPLATE,
                          [H.l2]: s?.type === L.R.BUNDLE,
                      }),
                      children: (0, l.jsx)(G.pL, {
                          collectiblesItem: u,
                          user: a,
                          nameplatePreviewStyle: H.M4,
                          nameplatePreviewRescalerStyle: H.N1,
                      }),
                  }),
              }),
              children: (0, l.jsxs)("div", {
                  className: H.zN,
                  children: [
                      (0, l.jsx)(k.E, { variant: "body-sm/medium", color: "currentColor", children: n }),
                      null != o && (0, l.jsx)(k.E, { variant: "body-sm/medium", color: "currentColor", children: o }),
                  ],
              }),
          });
}
var Y = n(60498);
let K = i.memo(function (e) {
        let { giftSavingsPercent: t, isGiftingMultiPeriodPremium: n, discriminatedInvoicePreview: r } = e,
            {
                isGift: s,
                checkoutInvoicePreview: o,
                hasQuantityDiscount: u,
            } = (0, C.t4)((e) => ({
                isGift: e.isGift,
                checkoutInvoicePreview: e.checkoutInvoicePreview,
                hasQuantityDiscount: e.getHasQuantityDiscount(),
            })),
            { discountOffer: d, currentInvoiceHasMatchingDiscountOffer: m } = (0, y.i)(),
            { selectedPlanFromFluxStore: h } = (0, S.D)(),
            { selectedGiftingPromotionRewards: f } = (0, p.Pv)(),
            { daysCount: E, userTrialOffer: g } = (0, T.O8)(),
            I = i.useMemo(() => {
                if (null != r && r.type === a.u$.PREMIUM_WITH_TRIAL && null != g)
                    return (0, l.jsx)(W, { text: _.intl.format(Y.default.IAsfR5, { daysCount: E }) });
                if (null != d && m) {
                    let e = d.discount,
                        t = e.intervalCount;
                    if (e.intervalType === P.Ff.MONTH)
                        return (0, l.jsx)(W, {
                            text: _.intl.format(Y.default.wCkwJf, { percentOff: e.amount, intervalCount: t }),
                        });
                    if (e.intervalType === P.Ff.YEAR)
                        return (0, l.jsx)(W, { text: _.intl.format(Y.default["tUzT/U"], { percentOff: e.amount }) });
                }
                return s && f.length > 0
                    ? (0, l.jsx)(V, { skuIds: f, text: _.intl.format(Y.default["XWo+Bp"], { count: f.length }) })
                    : n && null != t && !u
                      ? (0, l.jsx)(W, {
                            text:
                                h.interval === P.WT.YEAR
                                    ? _.intl.format(Y.default["7sYIBL"], { savingsPercent: t })
                                    : _.intl.format(Y.default.uCXulJ, {
                                          intervalCount: h.intervalCount,
                                          savingsPercent: t,
                                      }),
                        })
                      : null;
            }, [g, m, d, E, r, t, n, u, h.interval, h.intervalCount, s, f]),
            A = (0, b.i)({ planSkuId: h.skuId, invoice: o }),
            v = I ?? A ?? null;
        return null == v ? null : (0, l.jsx)(c.iA, { children: v });
    }),
    Z = i.memo(function (e) {
        let { planGroup: t, fractionalPremiumInfo: n, coreUpperInlineNoticeProps: r } = e,
            {
                isGift: a,
                activeSubscription: s,
                subscriptionPeriodEnd: o,
            } = (0, C.t4)((e) => ({
                isGift: e.isGift,
                activeSubscription: e.activeSubscription,
                subscriptionPeriodEnd: e.getInvoiceSubscriptionPeriodEnd(),
            })),
            { isEligibleForTrial: u, isPremiumGroupPurchase: d } = (0, y.i)(),
            { selectedPlanFromFluxStore: m, selectedPlanId: p } = (0, S.D)(),
            { copy: h } = (0, T.O8)(),
            f = (0, j.pt)({
                fractionalPremiumInfo: n,
                selectedPlanId: p,
                planGroup: t,
                premiumSubscription: s,
                isGift: a,
            }),
            E = (function (e) {
                let { skuId: t, isGift: n } = e,
                    r = (0, v.O)();
                return i.useMemo(
                    () =>
                        n || t !== P.pe.TIER_2 || !1 === r
                            ? null
                            : (0, l.jsx)(A.w, {
                                  type: "info",
                                  message: _.intl.format(x.default.Urtyu9, { days: 7 }),
                                  role: "none",
                              }),
                    [n, t, r],
                );
            })({ skuId: m.skuId, isGift: a }),
            g = i.useMemo(() => {
                let e = [];
                return (
                    f
                        ? e.push({
                              directContent: (0, l.jsx)(N.l, {
                                  fractionalPremiumInfo: n,
                                  isEligibleForTrial: u,
                                  trialPeriodCopy: h,
                                  subscriptionPeriodEnd: o,
                              }),
                              key: "fractional-premium-notice",
                          })
                        : d &&
                          e.push({
                              type: "info",
                              message: (0, j.Nn)(),
                              role: "none",
                              key: "premium-group-purchase-notice",
                          }),
                    null != E && e.push({ directContent: E, key: "xbox-perks-notice" }),
                    e.length > 0 ? e : null
                );
            }, [f, n, u, h, o, d, E]),
            I = i.useMemo(() => {
                let e = [...(r ?? []), ...(g ?? [])];
                return e.length > 0 ? e : null;
            }, [r, g]);
        return (0, l.jsx)(c.zJ, { upperInlineNoticeProps: I, shouldShowGlobalNotices: !0 });
    });
var q = n(770020),
    z = n(531260),
    $ = n(71804),
    Q = n(841907),
    J = n(436102),
    X = n(45938),
    ee = n(750532),
    et = n(232423),
    en = n(310507),
    el = n(599941),
    ei = n(71766),
    er = n(216641),
    ea = n(809107),
    es = n(886767);
function eo(e) {
    let {
            handlePaymentSourceAdd: t,
            isTrial: n,
            hideCurrencySelect: r,
            disabled: a,
            hasSubscriptionCredit: s = !1,
            label: o = _.intl.string(_.t["u+Cw58"]),
            location: u = "PremiumSubscriptionReview",
        } = e,
        { paymentGatewayRestrictions: c } = (0, d.Y)(),
        m = i.useMemo(
            () => ({
                newPaymentMethodOptionLabel: s && !n ? _.intl.string(_.t.IGU7El) : null,
                isTrial: n,
                paymentGatewayRestrictions: c,
            }),
            [s, n, c],
        );
    return (0, l.jsx)(es.N, {
        label: o,
        disabled: a,
        onPaymentSourceAdd: t,
        additionalPaymentSourceDropdownProps: m,
        location: u,
        hideCurrencySelect: r,
    });
}
n(938796);
var eu = n(587895),
    ec = n(266060),
    ed = n(241989),
    em = n(682163),
    ep = n(563020),
    eh = n(813267),
    eC = n(163437),
    ef = n(71393),
    eE = n(67480),
    eS = n(486020),
    eg = n(580630);
function eI(e) {
    let { subscriptionPlan: t, invoicePreview: n, isTrial: r } = e,
        a = (0, m.bG)([eE.A], () => eE.A.get(t.skuId), [t.skuId]),
        s = (0, ec.K)(),
        { price: o, priceSubText: u } = i.useMemo(
            () =>
                (function (e) {
                    let { subscriptionPlan: t, invoicePreview: n, isTrial: l } = e,
                        { subscriptionPlanInvoiceItem: i } = (0, ep.Sb)(n, t.id),
                        r = i?.subscriptionPlanPrice ?? 0,
                        a = (0, eg.$g)(r, n.currency);
                    return l
                        ? {
                              price: (0, et.ib)(n.currency, { includeNowSuffix: !0 }),
                              priceSubText: (0, eh.O7)(t, { amount: r, currency: n.currency }),
                          }
                        : { price: (0, eg.CE)(a, t.interval, t.intervalCount), priceSubText: null };
                })({ subscriptionPlan: t, invoicePreview: n, isTrial: r }),
            [t, n, r],
        );
    return { label: t.name, price: o, priceSubText: u, graphic: (0, l.jsx)(ed.WH, { sku: a, storeListing: s }) };
}
function ey(e) {
    let { subscriptionPlan: t, invoicePreview: n, description: i, target: a, ...s } = e,
        o = (0, C.t4)((e) => {
            let t = e.getTenantParams(r.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT);
            return null != t ? t.guildId : null;
        }),
        { application: u, guild: c } = (0, m.cf)(
            [eu.A, eE.A, ef.A],
            () => {
                let e = eE.A.get(t.skuId),
                    n = null != e && (0, eC.bg)(e.flags);
                return {
                    application: null != e ? eu.A.getApplication(e.applicationId) : null,
                    guild: n || null == o ? null : ef.A.getGuild(o),
                };
            },
            [t.skuId, o],
        ),
        d = eI({ subscriptionPlan: t, invoicePreview: n, isTrial: !1 }),
        p = a ?? (null != c ? { type: "guildSubscription", guild: c } : void 0);
    return (0, l.jsx)(ed.f7, {
        ...d,
        description: i ?? (null == p ? _.intl.string(Y.default["2zUa6I"]) : void 0),
        header: u?.name,
        headerIconSrc: null != u ? eS.Ay.getApplicationIconURL({ id: u.id, icon: u.icon }) : void 0,
        target: p,
        ...s,
    });
}
function eA(e) {
    let { subscriptionPlan: t, invoicePreview: n, description: i, isTrial: a, target: s, ...o } = e,
        { guildId: u } = (0, C.t4)((e) => e.getTenantParams(r.C.GUILD_ROLE_CHECKOUT) ?? { guildId: null }),
        c = (0, m.bG)([ef.A], () => (null != u ? ef.A.getGuild(u) : null), [u]),
        d = eI({ subscriptionPlan: t, invoicePreview: n, isTrial: a });
    return (0, l.jsx)(ed.f7, {
        ...d,
        description: i ?? (null == s ? _.intl.string(Y.default["2zUa6I"]) : void 0),
        header: c?.name,
        headerIconComponent: null != c ? (0, l.jsx)(em.Ay, { guild: c, size: em.Ay.Sizes.SMOL }) : void 0,
        ...o,
        target: s,
    });
}
function ev(e) {
    return e === r.C.GUILD_ROLE_CHECKOUT || e === r.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT;
}
function eP(e) {
    var t;
    let {
            verifiedTrialId: n,
            planGroup: A,
            metadata: v,
            reviewWarningMessage: P,
            handlePaymentSourceAdd: x,
            handleStepChange: T,
        } = e,
        {
            unifiedCheckoutFlow: b,
            checkoutInvoicePreview: N,
            checkoutPriceOptions: j,
            checkoutInvoiceError: R,
            isGift: O,
            activeSubscription: L,
            shouldDisallowPlanSelection: M,
            expressCheckoutSubmitting: k,
            premiumPlanOptions: w,
            setPurchasePreviewError: D,
        } = (0, C.t4)((e) => ({
            unifiedCheckoutFlow: e.unifiedCheckoutFlow,
            checkoutInvoicePreview: e.checkoutInvoicePreview,
            checkoutPriceOptions: e.checkoutPriceOptions,
            checkoutInvoiceError: e.checkoutInvoiceError,
            isGift: e.isGift,
            activeSubscription: e.activeSubscription,
            shouldDisallowPlanSelection: e.getShouldDisallowPlanSelection(),
            expressCheckoutSubmitting: e.getExpressCheckoutSubmitting(),
            premiumPlanOptions: e.getPremiumPlanOptionsOrNull() ?? [],
            setPurchasePreviewError: e.setPurchasePreviewError,
        })),
        { selectedPlanFromFluxStore: U, selectedPlanId: G } = (0, S.D)(),
        F = (function (e) {
            let { verifiedTrialId: t } = e,
                { isEligibleForTrial: n, userTrialOffer: l } = (0, y.i)();
            return {
                subscriptionTrial: null != l && null != l.subscriptionTrial ? l.subscriptionTrial : void 0,
                isVerifiedTrial: n && null != t,
            };
        })({ verifiedTrialId: n }),
        B = (function (e) {
            let { verifiedTrialId: t } = e,
                n = (0, C.t4)((e) => {
                    let t = e.getTenantParams(r.C.GUILD_ROLE_CHECKOUT);
                    return null != t ? t.listing.id : null;
                }),
                l = (0, el.dL)(n);
            return i.useMemo(() => {
                let e = null != l ? l.active_trial : null;
                return null == t || null == e || e.id !== t
                    ? { subscriptionTrial: void 0, isVerifiedTrial: !1 }
                    : { subscriptionTrial: en.A.createFromServer(e), isVerifiedTrial: !0 };
            }, [l, t]);
        })({ verifiedTrialId: n }),
        { isVerifiedTrial: H, subscriptionTrial: W } = b === r.C.GUILD_ROLE_CHECKOUT ? B : F,
        {
            isRecurringGiftCheckout: V,
            isRecurringGiftCheckoutLoading: es,
            giftRecipient: eu,
            isCustomGift: ec,
            isPremiumGroupPurchase: ed,
            discountOffer: em,
            currentInvoiceHasMatchingDiscountOffer: ep,
            fractionalPremiumInfo: eh,
            isGiftingMultiPeriodPremium: eC,
            giftSavingsPercent: ef,
            headerBadgeConfig: eE,
            hasPremiumSubscriptionCredit: eS,
            paymentSourceOptionalWarningCopy: eg,
        } = (function () {
            let {
                    isGift: e,
                    priceOptions: t,
                    hasQuantityDiscount: n,
                    isRecurringGiftCheckout: l,
                    giftSubscriptionPlanId: r,
                } = (0, C.t4)((e) => ({
                    isGift: e.isGift,
                    priceOptions: e.checkoutPriceOptions,
                    hasQuantityDiscount: e.getHasQuantityDiscount(),
                    isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
                    giftSubscriptionPlanId: e.getGiftSubscriptionPlanId(),
                })),
                { selectedPlanFromFluxStore: a, selectedPlanId: s } = (0, S.D)(),
                { isLoaded: o, hasFetchFailed: u } = (0, Q.r)(l);
            if (l && u)
                throw new $.v({
                    message: "Failed to fetch gift subscription plans (usePremiumCheckoutReviewStepState)",
                    extraSentryInformation: { selectedPlanId: s, giftSubscriptionPlanId: r },
                });
            let { giftRecipient: c } = (0, p.Pv)(),
                { discountOffer: d, isPremiumGroupPurchase: m, currentInvoiceHasMatchingDiscountOffer: h } = (0, y.i)(),
                f = (0, z.A)({ forceFetch: !1, excludeReverseTrial: !1, excludeReverseTrialFromCountdown: !0 }),
                E = e && (0, et.uH)(a),
                g = (0, I.L_)({ planId: a.id, isGift: !0, priceOptions: t, subscriptionPlan: a }),
                A = i.useMemo(
                    () =>
                        n
                            ? {}
                            : null != g && E
                              ? { headerBadgeText: _.intl.formatToPlainString(Y.default["Mi5BH/"], { percentOff: g }) }
                              : void 0,
                    [n, g, E],
                ),
                v = (0, ee.Fe)(A),
                { hasEntitlements: P, entitlements: x } = (0, J.X)(a.id, e),
                T = i.useMemo(
                    () => (P && null == t.paymentSourceId ? _.intl.format(_.t["2wPRSF"], { months: x.length }) : null),
                    [P, t.paymentSourceId, x],
                );
            return {
                isRecurringGiftCheckout: l,
                isRecurringGiftCheckoutLoading: l && !o,
                giftRecipient: c,
                isCustomGift: e && (0, X.Ik)(c),
                isPremiumGroupPurchase: m,
                discountOffer: d,
                currentInvoiceHasMatchingDiscountOffer: h,
                fractionalPremiumInfo: f,
                isGiftingMultiPeriodPremium: E,
                giftSavingsPercent: g,
                headerBadgeConfig: v,
                hasPremiumSubscriptionCredit: P,
                paymentSourceOptionalWarningCopy: T,
            };
        })(),
        { purchaseDisabled: eI, consolidatedInvoiceError: eP } = (function (e) {
            let { selectedPlanId: t, priceOptions: n, trialId: l, metadata: r } = e,
                {
                    selectedSkuId: a,
                    setFetchCheckoutInvoicePreviewRequest: s,
                    setFetchRenewalInvoicePreviewRequest: o,
                    checkoutInvoicePreview: u,
                    renewalInvoicePreview: c,
                    quantity: d,
                    primaryInvoicesError: S,
                    giftSubscriptionPlanId: g,
                } = (0, C.t4)((e) => ({
                    selectedSkuId: e.selectedSkuId,
                    setFetchCheckoutInvoicePreviewRequest: e.setFetchCheckoutInvoicePreviewRequest,
                    setFetchRenewalInvoicePreviewRequest: e.setFetchRenewalInvoicePreviewRequest,
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    renewalInvoicePreview: e.renewalInvoicePreview,
                    quantity: e.quantity,
                    primaryInvoicesError: e.get("primaryInvoicesError"),
                    giftSubscriptionPlanId: e.getGiftSubscriptionPlanId(),
                })),
                { isGift: I } = (0, p.Pv)(),
                {
                    purchaseDisabled: y,
                    newItems: A,
                    preventInvoiceFetch: v,
                } = (0, E.TP)({ selectedPlanId: t, priceOptions: n }),
                P = null != g,
                x = i.useMemo(() => (null != g ? [{ planId: g, quantity: 1 }] : A), [g, A]),
                _ = (0, m.bG)([h.A], () => x.every((e) => null != h.A.get(e.planId)), [x]),
                {
                    universalInvoiceRequestParams: T,
                    checkoutInvoiceRequestParams: b,
                    renewalInvoiceRequestParams: N,
                } = (0, E.jq)({
                    items: x,
                    preventFetch: v || !_,
                    priceOptions: n,
                    trialId: l,
                    subscriptionMetadata: r,
                }),
                j = i.useMemo(
                    () =>
                        I && !P
                            ? {
                                  type: "premium_one_time_gift_purchase_invoice",
                                  params: { ...T, skuId: a, subscriptionPlanId: t, quantity: d },
                              }
                            : { type: "subscription_checkout_invoice", params: b },
                    [T, b, I, P, t, a, d],
                ),
                R = i.useMemo(
                    () =>
                        P
                            ? { type: "subscription_renewal_invoice", params: { ...N, subscriptionId: void 0 } }
                            : I
                              ? null
                              : { type: "subscription_renewal_invoice", params: N },
                    [N, I, P],
                );
            (i.useEffect(() => {
                s(j);
            }, [j, s]),
                i.useEffect(() => {
                    o(R);
                }, [R, o]));
            let { discountInvoiceError: O } = (0, f.W)({ priceOptions: n, trialId: l, metadata: r });
            return {
                checkoutInvoicePreview: u,
                renewalInvoicePreview: c,
                purchaseDisabled: y,
                consolidatedInvoiceError: i.useMemo(() => S ?? O, [S, O]),
            };
        })({ selectedPlanId: G, priceOptions: j, trialId: n, metadata: v });
    i.useEffect(() => {
        D(eP);
    }, [eP, D]);
    let { discriminatedInvoicePreview: ex, subscriptionPeriodEnd: e_ } = (0, C.t4)((e) => ({
            subscriptionPeriodEnd: e.getInvoiceSubscriptionPeriodEnd(),
            discriminatedInvoicePreview: e.getPremiumDiscriminatedInvoicePreview({ invoiceError: eP, isTrial: H }),
        })),
        eT = (0, C.t4)((e) => e.getIsInOneStepSubscriptionCheckout({ isTrial: H })),
        eb = !ev(b) && eT && !ed && !M,
        eN = (0, C.t4)((e) => e.checkoutPriceOptions.paymentSourceId),
        { paymentSources: ej } = (0, d.j)(),
        eR = (0, er.g)(ej, eN),
        eO = (0, I.J$)(eN),
        eL = (0, l.jsx)(eo, {
            handlePaymentSourceAdd: x,
            isTrial: H,
            hideCurrencySelect: ep,
            disabled: eI,
            hasSubscriptionCredit: eS,
        }),
        eM = i.useMemo(() => {
            let e = [];
            return (
                null != P && "" !== P && e.push({ type: "warning", message: P, role: "none", key: "review-warning" }),
                null != eg &&
                    e.push({ type: "info", message: eg, role: "status", key: "payment-source-optional-warning" }),
                e.length > 0 ? e : null
            );
        }, [P, eg]),
        ek =
            ((t = { giftSavingsPercent: ef, isGiftingMultiPeriodPremium: eC, discriminatedInvoicePreview: ex }),
            ev(b) ? null : (0, l.jsx)(K, { ...t })),
        { priceOptions: ew, planPricesLoading: eD } = (0, I.Pr)(j, N, R),
        eU = {
            planSelectContent: eb
                ? (0, l.jsx)(q.X, {
                      disabled: eI || k,
                      selectedPlanId: G,
                      priceOptions: ew,
                      planOptions: w,
                      subscriptionPeriodEnd: e_,
                      planPricesLoading: eD,
                  })
                : void 0,
            upperInlineNoticeContent: (function (e, t) {
                let { coreUpperInlineNoticeProps: n, ...i } = t;
                return ev(e)
                    ? (0, l.jsx)(c.zJ, { upperInlineNoticeProps: n, shouldShowGlobalNotices: !0 })
                    : (0, l.jsx)(Z, { ...i, coreUpperInlineNoticeProps: n });
            })(b, { planGroup: A, fractionalPremiumInfo: eh, coreUpperInlineNoticeProps: eM }),
            paymentMethodContent: eL,
            promotionalNoticeContent: ek,
            tenantProvidesPromotionalNoticeContainer: !0,
            headerBadgeConfig: eE,
        },
        eG = null == ex || ex.type === a.u$.LOADING,
        eF = i.useMemo(() => {
            if (eG || eO) return null;
            if (
                (a.ME.has(ex.type) || ex.type === a.u$.PREMIUM_WITH_TRIAL) &&
                "renewalInvoicePreview" in ex &&
                null != ex.renewalInvoicePreview
            ) {
                let e = (0, et.Gj)(
                    ex.invoicePreview,
                    ex.renewalInvoicePreview,
                    W,
                    (function (e, t) {
                        let {
                            isSubscriptionUpdate: n,
                            isRecurringGiftCheckout: l,
                            discountOffer: i,
                            fractionalPremiumInfo: r,
                        } = t;
                        return ev(e)
                            ? { isSubscriptionUpdate: n }
                            : l
                              ? { discountOffer: i, isSubscriptionUpdate: !1, fractionalPremiumInfo: void 0 }
                              : { discountOffer: i, isSubscriptionUpdate: n, fractionalPremiumInfo: r };
                    })(b, {
                        isSubscriptionUpdate: null != L,
                        isRecurringGiftCheckout: V,
                        discountOffer: em,
                        fractionalPremiumInfo: eh,
                    }),
                );
                return (0, l.jsx)(g._, { ...e });
            }
            return null;
        }, [b, eG, ex, eO, L, em, eh, V, W]),
        eB = i.useMemo(
            () =>
                eG || ex.type === a.u$.PREMIUM_WITH_TRIAL
                    ? null
                    : (0, l.jsx)(u.k, {
                          discriminatedInvoicePreview: ex,
                          subscriptionPlan: U,
                          isPrepaidPaymentSource: eO,
                          subscriptionTrial: W,
                          isCustomGift: ec,
                      }),
            [eG, ex, eO, U, W, ec],
        ),
        eH = i.useMemo(
            () =>
                eG
                    ? null
                    : (function (e, t) {
                          let { isGift: n, isTrial: i, subscriptionTrial: r, fractionalPremiumInfo: a, ...s } = t;
                          return ev(e)
                              ? (0, l.jsx)(o.$, {
                                    ...s,
                                    subscriptionTrial: r,
                                    unifiedLegalType: (0, ea.X)({ isGift: n, isTrial: i, unifiedCheckoutFlow: e }),
                                })
                              : (0, l.jsx)(ea.P, { ...s, isGift: n, isTrial: i, fractionalPremiumInfo: a });
                      })(b, {
                          isTrial: H,
                          plan: U,
                          paymentSourceType: eR,
                          discriminatedInvoicePreview: ex,
                          subscriptionTrial: W,
                          ...(V
                              ? { activeSubscription: null, fractionalPremiumInfo: null, isGift: !1 }
                              : { activeSubscription: L, fractionalPremiumInfo: eh, isGift: O }),
                      }),
            [b, eG, V, W, L, H, U, O, eR, ex, eh],
        );
    if (null == ex && null != R) return (0, l.jsx)(c.T_, { ...eU, legalContent: null });
    if (null == ex || ex.type === a.u$.LOADING || es)
        return (0, l.jsx)(c.Ed, { shouldShowUnifiedHeader: !0, headerBadgeConfig: eE });
    let eW = (function (e, t) {
            let {
                shouldAllowPlanSelect: n,
                discriminatedInvoicePreview: i,
                subscriptionPlan: s,
                handleStepChange: o,
                isTrial: u,
                isPrepaidPaymentSource: c,
                giftRecipient: d,
                isPremiumGroupPurchase: m,
            } = t;
            if (i.type === a.u$.LOADING) return null;
            let { invoicePreview: p } = i;
            return e === r.C.GUILD_ROLE_CHECKOUT
                ? (0, l.jsx)(eA, { subscriptionPlan: s, invoicePreview: p, isTrial: u })
                : e === r.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT
                  ? (0, l.jsx)(ey, { subscriptionPlan: s, invoicePreview: p })
                  : n
                    ? null
                    : (0, l.jsx)(ei._, {
                          type: i.type,
                          invoicePreview: p,
                          subscriptionPlan: s,
                          handleStepChange: o,
                          isPrepaidPaymentSource: c,
                          giftRecipient: d,
                          isPremiumGroupPurchase: m,
                      });
        })(b, {
            shouldAllowPlanSelect: eb,
            discriminatedInvoicePreview: ex,
            subscriptionPlan: U,
            isPrepaidPaymentSource: eO,
            giftRecipient: eu,
            isPremiumGroupPurchase: ed,
            handleStepChange: T,
            isTrial: H,
        }),
        eV = O && !V ? _.intl.string(Y.default.Zxav97) : _.intl.string(Y.default.R0cZsM),
        eY =
            ex.type === a.u$.PREMIUM_WITH_TRIAL
                ? (0, et.ib)(ex.invoicePreview.currency)
                : (0, s.kw)({ subscriptionInvoiceRecord: ex.invoicePreview });
    return (0, l.jsx)(c.T_, {
        ...eU,
        purchaseItemContent: eW,
        subscriptionDetailsContent: eF,
        invoiceSummaryContent: eB,
        legalContent: eH,
        invoiceTotalDueLabel: eV,
        invoiceTotalDueValue: eY,
    });
}
