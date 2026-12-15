n.d(t, { Y: () => oa });
var l,
    i,
    r,
    a,
    s = n(477900),
    o = n(793574),
    u = n(998312),
    c = n(166532),
    d = n(491057),
    m = n(582128),
    p = n(786300);
let [h, f] = (0, p.A)();
function C(e) {
    let {
            serverName: t,
            regionId: n,
            gameId: l,
            gameName: i,
            isPlanChange: r = !1,
            isPlanUpgrade: a = !1,
            onBack: o,
            children: u,
        } = e,
        c = m.useMemo(() => {
            let e = {};
            return ("" !== t && (e.game_server_name = t), "" !== n && (e.game_server_region = n), e);
        }, [t, n]),
        d = m.useMemo(
            () => ({
                subscriptionMetadataRequest: c,
                gameId: l,
                gameName: i,
                isPlanChange: r,
                isPlanUpgrade: a,
                onBack: o,
            }),
            [c, l, i, r, a, o],
        );
    return (0, s.jsx)(h.Provider, { value: d, children: u });
}
var g = n(660505),
    E = n(71804),
    S = n(558620),
    I = n(682689),
    y = n(834730),
    A = n(860841),
    v = n(854354),
    P = n(987666),
    x = n(886767),
    _ = n(482419),
    T = n(69882),
    b = n(202475),
    N = n(473617),
    j = n(818824),
    R = n(596034),
    O = n(669510),
    M = n(602787),
    L = n(232423),
    k = n(216641),
    w = n(563020),
    D = n(927578),
    U = n(580630);
n(321073);
var G = n(855986),
    F = n(403581),
    B = n(677959),
    H = n(287809),
    W = n(269249),
    V = n(146587);
function Y(e, t) {
    let { nitroPriceLabel: n, nitroPriceAmount: l, standardPriceAmount: i } = e;
    return t && null != n && null != l && null != i && l < i;
}
let K = {
    standardPriceLabel: void 0,
    nitroPriceLabel: void 0,
    standardPriceAmount: void 0,
    nitroPriceAmount: void 0,
    priceCurrency: void 0,
};
function Z(e) {
    let t = (0, S.A)(),
        { games: n } = (0, W.Y)();
    return m.useMemo(() => {
        let l, i;
        if (null == t || null == e) return K;
        let { subscriptionPlanInvoiceItem: r } = (0, w.Sb)(e, t.id),
            a = r?.subscriptionPlanPrice;
        if (null == a) return K;
        let s = e.currency;
        for (let e of n) {
            let n = e.plans?.find((e) => e.id === t.skuId);
            if (null != n) {
                n.priceCurrency === s && ((l = n.standardPriceLabel), (i = n.standardPriceAmount));
                break;
            }
        }
        return {
            standardPriceLabel: l,
            nitroPriceLabel: V.intl.formatToPlainString(V.t.AbOLNu, { price: (0, U.$g)(a, s) }),
            standardPriceAmount: i,
            nitroPriceAmount: a,
            priceCurrency: s,
        };
    }, [t, e, n]);
}
var q = n(53776),
    z = n(60498);
function Q(e) {
    let { fallback: t, invoicePreview: n } = e,
        { gameName: l } = f(),
        i = (0, S.A)(),
        r = Y(
            Z(n),
            (0, G.bG)([H.default], () => D.Ay.canUseShopDiscounts(H.default.getCurrentUser())),
        ),
        a = null != i ? n.findInvoiceItemByPlanId(i.id) : null;
    if (null == a) return t;
    let o = a.subscriptionPlanPrice * a.quantity,
        u = n.subtotal - o,
        c = 0 !== u;
    if (!r && !c) return t;
    let d = [
        {
            id: "subscription",
            label: V.intl.formatToPlainString(q.default["6AKZvg"], { gameName: l }),
            amount: o,
            lineItemType: "main",
            valueIcon: r ? F.NitroWheelIcon : void 0,
        },
    ];
    return (
        c &&
            d.push({
                id: "proration",
                label: V.intl.string(q.default["0PL2mz"]),
                amount: u,
                lineItemType: "adjustment",
                tooltip: V.intl.string(V.t.JmwQJM),
            }),
        d.push({ id: "tax", label: V.intl.string(V.t.jiRvC7), amount: n.tax }),
        (0, s.jsx)(B.Vm, { label: V.intl.string(z.default.eoXh7B), lineItems: d, currency: n.currency })
    );
}
var $ = n(349085),
    J = n(219940);
function X(e) {
    let { planName: t, invoicePreview: n } = e,
        { gameId: l, gameName: i } = f(),
        r = Z(n),
        a = (0, $.A)(l, "cover"),
        o = Y(
            r,
            (0, G.bG)([H.default], () => D.Ay.canUseShopDiscounts(H.default.getCurrentUser())),
        ),
        u = null != a ? (0, s.jsx)("img", { className: J.I, src: a, alt: "" }) : void 0;
    return (0, s.jsx)(B.f7, {
        graphic: u,
        omitDefaultIconBackground: !0,
        label: V.intl.formatToPlainString(q.default["6AKZvg"], { gameName: i }),
        description: t,
        price: r.nitroPriceLabel ?? r.standardPriceLabel ?? "",
        PriceIcon: o ? F.NitroWheelIcon : void 0,
        priceSubText: o ? r.standardPriceLabel : null,
        priceSubTextHasStrikethrough: !0,
    });
}
function ee(e) {
    let { verifiedPlanId: t, selectedPlan: n, handlePaymentSourceAdd: l } = e,
        {
            checkoutPriceOptions: i,
            checkoutInvoiceError: r,
            activeSubscription: a,
        } = (0, I.t4)((e) => ({
            checkoutPriceOptions: e.checkoutPriceOptions,
            checkoutInvoiceError: e.checkoutInvoiceError,
            activeSubscription: e.activeSubscription,
        })),
        { isPlanChange: o, isPlanUpgrade: u } = f(),
        c = o && !u,
        d = m.useMemo(() => {
            if (!o || null == a || 0 === a.items.length) return;
            let [e] = a.items;
            return [{ ...e, quantity: 1, planId: t }];
        }, [o, a, t]),
        { discriminatedInvoicePreview: p, purchaseDisabled: h } = (function (e) {
            let {
                    selectedPlanId: t,
                    priceOptions: n,
                    trialId: l,
                    metadata: i,
                    newItemsOverride: r,
                    immediateInvoiceUsesRenewal: a,
                    previewAsSubscriptionUpdate: s,
                } = e,
                {
                    setFetchCheckoutInvoicePreviewRequest: o,
                    setFetchRenewalInvoicePreviewRequest: u,
                    primaryInvoicesError: c,
                    discriminatedInvoicePreview: d,
                    activeSubscription: p,
                    setPurchasePreviewError: h,
                } = (0, I.t4)((e) => ({
                    setFetchCheckoutInvoicePreviewRequest: e.setFetchCheckoutInvoicePreviewRequest,
                    setFetchRenewalInvoicePreviewRequest: e.setFetchRenewalInvoicePreviewRequest,
                    discriminatedInvoicePreview: e.getGenericDiscriminatedInvoicePreview({
                        invoiceTypeDiscriminator: A.u$.SUBSCRIPTION_NEW_PURCHASE,
                    }),
                    primaryInvoicesError: e.get("primaryInvoicesError"),
                    activeSubscription: e.activeSubscription,
                    setPurchasePreviewError: e.setPurchasePreviewError,
                })),
                {
                    purchaseDisabled: f,
                    preventInvoiceFetch: C,
                    newItems: g,
                } = (0, N.TP)({ selectedPlanId: t, priceOptions: n }),
                { checkoutInvoiceRequestParams: E, renewalInvoiceRequestParams: S } = (0, N.jq)({
                    items: r ?? g,
                    preventFetch: C,
                    priceOptions: n,
                    trialId: l,
                    subscriptionMetadata: i,
                }),
                y = null != p ? p.id : void 0,
                v = m.useMemo(
                    () => ({
                        type: "subscription_checkout_invoice",
                        params: { ...E, subscriptionId: s ? y : void 0, renewal: a ?? !1 },
                    }),
                    [E, a, s, y],
                ),
                P = m.useMemo(() => ({ type: "subscription_renewal_invoice", params: S }), [S]);
            return (
                m.useEffect(() => {
                    o(v);
                }, [v, o]),
                m.useEffect(() => {
                    u(P);
                }, [P, u]),
                m.useEffect(() => {
                    h(c);
                }, [c, h]),
                { discriminatedInvoicePreview: d, purchaseDisabled: f }
            );
        })({
            selectedPlanId: t,
            priceOptions: i,
            newItemsOverride: d,
            immediateInvoiceUsesRenewal: c,
            previewAsSubscriptionUpdate: o,
        }),
        { immediateDelivery: C } = (0, j.U)(),
        { discountOffer: g } = (0, M.i)(),
        { paymentSources: E } = (0, b.j)(),
        { paymentGatewayRestrictions: S } = (0, b.Y)(),
        G = i.paymentSourceId,
        F = (0, k.g)(E, G),
        B = (0, D.J$)(G),
        H = null != p && "invoicePreview" in p ? p.invoicePreview : null,
        W = (0, s.jsx)(X, { planName: n.name, invoicePreview: H }),
        Y = c
            ? (0, s.jsx)(y.E, {
                  variant: "body-sm/medium",
                  color: "text-muted",
                  tag: "p",
                  children: V.intl.string(q.default.MmcIbA),
              })
            : null,
        K = {
            shouldShowGlobalNotices: !0,
            purchaseItemContent: W,
            paymentMethodContent: (0, s.jsx)(x.N, {
                label: V.intl.string(V.t["u+Cw58"]),
                onPaymentSourceAdd: l,
                disabled: h,
                additionalPaymentSourceDropdownProps: { paymentGatewayRestrictions: S },
            }),
            upperInlineNoticeProps: null != Y ? { directContent: Y, key: "gsh-plan-change-notice" } : void 0,
        };
    if (null == p && null != r) return (0, s.jsx)(T.T_, { ...K, legalContent: null });
    if (null == p || p.type === A.u$.LOADING) return (0, s.jsx)(T.Ed, { shouldShowUnifiedHeader: !0 });
    let Z = (0, s.jsx)(_.k, {
            discriminatedInvoicePreview: p,
            subscriptionPlan: n,
            subscriptionTrial: void 0,
            isPrepaidPaymentSource: B,
        }),
        $ = p.invoicePreview,
        J =
            (g?.discount != null && (0, w.Ro)($, g.discount.id)) || $.invoiceItems.some((e) => e.discounts.length > 0)
                ? Z
                : (0, s.jsx)(Q, { fallback: Z, invoicePreview: $ }),
        ee = null;
    if (!B && A.ME.has(p.type) && "renewalInvoicePreview" in p && null != p.renewalInvoicePreview) {
        let e = (0, L.Gj)(p.invoicePreview, p.renewalInvoicePreview, void 0, { isSubscriptionUpdate: null != a });
        ee = (0, s.jsx)(O._, { ...e });
    }
    let et = "renewalInvoicePreview" in p ? p.renewalInvoicePreview : null,
        en =
            c && null != et && null != a
                ? (0, s.jsx)(R._, {
                      immediateDelivery: C,
                      paymentSourceType: F,
                      variant: {
                          type: R.I.Subscription,
                          purchaseButtonText: V.intl.string(q.default.UGbET9),
                          totalDue: 0,
                          renewalPrice: et.total,
                          currency: p.invoicePreview.currency,
                          interval: n.interval,
                          intervalCount: n.intervalCount,
                          startDate: a.currentPeriodEnd,
                      },
                  })
                : (0, s.jsx)(P.$, {
                      activeSubscription: a,
                      plan: n,
                      paymentSourceType: F,
                      discriminatedInvoicePreview: p,
                      discountOffer: g,
                      unifiedLegalType: R.I.Subscription,
                  }),
        el = c ? (0, U.$g)(0, p.invoicePreview.currency) : (0, v.kw)({ subscriptionInvoiceRecord: p.invoicePreview });
    return (0, s.jsx)(T.T_, {
        ...K,
        subscriptionDetailsContent: ee,
        invoiceSummaryContent: J,
        legalContent: en,
        invoiceTotalDueValue: el,
        invoiceTotalDueLabel: V.intl.string(z.default.R0cZsM),
    });
}
let et = {
    CHECKOUT_FLOW: u.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT,
    CHECKOUT_STEPS: {
        [c.pn.REVIEW]: function (e) {
            let { subscriptionMetadataRequest: t, isPlanChange: n, isPlanUpgrade: l, onBack: i } = f(),
                r = (0, S.A)(),
                { selectedPlanId: a, selectedSkuId: o } = (0, I.t4)((e) => ({
                    selectedPlanId: e.selectedPlanId,
                    selectedSkuId: e.selectedSkuId,
                })),
                { handlePaymentSourceAdd: u } = e,
                c = (0, I.t4)((e) => e.getEffectivePlanGroup()),
                d = n
                    ? l
                        ? V.intl.string(q.default.yUWVlo)
                        : V.intl.string(q.default.UGbET9)
                    : V.intl.string(V.t.YScQSF),
                p = m.useMemo(() => ({ variant: "active", text: d, dataTestId: "purchase" }), [d]),
                h = m.useCallback(() => {
                    if (null == r)
                        throw new E.v({
                            message: "Expected plan to be selected",
                            extraSentryInformation: { selectedPlanId: a, selectedSkuId: o },
                        });
                    return (0, s.jsx)(ee, { handlePaymentSourceAdd: u, verifiedPlanId: r.id, selectedPlan: r });
                }, [r, a, o, u]),
                C = m.useCallback(() => {
                    (e.handleClose(), i?.());
                }, [e, i]),
                y = m.useMemo(
                    () => ({
                        onBack: C,
                        tenantProvidedReviewButtonProps: p,
                        metadata: t,
                        backButtonEligible: null != i,
                        planGroup: c,
                    }),
                    [C, p, t, i, c],
                );
            return (0, s.jsx)(g.Y, { ...e, renderStepBody: h, tenantCheckoutFooterProps: y });
        },
    },
    TENANT_PROVIDER_CONFIGS: {
        CustomTenantProvider: (e) => {
            let {
                tenantParams: {
                    serverName: t,
                    regionId: n,
                    gameId: l,
                    gameName: i,
                    isPlanChange: r,
                    isPlanUpgrade: a,
                    onBack: o,
                },
                children: u,
            } = e;
            return (0, s.jsx)(C, {
                serverName: t,
                regionId: n,
                gameId: l,
                gameName: i,
                isPlanChange: r,
                isPlanUpgrade: a,
                onBack: o,
                children: (0, s.jsx)(d.Qt, { children: u }),
            });
        },
        tenantProvidesCheckoutRoot: !1,
        tenantAnalyticsLocation: o.A.GAME_SERVER_SETUP_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { step: t } = e;
        return t === c.pn.CONFIRM ? (0, s.jsx)("div", {}) : null;
    },
};
var en = n(444927),
    el = n(964486),
    ei = n(120700),
    er = n(285756),
    ea = n(624413),
    es = n(211083),
    eo = n(883645),
    eu = n(584160),
    ec = n(169797),
    ed = n(832286),
    em = n(958340),
    ep = n(566980),
    eh = n(71393),
    ef = n(178368),
    eC = n(166403),
    eg = n(473145),
    eE = n(636441),
    eS = n(88671),
    eI = n(750922),
    ey = n(430993),
    eA = n(86379),
    ev = n(500597),
    eP = n(655857),
    ex = n(534479),
    e_ = n(121005),
    eT = n(129230),
    eb = n(671334),
    eN = n(295405);
let [ej, eR, eO] = (0, p.A)();
function eM(e) {
    let {
            initialNumGuildBoostsToPurchase: t,
            disablePremiumUpsell: n = !1,
            closeGuildPerksModal: l,
            children: i,
            guildId: r,
            analyticsLocation: a,
            analyticsSourceLocation: o,
            applicationId: u,
            intent: c,
            onSubscribeComplete: d,
        } = e,
        [p, h] = m.useState(!0),
        f = (0, en.A)(() => Date.now()),
        C = (0, en.A)(() => (0, eg.D$)(ef.A.boostSlots).length),
        {
            activeSubscription: g,
            setQuantity: E,
            selectedSkuId: S,
        } = (0, I.t4)((e) => ({
            activeSubscription: e.activeSubscription,
            setQuantity: e.setQuantity,
            selectedSkuId: e.selectedSkuId,
        }));
    m.useEffect(() => {
        null != S && E(t);
    }, [S]);
    let y = (0, G.bG)([eC.A], () => eC.A.hasFetchedSubscriptions()),
        A = (0, G.bG)([eN.A], () => eN.A.defaultPaymentSourceId),
        v = null != g ? g.paymentSourceId : null,
        P = (0, eb.p)(null != v ? v : y ? A : null),
        x = m.useMemo(
            () => ({
                disablePremiumUpsell: n,
                closeGuildPerksModal: l,
                guildId: r,
                addPaymentMethodStepState: P,
                premiumSubscriptionPaymentSourceId: v,
                analyticsLocation: a,
                analyticsSourceLocation: o,
                forceDisableSubmitButton: p,
                setForceDisableSubmitButton: h,
                applicationId: u,
                intent: c,
                onSubscribeComplete: d,
                flowStartTime: f,
                existingAvailableSlotCount: C,
            }),
            [n, l, r, P, v, a, o, p, u, c, d, f, C],
        );
    return (0, s.jsx)(ej.Provider, { value: x, children: i });
}
var eL = n(160946),
    ek = n(253390),
    ew = n(97352),
    eD = n(615396),
    eU = n(682901);
function eG() {
    let { activeSubscription: e, quantity: t } = (0, I.t4)((e) => ({
            activeSubscription: e.activeSubscription,
            quantity: e.quantity,
        })),
        n = (0, G.bG)([ew.A], () => null == e || null != ew.A.get(e.planId)),
        l = (0, eL.Y)(),
        i = (0, G.bG)([ew.A], () => (null != e ? (0, eD.c9)(e.planId) : null)),
        r = m.useMemo(
            () => (null != e && n && l ? (0, ek.v)(e, t) : [{ planId: eU.gD.PREMIUM_MONTH_GUILD, quantity: t }]),
            [e, n, l, t],
        ),
        a = m.useMemo(
            () =>
                r.find((e) => {
                    let { planId: t } = e;
                    return eU.pW.has(t);
                })?.planId ?? eU.gD.PREMIUM_MONTH_GUILD,
            [r],
        ),
        s = null == e || (n && l);
    return {
        newAdditionalPlans: r,
        currentPremiumSubscriptionPlan: i,
        hasFetchedPremiumSubscriptionPlan: n,
        hasFetchedAdditionalPlans: s,
        premiumGuildSubscriptionPlanId: a,
    };
}
var eF = n(652215),
    eB = n(278651);
function eH(e) {
    let { message: t } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(ec.s3, { title: V.intl.string(V.t.q9EGps) }),
            (0, s.jsx)(ey.c, { children: (0, s.jsx)("p", { className: eB.C, children: t }) }),
        ],
    });
}
function eW(e) {
    let { handleStepChange: t } = e,
        n = (0, I.t4)((e) => e.activeSubscription),
        { guildId: l, analyticsLocation: i } = eR(),
        r = (0, eA.Hp)(),
        a = (0, e_.A)(),
        { hasFetchedRelatedSubscriptionPlans: o, displayCurrency: u } = (0, eP.Jn)(),
        { hasFetchedPremiumSubscriptionPlan: d } = eG(),
        p = null != n && null != n.renewalMutations,
        h = null != n && n.isPausedOrPausePending && !n.isPausedAllowsUpdatesButNotResume,
        f = !a || !o || !d || null == u || "" === u;
    return ((0, el.Ay)(() => {
        p && eT.default.track(eF.HAw.PREMIUM_GUILD_PENDING_MODAL, { location: i, guild_id: l });
    }),
    m.useEffect(() => {
        f || r || h || p || t(c.pn.PLAN_SELECT);
    }, [f, r, h, p, t]),
    h)
        ? (0, s.jsx)(eH, { message: V.intl.string(V.t.mOWsF1) })
        : p
          ? (0, s.jsx)(eH, { message: V.intl.string(V.t.npfhh0) })
          : f
            ? (0, s.jsx)(ex.A, {})
            : r
              ? (0, s.jsx)(ev.oO, {})
              : null;
}
var eV = n(482132),
    eY = n(284009),
    eK = n.n(eY),
    eZ = n(364840),
    eq = n(331322),
    ez = n(123292),
    eQ = n(38021),
    e$ = n(43990),
    eJ = n(312335),
    eX = n(659746),
    e0 = n(975571),
    e2 = n(26279),
    e1 = n(818348),
    e3 = n(75048);
function e4(e) {
    let {
        currentStep: t,
        backStep: n,
        handleStepChange: l,
        primaryButtonProps: i,
        secondaryButton: r,
        legacySubmitButton: a,
    } = e;
    return t === c.pn.CONFIRM
        ? null
        : t === c.pn.REVIEW
          ? (eK()(null != i, "Missing primaryButtonProps for review step"),
            (0, s.jsx)(ec.lo, { onBackClick: null != n ? () => l(n) : void 0, primaryButtonProps: i }))
          : (0, s.jsx)(eZ.j, {
                children: (0, s.jsxs)(eq.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: null != n ? "space-between" : "end",
                    fullWidth: !0,
                    children: [
                        null != n
                            ? (0, s.jsx)(ez.Q, {
                                  text: V.intl.string(V.t["13/7kX"]),
                                  onClick: () => l(n),
                                  variant: "secondary",
                              })
                            : null,
                        (0, s.jsxs)(eq.B, {
                            direction: "horizontal",
                            align: "center",
                            justify: "space-between",
                            ...(t === c.pn.PLAN_SELECT ? { gap: 8 } : {}),
                            fullWidth: !1,
                            children: [r, a],
                        }),
                    ],
                }),
            });
}
function e7(e) {
    let t,
        {
            onClose: n,
            guild: l,
            guildBoostQuantity: i,
            isTransfer: r = !1,
            withAnimation: a = !0,
            paymentSourceType: o,
            didPurchaseOnFractionalPremium: u = !1,
            fallbackGuildName: c,
            customCheckoutFlow: d,
        } = e,
        { theme: p } = (0, eQ.wR)(),
        [h, f] = m.useState(eJ.V1.Scenes.ENTRY),
        [C, g] = m.useState(!1),
        E = l?.name ?? c;
    return (
        (t = r
            ? null == E
                ? V.intl.format(V.t.P52e1r, {})
                : V.intl.format(V.t["4UnIk9"], { guildName: E })
            : u
              ? V.intl.format(V.t.gFaKd1, { helpCenterLink: e0.A.getArticleURL(eF.MVz.FRACTIONAL_PREMIUM_ABOUT) })
              : null == E
                ? V.intl.format(V.t.SZ5ohR, { guildSubscriptionQuantity: i })
                : V.intl.format(V.t.GxK3Mv, { guildName: E, guildSubscriptionQuantity: i })),
        (0, s.jsxs)("div", {
            className: e3.RP,
            children: [
                a
                    ? (0, s.jsx)(eJ.V1, {
                          className: e3.ud,
                          nextScene: h,
                          onScenePlay: (e) => {
                              if (!C)
                                  switch (e) {
                                      case eJ.V1.Scenes.ENTRY:
                                          return f(eJ.V1.Scenes.IDLE);
                                      case eJ.V1.Scenes.IDLE:
                                          return f(eJ.V1.Scenes.SUCCESS);
                                      case eJ.V1.Scenes.SUCCESS:
                                          return (g(!0), f(eJ.V1.Scenes.IDLE));
                                  }
                          },
                          pauseWhileUnfocused: !1,
                      })
                    : null,
                (0, s.jsx)(eX.Ay, {
                    className: e3.E,
                    theme: p,
                    premiumType: eU.PremiumTypes.TIER_2,
                    type: e1.Nc.has(o ?? e1.he.UNKNOWN)
                        ? eX.Ay.Types.PREMIUM_PAYMENT_STARTED
                        : eX.Ay.Types.GUILD_BOOST_APPLIED,
                }),
                (0, s.jsx)(y.E, {
                    variant: "body-md/medium",
                    color: "interactive-text-default",
                    className: e3.xR,
                    children: t,
                }),
                d === e2.uH.META_QUEST_WEB_REDIRECT_CHECKOUT
                    ? (0, s.jsx)(y.E, {
                          variant: "body-md/medium",
                          color: "interactive-text-default",
                          className: e3.xR,
                          children: (0, s.jsxs)("p", {
                              children: [V.intl.string(V.t.bIVRSQ), " ", V.intl.string(V.t["0UJqOy"])],
                          }),
                      })
                    : (0, s.jsx)(e$.$, {
                          variant: "primary",
                          text:
                              d === e2.uH.MOBILE_WEB_REDIRECT_CHECKOUT
                                  ? V.intl.string(V.t.sRApon)
                                  : V.intl.string(V.t["/iTxgz"]),
                          onClick: n,
                      }),
            ],
        })
    );
}
function e6(e) {
    let { handleClose: t } = e,
        { guildId: n, addPaymentMethodStepState: l, existingAvailableSlotCount: i } = eR(),
        {
            activeSubscription: r,
            startingFractionalPremiumEndsAt: a,
            customCheckoutFlow: o,
            paymentSourceId: u,
            quantity: c,
        } = (0, I.t4)((e) => ({
            activeSubscription: e.activeSubscription,
            startingFractionalPremiumEndsAt: e.startingFractionalPremiumEndsAt,
            customCheckoutFlow: e.customCheckoutFlow,
            paymentSourceId: e.paymentSourceId,
            quantity: e.quantity,
        })),
        d = (0, G.bG)([em.A], () => (null != n ? em.A.getGuild(n) : void 0), [n]),
        m = null != n ? eh.A.getGuild(n) : null,
        p = (0, en.A)(() => (0, eD.b2)(a)),
        h = (0, G.bG)([ew.A], () => (null != r ? (0, eD.c9)(r.planId) : null)),
        { paymentSources: f } = l,
        C = (0, k.g)(f, u),
        g = null != m ? m.name : null != d ? d.name : void 0,
        E = p && null != h && !eU.YV.has(h.id);
    return (0, s.jsx)(eV.dZ, {
        children: (0, s.jsx)(e7, {
            guild: m,
            guildBoostQuantity: c + i,
            onClose: t,
            withAnimation: !1,
            paymentSourceType: C,
            fallbackGuildName: g,
            didPurchaseOnFractionalPremium: E,
            customCheckoutFlow: o,
        }),
    });
}
var e8 = n(683071),
    e5 = n(87719),
    e9 = n(503698),
    te = n.n(e9),
    tt = n(118751),
    tn = n(646514),
    tl = n(408278),
    ti = n(834040),
    tr = n(499373),
    ta = n(320448),
    ts = n(534514),
    to = n(104510),
    tu = n(866665),
    tc = n(695366),
    td = n(289873),
    tm = n(726656),
    tp = n(688810),
    th = n(531260),
    tf = n(666646),
    tC = n(404374),
    tg = n(543767),
    tE = n(881489),
    tS = n(620295),
    tI = n(774962),
    ty = n(477421),
    tA = n(77528),
    tv = n(781949),
    tP = n(361567);
function tx() {
    return (0, s.jsxs)("div", {
        className: te()(tP.dt, tP.dE),
        children: [
            (0, s.jsx)("img", {
                src: "https://cdn.discordapp.com/assets/content/0253ce7b3c383fba5cadfd162724ef1769e45a69203a87698bf89d6b87a53acd.svg",
                alt: "reverse trial unlock",
                className: tP.qq,
            }),
            (0, s.jsx)(y.E, { variant: "body-sm/medium", className: tP.tD, children: V.intl.format(V.t.f5VHKm, {}) }),
        ],
    });
}
var t_ = n(773669),
    tT = n(517352),
    tb = n(28863),
    tN = n(406810),
    tj = n(641436),
    tR = n(807098),
    tO = n(637706),
    tM = n(788883),
    tL = n(7667),
    tk = n(396559);
function tw() {
    let e = (0, tj.uF)(tT.oW.GUILD_BOOST_CHECKOUT_BANNER),
        t = (0, tR.T)(e?.surface.asset),
        { countdownText: n, terms: l } = (0, tL.A)(e?.promotionId ?? "");
    if (null == e) return null;
    let { surface: i, id: r, promotionId: a, componentType: o } = e,
        u = (0, tO.C)(i.helpArticle, ""),
        c = [i.body, l].filter((e) => "" !== e).join(" ");
    return (0, s.jsxs)("div", {
        className: tk.kL,
        children: [
            (0, s.jsx)(tM.A, { componentType: o, componentId: r, promotionId: a }),
            (0, s.jsxs)("div", {
                className: tk.Qs,
                children: [
                    null != t && "" !== t && (0, s.jsx)("img", { src: t, className: tk.LY, alt: "" }),
                    (0, s.jsxs)("div", {
                        className: tk.er,
                        children: [
                            (0, s.jsx)(y.E, { variant: "body-sm/semibold", color: "text-default", children: i.header }),
                            (0, s.jsxs)(y.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: [
                                    c,
                                    null != u &&
                                        (0, s.jsxs)(s.Fragment, {
                                            children: [
                                                "" !== c && " ",
                                                (0, s.jsx)(tb.Anchor, {
                                                    className: tk.nf,
                                                    href: u.url,
                                                    children: u.linkText,
                                                }),
                                            ],
                                        }),
                                ],
                            }),
                        ],
                    }),
                ],
            }),
            null != n &&
                (0, s.jsxs)("div", {
                    className: tk.qW,
                    children: [
                        (0, s.jsx)(tN.ClockIcon, {
                            size: "custom",
                            width: 12,
                            height: 12,
                            color: "currentColor",
                            className: tk.y,
                        }),
                        (0, s.jsx)(y.E, { variant: "body-xs/semibold", color: "text-default", children: n }),
                    ],
                }),
        ],
    });
}
var tD = n(462887),
    tU = n(736653),
    tG = n(347005);
function tF(e) {
    let { children: t } = e,
        n = (0, tD.M)((0, tU.Ay)());
    return (0, s.jsxs)("div", {
        className: tG.v,
        children: [
            (0, s.jsx)(F.NitroWheelIcon, { size: "sm", color: "currentColor" }),
            (0, s.jsx)(y.E, {
                variant: "body-sm/medium",
                color: n ? "text-default" : "text-overlay-dark",
                children: t,
            }),
        ],
    });
}
var tB = n(155718),
    tH = n(417604),
    tW = n(744615),
    tV = n(241989),
    tY = n(874638),
    tK = n(24659);
function tZ(e) {
    let {
            paymentSourceType: t,
            premiumSubscriptionPlan: n,
            renewalPrice: l,
            totalDue: i,
            currency: r,
            startDate: a,
        } = e,
        { immediateDelivery: o } = (0, j.U)();
    return (0, s.jsx)(R._, {
        variant: {
            type: R.I.Subscription,
            purchaseButtonText: V.intl.string(V.t.eUEeCt),
            totalDue: i,
            renewalPrice: l,
            currency: r,
            interval: n.interval,
            intervalCount: n.intervalCount,
            startDate: a,
        },
        paymentSourceType: t,
        immediateDelivery: o,
    });
}
function tq(e) {
    return V.intl.format(V.t.IeaYqg, { endDate: e });
}
function tz(e) {
    let { text: t, className: n } = e;
    return (0, s.jsxs)("div", {
        className: n,
        children: [
            (0, s.jsx)("div", { className: e3.bU }),
            (0, s.jsx)(y.E, { variant: "body-sm/normal", className: e3.b7, children: t }),
            (0, s.jsx)("div", { className: e3.bU }),
        ],
    });
}
function tQ(e) {
    let {
            originalAmount: t,
            basePlanAdjustment: n,
            basePlanInvoiceItems: l,
            guildBoostingAdjustment: i,
            checkoutInvoicePreview: r,
        } = e,
        a = (function (e) {
            let {
                addedQuantity: t,
                guildBoostingSubscriptionPlan: n,
                isPrepaid: l,
                formattedGuildBoostPrice: i,
                formattedGuildBoostRate: r,
                subscriptionDiscount: a,
                entitlementDiscount: s,
                originalAmount: o,
                checkoutInvoicePreview: u,
            } = e;
            return {
                label: V.intl.formatToPlainString(V.t.a3cAOg, {
                    numGuildSubscriptions: t,
                    planName: (0, D.Mn)(n.id, !1, l),
                }),
                value: l ? i : r,
                subscriptionDiscount: a,
                entitlementDiscount: s,
                originalAmount: o,
                currency: u.currency,
                interval: n.interval,
                intervalCount: n.intervalCount,
            };
        })(e),
        o = [];
    (0 !== n &&
        o.push({
            id: "base-plan-adjustment",
            label: V.intl.formatToPlainString(V.t.ZSVged, { planName: (0, D.RH)(l[0].subscriptionPlanId) }),
            tooltip: V.intl.string(V.t.JmwQJM),
            amount: n,
            lineItemType: "adjustment",
        }),
        0 !== i &&
            o.push({
                id: "guild-boosting-adjustment",
                label: V.intl.string(V.t["+as5ZZ"]),
                tooltip: V.intl.string(V.t.JmwQJM),
                amount: i,
                lineItemType: "adjustment",
            }),
        0 !== r.tax && o.push({ id: "tax", label: V.intl.string(V.t.jiRvC7), amount: r.tax, lineItemType: "tax" }));
    let { lineItems: u, currency: c } = (0, L.EA)({ id: "main-line-item", amount: t, ...a }),
        d = [...u, ...o];
    return (0, s.jsx)(tW.Vm, {
        defaultExpanded: !0,
        label: V.intl.string(z.default.eoXh7B),
        lineItems: d,
        currency: c,
    });
}
function t$(e) {
    let { isSubscriptionUpdate: t, premiumSubscription: n, checkoutInvoicePreview: l, renewalInvoicePreview: i } = e;
    return null != n
        ? (0, s.jsx)(tK.Hc, { currentInvoice: l, renewalInvoice: i, isUpdate: t })
        : (0, s.jsx)(tK.Hc, { renewalInvoice: i });
}
function tJ(e) {
    let {
            guildId: t,
            paymentSources: n,
            priceOptions: l,
            currentPremiumSubscription: i,
            premiumSubscriptionPaymentSourceId: r,
            premiumSubscriptionPlan: a,
            newAdditionalPlans: u,
            paymentSourceId: c,
            setPaymentSourceId: d,
            onPaymentSourceAdd: p,
        } = e,
        h = (function (e) {
            let {
                    guildId: t,
                    priceOptions: n,
                    currentPremiumSubscription: l,
                    premiumSubscriptionPlan: i,
                    newAdditionalPlans: r,
                } = e,
                a = (0, G.bG)(
                    [eh.A, em.A],
                    () => {
                        let e = eh.A.getGuild(t);
                        return null != e ? e : em.A.isGuildFetching(t) ? null : em.A.getGuild(t);
                    },
                    [t],
                ),
                s = i.interval,
                u = i.intervalCount,
                c = (0, G.bG)([ew.A], () => ew.A.getForSkuAndInterval((0, D.mH)(eU.pe.GUILD), s, u));
            eK()(null != c, "Missing guildBoostingSubscriptionPlan");
            let d = (0, D.J$)(n.paymentSourceId),
                p = (0, tE.ds)(),
                h = m.useMemo(() => {
                    if (null != l) {
                        let e = r[0];
                        return (0, D.Om)(l, e.quantity, e.planId);
                    }
                    return r;
                }, [l, r]),
                { analyticsLocations: f } = (0, tp.Ay)(),
                {
                    setFetchCheckoutInvoicePreviewRequest: C,
                    setFetchRenewalInvoicePreviewRequest: g,
                    checkoutInvoicePreview: E,
                    renewalInvoicePreview: S,
                } = (0, I.t4)((e) => ({
                    setFetchCheckoutInvoicePreviewRequest: e.setFetchCheckoutInvoicePreviewRequest,
                    setFetchRenewalInvoicePreviewRequest: e.setFetchRenewalInvoicePreviewRequest,
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    renewalInvoicePreview: e.renewalInvoicePreview,
                })),
                y = null != l ? l.id : void 0,
                { checkoutInvoicePreviewRequest: A, renewalInvoicePreviewRequest: v } = m.useMemo(() => {
                    let e = {
                        subscriptionId: y,
                        items: h,
                        paymentSourceId: n.paymentSourceId,
                        currency: void 0,
                        analyticsLocations: f,
                    };
                    return {
                        checkoutInvoicePreviewRequest: {
                            type: "subscription_checkout_invoice",
                            params: {
                                ...e,
                                renewal: !1,
                                applyEntitlements: !0,
                                analyticsLocation: o.A.GUILD_BOOSTING_REVIEW_PRORATED,
                            },
                        },
                        renewalInvoicePreviewRequest: {
                            type: "subscription_renewal_invoice",
                            params: { ...e, renewal: !0, analyticsLocation: o.A.GUILD_BOOSTING_REVIEW_RENEWAL },
                        },
                    };
                }, [y, h, n.paymentSourceId, f]);
            return (
                m.useEffect(() => {
                    (C(A), g(v));
                }, [C, g, A, v]),
                {
                    guild: a ?? null,
                    guildBoostingSubscriptionPlan: c,
                    isPrepaid: d,
                    isReverseTrial: p,
                    checkoutInvoicePreview: E,
                    renewalInvoicePreview: S,
                    isSubscriptionUpdate: null != l,
                }
            );
        })({
            guildId: t,
            priceOptions: l,
            currentPremiumSubscription: i,
            premiumSubscriptionPlan: a,
            newAdditionalPlans: u,
        }),
        {
            isSubscriptionUpdate: f,
            guild: C,
            isPrepaid: g,
            isReverseTrial: E,
            checkoutInvoicePreview: S,
            renewalInvoicePreview: y,
        } = h,
        A = (0, tH.A)({ location: "GuildBoostReview", message: V.intl.string(z.default["tK8A/8"]) });
    if (null == S || null == y || null == C) return (0, s.jsx)(T.Ed, { shouldShowUnifiedHeader: !0 });
    let v = (0, s.jsx)(t$, {
            isSubscriptionUpdate: f,
            premiumSubscription: i,
            checkoutInvoicePreview: S,
            renewalInvoicePreview: y,
        }),
        P = (0, s.jsx)(x.n, {
            setPaymentSourceId: d,
            paymentSourceId: c,
            location: "GuildBoostReview",
            label: V.intl.string(V.t["u+Cw58"]),
            onPaymentSourceAdd: p,
            premiumSubscriptionPaymentSourceId: r,
            hideCurrencySelect: !0,
        }),
        _ = (function (e) {
            let {
                isSubscriptionUpdate: t,
                premiumSubscriptionPlan: n,
                renewalInvoicePreview: l,
                checkoutInvoicePreview: i,
                paymentSources: r,
                paymentSourceId: a,
            } = e;
            return {
                paymentSourceType: (0, k.g)(r, a),
                premiumSubscriptionPlan: n,
                renewalPrice: l.subtotal,
                totalDue: i.total,
                currency: i.currency,
                startDate: (0, w.de)({ isSubscriptionUpdate: t, currentInvoice: i, renewalInvoice: l }),
            };
        })({
            isSubscriptionUpdate: f,
            premiumSubscriptionPlan: a,
            renewalInvoicePreview: y,
            checkoutInvoicePreview: S,
            paymentSources: n,
            paymentSourceId: c,
        }),
        b = (0, s.jsx)(tZ, { ..._ }),
        N = (function (e) {
            let {
                    premiumSubscription: t,
                    premiumSubscriptionPlan: n,
                    checkoutInvoicePreview: l,
                    renewalInvoicePreview: i,
                    priceOptions: r,
                    reviewState: a,
                } = e,
                { guildBoostingSubscriptionPlan: s, isPrepaid: o, isReverseTrial: u } = a,
                c = n.interval,
                d = n.intervalCount;
            function m(e) {
                return (0, tY.Z)(l.invoiceItems).find((t) => eU.pW.has(t.subscriptionPlanId) && e(t));
            }
            let p = m((e) => e.amount >= 0);
            eK()(null != p, "Missing guild boosting invoice item");
            let h = m((e) => e.amount < 0),
                f = null != h ? p.quantity - h.quantity : p.quantity,
                C = l.invoiceItems.filter((e) => (0, D.xq)(e.subscriptionPlanId)),
                g = C.reduce((e, t) => e + t.amount, 0),
                E = (0, tg.sL)(p) * f,
                S = (0, U.$g)(E, l.currency),
                I = (0, U.CE)(S, c, d),
                y = (0, U.$g)(l.total, l.currency) + (l.currency !== e1.Yr.USD ? "*" : ""),
                A = l.subtotal - E - g,
                v = p.discounts.map((e) => {
                    let t = e.amount / p.quantity;
                    return { ...e, amount: t * f };
                }),
                P = v.find((e) => e.type === tB.iS.SUBSCRIPTION_PLAN),
                x = v.find((e) => e.type === tB.iS.ENTITLEMENT),
                _ = p.subscriptionPlanPrice * f;
            return {
                addedQuantity: f,
                guildBoostingSubscriptionPlan: s,
                isPrepaid: o,
                isReverseTrial: u,
                formattedGuildBoostPrice: S,
                formattedGuildBoostRate: I,
                formattedOriginalAmountGuildBoostRate: (0, U.CE)((0, U.$g)(_, l.currency), c, d),
                formattedTotal: y,
                basePlanAdjustment: g,
                basePlanInvoiceItems: C,
                guildBoostingAdjustment: A,
                subscriptionDiscount: P,
                entitlementDiscount: x,
                originalAmount: _,
                premiumSubscription: t,
                checkoutInvoicePreview: l,
                renewalInvoicePreview: i,
                priceOptions: r,
            };
        })({
            premiumSubscription: i,
            premiumSubscriptionPlan: a,
            checkoutInvoicePreview: S,
            renewalInvoicePreview: y,
            priceOptions: l,
            reviewState: h,
        }),
        j = (0, s.jsx)(tQ, { ...N }),
        R = (function (e, t, n) {
            let {
                    addedQuantity: l,
                    guildBoostingSubscriptionPlan: i,
                    isPrepaid: r,
                    formattedGuildBoostRate: a,
                    formattedOriginalAmountGuildBoostRate: o,
                    subscriptionDiscount: u,
                } = t,
                c = null != u;
            return {
                label: V.intl.formatToPlainString(V.t.a3cAOg, {
                    numGuildSubscriptions: l,
                    planName: (0, D.Mn)(i.id, !1, r),
                }),
                target: { type: "boost", guild: e },
                graphic: (0, s.jsx)(tV.a6, {}),
                price: a,
                PriceIcon: c ? F.NitroWheelIcon : void 0,
                priceTooltip: c ? V.intl.string(z.default.YUNJJa) : void 0,
                priceSubText: c ? o : void 0,
                bottomSubText: n?.text ?? null,
            };
        })(
            C,
            N,
            (function (e) {
                let { isPrepaid: t, isReverseTrial: n, premiumSubscription: l } = e;
                return !t && n && null != l ? { type: "reverseTrial", text: tq(l.currentPeriodEnd) } : null;
            })({ isPrepaid: g, isReverseTrial: E, premiumSubscription: i }),
        ),
        O = (0, s.jsx)(tV.f7, { ...R });
    return (0, s.jsx)(T.T_, {
        shouldShowGlobalNotices: !0,
        upperInlineNoticeProps: A,
        purchaseItemContent: O,
        subscriptionDetailsContent: v,
        paymentMethodContent: P,
        invoiceSummaryContent: j,
        legalContent: b,
        invoiceTotalDueValue: N.formattedTotal,
        invoiceTotalDueLabel: V.intl.string(z.default.R0cZsM),
    });
}
var tX = n(703176);
function t0(e) {
    return "" === e || "-" === e;
}
function t2(e) {
    let { value: t, onChange: n, minValue: l = 1, maxValue: i = 30, ariaLabel: r } = e,
        [a, o] = m.useState(t);
    m.useEffect(() => {
        o(t);
    }, [t]);
    let u = "number" == typeof a;
    function c(e) {
        (o(e), t0(e) || n(e));
    }
    return (0, s.jsxs)("div", {
        className: tX.U$,
        children: [
            (0, s.jsx)(tl.K, {
                variant: "secondary",
                size: "md",
                icon: ti.MinusIcon,
                onClick: () => {
                    u && !(a <= l) && c(a - 1);
                },
                "aria-label": V.intl.string(V.t["k+ohJm"]),
                disabled: !u || a <= l,
            }),
            (0, s.jsx)("div", {
                className: tX.WJ,
                children: (0, s.jsx)("input", {
                    className: tX.Zh,
                    "aria-label": r,
                    inputMode: "numeric",
                    value: `${a}`,
                    onChange: (e) =>
                        (function (e) {
                            if (t0(e)) return void c(e);
                            let t = parseInt(e, 10);
                            if (!isNaN(t)) {
                                if (t <= l) return void c(l);
                                if (t >= i) return void c(i);
                                c(t);
                            }
                        })(e.currentTarget.value),
                    onBlur: function () {
                        t0(a) && o(t);
                    },
                }),
            }),
            (0, s.jsx)(tl.K, {
                variant: "secondary",
                size: "md",
                icon: tr.PlusMediumIcon,
                onClick: () => {
                    u && !(a >= i) && c(a + 1);
                },
                "aria-label": V.intl.string(V.t.w8Sc4B),
                disabled: !u || a >= i,
            }),
        ],
    });
}
function t1(e) {
    let { message: t } = e;
    return (0, s.jsx)(y.E, { variant: "body-xs/normal", color: "text-muted", className: tX.jH, children: t });
}
function t3(e) {
    let { text: t } = e;
    return (0, s.jsxs)("div", {
        className: tX.Vk,
        children: [
            (0, s.jsx)("div", {
                className: tX.D0,
                children: (0, s.jsx)(F.NitroWheelIcon, {
                    "aria-hidden": "true",
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: tX.ue,
                    color: tC.k0.PREMIUM_TIER_2,
                }),
            }),
            (0, s.jsx)("div", { className: tX.yP, children: t }),
        ],
    });
}
function t4(e) {
    let {
        isLoading: t,
        numGuildBoosts: n,
        setNumGuildBoosts: l,
        refreshNextStepLabel: i,
        planLabel: r,
        planPriceContent: a,
        refreshSubtotalContent: o,
        refreshDescriptionContent: u,
        fractionalBanner: c,
        existingSlotNotice: d,
        refreshDiscountCallout: p,
        promoBanner: h,
        refreshPricingNotes: f,
    } = e;
    return (0, s.jsxs)("div", {
        className: tX.xY,
        children: [
            c,
            (0, s.jsxs)("div", {
                className: tX.K3,
                children: [
                    (0, s.jsx)(y.E, {
                        variant: "body-md/medium",
                        className: tX.bk,
                        children: V.intl.string(V.t["r+SebU"]),
                    }),
                    (0, s.jsx)(ta.ChevronSmallRightIcon, { className: tX.bN, color: "currentColor", size: "xs" }),
                    (0, s.jsx)(y.E, { variant: "body-md/medium", className: tX.kX, children: i }),
                ],
            }),
            u,
            d,
            (0, s.jsxs)("div", {
                className: tX.fh,
                children: [
                    (0, s.jsxs)("div", {
                        className: tX.fX,
                        children: [
                            (0, s.jsx)(t2, {
                                value: n,
                                onChange: (e) => l(e),
                                ariaLabel: r,
                                minValue: 1,
                                maxValue: 30,
                            }),
                            (0, s.jsx)(y.E, { variant: "body-md/medium", className: tX.ny, children: r }),
                        ],
                    }),
                    (0, s.jsx)("div", { className: te()(tX.El, { [e3.S]: t }), children: a }),
                ],
            }),
            (0, s.jsxs)("div", { className: tX.pw, children: [h, p] }),
            (0, s.jsxs)("div", {
                className: tX.fh,
                children: [
                    (0, s.jsx)(ts.D, {
                        variant: "heading-lg/semibold",
                        className: tX.O3,
                        children: V.intl.string(V.t.RtA7nR),
                    }),
                    (0, s.jsx)("div", { className: te()(tX.BU, { [e3.S]: t }), children: o }),
                ],
            }),
            f.map((e, t) => (0, s.jsx)(m.Fragment, { children: e }, t)),
        ],
    });
}
function t7(e) {
    let { existingAvailableSlots: t, canceledCount: n, premiumSubscription: l } = e;
    return (0, s.jsxs)("div", {
        className: e3.Mv,
        children: [
            (0, s.jsx)(to.BoostGemIcon, { className: e3.T5, color: tn.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH }),
            (0, s.jsxs)("div", {
                children: [
                    V.intl.format(V.t.F8xlhr, { slotCount: t.length }),
                    n > 0 && null != l
                        ? (0, s.jsx)(tu.m, {
                              text: V.intl.formatToPlainString(V.t.SFpsCH, {
                                  canceledCount: n,
                                  date: l.currentPeriodEnd,
                              }),
                              children: (0, s.jsx)(tc.CircleErrorIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  className: e3.Y5,
                                  color: tn.A.unsafe_rawColors.YELLOW_300.css,
                              }),
                          })
                        : null,
                ],
            }),
        ],
    });
}
function t6(e) {
    let {
            premiumSubscriptionPlan: t,
            numGuildBoosts: n,
            setNumGuildBoosts: l,
            setForceDisableSubmitButton: i,
            premiumSubscription: r,
            onClickPremiumSubscriptionLink: a,
            existingAvailableSlots: u = [],
            priceOptions: c,
            refreshNextStepLabel: d = V.intl.string(V.t.QBnNHq),
        } = e,
        p = (function (e) {
            let t,
                n,
                {
                    premiumSubscriptionPlan: l,
                    numGuildBoosts: i,
                    setForceDisableSubmitButton: r,
                    premiumSubscription: a,
                    onClickPremiumSubscriptionLink: u,
                    existingAvailableSlots: c,
                    priceOptions: d,
                } = e,
                p =
                    ((t = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription())),
                    (0, G.bG)([eN.A], () =>
                        t?.paymentSourceId != null ? eN.A.getPaymentSource(t.paymentSourceId)?.country : null,
                    )),
                h = l.interval,
                f = l.intervalCount,
                C = (0, G.bG)([ew.A], () => ew.A.getForSkuAndInterval((0, D.mH)(eU.pe.GUILD), h, f)),
                g = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
                E = (0, th.A)({ forceFetch: !1 });
            eK()(null != C, "Missing guildBoostingSubscriptionPlan");
            let S = [{ planId: C.id, quantity: 1 }],
                I = a?.items.find(
                    (e) => e.planId === eU.gD.PREMIUM_MONTH_TIER_2 || e.planId === eU.gD.PREMIUM_YEAR_TIER_2,
                );
            null != I && S.push(I);
            let A = a?.items.find(
                    (e) => e.planId === eU.gD.PREMIUM_MONTH_GUILD || e.planId === eU.gD.PREMIUM_YEAR_GUILD,
                ),
                v = null == p || !eU.uJ.has(p) || null == A,
                { analyticsLocations: P } = (0, tp.Ay)(),
                [x, _] = (0, tg.YV)({
                    subscriptionId: a?.id,
                    items: S,
                    renewal: !0,
                    paymentSourceId: a?.paymentSourceId,
                    currency: d.currency,
                    preventFetch: v,
                    analyticsLocations: P,
                    analyticsLocation: o.A.GUILD_BOOSTING_PLAN_SELECT,
                });
            (0, tf.T)(x, _);
            let T = !v && null == x && null == _;
            m.useLayoutEffect(() => {
                r(T);
            }, [T, r]);
            let b = tS.R.useConfig({ location: "guild_boost_checkout_nitro_banner" }),
                N = (0, tA.V)()?.subscriptionTrial?.skuId === eU.pe.TIER_2,
                j = D.Ay.hasBoostDiscount(g),
                R = j && null != a && D.Ay.isPremiumAtLeast(D.Ay.getPremiumType(a.planId), eU.PremiumTypes.TIER_1),
                O = x?.findInvoiceItemByPlanId(C.id),
                M =
                    null != O
                        ? { amount: O.amount, tax: 0, taxInclusive: !0, currency: x.currency }
                        : D.Ay.getPrice(C.id, j, !1, d),
                L = i * M.amount,
                k = (0, tE.ds)() && j && null != a,
                w = (function (e) {
                    let t,
                        {
                            existingAvailableSlotsCount: n,
                            fractionalPremiumState: l,
                            isReverseTrial: i,
                            hasDiscountUpsell: r,
                            withTrialOfferCopyVariant: a,
                        } = e;
                    return (
                        (t = i ? "reverse_trial" : r ? "discount" : a ? "upsell_trial" : "upsell"),
                        {
                            showExistingSlotNotice: n > 0,
                            showFractionalPremiumBanner: l === eU.xc.FP_SUB_PAUSED,
                            upsellVariant: t,
                        }
                    );
                })({
                    existingAvailableSlotsCount: c.length,
                    fractionalPremiumState: E.fractionalState,
                    isReverseTrial: k,
                    hasDiscountUpsell: R,
                    withTrialOfferCopyVariant: N,
                });
            "discount" === w.upsellVariant
                ? (eK()(null != a, "Missing premiumSubscription for discount upsell variant"),
                  (n = V.intl.format(V.t.hf6YOY, { planName: D.Ay.getTierDisplayNameByPlanId(a.planId) })))
                : (n = V.intl.format("upsell_trial" === w.upsellVariant ? V.t.ba1L74 : V.t.fkffDT, {
                      onPremiumSubscriptionClick: u,
                      discountPercentage: (0, tt.l9)(t_.default.locale, 0.3),
                      freeSubscriptionCount: 2,
                  }));
            let F = c.filter((e) => (0, eg.I5)(e)).length,
                B = (0, D.J$)(d.paymentSourceId),
                { ipCountryCode: W } = (0, ty.A)(),
                Y = "HR" === W && M.currency === e1.Yr.EUR,
                K =
                    k && null != a
                        ? (0, s.jsx)(tz, { text: tq(a.currentPeriodEnd), className: e3.jk })
                        : (0, s.jsx)(y.E, {
                              variant: "body-md/medium",
                              color: "text-subtle",
                              className: tX._X,
                              children: V.intl.string(V.t.jNY1FO),
                          }),
                Z = w.showExistingSlotNotice
                    ? (0, s.jsx)(t7, { existingAvailableSlots: c, canceledCount: F, premiumSubscription: a })
                    : null,
                q = w.showFractionalPremiumBanner ? (0, s.jsx)(tv.vi, { fractionalPremiumInfo: E }) : null,
                z = B
                    ? ((function (e) {
                          let { intervalType: t, intervalCount: n = 1 } = e;
                          return t === eU.WT.YEAR
                              ? V.intl.string(V.t.YDpAzZ)
                              : t === eU.WT.MONTH && 1 === n
                                ? V.intl.string(V.t["6ZR3By"])
                                : null;
                      })({ intervalType: h, intervalCount: f }) ?? V.intl.string(V.t.K9Bmze))
                    : V.intl.string(V.t.K9Bmze),
                Q = T
                    ? (0, s.jsx)(td.y, {})
                    : B
                      ? (0, U.$g)(M.amount, M.currency)
                      : (function (e) {
                            let { amount: t, currency: n, intervalType: l, intervalCount: i = 1 } = e,
                                r = (0, U.$g)(t, n);
                            return l === eU.WT.YEAR
                                ? V.intl.formatToPlainString(V.t["8M04YJ"], { price: r })
                                : l === eU.WT.MONTH && 1 === i
                                  ? V.intl.formatToPlainString(V.t.VStWCR, { price: r })
                                  : l === eU.WT.MONTH && i > 1
                                    ? V.intl.formatToPlainString(V.t.xJvAFU, { price: r })
                                    : null;
                        })({ intervalType: h, intervalCount: f, amount: M.amount, currency: M.currency }),
                $ = T ? (0, s.jsx)(td.y, {}) : B ? (0, U.$g)(L, M.currency) : (0, U.CE)((0, U.$g)(L, M.currency), h, f),
                J = [];
            Y &&
                J.push(
                    (0, s.jsx)(
                        tm.A,
                        {
                            message: V.intl.formatToPlainString(V.t["9hnZoK"], {
                                kunaPriceWithCurrency: (0, U.$g)(7.5345 * L, e1.Yr.HRK),
                            }),
                        },
                        "hrk-warning",
                    ),
                );
            let X = (0, tI.p)("GuildBoostPurchaseModalPlanSelect")
                ? V.intl.string(V.t["+nPHMl"])
                : V.intl.format(V.t.Om31w8, { documentationLink: e0.A.getArticleURL(eF.MVz.LOCALIZED_PRICING) });
            J.push((0, s.jsx)(t1, { message: X }, "localized-pricing"));
            let ee = (0, s.jsx)(tw, {});
            return {
                isLoading: T,
                planLabel: z,
                planPriceContent: Q,
                refreshSubtotalContent: $,
                refreshDescriptionContent: K,
                existingSlotNotice: Z,
                fractionalBanner: q,
                refreshPricingNotes: J,
                refreshDiscountCallout:
                    "reverse_trial" === w.upsellVariant
                        ? (0, s.jsx)(tx, {})
                        : b
                          ? (0, s.jsx)(tF, { children: n })
                          : (0, s.jsx)(t3, { text: n }),
                promoBanner: ee,
            };
        })({
            premiumSubscriptionPlan: t,
            numGuildBoosts: n,
            setForceDisableSubmitButton: i,
            premiumSubscription: r,
            onClickPremiumSubscriptionLink: a,
            existingAvailableSlots: u,
            priceOptions: c,
        });
    return (0, s.jsx)(t4, {
        isLoading: p.isLoading,
        numGuildBoosts: n,
        setNumGuildBoosts: l,
        planLabel: p.planLabel,
        planPriceContent: p.planPriceContent,
        refreshSubtotalContent: p.refreshSubtotalContent,
        refreshDescriptionContent: p.refreshDescriptionContent,
        fractionalBanner: p.fractionalBanner,
        existingSlotNotice: p.existingSlotNotice,
        refreshDiscountCallout: p.refreshDiscountCallout,
        promoBanner: p.promoBanner,
        refreshPricingNotes: p.refreshPricingNotes,
        refreshNextStepLabel: d,
    });
}
let t8 = eU.gD.NONE_MONTH,
    t5 = [eU.pe.GUILD];
function t9(e) {
    let { handleClose: t, handleStepChange: n } = e,
        {
            guildId: l,
            closeGuildPerksModal: i,
            disablePremiumUpsell: r,
            setForceDisableSubmitButton: a,
            forceDisableSubmitButton: o,
            addPaymentMethodStepState: u,
            premiumSubscriptionPaymentSourceId: d,
        } = eR(),
        {
            paymentSourceId: m,
            activeSubscription: p,
            quantity: h,
            setQuantity: f,
        } = (0, I.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            activeSubscription: e.activeSubscription,
            quantity: e.quantity,
            setQuantity: e.setQuantity,
        })),
        { displayCurrency: C } = (0, eP.Jn)(),
        g = null != d || Object.keys(u.paymentSources).length > 0,
        S = (0, c.Ir)(g ? c.pn.REVIEW : c.pn.ADD_PAYMENT_STEPS),
        y = (0, en.A)(() => (0, eg.D$)(ef.A.boostSlots)),
        A = (0, G.bG)([em.A], () => (null != l ? em.A.getGuild(l) : void 0), [l]),
        v = null != l ? eh.A.getGuild(l) : null,
        P = null == A && null == v,
        x = null != p && p.isPurchasedExternally,
        _ = Object.keys(u.paymentSources).length > 0,
        T = (0, G.bG)([ew.A], () => (null != p ? (0, eD.c9)(p.planId) : null)),
        b = (0, G.bG)([ew.A], () => (null == T ? ew.A.get(t8) : T));
    if (null == l) throw new E.v({ message: "Missing guildId" });
    eK()(null != b, "Missing nextPremiumSubscriptionPlan");
    let N = (0, s.jsx)(t6, {
        premiumSubscriptionPlan: b,
        numGuildBoosts: h,
        setNumGuildBoosts: f,
        setForceDisableSubmitButton: a,
        premiumSubscription: p,
        existingAvailableSlots: y,
        onClickPremiumSubscriptionLink: () => {
            if (__BILLING_STANDALONE__) {
                window.location.href = "discord://app/settings/nitro";
                return;
            }
            (t(), null != i && i(), (0, e5.e)());
        },
        priceOptions:
            null != m ? { paymentSourceId: m, currency: null != C ? C : void 0 } : { currency: null != C ? C : void 0 },
        refreshNextStepLabel: S,
    });
    return (
        x && null != p && null != p.paymentGateway
            ? (N = (0, s.jsxs)("div", {
                  className: eB.xK,
                  children: [
                      (0, s.jsx)(e8.w, {
                          type: "critical",
                          message: p.isACOM
                              ? V.intl.string(V.t.nv1IqK)
                              : V.intl.format(V.t["/m3Y3s"], { paymentGatewayName: e1.qm[p.paymentGateway] }),
                          role: "none",
                      }),
                      N,
                  ],
              }))
            : null != l &&
              !em.A.isGuildFetching(l) &&
              P &&
              (N = (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsx)("div", {
                          className: eB.MR,
                          children: (0, s.jsx)(e8.w, {
                              type: "critical",
                              message: V.intl.string(V.t.eAn6z2),
                              role: "alert",
                          }),
                      }),
                      N,
                  ],
              })),
        (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(eV.dZ, { children: N }),
                (0, s.jsx)(eV.UX, {
                    children: (0, s.jsx)(e4, {
                        currentStep: c.pn.PLAN_SELECT,
                        backStep: void 0,
                        handleStepChange: n,
                        primaryButtonProps: null,
                        secondaryButton: (0, s.jsx)(e$.$, {
                            variant: "secondary",
                            text: V.intl.string(V.t["ETE/oC"]),
                            onClick: t,
                        }),
                        legacySubmitButton: (0, s.jsx)(e$.$, {
                            variant: "primary",
                            text: V.intl.string(V.t["3PatSz"]),
                            type: "submit",
                            disabled: (function (e) {
                                let {
                                    forceDisableSubmitButton: t,
                                    numGuildBoostsToPurchase: n,
                                    isDisabledBecauseExternalSubscription: l,
                                    isMissingGuildInformation: i,
                                } = e;
                                return t || 0 === n || l || i;
                            })({
                                forceDisableSubmitButton: o,
                                numGuildBoostsToPurchase: h,
                                isDisabledBecauseExternalSubscription: x,
                                isMissingGuildInformation: P,
                            }),
                            onClick: function () {
                                r || (null != T && T.premiumSubscriptionType === eU.PremiumTypes.TIER_2)
                                    ? n(null != d || _ ? c.pn.REVIEW : c.pn.ADD_PAYMENT_STEPS)
                                    : n(c.pn.PREMIUM_UPSELL);
                            },
                        }),
                    }),
                }),
            ],
        })
    );
}
var ne = n(935462),
    nt = n(460905),
    nn = n(183623),
    nl = n(95635),
    ni = n(778705),
    nr = n(694080),
    na = n(82498),
    ns = n(219882),
    no = n(423814),
    nu = n(811611),
    nc = n(742078);
function nd(e) {
    let { icon: t, iconClassName: n, description: l, color: i } = e;
    return (0, s.jsxs)("div", {
        className: nc.bK,
        children: [
            (0, s.jsx)("div", {
                className: nc.f8,
                children: (0, s.jsx)(t, { color: i ?? "currentColor", className: te()(nc.kf, n) }),
            }),
            (0, s.jsx)(y.E, { variant: "body-md/medium", color: "interactive-text-active", children: l }),
        ],
    });
}
var nm = n(832608),
    np = n(756408),
    nh = n(500060),
    nf = n(20742),
    nC = n(988747),
    ng = n(387103);
function nE(e) {
    let { shouldUpsellFromNoneTier: t } = e,
        n = (0, G.bG)([t_.default], () => t_.default.locale),
        l = [
            {
                id: "included-boosts",
                icon: to.BoostGemIcon,
                description: V.intl.formatToPlainString(V.t.sQBgs2, { numFreeGuildSubscriptions: 2 }),
            },
            {
                id: "boost-discount",
                icon: to.BoostGemIcon,
                description: V.intl.formatToPlainString(V.t["1A6vXi"], { percent: (0, tt.l9)(n, 0.3) }),
            },
            ...(t
                ? [{ id: "chat-perks", icon: np.EmojiSlightlySmilingFaceIcon, description: V.intl.string(V.t.Z9b2x2) }]
                : []),
            { id: "streaming", icon: nh.ScreenStreamIcon, description: V.intl.string(V.t["8dqG5E"]) },
            {
                id: "upload-limit",
                icon: nl.UploadIcon,
                description: V.intl.formatToPlainString(V.t["3MdBF7"], {
                    maxFileSize: (0, D.EJ)(eU.PremiumTypes.TIER_2, { useSpace: !1 }),
                }),
            },
        ];
    return (0, s.jsx)(eq.B, {
        gap: 12,
        padding: 16,
        fullWidth: !1,
        className: nC.mH,
        children: l.map((e, t) => {
            let { id: n, icon: l, description: i } = e;
            return (0, s.jsxs)(
                m.Fragment,
                {
                    children: [
                        t > 0 && (0, s.jsx)("div", { className: nC.KH }),
                        (0, s.jsxs)(eq.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 12,
                            children: [
                                (0, s.jsx)(l, { className: nC.kf, color: "currentColor" }),
                                (0, s.jsx)(y.E, {
                                    variant: "body-md/medium",
                                    color: "text-strong",
                                    className: nC.jV,
                                    children: i,
                                }),
                            ],
                        }),
                    ],
                },
                n,
            );
        }),
    });
}
function nS(e) {
    let { intro: t, hasTrial: n, primaryCTA: l, shouldUpsellFromNoneTier: i, onBack: r, onSkip: a, onSubscribe: o } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(nf.V6, {
                graphic: { type: "image", src: ng.A, aspectRatio: "6/4" },
                gradientColor: "nitro-pink",
                badge: n ? { type: "free_trial", variant: "expressive" } : void 0,
                subtitle: t,
            }),
            (0, s.jsx)(ey.c, { children: (0, s.jsx)(nE, { shouldUpsellFromNoneTier: i }) }),
            (0, s.jsx)(eZ.j, {
                children: (0, s.jsxs)(eq.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    wrap: !0,
                    gap: 8,
                    fullWidth: !0,
                    children: [
                        (0, s.jsx)(ez.Q, { text: V.intl.string(V.t["13/7kX"]), onClick: r, variant: "secondary" }),
                        (0, s.jsxs)(eq.B, {
                            direction: "horizontal",
                            align: "center",
                            wrap: !0,
                            gap: 8,
                            fullWidth: !1,
                            children: [
                                (0, s.jsx)(e$.$, {
                                    text: V.intl.string(V.t["SI/adm"]),
                                    onClick: a,
                                    variant: "secondary",
                                }),
                                (0, s.jsx)(e$.$, {
                                    text: l,
                                    onClick: o,
                                    variant: "expressive",
                                    icon: F.NitroWheelIcon,
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
var nI = n(73359);
function ny(e) {
    let { shouldUpsellFromNoneTier: t } = e,
        n = (0, G.bG)([t_.default], () => t_.default.locale);
    return (0, s.jsxs)("div", {
        className: nI.mH,
        children: [
            (0, s.jsx)(nd, {
                icon: to.BoostGemIcon,
                iconClassName: nI.pl,
                description: V.intl.formatToPlainString(V.t.sQBgs2, { numFreeGuildSubscriptions: 2 }),
                color: tn.A.unsafe_rawColors.GUILD_BOOSTING_PINK.css,
            }),
            (0, s.jsx)(nd, {
                icon: to.BoostGemIcon,
                iconClassName: nI.pl,
                description: V.intl.formatToPlainString(V.t["1A6vXi"], { percent: (0, tt.l9)(n, 0.3) }),
                color: tn.A.unsafe_rawColors.GUILD_BOOSTING_PINK.css,
            }),
            t
                ? (0, s.jsx)(nd, {
                      icon: nt.ReactionIcon,
                      iconClassName: nI.zO,
                      description: V.intl.string(V.t.Z9b2x2),
                  })
                : null,
            (0, s.jsx)(nd, {
                icon: nn.ScreenArrowIcon,
                iconClassName: nI.Kg,
                description: V.intl.string(V.t["8dqG5E"]),
            }),
            (0, s.jsx)(nd, {
                icon: nl.UploadIcon,
                iconClassName: nI.$z,
                description: (0, ns.M6)({
                    legacyCopy: V.intl.string(V.t.cBorIy),
                    rolloutCopy: V.intl.formatToPlainString(V.t["3MdBF7"], {
                        maxFileSize: (0, D.EJ)(eU.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
            }),
        ],
    });
}
function nA(e) {
    let {
            premiumSubscriptionPlan: t,
            onClose: n,
            onBack: l,
            onSkip: i,
            onSubscriptionConfirmation: r,
            analyticsLocation: a,
            analyticsSourceLocation: u,
            priceOptions: c,
        } = e,
        d = tS.R.useConfig({ location: "guild_boost_premium_upsell" }),
        { analyticsLocations: p, sourceAnalyticsLocations: h } = (0, tp.Ay)(o.A.GUILD_BOOSTING_PREMIUM_UPSELL),
        f = null == t || null == t.premiumSubscriptionType,
        C = D.Ay.getPrice(eU.gD.PREMIUM_MONTH_TIER_2, !1, !1, c),
        g = (0, U.$g)(C.amount, C.currency),
        E = (0, tA.V)(),
        S = (0, no.O)(),
        I = (0, G.bG)([H.default], () => H.default.getCurrentUser()?.premiumType),
        A = E?.trialId,
        v = E?.subscriptionTrial?.skuId === eU.pe.TIER_2;
    function P(e) {
        (n(),
            (0, ni.A)({
                initialPlanId: null,
                subscriptionTier: eU.pe.TIER_2,
                analyticsLocations: p,
                analyticsObject: { ...a, section: eF.JJy.PREMIUM_GUILD_PURCHASE_MODAL },
                analyticsSourceLocation: u,
                onSubscriptionConfirmation: r,
                trialId: e,
            }));
    }
    if (
        (m.useEffect(() => {
            (eT.default.track(eF.HAw.PREMIUM_UPSELL_VIEWED, {
                type: eU.e.GUILD_PREMIUM_UPSELL_MODAL,
                location_stack: h,
            }),
                (0, nr.sq)(eF.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, na.uq)(eU.e.GUILD_PREMIUM_UPSELL_MODAL)));
        }, [h]),
        d)
    ) {
        let e = v ? E?.subscriptionTrial : null;
        return (0, s.jsx)(nS, {
            intro: null != e ? V.intl.string(V.t.AoSzEr) : V.intl.format(V.t["7vePZb"], { monthlyPrice: g }),
            hasTrial: null != e,
            shouldUpsellFromNoneTier: f,
            primaryCTA:
                null != e
                    ? V.intl.string(V.t["Gd/XHF"])
                    : (0, nm.A)({
                          trialOffer: E,
                          discountOffer: S,
                          subscriptionTier: eU.pe.TIER_2,
                          currentPremiumType: I,
                      }),
            onBack: l,
            onSkip: i,
            onSubscribe: () => P(e?.id),
        });
    }
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(ne.s_, { "data-migration-pending": !0, onClick: n, className: nI.b }),
            (0, s.jsxs)(ey.c, {
                children: [
                    v && (0, s.jsx)(nu.Vq, { className: nI.Fg }),
                    (0, s.jsx)("div", { className: te()(nI.Tn, { [nI.NH]: v }) }),
                    (0, s.jsx)(y.E, {
                        variant: "body-md/medium",
                        color: "interactive-text-default",
                        children:
                            null != A ? V.intl.string(V.t.AoSzEr) : V.intl.format(V.t["7vePZb"], { monthlyPrice: g }),
                    }),
                    (0, s.jsx)(ny, { shouldUpsellFromNoneTier: f }),
                ],
            }),
            (0, s.jsx)(eZ.j, {
                children: (0, s.jsxs)(eq.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    fullWidth: !0,
                    children: [
                        (0, s.jsx)(ez.Q, { text: V.intl.string(V.t["13/7kX"]), onClick: l, variant: "secondary" }),
                        (0, s.jsxs)(eq.B, {
                            direction: "horizontal",
                            align: "center",
                            fullWidth: !1,
                            children: [
                                (0, s.jsx)(ez.Q, {
                                    text: V.intl.string(V.t["SI/adm"]),
                                    onClick: i,
                                    variant: "secondary",
                                }),
                                (0, s.jsx)(e$.$, {
                                    variant: "active",
                                    text: null != A ? V.intl.string(V.t["Gd/XHF"]) : V.intl.string(V.t.p2moip),
                                    type: "submit",
                                    onClick: () => P(A),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function nv(e) {
    let { handleClose: t, handleStepChange: n } = e,
        { addPaymentMethodStepState: l, analyticsLocation: i, analyticsSourceLocation: r } = eR(),
        a = (0, I.t4)((e) => e.getTenantParams(ei.C.GUILD_BOOST_CHECKOUT)),
        o = null != a ? a.onSubscriptionConfirmation : void 0,
        { paymentSourceId: u, activeSubscription: d } = (0, I.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            activeSubscription: e.activeSubscription,
        })),
        { displayCurrency: p } = (0, eP.Jn)(),
        h = (0, G.bG)([ew.A], () => (null != d ? (0, eD.c9)(d.planId) : null)),
        f = (0, G.bG)([ew.A], () => (null == h ? ew.A.get(t8) : h));
    (eK()(null != f, "Missing nextPremiumSubscriptionPlan"), eK()(null != p && "" !== p, "Currency not defined"));
    let { paymentSources: C } = l,
        g = null != d ? d.paymentSourceId : null,
        E = Object.keys(C).length > 0,
        S = m.useCallback(() => n(c.pn.PLAN_SELECT), [n]),
        y = m.useCallback(() => n(null != g || E ? c.pn.REVIEW : c.pn.ADD_PAYMENT_STEPS), [n, g, E]);
    return (0, s.jsx)(nA, {
        premiumSubscriptionPlan: f,
        analyticsLocation: i,
        analyticsSourceLocation: r,
        onClose: t,
        onBack: S,
        onSkip: y,
        onSubscriptionConfirmation: o,
        priceOptions: null != u ? { paymentSourceId: u, currency: p } : { currency: p },
    });
}
var nP = n(669815),
    nx = n(855104),
    n_ = n(559201);
async function nT(e, t) {
    await (0, n_.CD)();
    let n = (0, eg.D$)(ef.A.boostSlots);
    return (0, n_.VA)(
        e,
        n.map((e) => e.id),
        { disablePowerupAutoApply: t },
    );
}
function nb() {
    let { guildId: e, intent: t, onSubscribeComplete: n, addPaymentMethodStepState: l } = eR(),
        { setIsSubmittingCurrentStep: i } = l,
        { paymentAuthenticationState: r } = (0, es.o)(),
        { setPurchaseState: a, setPurchaseError: s } = (0, I.t4)((e) => ({
            setPurchaseState: e.setPurchaseState,
            setPurchaseError: e.setPurchaseError,
        })),
        o = m.useRef(!1);
    return (
        m.useEffect(() => {
            if (r === ea.oc.PENDING) {
                o.current = !0;
                return;
            }
            o.current &&
                ((o.current = !1),
                i(!1),
                r === ea.oc.NONE &&
                    null != e &&
                    (async function () {
                        if (null != e)
                            try {
                                (await nT(e, null != t), n?.());
                            } catch (e) {
                                (a(ep.h.FAIL), s(e));
                            }
                    })());
        }, [r, e, t, n, i, a, s]),
        null
    );
}
let nN = [
        { key: c.pn.PLAN_SELECT, renderStep: (e) => (0, s.jsx)(t9, { ...e }), options: { renderHeader: !0 } },
        {
            key: c.pn.PREMIUM_UPSELL,
            renderStep: (e) => (0, s.jsx)(nv, { ...e }),
            options: { renderHeader: !1, hideSlider: !0 },
        },
    ],
    nj = {
        CHECKOUT_FLOW: ei.C.GUILD_BOOST_CHECKOUT,
        CUSTOM_PREDICATE_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(eW, { ...e }) },
        STEPS_BEFORE_CHECKOUT: nN,
        CHECKOUT_STEPS: {
            [c.pn.REVIEW]: function (e) {
                let { handleStepChange: t, handleClose: n, analyticsData: l, handlePaymentSourceAdd: i } = e,
                    { guildId: r, addPaymentMethodStepState: a, premiumSubscriptionPaymentSourceId: o } = eR(),
                    {
                        activeSubscription: u,
                        paymentSourceId: d,
                        setPaymentSourceId: p,
                    } = (0, I.t4)((e) => ({
                        activeSubscription: e.activeSubscription,
                        paymentSourceId: e.paymentSourceId,
                        setPaymentSourceId: e.setPaymentSourceId,
                    })),
                    { displayCurrency: h } = (0, eP.Jn)();
                if (null == r) throw new E.v({ message: "Missing guildId" });
                eK()(null != h && "" !== h, "Currency not defined");
                let { paymentSources: f } = a,
                    { newAdditionalPlans: C, currentPremiumSubscriptionPlan: g } = eG(),
                    S = (0, G.bG)([ew.A], () => (null == g ? ew.A.get(t8) : g));
                eK()(null != S, "Missing nextPremiumSubscriptionPlan");
                let y = null != d ? { paymentSourceId: d, currency: h } : { currency: h },
                    A = (function (e) {
                        let { handleStepChange: t, handleClose: n, analyticsData: l } = e,
                            {
                                guildId: i,
                                addPaymentMethodStepState: r,
                                premiumSubscriptionPaymentSourceId: a,
                                analyticsLocation: s,
                                analyticsSourceLocation: o,
                                flowStartTime: u,
                                applicationId: d,
                                intent: p,
                                onSubscribeComplete: h,
                            } = eR(),
                            { displayCurrency: f } = (0, eP.Jn)(),
                            { paymentSources: C, setIsSubmittingCurrentStep: g, isSubmittingCurrentStep: E } = r,
                            {
                                activeSubscription: S,
                                paymentSourceId: y,
                                setPurchaseError: A,
                                setPurchaseState: v,
                                quantity: P,
                                invoicePreview: x,
                                loadId: _,
                            } = (0, I.t4)((e) => ({
                                activeSubscription: e.activeSubscription,
                                paymentSourceId: e.paymentSourceId,
                                setPurchaseError: e.setPurchaseError,
                                setPurchaseState: e.setPurchaseState,
                                quantity: e.quantity,
                                invoicePreview: e.checkoutInvoicePreview,
                                loadId: e.contextMetadata.loadId,
                            })),
                            {
                                newAdditionalPlans: T,
                                currentPremiumSubscriptionPlan: b,
                                premiumGuildSubscriptionPlanId: N,
                            } = eG(),
                            j = (0, tH.A)({
                                location: "GuildBoostPurchaseModal",
                                message: V.intl.string(z.default["tK8A/8"]),
                            }),
                            R = (0, tH.iB)({ paymentSourceId: y, location: "GuildBoostPurchaseModal" }),
                            O = (0, I.t4)((e) =>
                                e.getIsReviewSubmitDisabled({ isWalletPurchaseDisabled: null != j || R }),
                            ),
                            M = (0, nx.gN)(),
                            L = m.useMemo(
                                () => ({
                                    ...l,
                                    location: s,
                                    source: o,
                                    subscription_plan_id: N,
                                    sku_id: (0, D.mH)(eU.pe.GUILD),
                                    quantity: P,
                                    virtual_currency_balance: M,
                                }),
                                [l, s, o, P, N, M],
                            ),
                            w = m.useMemo(() => {
                                let { guild_id: e, ...t } = L;
                                return t;
                            }, [L]),
                            U = null != y ? { paymentSourceId: y, currency: f ?? void 0 } : { currency: f ?? void 0 };
                        return {
                            text: V.intl.string(V.t.eUEeCt),
                            loading: E,
                            disabled: O || null == y,
                            onClick: async function () {
                                eK()(null != T, "Missing newAdditionalPlans");
                                let e = (0, k.W)(C, y);
                                A(null);
                                let r = !1;
                                try {
                                    (v(ep.h.PURCHASING),
                                        g(!0),
                                        eK()(null != y, "Missing paymentSourceId"),
                                        eK()(null != x, "Missing invoicePreview"));
                                    let s = { amount: x.total, currency: x.currency },
                                        o = U.currency ?? x.currency,
                                        m = (0, D.U8)(S, T, o.toLowerCase(), U.paymentSourceId);
                                    if (
                                        (eT.default.track(eF.HAw.PAYMENT_FLOW_COMPLETED, {
                                            ...L,
                                            duration_ms: Date.now() - u,
                                            guild_id: i ?? void 0,
                                            application_id: d,
                                        }),
                                        null == S || null == b)
                                    ) {
                                        eK()(null != e, "Missing paymentSource");
                                        let t = await (0, nP.Ky)({
                                            items: T,
                                            loadId: _,
                                            paymentSource: e,
                                            currency: o,
                                            expectedInvoicePrice: s,
                                            expectedRenewalPrice: m,
                                        });
                                        if (t.redirectConfirmation) {
                                            r = !0;
                                            return;
                                        }
                                        if (t.pendingCustomerAction) return;
                                    } else {
                                        let t = { items: (0, D.aE)(S, T) };
                                        ((t.currency = S.currency ?? o),
                                            (t.paymentSource = null != a ? C[a] : void 0),
                                            null == t.paymentSource &&
                                                (eK()(null != e, "Missing paymentSource"),
                                                (t.paymentSource = e),
                                                (t.currency = o)));
                                        let n = await (0, nP.nV)(S, t, s, m, l.location_stack, void 0, _);
                                        if (n.redirectConfirmation) {
                                            r = !0;
                                            return;
                                        }
                                        if (n.pendingCustomerAction) return;
                                    }
                                    (null == p && t(c.pn.CONFIRM),
                                        v(ep.h.COMPLETED),
                                        null != i && (await nT(i, null != p)),
                                        null != p && n(),
                                        h?.());
                                } catch (t) {
                                    (v(ep.h.FAIL),
                                        A(t),
                                        eT.default.track(eF.HAw.PAYMENT_FLOW_FAILED, {
                                            ...w,
                                            payment_error_code: t?.code,
                                            payment_gateway:
                                                null != e
                                                    ? e.type === eF.hes.CARD
                                                        ? eF.kM_.STRIPE
                                                        : eF.kM_.BRAINTREE
                                                    : null,
                                            payment_source_id: y,
                                            duration_ms: Date.now() - u,
                                        }));
                                } finally {
                                    r || g(!1);
                                }
                            },
                            variant: "active",
                        };
                    })({ handleStepChange: t, handleClose: n, analyticsData: l });
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(eV.dZ, {
                            children: (0, s.jsx)(tJ, {
                                guildId: r,
                                paymentSources: f,
                                priceOptions: y,
                                currentPremiumSubscription: u,
                                premiumSubscriptionPaymentSourceId: o,
                                premiumSubscriptionPlan: S,
                                newAdditionalPlans: C,
                                paymentSourceId: d,
                                setPaymentSourceId: p,
                                onPaymentSourceAdd: i,
                            }),
                        }),
                        (0, s.jsx)(eV.UX, {
                            children: (0, s.jsx)(ec.lo, {
                                onBackClick: () => t(c.pn.PLAN_SELECT),
                                primaryButtonProps: A,
                            }),
                        }),
                    ],
                });
            },
        },
        TENANT_PROVIDER_CONFIGS: {
            tenantProvidesCheckoutRoot: !0,
            CustomTenantProvider: (e) => {
                let {
                        tenantParams: {
                            guildId: t,
                            totalNumberOfSlotsToAssign: n = 1,
                            intent: l,
                            disablePremiumUpsell: i,
                            onSubscribeComplete: r,
                            closeGuildPerksModal: a,
                            analyticsLocation: o,
                        },
                        applicationId: u,
                        analyticsSourceLocation: c,
                        children: d,
                        ...m
                    } = e,
                    p = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription()),
                    h = (0, en.A)(() => n - (0, eg.D$)(ef.A.boostSlots).length);
                return (
                    (0, el.Ay)(() => {
                        null != em.A.getGuild(t) || em.A.isGuildFetching(t) || (0, ed.y)(t);
                    }),
                    (0, s.jsx)(er.M, {
                        ...m,
                        activeSubscription: p,
                        skuIDs: t5,
                        children: (0, s.jsxs)(eM, {
                            initialNumGuildBoostsToPurchase: h,
                            disablePremiumUpsell: i,
                            closeGuildPerksModal: a,
                            guildId: t,
                            analyticsLocation: o,
                            analyticsSourceLocation: c,
                            applicationId: u,
                            intent: l,
                            onSubscribeComplete: r,
                            children: [(0, s.jsx)(nb, {}), d],
                        }),
                    })
                );
            },
            TenantPaymentModalRenderer: (e) => {
                let { originalPaymentModalProps: t, renderPaymentModal: n } = e,
                    { guildId: l, existingAvailableSlotCount: i } = eR(),
                    r = (0, eo.s2)(),
                    { purchaseState: a, quantity: o } = (0, I.t4)((e) => ({
                        purchaseState: e.purchaseState,
                        quantity: e.quantity,
                    })),
                    u = r === c.pn.REVIEW || r === c.pn.CONFIRM,
                    d = (0, eI.A)(u),
                    p = m.useMemo(() => ({ quantity: o, guild_id: null != l ? l : void 0 }), [o, l]);
                return r === c.pn.CONFIRM
                    ? (0, s.jsx)(eS.A, {
                          mediaUrls: d.mediaUrls,
                          isSuccess: d.isSuccess,
                          transitionState: t.transitionState,
                          onClose: () => (t.onClose(a === ep.h.COMPLETED), Promise.resolve()),
                          children: (e, n) =>
                              (0, s.jsx)(eE.A, {
                                  transitionState: t.transitionState,
                                  guild: eh.A.getGuild(l),
                                  guildBoostQuantity: o + i,
                                  isTransfer: !1,
                                  graphic: e,
                                  onClose: n,
                              }),
                      })
                    : n({ ...t, analyticsDataOverride: p, modalSizeOverride: "md" });
            },
            tenantAnalyticsLocation: o.A.GUILD_BOOST_PURCHASE_MODAL,
        },
        CustomHeaderComponent: function (e) {
            let { step: t } = e,
                n = (0, S.A)();
            if (t === c.pn.PREMIUM_UPSELL) return null;
            if (t === c.pn.REVIEW) {
                let e = null != n ? n.skuId : null;
                return (0, s.jsx)(ec.s3, { ...(0, eu.u)({ skuId: e, step: t }) });
            }
            return (0, s.jsx)(ec.s3, { title: (0, eu.u)({ skuId: null, step: t }).title });
        },
        CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(e6, { ...e }), options: { renderHeader: !0 } },
    };
var nR = n(773882),
    nO = n(192308),
    nM = n(871109);
let nL = m.createContext(void 0);
function nk() {
    let e = m.useContext(nL);
    return (eK()(null != e, "GuildProductPurchaseContext not found"), e);
}
function nw(e) {
    let { children: t, skuId: n, guildId: l } = e,
        i = (0, G.bG)([nM.A], () => nM.A.getGuildProduct(n));
    eK()(null != i, "guildProductListing cannot be null");
    let r = m.useMemo(() => ({ guildProductListing: i, guildId: l }), [i, l]);
    return (0, s.jsx)(nL.Provider, { value: r, children: t });
}
function nD(e) {
    let { handleClose: t } = e,
        { guildProductListing: l, guildId: i } = nk(),
        r = (0, I.t4)((e) => e.checkoutInvoicePreview);
    return (
        (0, el.Ay)(() => {
            var e;
            (eK()(null != r, "invoicePreview cannot be null"),
                (e = { guildId: i, guildProductListingId: l.id, invoicePreview: r }),
                (0, nO.mM)(async () => {
                    let { default: t } = await Promise.all([
                        n.e(24774),
                        n.e(767837),
                        n.e(434691),
                        n.e(835778),
                        n.e(47812),
                        n.e(813583),
                        n.e(228090),
                    ]).then(n.bind(n, 779457));
                    return (n) => (0, s.jsx)(t, { ...e, ...n });
                }),
                t());
        }),
        null
    );
}
var nU = n(939249),
    nG = n(789645),
    nF = n(303612),
    nB = n(171036),
    nH = n(200791);
function nW(e) {
    let { className: t, onClose: n } = e;
    return (0, s.jsx)(nU.D, {
        className: te()(nB.cG, t),
        onClick: n,
        children: (0, s.jsx)(nG.XSmallIcon, { size: "xs", color: "currentColor", className: nB.yP }),
    });
}
function nV(e) {
    let { guildProductListing: t, onClose: n, className: l } = e;
    return (0, s.jsxs)(ne.rQ, {
        className: te()(nB.wx, nH.G, l),
        separator: !1,
        "data-migration-pending": !0,
        children: [
            (0, s.jsx)(nF.A, { className: nB.F0, listing: t, imageSize: 500, alt: "" }),
            (0, s.jsx)(nW, { className: nB.b, onClose: n }),
        ],
    });
}
var nY = n(621328);
let nK = {
    CHECKOUT_FLOW: u.C.GUILD_PRODUCT_CHECKOUT,
    CHECKOUT_STEPS: { [c.pn.REVIEW]: nR.p },
    TENANT_PROVIDER_CONFIGS: {
        CustomTenantProvider: (e) => {
            let {
                tenantParams: { guildId: t },
                skuId: n,
                children: l,
            } = e;
            return (0, s.jsx)(nw, { guildId: t, skuId: n, children: l });
        },
        tenantProvidesCheckoutRoot: !1,
        tenantAnalyticsLocation: o.A.GUILD_PRODUCT_PAYMENT_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { onClose: t, step: n } = e,
            { guildProductListing: l } = nk();
        return n === c.pn.CONFIRM
            ? null
            : (0, s.jsx)(nV, { guildProductListing: l, className: nY.w, onClose: () => t(!1) });
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(nD, { ...e }) },
};
var nZ = n(684477),
    nq = n(418200),
    nz = n(1076),
    nQ = n(776310),
    n$ = n(73153),
    nJ = n(213530),
    nX = n(894585),
    n0 = n(758836),
    n2 = n(395797);
let n1 = { sliderBodyClassName: n2.Bz };
function n3(e) {
    let { environment: t, setConfettiCanvas: n, customConfettiDisplayOptions: l, customConfettiVisible: i } = e;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(nQ.Fk, { ref: n, className: n2.Lb, environment: t.current }),
            (0, s.jsx)(nJ.K, { options: l, className: te()(n2.Oh, { [n2.R]: !i }) }),
        ],
    });
}
var n4 = n(164636),
    n7 = n(775602),
    n6 = n(31823),
    n8 = n(427675),
    n5 = n(590180),
    n9 = n(959281),
    le = n(524246),
    lt = n(14368),
    ln = n(61750),
    ll = n(998035),
    li = n(901930);
function lr(e) {
    let {
            handleClose: t,
            analyticsLocations: n,
            collectedModalOverrideTitle: l,
            collectedModalOverrideDescription: i,
            collectedModalGradientColor: r,
            completesCollectAndClaimPromotion: a,
            orbsBack: o,
        } = e,
        {
            selectedSkuId: u,
            purchaseError: c,
            purchasePreviewError: d,
            appliedUserDiscounts: p,
        } = (0, I.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            purchaseError: e.purchaseError,
            purchasePreviewError: e.purchasePreviewError,
            appliedUserDiscounts: e.appliedUserDiscounts,
        })),
        { paymentError: h } = (0, es.o)(),
        { application: f } = (0, n6.V)(),
        C = (0, n8.gU)(),
        g = (0, n4.bG)([n5.A], () => n5.A.getProduct(u)),
        E = m.useRef(!1);
    (eK()(null != u, "Expected selectedSkuId"), eK()(null != f, "Expected application"));
    let S = C[u];
    eK()(null != S, "Expected sku");
    let y = null != h || null != c || null != d,
        A =
            l ??
            (p.length > 0
                ? V.intl.formatToPlainString(V.t.VuV3Td, { discountOfferAmount: p[0].discount.amount })
                : void 0);
    return (m.useEffect(() => {
        null == g ||
            y ||
            E.current ||
            ((E.current = !0),
            (0, ln.A)({
                product: g,
                overrideTitle: A,
                overrideDescription: i,
                overrideGradientColor: r,
                analyticsLocations: n,
                onCloseCallback: t,
                purchaseType: n0.gs.FIAT,
                completesCollectAndClaimPromotion: a,
                orbsBack: o,
            }));
    }, [g, n, t, y, A, i, r, a, o]),
    y)
        ? (0, s.jsx)(eV.dZ, { children: (0, s.jsx)(li.A, {}) })
        : null;
}
function la(e) {
    let {
            isGift: t,
            giftCode: n,
            selectedGiftStyle: l,
            hasSentMessage: i,
            giftRecipient: r,
            giftMessageError: a,
            isSendingMessage: o,
            giftingOrigin: u,
        } = (0, nq.Pv)(),
        c = (0, n4.bG)([n7.Ay], () => n7.Ay.useReducedMotion),
        d = m.useRef(null),
        { selectedSkuId: p, orbsBack: h } = (0, I.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            orbsBack: e.checkoutInvoicePreview?.orbsReward ?? null,
        })),
        f = (0, n4.bG)([n5.A], () => n5.A.getProduct(p)),
        { confettiColors: C } = (0, n9.A)(f?.styles);
    return (
        m.useEffect(() => {
            t &&
                null != r &&
                null != p &&
                (u === eU.vQ.USER_PROFILE_WISHLIST || u === eU.vQ.DM_CHANNEL_WISHLIST) &&
                n$.h.dispatch({ type: "WISHLIST_GIFT_SENT", skuId: p, recipientId: r.id });
        }, [t, r, p, u]),
        t
            ? (0, s.jsxs)("div", {
                  ref: d,
                  children: [
                      (0, s.jsx)(ll.A, {
                          giftCode: n,
                          onClose: e.handleClose,
                          selectedGiftStyle: l,
                          hasSentMessage: i,
                          giftRecipient: r,
                          giftMessageError: a,
                          isSendingMessage: o,
                          orbsBack: h,
                      }),
                      !e.hideConfetti &&
                          !c &&
                          (0, s.jsx)(le.A, {
                              confettiTarget: d.current,
                              confettiCanvas: e.confettiCanvas,
                              sprites: (0, lt.r)(f?.categorySkuId),
                              colors: C?.map((e) => e.toHexString()),
                          }),
                  ],
              })
            : (0, s.jsx)(lr, { ...e, orbsBack: h })
    );
}
var ls = n(70283),
    lo = n(982240),
    lu = n(969935),
    lc = n(993408),
    ld = n(575593),
    lm = n(452027),
    lp = n(265872),
    lh = n(778712),
    lf = n(641318),
    lC = n(527212),
    lg = n(917445),
    lE = n(674658),
    lS = n(898461),
    lI = n(203632),
    ly = n(892118),
    lA = n(536572),
    lv = n(195684),
    lP = n(219103),
    lx = n(431898);
function l_(e) {
    let {
            skuId: t,
            priceAmount: n,
            priceCurrency: l,
            className: i,
            previewHeaderClassName: r,
            hideProfilePreview: a,
        } = e,
        { giftRecipient: o, giftRecipientError: u } = (0, nq.Pv)(),
        c = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
        d = D.Ay.canUseShopDiscounts(c),
        p = (0, lC.Ay)(o?.id),
        h = m.useRef(null),
        [f, C] = m.useState(!1),
        { product: g } = (0, lE.q)(t, !0),
        E = m.useMemo(() => (0, lc.fT)(g, d), [g, d]);
    if (null == g || 0 === g.items.length) return null;
    let [S] = g.items,
        I = (0, lA.VG)(g),
        A = null != o && o.id !== c?.id && g.type !== ld.R.BUNDLE && S.type !== ld.R.NAMEPLATE && !a;
    return (0, s.jsxs)("div", {
        className: i,
        children: [
            (0, s.jsx)("div", {
                className: te()(lx.QU, r),
                children: (0, s.jsx)(lm.D, {
                    label: V.intl.string(V.t.PpoJzt),
                    children:
                        A &&
                        (0, s.jsx)(
                            lp.Y,
                            {
                                targetElementRef: h,
                                align: "center",
                                shouldShow: f,
                                onRequestClose: () => C(!1),
                                preload: () => (0, lg.A)(o.id, o.getAvatarURL(null, 80)),
                                renderPopout: (e) =>
                                    (0, s.jsx)(lf.A, {
                                        ...e,
                                        user: o,
                                        pendingAvatar: o.getAvatarURL(null, (0, lh.FT)(lh._3.SIZE_80)),
                                        pendingAvatarDecoration: (0, lS.T)(S) ? S : null,
                                        pendingProfileEffect: (0, lI.C3)(S) ? S : null,
                                        pendingProfileFrame: (0, ly.s)(S) ? S : null,
                                        canUsePremiumCustomization: !0,
                                        disabledInputs: !0,
                                        hideExampleButton: !0,
                                    }),
                                children: (e) => {
                                    let { onClick: t, onMouseDown: n, ...l } = e;
                                    return (0, s.jsx)(nU.D, {
                                        ...l,
                                        className: lx.Nx,
                                        innerRef: h,
                                        onClick: (e) => {
                                            (C((e) => !e), t?.(e));
                                        },
                                        onMouseDown: (e) => {
                                            f ? e.stopPropagation() : n?.(e);
                                        },
                                        children: (0, s.jsx)(y.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: V.intl.string(V.t["2GnJQL"]),
                                        }),
                                    });
                                },
                            },
                            p?.userId,
                        ),
                }),
            }),
            (0, s.jsxs)("div", {
                className: te()(lx.i1, null != u ? lx.cN : lx.no),
                children: [
                    (0, s.jsxs)("div", {
                        className: lx.Ug,
                        children: [
                            (0, s.jsx)(lv.O, { product: g }),
                            (0, s.jsxs)("div", {
                                className: lx.JZ,
                                children: [
                                    (0, s.jsx)(y.E, { variant: "body-md/semibold", children: I }),
                                    (0, s.jsx)(ts.D, {
                                        variant: "heading-xs/medium",
                                        color: "text-default",
                                        children:
                                            g?.type === ld.R.BUNDLE
                                                ? null
                                                : S.type === ld.R.AVATAR_DECORATION
                                                  ? V.intl.string(V.t["7v0T9P"])
                                                  : S.type === ld.R.NAMEPLATE
                                                    ? V.intl.string(V.t.x5CoXR)
                                                    : S.type === ld.R.PROFILE_EFFECT
                                                      ? V.intl.string(V.t.wR5wOo)
                                                      : S.type === ld.R.PROFILE_FRAME
                                                        ? V.intl.string(V.t.GWrZOd)
                                                        : null,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(lP.x, {
                                priceAmount: n,
                                priceCurrency: l,
                                discount: E,
                                variant: "body-md/semibold",
                            }),
                        ],
                    }),
                    null != u &&
                        (0, s.jsx)("div", {
                            className: lx.Wh,
                            children: (0, s.jsx)(y.E, {
                                variant: "body-sm/normal",
                                color: "text-feedback-critical",
                                children: u,
                            }),
                        }),
                ],
            }),
        ],
    });
}
var lT = n(890497),
    lb = n(896170),
    lN = n(966327),
    lj = n(565860),
    lR = n(994500),
    lO = n(427262),
    lM = n(428863),
    lL = n(435558),
    lk = n.n(lL),
    lw = n(812020);
function lD(e) {
    let t,
        { selectedSkuId: n, validateSelectedGift: l, className: i, recipients: r } = e,
        { giftRecipient: a, setGiftRecipient: o } = (0, nq.Pv)(),
        { options: u, customMatchSorter: c } = (function (e) {
            let { entriesByUserId: t, options: n } = m.useMemo(() => {
                let t = new Map(),
                    n = e.map((e) => {
                        let n,
                            l,
                            i =
                                ((n = lR.A.getNickname(e.id) ?? lO.Ay.getName(e)),
                                (l = lO.Ay.getUserTag(e)),
                                {
                                    names: Object.keys((0, lj.jP)(e).names),
                                    username: e.username,
                                    baseLabel: n,
                                    userTag: l === n ? void 0 : l,
                                });
                        return (
                            t.set(e.id, i),
                            {
                                id: e.id,
                                value: e.id,
                                label: i.baseLabel,
                                trailing:
                                    null != i.userTag
                                        ? (0, s.jsx)(y.E, {
                                              tag: "span",
                                              variant: "body-md/normal",
                                              color: "text-subtle",
                                              className: lM.X,
                                              children: i.userTag,
                                          })
                                        : void 0,
                                leading: (0, s.jsx)(lN.A, { user: e, size: lh._3.SIZE_20 }),
                            }
                        );
                    });
                return { entriesByUserId: t, options: n };
            }, [e]);
            return {
                options: n,
                customMatchSorter: m.useMemo(
                    () => (e, n) =>
                        (0, lb.Ht)(e, n, { keys: ["label", (e) => t.get(e.value)?.names ?? []] }).map((e) => {
                            let l = t.get(e.value);
                            if (null == l) return e;
                            let i = (function (e, t) {
                                let n = (0, lj.HI)(t);
                                if ("" !== n) return e.find((e) => (0, lj.HI)(e).includes(n));
                            })(l.names, n);
                            return null == i || i === l.username || i === e.label ? e : { ...e, label: i };
                        }),
                    [t],
                ),
            };
        })(
            ((t = (0, G.bG)([lw.A], () => lw.A.getUserAffinitiesMap())),
            m.useMemo(() => lk().sortBy(r, (e) => -(t.get(e.id)?.communicationProbability ?? 0)), [r, t])),
        );
    return (0, s.jsx)("div", {
        className: te()(i, lM.N),
        children: (0, s.jsx)(lT.Z, {
            selectionMode: "single",
            label: V.intl.string(V.t.xFn72s),
            placeholder: V.intl.string(V.t.R0vK0N),
            value: a?.id,
            onSelectionChange: function (e) {
                let t = r.find((t) => t.id === e);
                null != t && (l(t, n), o(t));
            },
            customMatchSorter: c,
            options: u,
        }),
    });
}
let lU = function (e) {
    let { selectedSkuId: t, validateSelectedGift: n, className: l, recipients: i } = e;
    return null == t
        ? null
        : (0, s.jsx)(lD, { selectedSkuId: t, validateSelectedGift: n, className: l, recipients: i });
};
var lG = n(570287);
function lF() {
    let e = (0, G.yK)([lR.A], () => lR.A.getFriendIDs()),
        t = (0, G.yK)([lw.A], () =>
            lw.A.getUserAffinities()
                .filter((e) => {
                    let { isFriend: t, communicationProbability: n, vcProbability: l, otherUserId: i } = e,
                        r = (0, lG.q)(i);
                    return !t && (n >= 0.1 || l >= 0.1) && r;
                })
                .map((e) => {
                    let { otherUserId: t } = e;
                    return t;
                }),
        ),
        n = m.useMemo(() => lk().uniq([...e, ...t]), [e, t]);
    return (0, G.yK)(
        [H.default],
        () =>
            n.reduce((e, t) => {
                let n = H.default.getUser(t);
                return (null == n || n.bot || e.push(n), e);
            }, []),
        [n],
    );
}
var lB = n(284518),
    lH = n(492275),
    lW = n(968060),
    lV = n(274076),
    lY = n(948388),
    lK = n(976860),
    lZ = n(619940);
function lq(e) {
    let { handleClose: t, selectedSkuId: n } = e,
        { analyticsLocations: l } = (0, tp.Ay)(o.A.COLLECTIBLES_GIFT_CUSTOMIZATION_MODAL);
    return (0, s.jsx)(ez.Q, {
        text: V.intl.string(V.t.J82mpK),
        onClick: function () {
            (t(),
                (0, nO.s7)(),
                null == n
                    ? (0, lu.Cz)({ analyticsLocations: l, analyticsSource: o.A.COLLECTIBLES_GIFT_CUSTOMIZATION_MODAL })
                    : (0, lK.pX)(`${eF.BVt.COLLECTIBLES_SHOP}#itemSkuId=${n}`));
        },
        textVariant: "body-sm/medium",
    });
}
function lz(e) {
    let {
            hideConfirmStepConfetti: t,
            confettiCanvas: n,
            collectedModalOverrideTitle: l,
            collectedModalOverrideDescription: i,
            collectedModalGradientColor: r,
            completesCollectAndClaimPromotion: a,
        } = (0, nz.z)(),
        { analyticsLocations: o } = (0, tp.Ay)();
    return (0, s.jsx)(la, {
        analyticsLocations: o,
        hideConfetti: t,
        confettiCanvas: n,
        collectedModalOverrideTitle: l,
        collectedModalOverrideDescription: i,
        collectedModalGradientColor: r,
        completesCollectAndClaimPromotion: a,
        ...e,
    });
}
let lQ = {
    [c.pn.GIFT_CUSTOMIZATION]: () => V.intl.string(V.t["JCFN/y"]),
    [c.pn.AWAITING_PURCHASE_TOKEN_AUTH]: () => V.intl.string(V.t.lDbi6H),
    [c.pn.CONFIRM]: () => "",
};
function l$(e) {
    let { step: t } = e,
        n = lQ[t];
    return null == n ? null : (0, s.jsx)(nf.rQ, { title: n(), titleTextVariant: "heading-lg/semibold" });
}
let lJ = {
    CHECKOUT_FLOW: u.C.COLLECTIBLES_CHECKOUT,
    CHECKOUT_STEPS: {
        [c.pn.GIFT_CUSTOMIZATION]: (e) => {
            let { handleStepChange: t, handleClose: n } = e,
                {
                    renderLeftColumn: l,
                    renderRightColumn: i,
                    renderBottomContent: r,
                    ctaDisabled: a,
                    loading: c,
                } = (function (e) {
                    let { handleStepChange: t, handleClose: n } = e,
                        {
                            customGiftMessage: l = "",
                            setCustomGiftMessage: i,
                            giftRecipientError: r,
                            setGiftRecipientError: a,
                            validatingGiftRecipient: u,
                            giftRecipient: c,
                            giftingOrigin: d,
                            setValidatingGiftRecipient: m,
                        } = (0, nq.Pv)(),
                        { selectedSkuId: p, checkoutInvoicePreview: h } = (0, I.t4)((e) => ({
                            selectedSkuId: e.selectedSkuId,
                            checkoutInvoicePreview: e.checkoutInvoicePreview,
                        })),
                        f = (0, n8.gU)(),
                        C = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
                        g = lF(),
                        { analyticsLocations: E } = (0, tp.Ay)(o.A.COLLECTIBLES_GIFT_CUSTOMIZATION_MODAL),
                        { nextTier: S, giftsToNextTier: y } = (0, G.cf)([lo.Ay], () => ({
                            nextTier: lo.Ay.getNextTier(ls.$.GIFTING),
                            giftsToNextTier: lo.Ay.getRemainingToNextTier(ls.$.GIFTING),
                        })),
                        A = null != S;
                    async function v(e, t) {
                        (m(!0),
                            null != r && a(),
                            (await (0, lu.JJ)(e.id, t)) || a(V.intl.string(V.t["4kgVqQ"])),
                            m(!1));
                    }
                    function P() {
                        return (0, s.jsx)(lW.A, {
                            onTextChange: (e) => i?.(e),
                            pendingText: l,
                            currentText: l,
                            disableThemedBackground: !0,
                            className: lZ.iX,
                            innerClassName: lZ.pt,
                        });
                    }
                    return (
                        (0, el.Ay)(() => {
                            null != p &&
                                null != c &&
                                (d !== eU.vQ.DM_CHANNEL_WISHLIST &&
                                    eT.default.track(eF.HAw.COLLECTIBLES_GIFTING_SHOP_ITEM_CLICKED, { sku_id: p }),
                                v(c, p));
                        }),
                        {
                            renderLeftColumn: function () {
                                return (0, s.jsx)("div", {
                                    className: lZ.qL,
                                    children: (0, s.jsx)(lV.t, { isShopGift: !0 }),
                                });
                            },
                            renderRightColumn: function () {
                                let e = (0, lc.pA)({ invoicePreview: h, selectedSkuId: p, skusById: f });
                                return d === eU.vQ.USER_PROFILE_WISHLIST || d === eU.vQ.DM_CHANNEL_WISHLIST
                                    ? (0, s.jsxs)("div", {
                                          children: [
                                              (0, s.jsx)(lY.Z, { giftRecipient: c }),
                                              P(),
                                              null != e &&
                                                  null != p &&
                                                  (0, s.jsx)(l_, {
                                                      skuId: p,
                                                      priceAmount: e.amount,
                                                      priceCurrency: e.currency,
                                                      className: lZ.uW,
                                                      previewHeaderClassName: lZ.vX,
                                                      hideProfilePreview: !0,
                                                  }),
                                              (0, s.jsx)("div", {
                                                  className: lZ.fi,
                                                  children: (0, s.jsx)(lq, { handleClose: n, selectedSkuId: p }),
                                              }),
                                          ],
                                      })
                                    : (0, s.jsxs)("div", {
                                          children: [
                                              (0, s.jsx)(lU, {
                                                  selectedSkuId: p,
                                                  recipients: g,
                                                  className: lZ.uh,
                                                  validateSelectedGift: v,
                                              }),
                                              P(),
                                              null != e &&
                                                  null != p &&
                                                  (0, s.jsx)(l_, {
                                                      skuId: p,
                                                      priceAmount: e.amount,
                                                      priceCurrency: e.currency,
                                                      className: lZ.Ng,
                                                  }),
                                          ],
                                      });
                            },
                            renderBottomContent: function () {
                                return A
                                    ? (0, s.jsx)(lH.A, {
                                          giftsToNextTier: y,
                                          nextTierName: S.name ?? "",
                                          nextTierIcon: (0, lB.Se)(S),
                                          analyticsLocations: E,
                                          className: lZ.qr,
                                      })
                                    : null;
                            },
                            onStepChange: t,
                            onBackClick: n,
                            ctaDisabled: null != r || null == c || c.id === C?.id || l.length > 190,
                            loading: u,
                        }
                    );
                })({ handleStepChange: t, handleClose: n }),
                d = m.useMemo(() => ({ loading: c, disabled: a }), [c, a]);
            return (0, s.jsx)(nZ.M, {
                paymentModalStepProps: e,
                layout: u.X.TWO_COLUMN,
                renderLeftColumn: l,
                renderRightColumn: i,
                renderBottomContent: r,
                primaryCTAButtonProps: d,
            });
        },
        [c.pn.REVIEW]: nR.p,
    },
    TENANT_PROVIDER_CONFIGS: {
        tenantProvidesCheckoutRoot: !0,
        CustomTenantProvider: (e) => {
            let { skuId: t, children: n, ...l } = e,
                {
                    environment: i,
                    confettiCanvas: r,
                    setConfettiCanvas: a,
                    customConfettiVisible: o,
                    setCustomConfettiVisible: u,
                    customConfettiDisplayOptions: c,
                    hideConfirmStepConfetti: d,
                } = (function (e) {
                    let { skuId: t } = e,
                        n = m.useRef(new nQ.OH()),
                        [l, i] = m.useState(null),
                        [r, a] = m.useState(!1),
                        s = m.useMemo(() => (0, nX.AB)({ purchaseType: n0.gs.FIAT, skuId: t }), [t]);
                    return {
                        environment: n,
                        confettiCanvas: l,
                        setConfettiCanvas: i,
                        customConfettiVisible: r,
                        setCustomConfettiVisible: a,
                        customConfettiDisplayOptions: s,
                        hideConfirmStepConfetti: null != s,
                    };
                })({ skuId: t }),
                p = (function (e) {
                    let { skuId: t } = e;
                    return null != t ? [t] : [];
                })({ skuId: t }),
                [h, f] = (0, m.useState)(void 0),
                [C, g] = (0, m.useState)(void 0),
                [E, S] = (0, m.useState)(void 0),
                [I, y] = (0, m.useState)(!1),
                A = (0, m.useMemo)(
                    () => ({
                        skuIDs: p,
                        setCustomConfettiVisible: u,
                        hideConfirmStepConfetti: d,
                        confettiCanvas: r,
                        collectedModalOverrideTitle: h,
                        setCollectedModalOverrideTitle: f,
                        collectedModalOverrideDescription: C,
                        setCollectedModalOverrideDescription: g,
                        collectedModalGradientColor: E,
                        setCollectedModalGradientColor: S,
                        completesCollectAndClaimPromotion: I,
                        setCompletesCollectAndClaimPromotion: y,
                    }),
                    [p, u, d, r, h, C, E, I],
                );
            return (0, s.jsxs)(s.Fragment, {
                children: [
                    (0, s.jsx)(n3, {
                        environment: i,
                        setConfettiCanvas: a,
                        customConfettiDisplayOptions: c,
                        customConfettiVisible: o,
                    }),
                    (0, s.jsx)(er.M, {
                        ...l,
                        skuIDs: p,
                        stepConfigs: l.stepConfigs,
                        activeSubscription: null,
                        purchaseType: e1.VV.ONE_TIME,
                        excludeSubscriptionPlansBySKU: !0,
                        children: (0, s.jsx)(nz.i.Provider, { value: A, children: n }),
                    }),
                ],
            });
        },
        TenantPaymentModalRenderer: (e) => {
            let { originalPaymentModalProps: t, renderPaymentModal: n } = e,
                { skuIDs: l, setCustomConfettiVisible: i } = (0, nz.z)(),
                { paymentModalSkuId: r, tenantHandlers: a } = (function (e) {
                    let { skuIDs: t, setCustomConfettiVisible: n } = e;
                    return {
                        paymentModalSkuId: t[0] ?? null,
                        tenantHandlers: m.useMemo(
                            () => ({
                                onComplete: () => n(!0),
                                onClose: () => {
                                    (n(!1), n$.h.dispatch({ type: "SKU_PURCHASE_MODAL_CLOSE", error: null }));
                                },
                            }),
                            [n],
                        ),
                    };
                })({ skuIDs: l, setCustomConfettiVisible: i });
            return n({ ...t, skuId: r, tenantHandlers: a, applicationId: eF.FYj });
        },
        tenantAnalyticsLocation: o.A.COLLECTIBLES_PAYMENT_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { step: t } = e,
            { isGift: n } = (0, nq.Pv)();
        return n ? (0, s.jsx)(l$, { step: t }) : null;
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(lz, { ...e }), options: n1 },
};
var lX = n(809029),
    l0 = n(354033),
    l2 = n(554146),
    l1 = n(841702),
    l3 = n(758461),
    l4 = n(543862),
    l7 = n(163074),
    l6 = n(810498),
    l8 = n(742655),
    l5 = n(372089),
    l9 = n(647364),
    ie = n(95477),
    it = n(696208),
    il = n(597770),
    ii = n(351906),
    ir = n(957565),
    ia = n(45938),
    is = n(113457);
let io = [];
var iu = n(620301),
    ic = n(140735),
    id = n(682618),
    im = n(620143),
    ip = n(315693),
    ih = n(705440),
    iC = n(277466),
    ig = (((l = {}).UNLOCKED = "unlocked"), (l.CURRENT = "current"), (l.LOCKED = "locked"), l);
function iE(e, t, n) {
    if (null == t) return 0;
    let l = (0, lo.rL)(e),
        i = (0, lo.rL)(t);
    return i <= l ? +(n >= i) : Math.min(Math.max((n - l) / (i - l), 0), 1);
}
var iS = n(51340),
    iI = n(559106),
    iy = n(847374),
    iA = n(297689),
    iv = n(209270),
    iP = n(651394),
    ix = (((i = {}).BADGE = "badge"), (i.PROMO = "promo"), i);
function i_(e) {
    let { percent: t, iconUrl: n } = e;
    return (0, s.jsx)("div", {
        className: iP.hN,
        children: (0, s.jsx)(iv.A, {
            innerRingPercent: t,
            outerRingColor: "var(--background-mod-normal)",
            innerRingColor: "var(--background-brand)",
            backgroundCircleColor: "transparent",
            strokeWidth: 10,
            children: null != n && (0, s.jsx)("img", { src: n, alt: "", width: 20, height: 20 }),
        }),
    });
}
function iT(e) {
    let { text: t } = e;
    return (0, s.jsxs)("div", {
        className: iP.UZ,
        children: [
            (0, s.jsx)(tN.ClockIcon, { size: "custom", width: 14, height: 14, color: "var(--icon-subtle)" }),
            (0, s.jsx)(y.E, { variant: "body-sm/medium", color: "text-subtle", children: t }),
        ],
    });
}
function ib(e) {
    let { id: t, isCollapsible: n, header: l, progress: i, timeRemaining: r, children: a } = e,
        o = null != r ? (0, s.jsx)(iT, { text: r }) : null;
    return n
        ? (0, s.jsxs)(iA.nD, {
              id: t,
              className: iP.Nr,
              children: [
                  (0, s.jsx)(iI.vN, {
                      children: (0, s.jsxs)(iS.$, {
                          slot: "trigger",
                          className: iP.hZ,
                          children: [
                              (0, s.jsx)("div", { className: iP.VW, children: l }),
                              null != i &&
                                  (0, s.jsx)("div", {
                                      className: iP.MR,
                                      children: (0, s.jsx)(i_, { percent: i.percent, iconUrl: i.iconUrl }),
                                  }),
                              o,
                              (0, s.jsx)(iy.ChevronSmallDownIcon, {
                                  size: "md",
                                  color: "currentColor",
                                  className: iP.ai,
                              }),
                          ],
                      }),
                  }),
                  (0, s.jsx)(iA.vr, { children: a }),
              ],
          })
        : (0, s.jsxs)("section", {
              className: iP.Nr,
              children: [
                  (0, s.jsxs)("div", {
                      className: iP.wx,
                      children: [(0, s.jsx)("div", { className: iP.VW, children: l }), o],
                  }),
                  a,
              ],
          });
}
var iN = n(339067);
function ij(e) {
    let { fill: t, isHidden: n, className: l } = e;
    return n
        ? (0, s.jsx)("div", { className: iN.Ap })
        : (0, s.jsx)("div", {
              className: te()(iN.M3, l),
              children: (0, s.jsx)("div", { className: iN.v9, style: { width: `${100 * t}%` } }),
          });
}
function iR(e) {
    let { tiers: t } = e;
    return (0, s.jsx)("ol", {
        className: iN.cK,
        "aria-label": V.intl.string(iC.default["6iMo+4"]),
        children: t.map((e) => {
            let {
                    tier: t,
                    state: n,
                    a11yLabel: l,
                    iconUrl: i,
                    incomingFill: r,
                    outgoingFill: a,
                    isFirst: o,
                    isLast: u,
                } = e,
                c = n === ig.LOCKED;
            return (0, s.jsxs)(
                "li",
                {
                    className: iN.Zm,
                    children: [
                        (0, s.jsxs)("div", {
                            className: iN.ot,
                            children: [
                                (0, s.jsx)(ij, { fill: r, isHidden: o, className: iN.SO }),
                                (0, s.jsx)("div", {
                                    className: te()(iN.f9, { [iN.w_]: n === ig.CURRENT, [iN.fS]: c }),
                                    children:
                                        null != i &&
                                        (0, s.jsx)("img", {
                                            src: i,
                                            alt: "",
                                            width: 28,
                                            height: 28,
                                            className: te()(iN.w5, { [iN.AU]: c }),
                                        }),
                                }),
                                (0, s.jsx)(ij, { fill: a, isHidden: u, className: iN.Q4 }),
                            ],
                        }),
                        (0, s.jsx)(ic.A, { children: l }),
                        (0, s.jsx)(y.E, {
                            variant: "body-xs/semibold",
                            color: c ? "text-muted" : "text-default",
                            className: iN.PN,
                            "aria-hidden": !0,
                            children: t.name,
                        }),
                        (0, s.jsx)(y.E, {
                            variant: "body-xs/normal",
                            color: c ? "text-muted" : "text-subtle",
                            className: iN.PN,
                            children: V.intl.format(ih.default.QsbVMM, { count: (0, lo.rL)(t) }),
                        }),
                    ],
                },
                t.key,
            );
        }),
    });
}
function iO(e) {
    let { badgeProgress: t, isCollapsible: n, onSendGift: l } = e,
        i = (function (e) {
            var t;
            let n,
                l,
                i,
                { prePurchaseProgress: r, quantity: a } = e,
                s = (0, G.bG)([lo.Ay], () => lo.Ay.getBadgeById(ls.$.GIFTING)),
                o = m.useMemo(() => [...(s?.tiers ?? [])].sort((e, t) => (0, lo.rL)(e) - (0, lo.rL)(t)), [s?.tiers]),
                u = r + a,
                c = (0, ip.XX)(o, r),
                d = (0, ip.XX)(o, u),
                p = (0, ip.aZ)(o, u),
                h = (0, ip.cz)(o, u),
                f = null != d && d.key !== c?.key;
            ((t = f ? d.key : null),
                (n = (0, G.bG)(
                    [lo.Ay],
                    () => {
                        if (null == t) return !1;
                        let e = lo.Ay.getBadgeById(ls.$.GIFTING);
                        return e?.has_updates === !0 && e.current_tier === t;
                    },
                    [t],
                )),
                (l = (0, im.e)({ location: "GiftingPostPurchaseModal", hasUnread: n })),
                (i = n && l),
                m.useEffect(() => {
                    i && (0, id.zd)(ls.$.GIFTING);
                }, [i]));
            let C = s?.simple_icon_url,
                g = m.useMemo(
                    () =>
                        o.map((e, t) => {
                            let n,
                                l,
                                i = e.name ?? "";
                            e.key === d?.key
                                ? ((n = "current"),
                                  (l = V.intl.formatToPlainString(iC.default.I8RvS0, { tierName: i })))
                                : u >= (0, lo.rL)(e)
                                  ? ((n = "unlocked"), (l = i))
                                  : ((n = "locked"),
                                    (l = V.intl.formatToPlainString(iC.default["DymT/f"], { tierName: i })));
                            let r = o[t - 1],
                                a = o[t + 1];
                            return {
                                tier: e,
                                state: n,
                                a11yLabel: l,
                                iconUrl: e.simple_icon_url ?? C,
                                incomingFill: null != r ? Math.max(2 * iE(r, e, u) - 1, 0) : 0,
                                outgoingFill: Math.min(2 * iE(e, a, u), 1),
                                isFirst: null == r,
                                isLast: null == a,
                            };
                        }),
                    [o, d, u, C],
                );
            return 0 === g.length
                ? null
                : {
                      title:
                          null == p
                              ? V.intl.string(iC.default["MM/fZo"])
                              : d?.name == null
                                ? V.intl.string(ih.default["0MB2C6"])
                                : f
                                  ? V.intl.formatToPlainString(iC.default.IPIZLu, { tierName: d.name })
                                  : V.intl.formatToPlainString(ih.default.bwyQt8, { tierName: d.name }),
                      subtitle:
                          null != p && null != h
                              ? V.intl.formatToPlainString(iC.default["qJsqv/"], { count: h, tierName: p.name ?? "" })
                              : null,
                      tiers: g,
                      progressRing: {
                          percent: (0, lB.GZ)(u, d ?? void 0, p ?? void 0),
                          iconUrl: (d ?? p)?.simple_icon_url ?? C,
                      },
                  };
        })(t);
    return null == i
        ? null
        : (0, s.jsxs)(ib, {
              id: ix.BADGE,
              isCollapsible: n,
              header: (0, s.jsxs)(s.Fragment, {
                  children: [
                      (0, s.jsx)(y.E, {
                          variant: "body-md/medium",
                          color: "text-default",
                          lineClamp: 1,
                          children: i.title,
                      }),
                      null != i.subtitle &&
                          (0, s.jsx)(y.E, { variant: "body-sm/medium", color: "text-muted", children: i.subtitle }),
                  ],
              }),
              progress: i.progressRing,
              children: [
                  (0, s.jsx)(iR, { tiers: i.tiers }),
                  n &&
                      (0, s.jsx)("div", {
                          className: iN.qr,
                          children: (0, s.jsx)(e$.$, {
                              variant: "primary",
                              size: "sm",
                              fullWidth: !0,
                              icon: il.GiftIcon,
                              text: V.intl.string(iC.default.pDCIPB),
                              onClick: l,
                          }),
                      }),
              ],
          });
}
var iM = n(478016),
    iL = n(450481),
    ik = n(450047),
    iw = n(886913),
    iD = n(421108),
    iU = n(412260),
    iG = n(860300),
    iF = n(531536),
    iB = n(844239);
function iH(e) {
    let { product: t, isPending: n, isEquipped: l } = e,
        { handleUseNow: i, isApplying: r, canUseNow: a } = (0, iL.p)({ product: t });
    return l
        ? (0, s.jsxs)("div", {
              className: iB.Mx,
              children: [
                  (0, s.jsx)(iM.CheckmarkSmallIcon, { size: "refresh_sm", color: "var(--icon-feedback-positive)" }),
                  (0, s.jsx)(y.E, {
                      variant: "body-md/medium",
                      color: "text-feedback-positive",
                      children: V.intl.string(iC.default.tWnL3X),
                  }),
              ],
          })
        : a
          ? (0, s.jsx)(e$.$, {
                variant: "primary",
                text: V.intl.string(V.t.MAS7uK),
                loading: r || n,
                disabled: n,
                onClick: i,
            })
          : null;
}
function iW(e) {
    let { product: t, isUnlocked: n, isPending: l, isEquipped: i, onUnlock: r } = e,
        a = (0, lc.Dm)(t.type);
    return (0, s.jsxs)("li", {
        className: iB.CZ,
        children: [
            (0, s.jsx)(iF.v, {
                className: iB.Qq,
                product: t,
                title: t.name,
                subtitle: a ?? void 0,
                isLocked: !n,
                isCompact: !0,
            }),
            (0, s.jsx)("div", {
                className: iB.KU,
                children: n
                    ? (0, s.jsx)(iH, { product: t, isPending: l, isEquipped: i })
                    : null != r
                      ? (0, s.jsx)(e$.$, { variant: "secondary", text: V.intl.string(V.t.zA9d1J), onClick: r })
                      : null,
            }),
        ],
    });
}
function iV(e) {
    let { claimedRewardSkuIds: t, currentUserId: n, isCollapsible: l, onUnlock: i } = e,
        {
            rewards: r,
            earnedCount: a,
            totalCount: o,
            isPromotionActive: u,
            timeRemaining: c,
        } = (function (e) {
            let { claimedRewardSkuIds: t, currentUserId: n } = e,
                l = (0, G.yK)([iU.A], () => iU.A.getGiftPromotionRewardSkuIds()),
                i = (0, G.bG)([iU.A], () => iU.A.getGiftPromotion()?.endDate),
                r = (0, iD.tm)(i),
                { enabled: a } = iG.J.useConfig({ location: "GiftingPostPurchasePromoSection" }),
                s = (0, iD.dA)(i, a),
                o = m.useMemo(() => Array.from(new Set([...l, ...t])), [l, t]);
            (0, ik.D)(o);
            let { purchases: u } = (0, l1.Wg)(!0);
            m.useEffect(() => {
                (0, lg.A)(n);
            }, [n]);
            let c = (0, iw.g)(n, void 0),
                d = (0, G.yK)([n5.A], () => o.map((e) => n5.A.getProduct(e)).filter((e) => null != e), [o]);
            return {
                rewards: m.useMemo(
                    () =>
                        d
                            .map((e) => {
                                let n = null != u.get(e.skuId),
                                    l = n || t.includes(e.skuId),
                                    i =
                                        c.includes(e.skuId) ||
                                        (e.items.length > 0 && e.items.every((e) => c.includes(e.skuId)));
                                return { product: e, isUnlocked: l, isPending: l && !n, isEquipped: n && i };
                            })
                            .sort((e, t) => Number(t.isUnlocked) - Number(e.isUnlocked)),
                    [d, t, u, c],
                ),
                earnedCount: o.filter((e) => t.includes(e) || null != u.get(e)).length,
                totalCount: o.length,
                isPromotionActive: null != i && !r,
                timeRemaining: s,
            };
        })({ claimedRewardSkuIds: t, currentUserId: n });
    return (0, s.jsx)(ib, {
        id: ix.PROMO,
        isCollapsible: l,
        header: (0, s.jsx)(y.E, {
            variant: "body-md/medium",
            color: "text-default",
            lineClamp: 1,
            children: V.intl.format(iC.default.J8HTtz, { earnedCount: a, totalCount: o }),
        }),
        timeRemaining: c,
        children: (0, s.jsx)("ul", {
            className: iB.FZ,
            children: r.map((e) => {
                let { product: t, isUnlocked: n, isPending: l, isEquipped: r } = e;
                return (0, s.jsx)(
                    iW,
                    { product: t, isUnlocked: n, isPending: l, isEquipped: r, onUnlock: u ? i : null },
                    t.skuId,
                );
            }),
        }),
    });
}
var iY = n(529103);
let iK = [ix.PROMO];
function iZ(e) {
    let { giftCode: t } = e,
        n = (0, G.bG)([ii.A], () => ii.A.enabled),
        [l, i] = m.useState(!1),
        r = null != t ? (0, ia.Zq)(t) : null;
    return (0, s.jsxs)("div", {
        className: iY.k,
        children: [
            (0, s.jsx)(e8.w, {
                type: "critical",
                role: "alert",
                message: V.intl.string(V.t.qB8aya),
                action:
                    null != r && ir.p5
                        ? { text: V.intl.string(l ? V.t.XVvPjU : V.t.OpuAlK), onClick: () => (0, ir.C)(r, () => i(!0)) }
                        : void 0,
            }),
            null != r &&
                (0, s.jsx)(ie.k, {
                    label: V.intl.string(V.t["/dG4NA"]),
                    value: n ? V.intl.string(V.t["0RLn47"]) : r,
                    readOnly: !0,
                }),
        ],
    });
}
function iq(e) {
    let { onClose: t } = e,
        {
            giftCode: n,
            giftMessageError: l,
            selectedGiftingPromotionRewards: i,
            prePurchaseGiftingBadgeProgress: r,
        } = (0, nq.Pv)(),
        { quantity: a, selectedPlanId: u } = (0, I.t4)((e) => ({
            quantity: e.quantity,
            selectedPlanId: e.selectedPlanId,
        })),
        { badgeProgress: c, claimedRewardSkuIds: d } = (function (e) {
            let { planId: t, selectedRewardSkuIds: n, prePurchaseGiftingBadgeProgress: l, quantity: i } = e,
                r = (0, is.H)(t) ? n : io;
            return m.useMemo(
                () => ({
                    badgeProgress: null != l ? { prePurchaseProgress: l, quantity: i } : null,
                    claimedRewardSkuIds: r,
                }),
                [r, l, i],
            );
        })({ planId: u, selectedRewardSkuIds: i, prePurchaseGiftingBadgeProgress: r, quantity: a }),
        { analyticsLocations: p } = (0, tp.Ay)(o.A.GIFTING_POST_PURCHASE_MODAL),
        { openGiftModal: h } = (0, iu.$)({
            giftRecipient: void 0,
            analyticsLocations: p,
            analyticsObject: { object: eF.ZSU.BUTTON_CTA, objectType: eF.btD.GIFT },
            location: "gifting-post-purchase-modal",
        }),
        f = (0, G.bG)([H.default], () => H.default.getCurrentUser()?.id),
        C = m.useCallback(() => {
            (t(), h());
        }, [t, h]),
        g = null != c,
        E = d.length > 0 && null != f,
        S = g && E,
        y = null != c ? (0, s.jsx)(iO, { badgeProgress: c, isCollapsible: S, onSendGift: C }) : null,
        A = E ? (0, s.jsx)(iV, { claimedRewardSkuIds: d, currentUserId: f, isCollapsible: S, onUnlock: C }) : null;
    return (0, s.jsxs)(tp.f5, {
        value: p,
        children: [
            null != l && (0, s.jsx)(iZ, { giftCode: n }),
            S
                ? (0, s.jsxs)(l9.Tw, { className: iY.V, defaultExpandedKeys: iK, children: [y, A] })
                : (0, s.jsxs)("div", { className: iY.V, children: [y, A] }),
            g &&
                !S &&
                (0, s.jsx)(eV.UX, {
                    children: (0, s.jsx)(it.H, {
                        actionsFullWidth: !0,
                        actions: [
                            {
                                variant: "primary",
                                icon: il.GiftIcon,
                                text: V.intl.string(iC.default.pDCIPB),
                                onClick: C,
                                autoFocus: !1,
                            },
                        ],
                    }),
                }),
        ],
    });
}
var iz = n(709870),
    iQ = n(37126),
    i$ = n(607399),
    iJ = n(18172);
function iX(e, t) {
    return !e && t === eU.pe.TIER_2 && !i$.Ct && !i$.KY && null == (0, iJ.uM)();
}
var i0 = n(231308),
    i2 = n(203982);
function i1(e) {
    let { rewardSkuIds: t, onClose: n, onRewardModalClose: l } = e,
        { analyticsLocations: i } = (0, tp.Ay)(),
        r = (0, ik.D)(t),
        [a, ...o] = (0, G.yK)([n5.A], () => t.map((e) => n5.A.getProduct(e)).filter((e) => null != e));
    return (0, s.jsx)(eV.UX, {
        children: (0, s.jsx)(eZ.j, {
            children: (0, s.jsx)(e$.$, {
                variant: "primary",
                text: V.intl.formatToPlainString(V.t.o18gVZ, { count: t.length }),
                loading: r,
                fullWidth: !0,
                onClick: () => {
                    null != a &&
                        (n(),
                        (0, ln.A)({
                            product: a,
                            remainingProducts: o,
                            shouldShowPromotionalExperience: !0,
                            analyticsLocations: i,
                            purchaseType: n0.gs.PROMOTIONAL,
                            onCloseCallback: l,
                        }));
                },
            }),
        }),
    });
}
var i3 = n(49999);
function i4(e) {
    let t,
        { handleClose: l } = e,
        { premiumTenantParams: i, guildRoleTenantParams: r } = (0, I.t4)((e) => ({
            premiumTenantParams: e.getTenantParams(ei.C.PREMIUM_CHECKOUT) ?? {},
            guildRoleTenantParams: e.getTenantParams(ei.C.GUILD_ROLE_CHECKOUT) ?? {
                renderPurchaseConfirmation: void 0,
            },
        })),
        { onSubscriptionConfirmation: a, postSuccessGuild: o, followupSKUInfo: u } = i,
        { renderPurchaseConfirmation: c } = r,
        { paymentSources: p } = (0, b.j)(),
        {
            planGroup: h,
            continueSessionToInitialStep: f,
            activeSubscription: C,
            selectedSkuId: g,
            updatedSubscription: y,
            paymentSourceId: A,
            isPremiumGroupPurchase: v,
            startingPremiumSubscriptionPlanId: P,
            startingFractionalPremiumEndsAt: x,
            checkoutInvoicePreview: _,
            shouldShowFreeSkuSelectStep: T,
        } = (0, I.t4)((e) => ({
            planGroup: e.getEffectivePlanGroup(),
            continueSessionToInitialStep: e.getSharedCheckoutParams().continueSessionToInitialStep,
            activeSubscription: e.activeSubscription,
            selectedSkuId: e.selectedSkuId,
            updatedSubscription: e.updatedSubscription,
            paymentSourceId: e.paymentSourceId,
            isPremiumGroupPurchase: e.get("isPremiumGroupPurchase"),
            startingPremiumSubscriptionPlanId: e.startingPremiumSubscriptionPlanId,
            startingFractionalPremiumEndsAt: e.startingFractionalPremiumEndsAt,
            checkoutInvoicePreview: e.checkoutInvoicePreview,
            shouldShowFreeSkuSelectStep: e.getShouldShowSelectFreeSkuStep(),
        })),
        N = (0, S.A)(),
        j = (0, eo.s2)(),
        {
            isGift: R,
            giftRecipient: O,
            giftCode: M,
            hasSentMessage: L,
            isSendingMessage: w,
            sendGiftMessage: D,
            selectedGiftingPromotionRewards: U,
            openGiftingBadgePostPurchaseModal: F,
            canShowGiftingBadgePostPurchase: B,
        } = (0, nq.Pv)(),
        { confirmationFooter: H } = (0, d.cG)(),
        W = (0, l6.Mq)(N),
        { enabled: V } = l7.A.useConfig({ location: "PremiumPaymentConfirmStep" }),
        Y = V && (0, l8.MW)({ isGift: R, giftRecipient: O, selectedPlanId: N?.id }),
        { purchases: K } = (0, l1.Wg)(!1),
        Z = (0, G.bG)([iU.A], () => iU.A.getGiftPromotion()?.id),
        q = (0, G.bG)([iU.A], () => {
            let e = iU.A.getMarketingComponentBySurface(tT.oW.GIFT_REMINDER_NAGBAR);
            return e?.surface ?? null;
        }),
        z = (0, k.g)(p, A),
        Q = null != _ ? _.orbsReward : null,
        $ = null != Q && Q > 0,
        J = R && !Y && !$ && U.length > 0 && U.every((e) => null != K.get(e)) && W,
        X = (0, l5.J)({ location: "PremiumPaymentConfirmStep" }),
        ee = { selectedPlan: N, selectedSkuId: g, step: j };
    if (null == N) throw new E.v({ message: "Expected plan to be selected", extraSentryInformation: ee });
    if (null == g) throw new E.v({ message: "Expected selectedSkuId", extraSentryInformation: ee });
    if (null == j) throw new E.v({ message: "Step should be set", extraSentryInformation: ee });
    let et = m.useCallback(() => {
        (l(), a?.());
    }, [l, a]);
    (0, el.Ay)(() => {
        v &&
            eT.default.track(eF.HAw.PREMIUM_GROUP_PURCHASE_CONFIRMATION_VIEWED, {
                has_updated_subscription: null != y,
                has_any_premium_group: y?.hasAnyPremiumGroup ?? !1,
                subscription_id: y?.id,
            });
    });
    let en = (0, l3.HH)();
    (m.useEffect(() => {
        function e() {
            if (v)
                if (null != y && y.hasAnyPremiumGroup) {
                    eT.default.track(eF.HAw.PREMIUM_GROUP_PURCHASE_FRIEND_SELECTOR_OPENED, { subscription_id: y.id });
                    let e = (0, lL.uniqueId)("premium-group-purchase-flow-modal");
                    (0, nO.mM)(
                        async () => {
                            let { default: e } = await Promise.all([
                                n.e(614866),
                                n.e(634508),
                                n.e(490010),
                                n.e(720064),
                                n.e(787462),
                                n.e(967884),
                            ]).then(n.bind(n, 307399));
                            return (t) =>
                                (0, s.jsx)(e, {
                                    ...t,
                                    subscription: y,
                                    isFromPurchaseFlow: !0,
                                    onClose: async () => {
                                        (i2._.dispatch(eF.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED),
                                            await t.onClose());
                                    },
                                });
                        },
                        {
                            onCloseRequest: () => {
                                (i2._.dispatch(eF.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED), (0, nO.Oo)(e));
                            },
                            modalKey: e,
                        },
                    );
                } else
                    (eT.default.track(eF.HAw.PREMIUM_GROUP_PURCHASE_FRIEND_SELECTOR_SKIPPED, {
                        has_updated_subscription: null != y,
                        has_any_premium_group: y?.hasAnyPremiumGroup ?? !1,
                    }),
                        i2._.dispatch(eF.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED));
            else
                null != Q && Q > 0
                    ? (0, iz.$)({ orbsAmount: Q, openGiftingBadgePostPurchaseModal: R && B ? F : void 0 })
                    : iX(R, g) && (en?.id === iQ.Ym || en?.name?.includes(iQ.YX)) && (0, iQ.tu)();
        }
        return (
            i2._.subscribe(eF.jej.WOW_MOMENT_CONFIRMATION_MODAL_CLOSED, e),
            () => {
                i2._.unsubscribe(eF.jej.WOW_MOMENT_CONFIRMATION_MODAL_CLOSED, e);
            }
        );
    }, [v, y, Q, en, R, g, C, F, B]),
        m.useEffect(() => {
            !R || null == O || null == M || L || w || (0, ia.Ik)(O) || D({ onSubscriptionConfirmation: a });
        }, [D, R, O, M, L, w, a]),
        m.useEffect(() => {
            T &&
                null != q &&
                null != Z &&
                (0, l4.qr)(l2.M.GIFTING_PROMOTION_REMINDER, Z, { dismissAction: i3.i.INDIRECT_ACTION });
        }, [q, Z, T]));
    let er = null != f ? i0.Rs.DEEPLINK_TO_DESKTOP_APP : void 0;
    if (null != c) t = c(N, et, y);
    else if (X) t = (0, s.jsx)(iq, { onClose: et });
    else if (R) t = (0, s.jsx)(i0.fw, { planId: N.id, onClose: et, shouldUsePostPurchaseRecipientDelivery: Y });
    else {
        let e =
            P === N.id
                ? { postSuccessGuild: o }
                : {
                      followupSKUInfo: u,
                      startingPremiumSubscriptionPlanId: P,
                      isDowngrade: null != C && (0, eD.vT)(C, N.id, h),
                  };
        t = (0, s.jsx)(i0.Ay, {
            planId: N.id,
            onClose: et,
            paymentSourceType: z,
            hideClose: null != H,
            startingFractionalPremiumEndsAt: x,
            customCTAType: er,
            ...e,
        });
    }
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)(eV.dZ, { children: [(0, s.jsx)(li.A, {}), t] }),
            null != H && H,
            J && !X && (0, s.jsx)(i1, { rewardSkuIds: U, onClose: et, onRewardModalClose: F }),
        ],
    });
}
let [i7, i6] = (0, p.A)(),
    i8 = {
        CHECKOUT_FLOW: u.C.GUILD_ROLE_CHECKOUT,
        CHECKOUT_STEPS: { [c.pn.REVIEW]: lX.E },
        TENANT_PROVIDER_CONFIGS: {
            CustomTenantProvider: (e) => {
                let {
                        tenantParams: { guildId: t, listing: n },
                        children: l,
                    } = e,
                    i = m.useMemo(() => ({ guildId: t, listing: n }), [t, n]);
                return (0, s.jsx)(i7.Provider, { value: i, children: (0, s.jsx)(d.Qt, { children: l }) });
            },
            tenantProvidesCheckoutRoot: !1,
        },
        CustomHeaderComponent: function (e) {
            let { onClose: t, step: n } = e,
                { guildId: l, listing: i } = i6();
            return (0, s.jsx)(l0.Y, { onClose: t, listing: i, step: n, guildId: l });
        },
        CUSTOM_CONFIRM_STEP_CONFIG: {
            renderStep: (e) => (0, s.jsx)(i4, { ...e }),
            options: { modalSizeGetter: () => "md" },
        },
    };
var i5 = n(158032),
    i9 = n(73825),
    re = n(45787),
    rt = n(51501),
    rn = n(892349),
    rl = n(728666),
    ri = n(35587),
    rr = n(511484),
    ra = n(436102),
    rs = n(634110),
    ro = n(327113),
    ru = n(890856),
    rc = n(947641),
    rd = n(713517),
    rm = n(139136),
    rp = n(395744),
    rh = n(837015),
    rf = n(929283),
    rC = n(761365),
    rg = n(47840);
function rE(e) {
    let { responsive: t } = e;
    return !0 !== t;
}
function rS(e) {
    let t,
        n,
        { skuId: l, user: i, claimed: r, onSelect: a, isSelected: o, disabled: u = !1 } = e,
        [c, d] = m.useState(null),
        p = m.useMemo(() => {
            let e = null;
            return {
                get current() {
                    return e;
                },
                set current(t) {
                    ((e = t), d(t));
                },
            };
        }, []),
        h = m.useMemo(() => ({ current: c }), [c]),
        { isHoveringOrFocusing: f } = (0, rd.A)(h),
        C = !r && !u && f,
        { product: g } = (0, lE.q)(l);
    if (null == g) return null;
    let E = g.items[0];
    return null == E
        ? null
        : ((0, lS.T)(E)
              ? ((n = ld.R.AVATAR_DECORATION),
                (t = (0, s.jsx)(rf.i, { item: E, user: i, isHighlighted: C, avatarSize: lh._3.SIZE_96 })))
              : (0, rh.F)(E)
                ? ((n = ld.R.NAMEPLATE),
                  (t = (0, s.jsx)(rC.A, { nameplate: E, user: i, isHighlighted: C, size: "small" })))
                : (0, lI.C3)(E)
                  ? ((n = ld.R.PROFILE_EFFECT),
                    (t = (0, s.jsx)(rm.A, {
                        skuId: E.skuId,
                        isHighlighted: C,
                        removeSetHeight: !0,
                        hideBackground: !0,
                    })))
                  : (0, ly.s)(E) &&
                    ((n = ld.R.PROFILE_FRAME),
                    (t = (0, s.jsx)("div", {
                        className: rg.ft,
                        children: (0, s.jsx)(rp.A, { frame: E, filterLayer: rE }),
                    }))),
          (0, s.jsxs)(ru.s, {
              ref: p,
              "aria-label": g.name ?? "",
              onClick: function () {
                  null == l || null == a || r || u || a(l);
              },
              focusProps: { within: !0, offset: -2 },
              className: te()(rg._x, { [rg.Vp]: !r, [rg.mr]: C, [rg.md]: o }),
              children: [
                  (0, s.jsx)("div", {
                      className: te()(rg.VH, {
                          [rg._Q]: n === ld.R.AVATAR_DECORATION,
                          [rg.M4]: n === ld.R.NAMEPLATE,
                          [rg.xC]: n === ld.R.PROFILE_EFFECT,
                          [rg.pI]: n === ld.R.PROFILE_FRAME,
                      }),
                      children:
                          null != t
                              ? (0, s.jsxs)(s.Fragment, {
                                    children: [
                                        (0, s.jsx)("div", { className: te()(rg.i1, { [rg.r9]: r || u }), children: t }),
                                        r &&
                                            (0, s.jsx)(rc.CheckmarkLargeBoldIcon, {
                                                size: "custom",
                                                width: 48,
                                                height: 48,
                                                color: tn.A.colors.INTERACTIVE_TEXT_ACTIVE,
                                                className: rg.j0,
                                            }),
                                    ],
                                })
                              : null,
                  }),
                  (0, s.jsxs)("div", {
                      className: rg.tZ,
                      children: [
                          (0, s.jsx)(ts.D, { variant: "heading-sm/semibold", children: g.name }),
                          (0, s.jsx)(y.E, {
                              variant: "body-sm/normal",
                              children: r ? V.intl.string(V.t["6cfuDj"]) : V.intl.string(V.t.QQsaCc),
                          }),
                      ],
                  }),
              ],
          }));
}
var rI = n(820287);
function ry(e) {
    let {
            onStepChange: t,
            selectedPlanId: n,
            paymentSources: l,
            onBackClick: i,
            showBackButton: r,
            planOptions: a,
            shouldRenderUpdatedPaymentModal: o = !1,
            isTrial: u,
            isNextDisabled: d = !1,
            useFullWidthActions: p = !1,
        } = e,
        { paymentSources: h } = (0, b.j)(),
        f = (0, S.A)(),
        { isGift: C } = (0, nq.Pv)();
    l = l ?? h;
    let {
            variant: g,
            text: E,
            onClick: y,
            disabled: A,
        } = (function (e) {
            let {
                    onStepChange: t,
                    selectedPlanId: n,
                    isGift: l,
                    paymentSources: i,
                    shouldRenderUpdatedPaymentModal: r,
                    isTrial: a,
                    isNextDisabled: s = !1,
                } = e,
                o = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription()),
                u = (0, eo.s2)(),
                d = (0, I.t4)((e) => e.getShouldShowSelectFreeSkuStep()),
                { hasEntitlements: m } = (0, ra.X)(n, l),
                p = (null != o && null != o.paymentSourceId) || Object.keys(i).length > 0 || (m && !a);
            var h = r ? V.intl.string(V.t.PDTjLN) : V.intl.string(V.t.XqMe3N),
                f = c.pn.ADD_PAYMENT_STEPS;
            return (
                p && (f = c.pn.REVIEW),
                d && u !== c.pn.SELECT_FREE_SKU && (f = c.pn.SELECT_FREE_SKU),
                { variant: "primary", text: h, onClick: () => t(f), disabled: s }
            );
        })({
            onStepChange: t,
            selectedPlanId: (n = n ?? f?.id),
            isGift: C,
            paymentSources: l,
            shouldRenderUpdatedPaymentModal: o,
            isTrial: u,
            isNextDisabled: d,
        }),
        v = m.useMemo(() => {
            let e =
                null != n && a.includes(n)
                    ? { variant: g, text: E, onClick: y, disabled: A }
                    : { variant: "primary", text: V.intl.string(V.t.XqMe3N), disabled: !0 };
            return p && r && null != i
                ? [{ variant: "secondary", text: V.intl.string(V.t["13/7kX"]), onClick: i }, e]
                : [e];
        }, [g, E, y, A, n, a, p, r, i]);
    return (0, s.jsx)(it.H, {
        leading: !p && r && null != i ? (0, s.jsx)(rI.A, { onClick: i }) : void 0,
        actions: v,
        actionsFullWidth: p,
    });
}
var rA = n(144281);
function rv(e) {
    let { handleStepChange: t } = e,
        n = (0, I.t4)((e) => e.selectedSkuId),
        l = (0, S.A)(),
        i = (0, eo.s2)(),
        {
            selectedGiftingPromotionRewards: r,
            setSelectedGiftingPromotionRewards: a,
            claimableRewards: o,
        } = (0, nq.Pv)(),
        u = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
        d = (0, G.yK)([iU.A], () => iU.A.getGiftPromotionRewardSkuIds()),
        p = (function (e, t) {
            if (null != e && 0 !== e.length) return null != t && e.includes(t) ? t : e[0];
        })(o, r[0]),
        [h, f] = m.useState(p),
        [C, g] = m.useState(!1);
    m.useEffect(() => {
        C || null != r[0] || null == p || (a([p]), f(p));
    }, [p, C, r, a]);
    let y = { selectedPlan: l, selectedSkuId: n, step: i };
    if (null == l) throw new E.v({ message: "Expected plan to be selected", extraSentryInformation: y });
    if (null == n) throw new E.v({ message: "Expected selectedSkuId", extraSentryInformation: y });
    if (null == i) throw new E.v({ message: "Step should be set", extraSentryInformation: y });
    let A = m.useMemo(() => null != h && (o ?? []).includes(h), [h, o]),
        v = m.useMemo(() => 0 === d.length || null == h || !A, [d, h, A]);
    function P(e) {
        (a([e]), f(e), g(!0));
    }
    m.useEffect(() => {
        if (0 === d.length) {
            (f(void 0), a([]));
            return;
        }
        (null != h && A && d.includes(h)) || null == h || (f(void 0), a([]));
    }, [d, A, h, a]);
    let x = d.map((e) =>
            (0, s.jsx)(
                rS,
                { skuId: e, claimed: null != o && !o.includes(e), user: u, onSelect: P, isSelected: e === h },
                e,
            ),
        ),
        _ = (0, s.jsx)(eV.UX, {
            children: (0, s.jsx)(ry, {
                onStepChange: t,
                onBackClick: () => t(c.pn.PLAN_SELECT),
                shouldRenderUpdatedPaymentModal: !0,
                showBackButton: !0,
                planOptions: [l.id],
                selectedPlanId: l.id,
                isNextDisabled: v,
            }),
        });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(nf.rQ, {
                titleTextVariant: "heading-lg/semibold",
                title: V.intl.string(V.t.OEtqpm),
                subtitle: V.intl.string(V.t.h2nMp0),
            }),
            (0, s.jsx)(ey.c, { children: (0, s.jsx)("div", { className: rA.Dq, children: x }) }),
            _,
        ],
    });
}
function rP(e) {
    let { handleStepChange: t } = e,
        n = (0, I.t4)((e) => e.selectedSkuId),
        l = (0, I.t4)((e) => e.quantity),
        i = (0, S.A)(),
        r = (0, eo.s2)(),
        {
            setSelectedGiftingPromotionRewards: a,
            selectedGiftingPromotionRewards: o,
            claimableRewards: u,
        } = (0, nq.Pv)(),
        d = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
        p = (0, G.yK)([iU.A], () => iU.A.getGiftPromotionRewardSkuIds()),
        h = Math.min(l, u?.length ?? 0);
    m.useEffect(() => {
        null == u || (h > 0 && h === u.length ? a(u) : o.length > h && a([]));
    }, [u, h, a, o.length]);
    let f = { selectedPlan: i, selectedSkuId: n, step: r };
    if (null == i) throw new E.v({ message: "Expected plan to be selected", extraSentryInformation: f });
    if (null == n) throw new E.v({ message: "Expected selectedSkuId", extraSentryInformation: f });
    if (null == r) throw new E.v({ message: "Step should be set", extraSentryInformation: f });
    let C = m.useMemo(() => h > 0 && o.length === h && o.every((e) => (u ?? []).includes(e)), [o, u, h]),
        g = m.useMemo(() => 0 === p.length || !C, [p, C]);
    function y(e) {
        1 === h ? a([e]) : o.includes(e) ? a(o.filter((t) => t !== e)) : o.length >= h || a([...o, e]);
    }
    m.useEffect(() => {
        if (0 === p.length) return void a([]);
        let e = o.filter((e) => p.includes(e) && (u ?? []).includes(e));
        e.length !== o.length && a(e);
    }, [p, u, o, a]);
    let A = null != u && h > 0 && o.length >= h,
        v = p.map((e) => {
            let t = o.includes(e);
            return (0, s.jsx)(
                rS,
                {
                    skuId: e,
                    claimed: null != u && !u.includes(e),
                    user: d,
                    onSelect: y,
                    isSelected: t,
                    disabled: !t && A && h > 1,
                },
                e,
            );
        }),
        P = (0, s.jsx)(eV.UX, {
            children: (0, s.jsx)(ry, {
                onStepChange: t,
                onBackClick: () => t(c.pn.PLAN_SELECT),
                shouldRenderUpdatedPaymentModal: !0,
                showBackButton: !0,
                planOptions: [i.id],
                selectedPlanId: i.id,
                isNextDisabled: g,
            }),
        });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(nf.rQ, {
                titleTextVariant: "heading-lg/semibold",
                title: V.intl.string(V.t.B2MCEq),
                subtitle: V.intl.formatToPlainString(V.t.UGXnmY, { rewardCount: o.length, maxRewardCount: h }),
            }),
            (0, s.jsx)(ey.c, { children: (0, s.jsx)("div", { className: rA.Dq, children: v }) }),
            P,
        ],
    });
}
function rx(e) {
    let { enabled: t } = l7.A.useConfig({ location: "PremiumPaymentFreeSKUSelectStep" });
    return t ? (0, s.jsx)(rP, { ...e }) : (0, s.jsx)(rv, { ...e });
}
var r_ = n(428644),
    rT = n(396533),
    rb = n(764724),
    rN = n(143133),
    rj = n(298305),
    rR = n(67640),
    rO = n(799636);
function rM(e) {
    let { className: t } = e,
        { enabled: n } = iG.J.useConfig({ location: "PremiumGiftPromotionPlanSelectBanner" }),
        l = (0, G.bG)([iU.A], () => {
            let e = iU.A.getMarketingComponentBySurface(tT.oW.GIFT_CUSTOMIZATION_BANNER);
            return null == e ? null : e.surface;
        }),
        { claimableRewards: i } = (0, nq.Pv)(),
        r = Math.min(
            (0, I.t4)((e) => e.quantity),
            i?.length ?? 0,
        ),
        a = (0, tR.T)(l?.asset),
        o = (0, tR.T)(l?.backgroundAsset),
        u = (0, G.bG)([iU.A], () => iU.A.getGiftPromotion()),
        c = (0, iD.dA)(u?.endDate, n),
        d = (0, l6.gc)(o);
    return (null != d && ((d.backgroundSize = "cover, auto"), (d.backgroundPosition = "right center, 0% 0%")),
    null == l || null == i || 0 === i.length)
        ? null
        : (0, s.jsx)(rL, {
              className: t,
              graphic: (0, s.jsx)(rj.A, {
                  claimableRewards: i,
                  maxRewardImageSrc: a ?? "",
                  size: lh._3.SIZE_40,
                  imageScaling: 1.25,
              }),
              header: V.intl.formatToPlainString(rR.default.sUvNeI, { count: r }),
              body: i.length > 0 ? V.intl.formatToPlainString(V.t["2h5M+X"], { availableCount: i.length }) : void 0,
              countdown: c,
          });
}
function rL(e) {
    let { className: t, graphic: n, header: l, body: i, countdown: r } = e;
    return (0, s.jsxs)("div", {
        className: te()(rO.KE, t),
        children: [
            (0, s.jsxs)("div", {
                className: rO.SV,
                children: [
                    n,
                    (0, s.jsxs)("div", {
                        className: rO.ST,
                        children: [
                            (0, s.jsx)(y.E, { variant: "body-md/medium", color: "text-default", children: l }),
                            null != i &&
                                (0, s.jsx)(y.E, { variant: "body-md/normal", color: "text-subtle", children: i }),
                        ],
                    }),
                ],
            }),
            null != r &&
                (0, s.jsxs)("div", {
                    className: rO.gO,
                    children: [
                        (0, s.jsx)(tN.ClockIcon, { size: "xs", color: "currentColor" }),
                        (0, s.jsx)(y.E, { variant: "body-md/medium", color: "text-default", children: r }),
                    ],
                }),
        ],
    });
}
var rk = n(97808),
    rw = n(854627),
    rD = n(236834);
let rU = (e) => {
        let { className: t, width: n = 83, height: l = 45 } = e;
        return (0, s.jsxs)("svg", {
            width: n,
            height: l,
            viewBox: "0 0 83 45",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t,
            children: [
                (0, s.jsxs)("g", {
                    opacity: "0.6",
                    children: [
                        (0, s.jsx)("path", {
                            opacity: "0.3",
                            d: "M13.3691 45.2126H0V42.6549C0 38.5773 2.662 35.2411 5.91554 35.2411H7.09865C7.74936 35.2411 8.28176 34.5739 8.28176 33.7584V24.6765C8.28176 18.5231 12.2452 13.5559 17.1551 13.5559H32.8017C34.3102 13.5559 35.5228 12.0361 35.5228 10.1456V9.99731C35.5228 5.88268 38.1848 2.58356 41.4384 2.58356C46.23 2.58356 52.9145 2.58356 57.7061 2.58356C60.9597 2.58356 63.6217 5.91974 63.6217 9.99731V24.8248H76.3105C85.3022 24.8248 92.5783 33.9437 92.5783 45.2126H13.3691Z",
                            fill: "url(#paint0_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M77.3871 32.1522C61.2134 44.5441 47.5062 29.1694 27.3108 43.0819L25.5314 36.8238C26.3415 36.122 27.0215 35.0254 27.4916 33.6875C27.6861 33.1253 27.8361 32.5484 27.9401 31.9621C28.0988 31.1113 28.1787 30.2473 28.1788 29.3814C28.1788 25.7479 26.8406 22.6627 24.9817 21.5296C24.6547 21.3277 24.2946 21.1865 23.9184 21.1128C23.747 21.0777 23.5725 21.0606 23.3976 21.0617C22.6453 21.0617 21.9292 21.3687 21.2927 21.9097L19.5205 15.6663C39.716 1.74644 53.4231 17.1284 69.5968 4.73657L71.3618 10.9508C70.6674 11.543 70.0742 12.4276 69.6258 13.5023C69.4146 13.9945 69.2429 14.503 69.1122 15.0229C68.8364 16.1296 68.6979 17.2666 68.6999 18.4078C68.6999 22.3338 70.2695 25.6309 72.3744 26.5009C72.6949 26.6309 73.0349 26.705 73.3799 26.7203H73.4811C74.2406 26.7203 74.964 26.4132 75.6005 25.8649L77.3871 32.1522Z",
                            fill: "url(#paint1_linear_1558_55666)",
                        }),
                        (0, s.jsxs)("g", {
                            clipPath: "url(#clip0_1558_55666)",
                            children: [
                                (0, s.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "url(#paint2_linear_1558_55666)",
                                }),
                                (0, s.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "white",
                                }),
                                (0, s.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "url(#paint3_linear_1558_55666)",
                                }),
                                (0, s.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "white",
                                }),
                                (0, s.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "url(#paint4_linear_1558_55666)",
                                }),
                                (0, s.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "white",
                                }),
                            ],
                        }),
                        (0, s.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "url(#paint5_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "white",
                        }),
                        (0, s.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "url(#paint6_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "white",
                        }),
                        (0, s.jsx)("path", {
                            d: "M75.2327 4.05689L73.4501 4.68353C73.3584 4.71488 73.2788 4.77401 73.2224 4.85265C73.166 4.9313 73.1357 5.02553 73.1357 5.12218C73.1357 5.21883 73.166 5.31307 73.2224 5.39171C73.2788 5.47036 73.3584 5.52949 73.4501 5.56083L75.2327 6.18748C75.299 6.21027 75.3592 6.24778 75.4087 6.29718C75.4583 6.34658 75.4959 6.40657 75.5188 6.4726L76.1476 8.24914C76.179 8.34056 76.2384 8.41991 76.3173 8.47609C76.3962 8.53226 76.4907 8.56246 76.5877 8.56246C76.6847 8.56246 76.7793 8.53226 76.8582 8.47609C76.9371 8.41991 76.9964 8.34056 77.0279 8.24914L77.6566 6.4726C77.6799 6.40679 77.7177 6.34701 77.7672 6.29767C77.8167 6.24833 77.8767 6.21067 77.9427 6.18748L79.7285 5.56083C79.8202 5.52949 79.8998 5.47036 79.9562 5.39171C80.0125 5.31307 80.0428 5.21883 80.0428 5.12218C80.0428 5.02553 80.0125 4.9313 79.9562 4.85265C79.8998 4.77401 79.8202 4.71488 79.7285 4.68353L77.9427 4.05689C77.877 4.03311 77.8173 3.99525 77.7679 3.94599C77.7185 3.89673 77.6805 3.83725 77.6566 3.77176L77.0279 1.99209C76.9964 1.90067 76.9371 1.82132 76.8582 1.76515C76.7793 1.70897 76.6847 1.67877 76.5877 1.67877C76.4907 1.67877 76.3962 1.70897 76.3173 1.76515C76.2384 1.82132 76.179 1.90067 76.1476 1.99209L75.5188 3.77176C75.4955 3.83758 75.4577 3.89735 75.4082 3.9467C75.3587 3.99604 75.2987 4.03369 75.2327 4.05689Z",
                            fill: "url(#paint7_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M73.9497 0.749596L73.7229 0.112508C73.7119 0.0797504 73.6909 0.0512546 73.6628 0.0310608C73.6348 0.010867 73.601 0 73.5663 0C73.5317 0 73.4979 0.010867 73.4699 0.0310608C73.4418 0.0512546 73.4208 0.0797504 73.4098 0.112508L73.1999 0.749596C73.1917 0.772911 73.1783 0.794088 73.1608 0.811554C73.1433 0.82902 73.122 0.842326 73.0986 0.850484L72.45 1.0616C72.4178 1.07291 72.3899 1.0939 72.3702 1.12167C72.3504 1.14945 72.3398 1.18264 72.3398 1.21667C72.3398 1.2507 72.3504 1.28389 72.3702 1.31167C72.3899 1.33944 72.4178 1.36043 72.45 1.37174L73.0818 1.5922C73.1051 1.60035 73.1264 1.61366 73.1439 1.63113C73.1614 1.64859 73.1748 1.66977 73.183 1.69308L73.4023 2.32083C73.4133 2.35359 73.4343 2.38208 73.4624 2.40228C73.4904 2.42247 73.5242 2.43334 73.5589 2.43334C73.5935 2.43334 73.6273 2.42247 73.6553 2.40228C73.6834 2.38208 73.7044 2.35359 73.7154 2.32083L73.9497 1.69308C73.9579 1.66977 73.9713 1.64859 73.9888 1.63113C74.0063 1.61366 74.0276 1.60035 74.0509 1.5922L74.6827 1.37174C74.7149 1.36043 74.7428 1.33944 74.7625 1.31167C74.7823 1.28389 74.7929 1.2507 74.7929 1.21667C74.7929 1.18264 74.7823 1.14945 74.7625 1.12167C74.7428 1.0939 74.7149 1.07291 74.6827 1.0616L74.0434 0.841142C74.0224 0.833086 74.0032 0.820804 73.9871 0.805058C73.9709 0.789311 73.9582 0.770434 73.9497 0.749596Z",
                            fill: "url(#paint8_linear_1558_55666)",
                            fillOpacity: "0.9",
                        }),
                        (0, s.jsx)("path", {
                            d: "M16.0485 33.5518L15.6681 32.4834C15.6497 32.4285 15.6145 32.3807 15.5674 32.3468C15.5203 32.313 15.4636 32.2947 15.4055 32.2947C15.3475 32.2947 15.2908 32.313 15.2437 32.3468C15.1966 32.3807 15.1614 32.4285 15.143 32.4834L14.7909 33.5518C14.7772 33.5909 14.7548 33.6265 14.7254 33.6558C14.696 33.685 14.6604 33.7074 14.6211 33.721L13.5334 34.0751C13.4794 34.0941 13.4326 34.1293 13.3995 34.1758C13.3664 34.2224 13.3486 34.2781 13.3486 34.3352C13.3486 34.3922 13.3664 34.4479 13.3995 34.4945C13.4326 34.541 13.4794 34.5762 13.5334 34.5952L14.5929 34.9649C14.6321 34.9786 14.6677 35.0009 14.6971 35.0302C14.7265 35.0595 14.7489 35.095 14.7626 35.1341L15.1305 36.1869C15.1488 36.2418 15.184 36.2896 15.2311 36.3235C15.2783 36.3573 15.3349 36.3756 15.393 36.3756C15.4511 36.3756 15.5077 36.3573 15.5548 36.3235C15.6019 36.2896 15.6371 36.2418 15.6555 36.1869L16.0485 35.1341C16.0622 35.095 16.0846 35.0595 16.114 35.0302C16.1434 35.0009 16.179 34.9786 16.2182 34.9649L17.2777 34.5952C17.3317 34.5762 17.3785 34.541 17.4116 34.4945C17.4447 34.4479 17.4625 34.3922 17.4625 34.3352C17.4625 34.2781 17.4447 34.2224 17.4116 34.1758C17.3785 34.1293 17.3317 34.0941 17.2777 34.0751L16.2057 33.7054C16.1703 33.6919 16.1381 33.6713 16.1111 33.6449C16.084 33.6185 16.0627 33.5868 16.0485 33.5518Z",
                            fill: "url(#paint9_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M77.193 39.5802L76.8126 38.5118C76.7942 38.4569 76.759 38.4091 76.7119 38.3752C76.6648 38.3413 76.6082 38.3231 76.5501 38.3231C76.492 38.3231 76.4354 38.3413 76.3882 38.3752C76.3411 38.4091 76.3059 38.4569 76.2876 38.5118L75.9354 39.5802C75.9217 39.6193 75.8993 39.6548 75.8699 39.6841C75.8405 39.7134 75.8049 39.7357 75.7657 39.7494L74.6779 40.1035C74.6239 40.1224 74.5771 40.1576 74.544 40.2042C74.5109 40.2508 74.4932 40.3065 74.4932 40.3635C74.4932 40.4206 74.5109 40.4763 74.544 40.5229C74.5771 40.5694 74.6239 40.6046 74.6779 40.6236L75.7374 40.9933C75.7766 41.007 75.8123 41.0293 75.8416 41.0586C75.871 41.0879 75.8934 41.1234 75.9072 41.1625L76.275 42.2153C76.2933 42.2702 76.3286 42.318 76.3757 42.3519C76.4228 42.3857 76.4794 42.404 76.5375 42.404C76.5956 42.404 76.6522 42.3857 76.6993 42.3519C76.7464 42.318 76.7817 42.2702 76.8 42.2153L77.193 41.1625C77.2067 41.1234 77.2291 41.0879 77.2585 41.0586C77.2879 41.0293 77.3235 41.007 77.3628 40.9933L78.4223 40.6236C78.4763 40.6046 78.523 40.5694 78.5561 40.5229C78.5892 40.4763 78.607 40.4206 78.607 40.3635C78.607 40.3065 78.5892 40.2508 78.5561 40.2042C78.523 40.1576 78.4763 40.1224 78.4223 40.1035L77.3502 39.7338C77.3148 39.7202 77.2827 39.6997 77.2556 39.6732C77.2286 39.6468 77.2073 39.6152 77.193 39.5802Z",
                            fill: "url(#paint10_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M19.0894 35.4102L18.8625 34.7731C18.8516 34.7403 18.8306 34.7118 18.8025 34.6916C18.7744 34.6715 18.7406 34.6606 18.706 34.6606C18.6714 34.6606 18.6376 34.6715 18.6095 34.6916C18.5814 34.7118 18.5604 34.7403 18.5495 34.7731L18.3395 35.4102C18.3313 35.4335 18.318 35.4547 18.3004 35.4721C18.2829 35.4896 18.2617 35.5029 18.2383 35.5111L17.5896 35.7222C17.5574 35.7335 17.5295 35.7545 17.5098 35.7823C17.4901 35.81 17.4795 35.8432 17.4795 35.8773C17.4795 35.9113 17.4901 35.9445 17.5098 35.9722C17.5295 36 17.5574 36.021 17.5896 36.0323L18.2214 36.2528C18.2448 36.2609 18.266 36.2742 18.2836 36.2917C18.3011 36.3092 18.3144 36.3304 18.3226 36.3537L18.542 36.9814C18.5529 37.0142 18.5739 37.0427 18.602 37.0629C18.6301 37.0831 18.6639 37.0939 18.6985 37.0939C18.7331 37.0939 18.7669 37.0831 18.795 37.0629C18.8231 37.0427 18.8441 37.0142 18.855 36.9814L19.0894 36.3537C19.0975 36.3304 19.1109 36.3092 19.1284 36.2917C19.1459 36.2742 19.1672 36.2609 19.1906 36.2528L19.8223 36.0323C19.8546 36.021 19.8824 36 19.9022 35.9722C19.9219 35.9445 19.9325 35.9113 19.9325 35.8773C19.9325 35.8432 19.9219 35.81 19.9022 35.7823C19.8824 35.7545 19.8546 35.7335 19.8223 35.7222L19.1831 35.5017C19.162 35.4937 19.1428 35.4814 19.1267 35.4656C19.1106 35.4499 19.0979 35.431 19.0894 35.4102Z",
                            fill: "url(#paint11_linear_1558_55666)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M80.2349 41.4386L80.008 40.8015C79.9971 40.7687 79.9761 40.7402 79.948 40.72C79.9199 40.6998 79.8861 40.689 79.8515 40.689C79.8169 40.689 79.7831 40.6998 79.755 40.72C79.7269 40.7402 79.7059 40.7687 79.695 40.8015L79.485 41.4386C79.4768 41.4619 79.4635 41.4831 79.4459 41.5005C79.4284 41.518 79.4072 41.5313 79.3838 41.5394L78.7352 41.7506C78.7029 41.7619 78.6751 41.7829 78.6553 41.8106C78.6356 41.8384 78.625 41.8716 78.625 41.9056C78.625 41.9397 78.6356 41.9729 78.6553 42.0006C78.6751 42.0284 78.7029 42.0494 78.7352 42.0607L79.3669 42.2812C79.3903 42.2893 79.4116 42.3026 79.4291 42.3201C79.4466 42.3376 79.46 42.3587 79.4681 42.382L79.6875 43.0098C79.6984 43.0426 79.7194 43.071 79.7475 43.0912C79.7756 43.1114 79.8094 43.1223 79.844 43.1223C79.8786 43.1223 79.9124 43.1114 79.9405 43.0912C79.9686 43.071 79.9896 43.0426 80.0005 43.0098L80.2349 42.382C80.2431 42.3587 80.2564 42.3376 80.2739 42.3201C80.2915 42.3026 80.3127 42.2893 80.3361 42.2812L80.9679 42.0607C81.0001 42.0494 81.028 42.0284 81.0477 42.0006C81.0674 41.9729 81.078 41.9397 81.078 41.9056C81.078 41.8716 81.0674 41.8384 81.0477 41.8106C81.028 41.7829 81.0001 41.7619 80.9679 41.7506L80.3286 41.5301C80.3075 41.5221 80.2883 41.5098 80.2722 41.494C80.2561 41.4783 80.2434 41.4594 80.2349 41.4386Z",
                            fill: "url(#paint12_linear_1558_55666)",
                        }),
                    ],
                }),
                (0, s.jsxs)("defs", {
                    children: [
                        (0, s.jsxs)("linearGradient", {
                            id: "paint0_linear_1558_55666",
                            x1: "0",
                            y1: "23.8981",
                            x2: "92.5783",
                            y2: "23.8981",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint1_linear_1558_55666",
                            x1: "19.5205",
                            y1: "23.9092",
                            x2: "77.3871",
                            y2: "23.9092",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint2_linear_1558_55666",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint3_linear_1558_55666",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint4_linear_1558_55666",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint5_linear_1558_55666",
                            x1: "22.6953",
                            y1: "23.8106",
                            x2: "74.5438",
                            y2: "23.8106",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint6_linear_1558_55666",
                            x1: "33.8516",
                            y1: "23.5132",
                            x2: "64.6392",
                            y2: "23.5132",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint7_linear_1558_55666",
                            x1: "73.1357",
                            y1: "5.12062",
                            x2: "80.0428",
                            y2: "5.12062",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint8_linear_1558_55666",
                            x1: "72.3398",
                            y1: "1.21667",
                            x2: "74.7929",
                            y2: "1.21667",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint9_linear_1558_55666",
                            x1: "13.3486",
                            y1: "34.3352",
                            x2: "17.4625",
                            y2: "34.3352",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint10_linear_1558_55666",
                            x1: "74.4932",
                            y1: "40.3635",
                            x2: "78.607",
                            y2: "40.3635",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint11_linear_1558_55666",
                            x1: "17.4795",
                            y1: "35.8773",
                            x2: "19.9325",
                            y2: "35.8773",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint12_linear_1558_55666",
                            x1: "78.625",
                            y1: "41.9056",
                            x2: "81.078",
                            y2: "41.9056",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsx)("clipPath", {
                            id: "clip0_1558_55666",
                            children: (0, s.jsx)("rect", {
                                width: "16.3534",
                                height: "16.3534",
                                fill: "white",
                                transform: "translate(39.6143 14.9869)",
                            }),
                        }),
                    ],
                }),
            ],
        });
    },
    rG = (e) => {
        let { className: t, width: n = 83, height: l = 45 } = e;
        return (0, s.jsxs)("svg", {
            width: n,
            height: l,
            viewBox: "0 0 83 45",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t,
            children: [
                (0, s.jsxs)("g", {
                    opacity: "0.4",
                    children: [
                        (0, s.jsx)("path", {
                            opacity: "0.3",
                            d: "M13.3691 45.2126H0V42.6549C0 38.5773 2.662 35.2411 5.91554 35.2411H7.09865C7.74936 35.2411 8.28176 34.5739 8.28176 33.7584V24.6765C8.28176 18.5231 12.2452 13.5559 17.1551 13.5559H32.8017C34.3102 13.5559 35.5228 12.0361 35.5228 10.1456V9.99731C35.5228 5.88268 38.1848 2.58356 41.4384 2.58356C46.23 2.58356 52.9145 2.58356 57.7061 2.58356C60.9597 2.58356 63.6217 5.91974 63.6217 9.99731V24.8248H76.3105C85.3022 24.8248 92.5783 33.9437 92.5783 45.2126H13.3691Z",
                            fill: "url(#paint0_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M77.3871 32.1522C61.2134 44.5441 47.5062 29.1694 27.3108 43.0819L25.5314 36.8238C26.3415 36.122 27.0215 35.0254 27.4916 33.6875C27.6861 33.1253 27.8361 32.5484 27.9401 31.9621C28.0988 31.1113 28.1787 30.2473 28.1788 29.3814C28.1788 25.7479 26.8406 22.6627 24.9817 21.5296C24.6547 21.3277 24.2946 21.1865 23.9184 21.1128C23.747 21.0777 23.5725 21.0606 23.3976 21.0617C22.6453 21.0617 21.9292 21.3687 21.2927 21.9097L19.5205 15.6663C39.716 1.74644 53.4231 17.1284 69.5968 4.73657L71.3618 10.9508C70.6674 11.543 70.0742 12.4276 69.6258 13.5023C69.4146 13.9945 69.2429 14.503 69.1122 15.0229C68.8364 16.1296 68.6979 17.2666 68.6999 18.4078C68.6999 22.3338 70.2695 25.6309 72.3744 26.5009C72.6949 26.6309 73.0349 26.705 73.3799 26.7203H73.4811C74.2406 26.7203 74.964 26.4132 75.6005 25.8649L77.3871 32.1522Z",
                            fill: "url(#paint1_linear_1521_51082)",
                        }),
                        (0, s.jsxs)("g", {
                            clipPath: "url(#clip0_1521_51082)",
                            children: [
                                (0, s.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "url(#paint2_linear_1521_51082)",
                                }),
                                (0, s.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "white",
                                }),
                                (0, s.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "url(#paint3_linear_1521_51082)",
                                }),
                                (0, s.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "white",
                                }),
                                (0, s.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "url(#paint4_linear_1521_51082)",
                                }),
                                (0, s.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "white",
                                }),
                            ],
                        }),
                        (0, s.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "url(#paint5_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "white",
                        }),
                        (0, s.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "url(#paint6_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "white",
                        }),
                        (0, s.jsx)("path", {
                            d: "M75.2327 4.05689L73.4501 4.68353C73.3584 4.71488 73.2788 4.77401 73.2224 4.85265C73.166 4.9313 73.1357 5.02553 73.1357 5.12218C73.1357 5.21883 73.166 5.31307 73.2224 5.39171C73.2788 5.47036 73.3584 5.52949 73.4501 5.56083L75.2327 6.18748C75.299 6.21027 75.3592 6.24778 75.4087 6.29718C75.4583 6.34658 75.4959 6.40657 75.5188 6.4726L76.1476 8.24914C76.179 8.34056 76.2384 8.41991 76.3173 8.47609C76.3962 8.53226 76.4907 8.56246 76.5877 8.56246C76.6847 8.56246 76.7793 8.53226 76.8582 8.47609C76.9371 8.41991 76.9964 8.34056 77.0279 8.24914L77.6566 6.4726C77.6799 6.40679 77.7177 6.34701 77.7672 6.29767C77.8167 6.24833 77.8767 6.21067 77.9427 6.18748L79.7285 5.56083C79.8202 5.52949 79.8998 5.47036 79.9562 5.39171C80.0125 5.31307 80.0428 5.21883 80.0428 5.12218C80.0428 5.02553 80.0125 4.9313 79.9562 4.85265C79.8998 4.77401 79.8202 4.71488 79.7285 4.68353L77.9427 4.05689C77.877 4.03311 77.8173 3.99525 77.7679 3.94599C77.7185 3.89673 77.6805 3.83725 77.6566 3.77176L77.0279 1.99209C76.9964 1.90067 76.9371 1.82132 76.8582 1.76515C76.7793 1.70897 76.6847 1.67877 76.5877 1.67877C76.4907 1.67877 76.3962 1.70897 76.3173 1.76515C76.2384 1.82132 76.179 1.90067 76.1476 1.99209L75.5188 3.77176C75.4955 3.83758 75.4577 3.89735 75.4082 3.9467C75.3587 3.99604 75.2987 4.03369 75.2327 4.05689Z",
                            fill: "url(#paint7_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M73.9497 0.749596L73.7229 0.112508C73.7119 0.0797504 73.6909 0.0512546 73.6628 0.0310608C73.6348 0.010867 73.601 0 73.5663 0C73.5317 0 73.4979 0.010867 73.4699 0.0310608C73.4418 0.0512546 73.4208 0.0797504 73.4098 0.112508L73.1999 0.749596C73.1917 0.772911 73.1783 0.794088 73.1608 0.811554C73.1433 0.82902 73.122 0.842326 73.0986 0.850484L72.45 1.0616C72.4178 1.07291 72.3899 1.0939 72.3702 1.12167C72.3504 1.14945 72.3398 1.18264 72.3398 1.21667C72.3398 1.2507 72.3504 1.28389 72.3702 1.31167C72.3899 1.33944 72.4178 1.36043 72.45 1.37174L73.0818 1.5922C73.1051 1.60035 73.1264 1.61366 73.1439 1.63113C73.1614 1.64859 73.1748 1.66977 73.183 1.69308L73.4023 2.32083C73.4133 2.35359 73.4343 2.38208 73.4624 2.40228C73.4904 2.42247 73.5242 2.43334 73.5589 2.43334C73.5935 2.43334 73.6273 2.42247 73.6553 2.40228C73.6834 2.38208 73.7044 2.35359 73.7154 2.32083L73.9497 1.69308C73.9579 1.66977 73.9713 1.64859 73.9888 1.63113C74.0063 1.61366 74.0276 1.60035 74.0509 1.5922L74.6827 1.37174C74.7149 1.36043 74.7428 1.33944 74.7625 1.31167C74.7823 1.28389 74.7929 1.2507 74.7929 1.21667C74.7929 1.18264 74.7823 1.14945 74.7625 1.12167C74.7428 1.0939 74.7149 1.07291 74.6827 1.0616L74.0434 0.841142C74.0224 0.833086 74.0032 0.820804 73.9871 0.805058C73.9709 0.789311 73.9582 0.770434 73.9497 0.749596Z",
                            fill: "url(#paint8_linear_1521_51082)",
                            fillOpacity: "0.9",
                        }),
                        (0, s.jsx)("path", {
                            d: "M16.0485 33.5518L15.6681 32.4834C15.6497 32.4285 15.6145 32.3807 15.5674 32.3468C15.5203 32.313 15.4636 32.2947 15.4055 32.2947C15.3475 32.2947 15.2908 32.313 15.2437 32.3468C15.1966 32.3807 15.1614 32.4285 15.143 32.4834L14.7909 33.5518C14.7772 33.5909 14.7548 33.6265 14.7254 33.6558C14.696 33.685 14.6604 33.7074 14.6211 33.721L13.5334 34.0751C13.4794 34.0941 13.4326 34.1293 13.3995 34.1758C13.3664 34.2224 13.3486 34.2781 13.3486 34.3352C13.3486 34.3922 13.3664 34.4479 13.3995 34.4945C13.4326 34.541 13.4794 34.5762 13.5334 34.5952L14.5929 34.9649C14.6321 34.9786 14.6677 35.0009 14.6971 35.0302C14.7265 35.0595 14.7489 35.095 14.7626 35.1341L15.1305 36.1869C15.1488 36.2418 15.184 36.2896 15.2311 36.3235C15.2783 36.3573 15.3349 36.3756 15.393 36.3756C15.4511 36.3756 15.5077 36.3573 15.5548 36.3235C15.6019 36.2896 15.6371 36.2418 15.6555 36.1869L16.0485 35.1341C16.0622 35.095 16.0846 35.0595 16.114 35.0302C16.1434 35.0009 16.179 34.9786 16.2182 34.9649L17.2777 34.5952C17.3317 34.5762 17.3785 34.541 17.4116 34.4945C17.4447 34.4479 17.4625 34.3922 17.4625 34.3352C17.4625 34.2781 17.4447 34.2224 17.4116 34.1758C17.3785 34.1293 17.3317 34.0941 17.2777 34.0751L16.2057 33.7054C16.1703 33.6919 16.1381 33.6713 16.1111 33.6449C16.084 33.6185 16.0627 33.5868 16.0485 33.5518Z",
                            fill: "url(#paint9_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M77.193 39.5802L76.8126 38.5118C76.7942 38.4569 76.759 38.4091 76.7119 38.3752C76.6648 38.3413 76.6082 38.3231 76.5501 38.3231C76.492 38.3231 76.4354 38.3413 76.3882 38.3752C76.3411 38.4091 76.3059 38.4569 76.2876 38.5118L75.9354 39.5802C75.9217 39.6193 75.8993 39.6548 75.8699 39.6841C75.8405 39.7134 75.8049 39.7357 75.7657 39.7494L74.6779 40.1035C74.6239 40.1224 74.5771 40.1576 74.544 40.2042C74.5109 40.2508 74.4932 40.3065 74.4932 40.3635C74.4932 40.4206 74.5109 40.4763 74.544 40.5229C74.5771 40.5694 74.6239 40.6046 74.6779 40.6236L75.7374 40.9933C75.7766 41.007 75.8123 41.0293 75.8416 41.0586C75.871 41.0879 75.8934 41.1234 75.9072 41.1625L76.275 42.2153C76.2933 42.2702 76.3286 42.318 76.3757 42.3519C76.4228 42.3857 76.4794 42.404 76.5375 42.404C76.5956 42.404 76.6522 42.3857 76.6993 42.3519C76.7464 42.318 76.7817 42.2702 76.8 42.2153L77.193 41.1625C77.2067 41.1234 77.2291 41.0879 77.2585 41.0586C77.2879 41.0293 77.3235 41.007 77.3628 40.9933L78.4223 40.6236C78.4763 40.6046 78.523 40.5694 78.5561 40.5229C78.5892 40.4763 78.607 40.4206 78.607 40.3635C78.607 40.3065 78.5892 40.2508 78.5561 40.2042C78.523 40.1576 78.4763 40.1224 78.4223 40.1035L77.3502 39.7338C77.3148 39.7202 77.2827 39.6997 77.2556 39.6732C77.2286 39.6468 77.2073 39.6152 77.193 39.5802Z",
                            fill: "url(#paint10_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M19.0894 35.4102L18.8625 34.7731C18.8516 34.7403 18.8306 34.7118 18.8025 34.6916C18.7744 34.6715 18.7406 34.6606 18.706 34.6606C18.6714 34.6606 18.6376 34.6715 18.6095 34.6916C18.5814 34.7118 18.5604 34.7403 18.5495 34.7731L18.3395 35.4102C18.3313 35.4335 18.318 35.4547 18.3004 35.4721C18.2829 35.4896 18.2617 35.5029 18.2383 35.5111L17.5896 35.7222C17.5574 35.7335 17.5295 35.7545 17.5098 35.7823C17.4901 35.81 17.4795 35.8432 17.4795 35.8773C17.4795 35.9113 17.4901 35.9445 17.5098 35.9722C17.5295 36 17.5574 36.021 17.5896 36.0323L18.2214 36.2528C18.2448 36.2609 18.266 36.2742 18.2836 36.2917C18.3011 36.3092 18.3144 36.3304 18.3226 36.3537L18.542 36.9814C18.5529 37.0142 18.5739 37.0427 18.602 37.0629C18.6301 37.0831 18.6639 37.0939 18.6985 37.0939C18.7331 37.0939 18.7669 37.0831 18.795 37.0629C18.8231 37.0427 18.8441 37.0142 18.855 36.9814L19.0894 36.3537C19.0975 36.3304 19.1109 36.3092 19.1284 36.2917C19.1459 36.2742 19.1672 36.2609 19.1906 36.2528L19.8223 36.0323C19.8546 36.021 19.8824 36 19.9022 35.9722C19.9219 35.9445 19.9325 35.9113 19.9325 35.8773C19.9325 35.8432 19.9219 35.81 19.9022 35.7823C19.8824 35.7545 19.8546 35.7335 19.8223 35.7222L19.1831 35.5017C19.162 35.4937 19.1428 35.4814 19.1267 35.4656C19.1106 35.4499 19.0979 35.431 19.0894 35.4102Z",
                            fill: "url(#paint11_linear_1521_51082)",
                        }),
                        (0, s.jsx)("path", {
                            d: "M80.2349 41.4386L80.008 40.8015C79.9971 40.7687 79.9761 40.7402 79.948 40.72C79.9199 40.6998 79.8861 40.689 79.8515 40.689C79.8169 40.689 79.7831 40.6998 79.755 40.72C79.7269 40.7402 79.7059 40.7687 79.695 40.8015L79.485 41.4386C79.4768 41.4619 79.4635 41.4831 79.4459 41.5005C79.4284 41.518 79.4072 41.5313 79.3838 41.5394L78.7352 41.7506C78.7029 41.7619 78.6751 41.7829 78.6553 41.8106C78.6356 41.8384 78.625 41.8716 78.625 41.9056C78.625 41.9397 78.6356 41.9729 78.6553 42.0006C78.6751 42.0284 78.7029 42.0494 78.7352 42.0607L79.3669 42.2812C79.3903 42.2893 79.4116 42.3026 79.4291 42.3201C79.4466 42.3376 79.46 42.3587 79.4681 42.382L79.6875 43.0098C79.6984 43.0426 79.7194 43.071 79.7475 43.0912C79.7756 43.1114 79.8094 43.1223 79.844 43.1223C79.8786 43.1223 79.9124 43.1114 79.9405 43.0912C79.9686 43.071 79.9896 43.0426 80.0005 43.0098L80.2349 42.382C80.2431 42.3587 80.2564 42.3376 80.2739 42.3201C80.2915 42.3026 80.3127 42.2893 80.3361 42.2812L80.9679 42.0607C81.0001 42.0494 81.028 42.0284 81.0477 42.0006C81.0674 41.9729 81.078 41.9397 81.078 41.9056C81.078 41.8716 81.0674 41.8384 81.0477 41.8106C81.028 41.7829 81.0001 41.7619 80.9679 41.7506L80.3286 41.5301C80.3075 41.5221 80.2883 41.5098 80.2722 41.494C80.2561 41.4783 80.2434 41.4594 80.2349 41.4386Z",
                            fill: "url(#paint12_linear_1521_51082)",
                        }),
                    ],
                }),
                (0, s.jsxs)("defs", {
                    children: [
                        (0, s.jsxs)("linearGradient", {
                            id: "paint0_linear_1521_51082",
                            x1: "0",
                            y1: "23.8981",
                            x2: "92.5783",
                            y2: "23.8981",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint1_linear_1521_51082",
                            x1: "19.5205",
                            y1: "23.9092",
                            x2: "77.3871",
                            y2: "23.9092",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint2_linear_1521_51082",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint3_linear_1521_51082",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint4_linear_1521_51082",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint5_linear_1521_51082",
                            x1: "22.6953",
                            y1: "23.8106",
                            x2: "74.5438",
                            y2: "23.8106",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint6_linear_1521_51082",
                            x1: "33.8516",
                            y1: "23.5132",
                            x2: "64.6392",
                            y2: "23.5132",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint7_linear_1521_51082",
                            x1: "73.1357",
                            y1: "5.12062",
                            x2: "80.0428",
                            y2: "5.12062",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint8_linear_1521_51082",
                            x1: "72.3398",
                            y1: "1.21667",
                            x2: "74.7929",
                            y2: "1.21667",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint9_linear_1521_51082",
                            x1: "13.3486",
                            y1: "34.3352",
                            x2: "17.4625",
                            y2: "34.3352",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint10_linear_1521_51082",
                            x1: "74.4932",
                            y1: "40.3635",
                            x2: "78.607",
                            y2: "40.3635",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint11_linear_1521_51082",
                            x1: "17.4795",
                            y1: "35.8773",
                            x2: "19.9325",
                            y2: "35.8773",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsxs)("linearGradient", {
                            id: "paint12_linear_1521_51082",
                            x1: "78.625",
                            y1: "41.9056",
                            x2: "81.078",
                            y2: "41.9056",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, s.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, s.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, s.jsx)("clipPath", {
                            id: "clip0_1521_51082",
                            children: (0, s.jsx)("rect", {
                                width: "16.3534",
                                height: "16.3534",
                                fill: "white",
                                transform: "translate(39.6143 14.9869)",
                            }),
                        }),
                    ],
                }),
            ],
        });
    };
var rF = n(940223);
let rB = function (e) {
    let { className: t } = e,
        n = (0, rD.A)(),
        { avatarSrc: l, eventHandlers: i } = (0, rw.A)({ userId: n?.id, size: lh._3.SIZE_32, animateOnHover: !0 }),
        r = (0, tU.DP)(),
        a = (0, tD.q)(r),
        o = lO.Ay.getName(n);
    return null == n
        ? null
        : (0, s.jsxs)("div", {
              className: te()(rF.$6, t),
              children: [
                  (0, s.jsx)("div", {
                      className: rF.H,
                      children: (0, s.jsx)(rk.eu, { src: l, "aria-label": n.username, size: lh._3.SIZE_32, ...i }),
                  }),
                  (0, s.jsx)(y.E, {
                      variant: "body-xs/semibold",
                      className: rF.U_,
                      children: V.intl.format(V.t.oxhCOl, { userName: o }),
                  }),
                  (0, s.jsx)(a ? rU : rG, { className: rF.q3 }),
              ],
          });
};
var rH = n(814576),
    rW = n(770020),
    rV = n(69494),
    rY = n(235986),
    rK = n(164503),
    rZ =
        (((r = rZ || {}).PRIMARY = "primary"),
        (r.SECONDARY = "secondary"),
        (r.WARNING = "warning"),
        (r.ERROR = "error"),
        r),
    rq = (((a = rq || {}).SMALL = "small"), (a.LARGE = "large"), (a.NONE = "none"), a);
let rz = { primary: rK.cG, secondary: rK.QU, warning: rK.SO, error: rK._r },
    rQ = { small: rK.EX, large: rK.as, none: null };
class r$ extends m.PureComponent {
    static Colors = rZ;
    static Sizes = rq;
    render() {
        let { icon: e, color: t, children: n, iconSize: l, className: i, iconClassName: r } = this.props;
        return (0, s.jsxs)(rY.A, {
            className: te()(rK.N4, rz[t], i),
            align: rY.A.Align.CENTER,
            children: [
                (0, s.jsx)(e, { className: te()(rK.Kk, rQ[l], r), color: "currentColor" }),
                (0, s.jsx)("div", { children: n }),
            ],
        });
    }
}
var rJ = n(651540);
function rX(e) {
    let { giftMessage: t = V.intl.string(V.t["DrgnS+"]) } = e,
        { isGift: n, giftRecipient: l } = (0, nq.Pv)();
    return !n || (0, ia.Ik)(l)
        ? null
        : (0, s.jsx)(r$, {
              className: rJ.z,
              iconSize: r$.Sizes.SMALL,
              icon: il.GiftIcon,
              color: null == t ? r$.Colors.PRIMARY : r$.Colors.SECONDARY,
              children: t,
          });
}
var r0 = n(84674),
    r2 = n(290782),
    r1 = n(593675);
function r3(e) {
    let { handleStepChange: t, handleClose: n } = e,
        {
            priceOptions: l,
            activeSubscription: i,
            premiumPlanOptions: r,
            premiumTenantParams: a,
            planGroup: o,
            trialId: u,
            initialPlanId: d,
        } = (0, I.t4)((e) => ({
            premiumTenantParams: e.getTenantParams(ei.C.PREMIUM_CHECKOUT) ?? {},
            initialPlanId: e.getInitialPlanId(),
            planGroup: e.getEffectivePlanGroup(),
            trialId: e.getSharedCheckoutParams().trialId,
            priceOptions: e.checkoutPriceOptions,
            activeSubscription: e.activeSubscription,
            premiumPlanOptions: e.getPremiumPlanOptionsOrNull() ?? [],
        })),
        { subscriptionTier: p } = a,
        { isEligibleForTrial: h, isEligibleForDiscount: f, discountOffer: C, userTrialOffer: g } = (0, M.i)(),
        E = (0, rr.YJ)(C),
        A = (0, S.A)(),
        v = (0, eo.s2)(),
        { isGift: P, giftRecipient: x, giftMessage: _, claimableRewards: b } = (0, nq.Pv)(),
        N = (0, rn.p)("PremiumPaymentPlanSelectStep"),
        j = (0, l6.Mq)(A),
        R = (0, n4.bG)([iU.A], () => null != iU.A.getMarketingComponentBySurface(tT.oW.GIFT_CUSTOMIZATION_BANNER)),
        O = P && j && null != b && b.length > 0 && R,
        { nextTier: L, giftsToNextTier: k } = (0, G.cf)([lo.Ay], () => ({
            nextTier: lo.Ay.getNextTier(ls.$.GIFTING),
            giftsToNextTier: lo.Ay.getRemainingToNextTier(ls.$.GIFTING),
        })),
        w = P && null != L,
        D = null;
    O
        ? (D = N
              ? (0, s.jsx)("div", {
                    className: te()(r1.RC, r1.oq, r1.lz),
                    children: (0, s.jsx)(rM, { className: r1.j2 }),
                })
              : (0, s.jsx)(rM, {}))
        : w &&
          (D = (0, s.jsx)("div", {
              className: te()(r1.RC, r1.lz),
              children: (0, s.jsx)(lH.A, {
                  giftsToNextTier: k,
                  nextTierName: L.name ?? "",
                  nextTierIcon: (0, lB.Se)(L),
              }),
          }));
    let U = (h || f) ?? !1,
        F = null == d && null == p,
        B = (0, I.t4)((e) => e.getHasPreviousStepOutsideCheckout()),
        H = m.useCallback(() => {
            F ? t(c.pn.SKU_SELECT) : B && n();
        }, [F, B, t, n]),
        W = f && null != E && r.includes(E) ? E : r[0],
        Y = (0, n4.bG)([ew.A], () => ew.A.get(W)),
        K = [{ planId: Y?.id, quantity: 1 }],
        [Z, q] = m.useState(U),
        [z, Q] = (0, tg.YV)({
            items: K,
            renewal: !1,
            preventFetch: !U,
            applyEntitlements: !0,
            trialId: u,
            paymentSourceId: l.paymentSourceId,
            currency: l.currency,
        });
    (m.useEffect(() => {
        U && q(z?.subscriptionPeriodEnd == null);
    }, [z, U]),
        (0, r_.A)(
            "Payment Modal Plan Select Step",
            Z,
            5,
            { proratedInvoicePreview: z, proratedInvoiceError: Q, isEligibleForOffer: U },
            { tags: { app_context: "billing" } },
        ));
    let $ = Q?.message ?? V.intl.string((0, rN.dU)(V.t.R0RpRX, r2.default.cS8bw3)),
        J = U && null == Q,
        X = U && null != Q,
        ee = J && null == i && z?.subscriptionPeriodEnd == null;
    (0, rb.W)({ priceOptions: l, trialId: u, discountInvoicePreview: z });
    let et = (0, r0.i)({ planSkuId: Y?.skuId }),
        { ref: en, onTransitionEnd: el } = (0, rT.A)({ isExpanded: null != et, minHeightOverride: 0 }),
        er = m.useMemo(
            () =>
                P || Y?.skuId !== eU.pe.TIER_2 || g?.referrerId == null
                    ? (0, s.jsx)("div", { ref: en, onTransitionEnd: el, style: { overflow: "hidden" }, children: et })
                    : (0, s.jsx)(rB, { className: r1.ZB }),
            [et, P, Y?.skuId, g?.referrerId, en, el],
        ),
        ea = m.useMemo(
            () => ({
                planOptions: r,
                selectedPlanId: A?.id,
                planGroup: o,
                subscriptionPeriodEnd: z?.subscriptionPeriodEnd,
                useCompactGiftComponents: O,
            }),
            [r, A?.id, o, z?.subscriptionPeriodEnd, O],
        );
    if (ee) return (0, s.jsx)(T.Ed, { className: r1.QW });
    (eK()(null != v, "Step should be set"), eK()(r.length > 0, "Premium plan options should be set"));
    let es = P
        ? (0, s.jsx)(rH.$p, { ...ea })
        : (0, s.jsx)(rW.X, { ...ea, isInPlanSelectStep: !0, showPlanStatusSubText: !0 });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(rX, { giftMessage: _ }),
            !(P && (0, ia.Ik)(x)) && (0, s.jsx)(rV.A, { isEligibleForTrial: h }),
            (0, s.jsxs)(eV.dZ, {
                children: [
                    !N && er,
                    (0, s.jsx)(li.A, { className: r1.tg }),
                    X ? (0, s.jsx)(e8.w, { type: "critical", message: $, role: "alert" }) : es,
                    !N &&
                        J &&
                        (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)("hr", { className: te()(r1.IM, r1.Go) }),
                                (0, s.jsx)(y.E, {
                                    variant: "body-xs/normal",
                                    children: V.intl.format(V.t.BHtnqA, {
                                        link: e0.A.getArticleURL(eF.MVz.PREMIUM_DETAILS_CANCEL_SUB),
                                    }),
                                }),
                            ],
                        }),
                ],
            }),
            (0, s.jsxs)(eV.UX, {
                children: [
                    D,
                    (0, s.jsx)(ry, {
                        onStepChange: t,
                        onBackClick: H,
                        showBackButton: F || (N && B),
                        planOptions: r,
                        shouldRenderUpdatedPaymentModal: J,
                        isTrial: h,
                        useFullWidthActions: N,
                    }),
                ],
            }),
        ],
    });
}
var r4 = n(110862),
    r7 = n(800471),
    r6 = n(169801),
    r8 = n(876491);
function r5(e) {
    let { handleStepChange: t } = e,
        {
            setSelectedSkuId: n,
            setSelectedPlanId: l,
            priceOptions: i,
            activeSubscription: r,
            getAvailableDefaultPlanId: a,
            premiumTenantParams: o,
            getIsInOneStepSubscriptionCheckout: u,
        } = (0, I.t4)((e) => ({
            setSelectedSkuId: e.setSelectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            priceOptions: e.checkoutPriceOptions,
            activeSubscription: e.activeSubscription,
            getAvailableDefaultPlanId: e.getAvailableDefaultPlanId,
            premiumTenantParams: e.getTenantParams(ei.C.PREMIUM_CHECKOUT) ?? {},
            getIsInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout,
        })),
        { referralTrialOfferId: d } = o,
        { hasPaymentSources: m } = (0, b.j)(),
        { isGift: p, claimableRewards: h } = (0, nq.Pv)(),
        f = p && null != h && h.length > 0,
        C = (0, tA.V)(d);
    return (0, s.jsx)(r9, {
        selectSku: (e) =>
            (function (e) {
                let {
                    activeSubscription: t,
                    newSkuId: n,
                    setSelectedSkuId: l,
                    handleStepChange: i,
                    isGift: r,
                    userTrialOffer: a,
                    setSelectedPlanId: s,
                    getAvailableDefaultPlanId: o,
                    getIsInOneStepSubscriptionCheckout: u,
                } = e;
                l(n);
                let d = c.pn.PLAN_SELECT,
                    m = (0, D.aZ)(t);
                (m !== eU.pe.TIER_1 && m !== eU.pe.TIER_2) || n !== eU.pe.TIER_0 || r || (d = c.pn.WHAT_YOU_LOSE);
                let p = u({ isTrial: (0, r6.t)({ userTrialOffer: a, isGift: r, skuId: n }), selectedSkuId: n });
                (d !== c.pn.WHAT_YOU_LOSE && p && ((d = c.pn.REVIEW), s((0, r7.x)(n, t, o({ skuId: n })))),
                    i(d, { analyticsDataOverride: { sku_id: n } }));
            })({
                getIsInOneStepSubscriptionCheckout: u,
                activeSubscription: r,
                newSkuId: e,
                setSelectedSkuId: n,
                handleStepChange: t,
                isGift: p,
                userTrialOffer: C,
                setSelectedPlanId: l,
                getAvailableDefaultPlanId: a,
            }),
        onSelectPremiumGroup: () =>
            (function (e) {
                let { setSelectedPlanId: t, handleStepChange: n, hasPaymentSources: l, setSelectedSkuId: i } = e;
                (i((0, D.mH)(eU.pe.TIER_2)),
                    t(eU.gD.PREMIUM_GROUP_MONTH),
                    n(l ? c.pn.REVIEW : c.pn.ADD_PAYMENT_STEPS, { analyticsDataOverride: { sku_id: eU.pe.TIER_2 } }));
            })({ setSelectedPlanId: l, handleStepChange: t, hasPaymentSources: m, setSelectedSkuId: n }),
        isGift: p,
        priceOptions: i,
        showPromotionalGiftBanner: f,
    });
}
function r9(e) {
    let { selectSku: t, isGift: n, priceOptions: l, showPromotionalGiftBanner: i, onSelectPremiumGroup: r } = e,
        a = (0, rl.FY)({ isGift: n });
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(nf.rQ, { titleTextVariant: "heading-lg/semibold", title: V.intl.string(V.t["r+SebU"]) }),
            a
                ? (0, s.jsx)(ey.c, {
                      children: (0, s.jsx)("div", {
                          className: r8.eE,
                          children: (0, s.jsx)(r4.yS, {
                              onSelectSku: (e) => t((0, D.mH)(e)),
                              onSelectPremiumGroup: r,
                              priceOptions: l,
                              showPromotionalGiftBanner: i,
                          }),
                      }),
                  })
                : (0, s.jsx)(ey.c, {
                      children: (0, s.jsx)("div", {
                          className: r8.a2,
                          children: (0, s.jsx)(r4.Ay, {
                              onSelectSku: (e) => t((0, D.mH)(e)),
                              isGift: n,
                              priceOptions: l,
                              showPromotionalGiftBanner: i,
                          }),
                      }),
                  }),
        ],
    });
}
var ae = n(825484),
    at = n(122328);
function an(e) {
    let { handleStepChange: t, handleClose: n } = e,
        {
            selectedSkuId: l,
            setSelectedPlanId: i,
            activeSubscription: r,
            isInOneStepSubscriptionCheckout: a,
        } = (0, I.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            activeSubscription: e.activeSubscription,
            isInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout({ isTrial: !1 }),
        })),
        o = null != r ? (0, D.EL)(r) : null,
        u = null != o ? (0, D.RH)(o.planId) : null,
        d = null != o ? (0, D.m6)(o.planId) : null;
    return (
        eK()(null != d, "Expected premium type"),
        (0, s.jsx)(at.A, {
            premiumType: d,
            titleText: V.intl.string(V.t["7VcWW0"]),
            subtitleText: V.intl.format(V.t.Qk34Ik, { subscriptionName: u }),
            footer: (0, s.jsxs)(ae.e, {
                direction: "horizontal-reverse",
                align: "center",
                children: [
                    (0, s.jsx)(e$.$, {
                        variant: "primary",
                        text: V.intl.string(V.t["3PatSz"]),
                        onClick: () => {
                            a ? (i((0, r7.x)(l, r)), t(c.pn.REVIEW)) : t(c.pn.PLAN_SELECT);
                        },
                    }),
                    (0, s.jsx)(e$.$, { variant: "secondary", onClick: n, text: V.intl.string(V.t.rzVN6j) }),
                ],
            }),
            onClose: n,
            isDowngrade: !0,
        })
    );
}
var al = n(750532);
let ai = [
        {
            key: c.pn.SKU_SELECT,
            renderStep: (e) => (0, s.jsx)(r5, { ...e }),
            options: { renderHeader: !1, hideSlider: !0 },
        },
        {
            key: c.pn.WHAT_YOU_LOSE,
            renderStep: (e) => (0, s.jsx)(an, { ...e }),
            options: { modalSizeGetter: () => "md", renderHeader: !1, hideSlider: !0 },
        },
        {
            key: c.pn.PLAN_SELECT,
            renderStep: (e) => (0, s.jsx)(r3, { ...e }),
            options: {
                renderHeader: !0,
                useBreadcrumbLabel: (e) =>
                    (0, I.t4)((t) => t.getIsInOneStepSubscriptionCheckout({ isTrial: e ?? !1 }))
                        ? null
                        : V.intl.string(V.t["r+SebU"]),
                sectionHeaderText: () => V.intl.string(V.t.UKbp1N),
                modalSizeGetter: (e) => {
                    let { isGift: t } = e;
                    return t ? "xl" : "md";
                },
            },
        },
        {
            key: c.pn.SELECT_FREE_SKU,
            renderStep: (e) => (0, s.jsx)(rx, { ...e }),
            options: { modalSizeGetter: () => "lg", hideDefaultModalBody: !0 },
        },
    ],
    ar = {
        CustomHeaderComponent: al.kc,
        CHECKOUT_FLOW: ei.C.PREMIUM_CHECKOUT,
        STEPS_BEFORE_CHECKOUT: ai,
        CHECKOUT_STEPS: { [c.pn.REVIEW]: lX.E },
        TENANT_PROVIDER_CONFIGS: {
            tenantProvidesCheckoutRoot: !0,
            CustomTenantProvider: (e) => {
                let {
                        tenantParams: { confirmationFooter: t, defaultPlanId: n, subscriptionTier: l, subscription: i },
                        giftContextProps: r = { isGift: !1, giftRecipient: null },
                        renderModalProps: a,
                        children: o,
                        ...u
                    } = e,
                    c = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription()),
                    p = (0, ri.Sq)() ? eU.gD.PREMIUM_MONTH_TIER_2 : void 0,
                    { isGift: h } = r;
                if (null != l && !Object.values(eU.pe).includes(l))
                    throw Error("subscriptionTier must be a premium subscription");
                let f = null != i ? i : c,
                    C = !h && null != f && f.isPurchasedExternally && null != f.paymentGateway;
                (0, ra.s)(f, () => a.onClose(), h ?? !1);
                let g = m.useMemo(() => [...eU.oz], []);
                return C
                    ? null
                    : (0, s.jsx)(er.M, {
                          ...u,
                          activeSubscription: f,
                          skuIDs: g,
                          isGift: h,
                          defaultPlanId: p ?? n,
                          children: (0, s.jsx)(d.Qt, { confirmationFooter: t, children: o }),
                      });
            },
            TenantPaymentModalRenderer: (e) => {
                let {
                        originalPaymentModalProps: t,
                        renderPaymentModal: n,
                        tenantParams: { subscriptionTier: l },
                    } = e,
                    { onClose: i, analyticsLocation: r } = t;
                m.useEffect(() => {
                    ew.A.isLoadedForPremiumSKUs() || (0, i9.zS)();
                }, []);
                let {
                        selectedSkuId: a,
                        selectedPlanId: o,
                        purchaseState: u,
                        isRecurringGiftCheckout: d,
                        giftSubscriptionPlanId: p,
                    } = (0, I.t4)((e) => ({
                        selectedSkuId: e.selectedSkuId,
                        selectedPlanId: e.selectedPlanId,
                        purchaseState: e.purchaseState,
                        isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
                        giftSubscriptionPlanId: e.getGiftSubscriptionPlanId(),
                    })),
                    h = (0, I.t4)((e) => e.getSharedCheckoutParams().continueSessionToInitialStep),
                    f = (0, eo.s2)(),
                    { isGift: C, giftRecipient: g } = (0, nq.Pv)(),
                    { enabled: E } = l7.A.useConfig({ location: "PremiumPaymentModalRenderer" }),
                    S = (0, rn.p)("PremiumPaymentModalRenderer"),
                    y = (0, rl.FY)({ isGift: C }),
                    A = (0, rs.tA)({ giftRecipient: g, isGift: C }),
                    v = f === c.pn.SKU_SELECT ? (A || y ? "xl" : "md") : void 0,
                    P = f === c.pn.CONFIRM && E && (0, l8.MW)({ isGift: C, giftRecipient: g, selectedPlanId: o }),
                    x = iX(C, a),
                    _ = u === ep.h.PURCHASING,
                    T = (0, no.O)(),
                    b = m.useMemo(
                        () => ({
                            ...t.analyticsDataOverride,
                            eligible_for_discount: null != l && !C && (0, rr.U9)(T, l),
                            is_recurring_gift: C ? d : null,
                            gift_subscription_plan_id: p,
                            startedAttributes: { discount_id: null != T ? T.discountId : void 0 },
                        }),
                        [l, C, d, p, T, t.analyticsDataOverride],
                    ),
                    N = m.useCallback(() => {
                        let e = null != r ? (0, rt.NE)(r) : null;
                        C && null != g && null != e && (0, re.Yd)(g.id, e);
                    }, [r, C, g]),
                    j = m.useCallback((e) => {
                        e === c.pn.ADD_PAYMENT_STEPS && (0, i5.ET)();
                    }, []);
                return (0, s.jsx)(ro.A, {
                    isConfirmationStep: f === c.pn.CONFIRM && null == h,
                    isEligibleForWowMoment: x,
                    shouldPrefetchWowMoment: _,
                    children: n({
                        ...t,
                        onClose: i,
                        analyticsDataOverride: b,
                        tenantHandlers: { onComplete: N, onStepChange: j },
                        shakeWhilePurchasing: !0,
                        disableDefaultSlideTransformStyling: P,
                        modalSizeOverride: S ? "md" : (t.modalSizeOverride ?? v),
                    }),
                });
            },
            tenantAnalyticsLocation: o.A.PREMIUM_PAYMENT_MODAL,
        },
        CUSTOM_CONFIRM_STEP_CONFIG: {
            renderStep: (e) => (0, s.jsx)(i4, { ...e }),
            options: { modalSizeGetter: () => "md" },
        },
    };
var aa = n(241524),
    as = n(19311),
    ao = n(881892),
    au = n(376747),
    ac = n(875632),
    ad = n(938430);
function am(e) {
    let { step: t, onClose: n } = e,
        l = (0, aa.A)(au.T);
    return t === c.pn.CONFIRM || t === c.pn.BENEFITS
        ? (0, s.jsx)("div", {})
        : (0, s.jsxs)("div", {
              className: te()(ac.N1, nH.G),
              children: [
                  !l &&
                      (0, s.jsx)("div", {
                          className: ac.oZ,
                          "aria-hidden": "true",
                          children: (0, s.jsx)("img", {
                              src: "/assets/6a6a49ffafe96618.svg",
                              alt: "",
                              className: ac.F0,
                          }),
                      }),
                  (0, s.jsx)(nU.D, {
                      className: ac.G3,
                      onClick: () => n(),
                      "aria-label": V.intl.string(V.t.cpT0Cq),
                      children: (0, s.jsx)(nG.XSmallIcon, { size: "md", color: "currentColor", className: ac.ut }),
                  }),
              ],
          });
}
function ap(e) {
    let { icon: t, storeListingBenefits: n, skuBenefits: l, application: i, title: r, subtitle: a, description: o } = e;
    return null == i
        ? null
        : (0, s.jsx)("div", {
              className: ac.RP,
              children: (0, s.jsxs)(ao.$K, {
                  children: [
                      (0, s.jsx)(ao.KF, { application: i, asset: t }),
                      (0, s.jsx)(ao.kj, { children: r }),
                      (0, s.jsx)(ao.ri, {}),
                      (0, s.jsx)(ao.Mx, { title: a, description: o }),
                      (0, s.jsx)(ao.iH, { applicationId: i.id, storeListingBenefits: n, skuBenefits: l }),
                  ],
              }),
          });
}
function ah(e) {
    let { tierName: t, onConfirm: n, subscription: l } = e;
    return (0, s.jsxs)("div", {
        className: ac.NV,
        children: [
            (0, s.jsx)("img", { src: ad, alt: "", width: 300, height: 126 }),
            (0, s.jsx)(ts.D, {
                className: ac.i1,
                variant: "heading-xl/semibold",
                color: "text-strong",
                children: V.intl.format(V.t.wLFT6z, { tier: t }),
            }),
            (0, s.jsx)(y.E, {
                className: ac.sT,
                variant: "body-md/medium",
                color: "text-default",
                children: V.intl.format(V.t.OsAK9h, { timestamp: l?.currentPeriodEnd }),
            }),
            (0, s.jsx)(eV.UX, {
                children: (0, s.jsx)(as.Ay, {
                    onPrimary: n,
                    primaryCTA: as.ti.CONTINUE,
                    primaryText: V.intl.string(V.t["JtWl+a"]),
                }),
            }),
        ],
    });
}
var af = n(694306);
function aC(e) {
    let { handleClose: t } = e,
        n = (0, I.t4)((e) => e.selectedSkuId),
        { application: l } = (0, n6.V)(),
        i = (0, n8.gU)(),
        { isGift: r, giftRecipient: a } = (0, nq.Pv)();
    (eK()(null != n, "Expected selectedSkuId"), eK()(null != l, "Expected application"));
    let o = i[n];
    eK()(null != o, "Expected sku");
    let u = r
        ? V.intl.formatToPlainString(V.t["2VjPTw"], {
              itemName: o.name,
              giftRecipient: a?.username ?? "your recipient",
          })
        : V.intl.formatToPlainString(V.t.wK0IbP, { applicationName: l.name, itemName: o.name });
    return (0, s.jsxs)(eV.dZ, {
        children: [
            (0, s.jsx)(li.A, {}),
            (0, s.jsxs)("div", {
                className: af.EL,
                children: [
                    (0, s.jsx)(ts.D, { variant: "heading-xxl/semibold", className: af.RS, children: "Success!" }),
                    (0, s.jsx)(y.E, { variant: "body-md/normal", children: u }),
                    (0, s.jsx)("div", { className: af.yF }),
                    (0, s.jsx)(e$.$, { onClick: t, text: V.intl.string(V.t.cpT0Cq), fullWidth: !0 }),
                ],
            }),
        ],
    });
}
var ag = n(67480),
    aE = n(328968),
    aS = n(371794),
    aI = n(78741);
c.pn.GIFT_CUSTOMIZATION;
let ay = {
    CustomHeaderComponent: function (e) {
        let { step: t, onClose: n } = e,
            l = m.useCallback(() => n(!1), [n]);
        return (0, s.jsx)(am, { step: t, onClose: l });
    },
    CHECKOUT_FLOW: u.C.PREMIUM_APPS_OTP_CHECKOUT,
    CHECKOUT_STEPS: {
        [c.pn.GIFT_CUSTOMIZATION]: (e) => {
            let { customGiftMessage: t = "", setCustomGiftMessage: n, giftRecipient: l } = (0, nq.Pv)(),
                i = (0, I.t4)((e) => e.selectedSkuId),
                r = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
                a = (0, G.bG)([ag.A], () => (null != i ? ag.A.get(i) : null), [i]),
                o = lF(),
                c = (0, G.bG)([aE.A], () => (null != i ? aE.A.getForSKU(i) : null), [i]),
                d =
                    c?.headerBackground != null && a?.applicationId != null
                        ? (0, aS.YE)(a.applicationId, c.headerBackground, 256)
                        : void 0;
            async function p(e, t) {}
            let h = null == l || l.id === r?.id || t.length > 190,
                f = m.useMemo(() => ({ disabled: h }), [h]);
            return (0, s.jsx)(nZ.M, {
                onBackClick: e.handleClose,
                paymentModalStepProps: e,
                layout: u.X.TWO_COLUMN,
                renderLeftColumn: function () {
                    return (0, s.jsxs)("div", {
                        className: aI.P6,
                        children: [
                            a?.name != null &&
                                (0, s.jsx)(ts.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: a.name,
                                }),
                            null != d && (0, s.jsx)("img", { src: d, alt: a?.name ?? "", className: aI.LC }),
                        ],
                    });
                },
                renderRightColumn: function () {
                    return (0, s.jsxs)("div", {
                        className: aI.P6,
                        children: [
                            (0, s.jsx)(lU, { recipients: o, selectedSkuId: i, validateSelectedGift: p }),
                            (0, s.jsx)(lW.A, {
                                onTextChange: (e) => n?.(e),
                                pendingText: t,
                                currentText: t,
                                disableThemedBackground: !0,
                                className: aI.iX,
                                innerClassName: aI.pt,
                            }),
                        ],
                    });
                },
                primaryCTAButtonProps: f,
            });
        },
        [c.pn.REVIEW]: nR.p,
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(aC, { ...e }) },
    TENANT_PROVIDER_CONFIGS: {
        CustomTenantProvider: (e) => e.children,
        tenantProvidesCheckoutRoot: !1,
        tenantAnalyticsLocation: o.A.APPLICATION_OTP_PAYMENT_MODAL,
    },
};
var aA = n(143582),
    av = n(967198);
let [aP, ax] = (0, p.A)();
function a_(e) {
    let { guildId: t, showBenefitsFirst: n, children: l } = e,
        [i, r] = m.useState(null),
        a = m.useMemo(
            () => ({
                guildId: t,
                showBenefitsFirst: n,
                subscriptionMetadataRequest: i,
                setSubscriptionMetadataRequest: r,
            }),
            [t, n, i],
        );
    return (0, s.jsx)(aP.Provider, { value: a, children: l });
}
n(938796);
var aT = n(266060),
    ab = n(163437),
    aN = n(701273),
    aj = n(859860);
function aR(e) {
    let { onConfirm: t, onCancel: n, title: l, subtitle: i, confirmCta: r, showOpenDiscord: a = !0 } = e;
    return (0, s.jsxs)("div", {
        className: aj.RP,
        children: [
            (0, s.jsx)(ts.D, { className: aj.RS, variant: "heading-lg/semibold", children: l }),
            null != i
                ? (0, s.jsx)(y.E, { className: aj.sT, variant: "body-sm/normal", color: "text-default", children: i })
                : null,
            (0, s.jsxs)("div", {
                className: aj.UD,
                children: [
                    a &&
                        (0, s.jsx)(e$.$, {
                            variant: "primary",
                            text: V.intl.string(V.t["8L5bZG"]),
                            fullWidth: !0,
                            onClick: () => (0, aN.A)("application_sub_mweb_success_modal"),
                        }),
                    (0, s.jsx)(e$.$, { variant: "secondary", text: r, fullWidth: !0, onClick: t }),
                    null != n &&
                        (0, s.jsx)(e$.$, {
                            variant: "secondary",
                            text: V.intl.string(V.t.iAfxo3),
                            fullWidth: !0,
                            onClick: n,
                        }),
                ],
            }),
        ],
    });
}
function aO(e) {
    let { onConfirm: t, tierName: n, subscription: l } = e;
    return (0, s.jsxs)("div", {
        className: aj.RP,
        children: [
            (0, s.jsx)(ts.D, {
                className: aj.RS,
                variant: "heading-lg/semibold",
                children: V.intl.format(V.t.wLFT6z, { tier: n }),
            }),
            (0, s.jsx)(y.E, {
                className: aj.sT,
                variant: "body-sm/normal",
                color: "text-default",
                children: V.intl.format(V.t.OsAK9h, { timestamp: l?.currentPeriodEnd }),
            }),
            (0, s.jsxs)("div", {
                className: aj.UD,
                children: [
                    (0, s.jsx)("div", {
                        "data-button-hoisted-classname-wrapper": !0,
                        className: aj.__invalid_openDiscordButton,
                        children: (0, s.jsx)(e$.$, {
                            variant: "primary",
                            text: V.intl.string(V.t["8L5bZG"]),
                            onClick: () => (0, aN.A)("application_sub_mweb_success_modal"),
                        }),
                    }),
                    (0, s.jsx)(e$.$, { variant: "secondary", text: V.intl.string(V.t.nlkywz), onClick: t }),
                ],
            }),
        ],
    });
}
function aM(e) {
    let { handleStepChange: t, handleClose: n } = e,
        l = (0, aT.K)(),
        { subscriptionMetadataRequest: i } = ax(),
        { application: r } = (0, n6.V)(),
        a = (0, n8.S3)(),
        o = (0, aa.A)(au.Y),
        u = (0, G.bG)([eh.A], () => eh.A.getGuild(i?.guild_id)),
        d = m.useCallback(() => t(c.pn.REVIEW), [t]);
    if (null == a) return null;
    let p = (0, ab.bg)(a.flags);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(eV.dZ, {
                children: o
                    ? (0, s.jsx)(aR, {
                          confirmCta: V.intl.string(V.t.PBHFSq),
                          onConfirm: d,
                          onCancel: n,
                          title: V.intl.format(V.t["6n6oXA"], { tier: a.name }),
                          subtitle: p
                              ? V.intl.string(V.t.lzAoKB)
                              : V.intl.formatToPlainString(V.t["GqaY/j"], { guildName: u?.name }),
                          showOpenDiscord: !1,
                      })
                    : (0, s.jsx)(ap, {
                          icon: l?.thumbnail,
                          storeListingBenefits: l?.benefits,
                          application: r ?? void 0,
                          title: V.intl.format(V.t.haiCxc, { tier: a.name }),
                          subtitle: p ? V.intl.string(V.t.RvtbP5) : V.intl.string(V.t.zY39Zu),
                          description: p
                              ? V.intl.formatToPlainString(V.t.QCe4rY, { applicationName: r?.name })
                              : V.intl.string(V.t.n1Pu8C),
                      }),
            }),
            !o &&
                (0, s.jsx)(eV.UX, {
                    children: (0, s.jsx)(as.Ay, {
                        onBack: n,
                        backText: V.intl.string(V.t.TQBY1J),
                        onPrimary: d,
                        primaryCTA: as.ti.CONTINUE,
                        primaryText: V.intl.string(V.t["gZhF+3"]),
                    }),
                }),
        ],
    });
}
var aL = n(21161);
function ak(e) {
    let t,
        n,
        { handleClose: l } = e,
        i = (0, aT.K)(),
        { application: r } = (0, n6.V)(),
        { readySlideId: a, updatedSubscription: o } = (0, I.t4)((e) => ({
            readySlideId: e.readySlideId,
            updatedSubscription: e.updatedSubscription,
        })),
        u = (0, n8.S3)(),
        d = (0, aa.A)(au.Y),
        { createMultipleConfettiAt: p } = m.useContext(aL.x),
        h = u?.name ?? "",
        f = a === c.pn.CONFIRM,
        C = (0, ab.bg)(u?.flags ?? 0),
        g =
            null != i && i.benefits.length > 0
                ? V.intl.formatToPlainString(V.t["+IQQVM"], { benefitCount: i.benefits.length })
                : null,
        { showBenefitsFirst: E } = ax();
    return (
        E
            ? (t = d
                  ? (0, s.jsx)(aO, { tierName: h, onConfirm: l, subscription: o })
                  : (0, s.jsx)(ah, { tierName: h, onConfirm: l, subscription: o }))
            : d
              ? (t = (0, s.jsx)(aR, {
                    title: V.intl.format(V.t.ea6tZr, { tierName: h }),
                    subtitle:
                        null != i && i.benefits.length > 0
                            ? V.intl.formatToPlainString(V.t.HNepft, { benefits: g })
                            : null,
                    onConfirm: l,
                    confirmCta: V.intl.string(V.t.nlkywz),
                }))
              : ((t =
                    null != i && null != r
                        ? (0, s.jsx)(ap, {
                              icon: i.thumbnail,
                              storeListingBenefits: i.benefits,
                              application: r,
                              title: V.intl.format(V.t["Q+qktS"], { tier: h }),
                              subtitle: V.intl.string(V.t.ECKxXU),
                              description: C
                                  ? V.intl.format(V.t["MAtQk/"], { applicationName: r?.name })
                                  : V.intl.format(V.t.vHkMF4, { tier: h }),
                          })
                        : (0, s.jsx)(ex.A, {})),
                (n = (0, s.jsx)(as.Ay, {
                    onPrimary: l,
                    primaryCTA: as.ti.CONTINUE,
                    primaryText: V.intl.string(V.t["JtWl+a"]),
                }))),
        m.useEffect(() => {
            n7.Ay.useReducedMotion && f && p(window.innerWidth / 2, window.innerHeight / 2);
        }, [p, f]),
        (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsxs)(eV.dZ, { children: [(0, s.jsx)(li.A, {}), t] }),
                null != n && (0, s.jsx)(eV.UX, { children: n }),
            ],
        })
    );
}
function aw(e) {
    let { setAnalyticsData: t } = e,
        {
            selectedSkuId: n,
            setSelectedSkuId: l,
            setSelectedPlanId: i,
            priceOptions: r,
            initialPlanId: a,
        } = (0, I.t4)((e) => ({
            initialPlanId: e.getInitialPlanId(),
            selectedSkuId: e.selectedSkuId,
            setSelectedSkuId: e.setSelectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            priceOptions: e.checkoutPriceOptions,
        })),
        {
            hasFetchedRelatedSubscriptionPlans: o,
            subscriptionPriceOptionsLoading: u,
            displayCurrency: d,
        } = (0, eP.Jn)(),
        { setSubscriptionMetadataRequest: p, guildId: h, showBenefitsFirst: f } = ax(),
        C = (0, eA.Hp)(),
        g = (0, e_.A)(),
        E = (0, eo.qv)(),
        { isGift: S } = (0, nq.Pv)(),
        y = f ? c.pn.BENEFITS : c.pn.REVIEW,
        [A, v] = m.useState(!g || !o || u);
    return (m.useEffect(() => {
        v(!g || !o || u);
    }, [u, o, g]),
    m.useEffect(() => {
        null != h && p({ guild_id: h });
    }, [h, p]),
    m.useEffect(() => {
        i(a);
        let e = null != a ? ew.A.get(a) : null;
        A ||
            C ||
            (t((t) => {
                let n = null != e ? (0, D.y8)(e.id, !1, S, { paymentSourceId: r.paymentSourceId }) : void 0;
                return { ...t, subscription_plan_id: e?.id, price: n?.amount, regular_price: e?.price, currency: d };
            }),
            null != e && (l(e?.skuId), E(y)));
    }, [C, a, S, A, r, d, n, t, i, l, E, y]),
    A)
        ? (0, s.jsx)(ex.A, {})
        : C
          ? (0, s.jsx)(ev.oO, {})
          : null;
}
var aD = n(375299),
    aU = n(335056),
    aG = n(367210);
let aF = {
    CHECKOUT_FLOW: ei.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT,
    CUSTOM_PREDICATE_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(aw, { ...e }) },
    CustomHeaderComponent: function (e) {
        let { step: t, onClose: n } = e,
            l = m.useCallback(() => n(!1), [n]);
        return (0, s.jsx)(am, { step: t, onClose: l });
    },
    STEPS_BEFORE_CHECKOUT: [
        {
            key: c.pn.BENEFITS,
            renderStep: (e) => (0, s.jsx)(aM, { ...e }),
            options: { useBreadcrumbLabel: () => V.intl.string(V.t["5LD2+B"]) },
        },
    ],
    CHECKOUT_STEPS: {
        [c.pn.REVIEW]: function (e) {
            let { handleStepChange: t, analyticsData: n, analyticsLocation: l } = e,
                {
                    purchaseState: i,
                    purchaseError: r,
                    activeSubscription: a,
                    selectedPlanId: o,
                    planGroup: u,
                    openInvoiceId: d,
                } = (0, I.t4)((e) => ({
                    planGroup: e.getEffectivePlanGroup(),
                    openInvoiceId: e.getSharedCheckoutParams().openInvoiceId,
                    purchaseState: e.purchaseState,
                    purchaseError: e.purchaseError,
                    activeSubscription: e.activeSubscription,
                    selectedPlanId: e.selectedPlanId,
                })),
                { subscriptionMetadataRequest: p, showBenefitsFirst: h } = ax(),
                f = h ? c.pn.BENEFITS : void 0,
                C = (0, S.A)(),
                g = (0, n8.S3)();
            if (null == C)
                throw new E.v({
                    message: "ApplicationPaymentReviewStep: expected plan to be selected, but selected plan is null",
                    extraSentryInformation: { selectedPlan: C, selectedPlanId: o },
                });
            let y = m.useRef(null),
                A = (0, ab.bg)(g?.flags ?? 0);
            m.useEffect(() => {
                null != r && null != y.current && y.current.scrollIntoView({ behavior: "smooth" });
            }, [r]);
            let v = m.useCallback(() => {
                    t(c.pn.ADD_PAYMENT_STEPS);
                }, [t]),
                P = m.useMemo(
                    () => ({ variant: "active", text: V.intl.string(V.t.YScQSF), dataTestId: "purchase" }),
                    [],
                ),
                x = (0, I.t4)((e) => e.getIsReviewSubmitDisabled({})) || (p?.guild_id == null && !A);
            return i === ep.h.PURCHASING
                ? (0, s.jsx)(ex.A, {})
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsx)(eV.dZ, {
                              children:
                                  null == a
                                      ? (0, s.jsx)(aG.M, {
                                            planGroup: u,
                                            handlePaymentSourceAdd: v,
                                            metadata: A ? void 0 : p,
                                        })
                                      : (0, s.jsx)(aU.A, {
                                            handlePaymentSourceAdd: v,
                                            planGroup: u,
                                            hasOpenInvoice: null != d,
                                        }),
                          }),
                          (0, s.jsx)(eV.UX, {
                              children: (0, s.jsx)(aD.U, {
                                  tenantProvidedReviewButtonProps: P,
                                  onBack: () => null != f && t(f),
                                  handleStepChange: t,
                                  postPurchaseStep: c.pn.CONFIRM,
                                  analyticsLocation: l,
                                  baseAnalyticsData: n,
                                  planGroup: u,
                                  metadata: A ? void 0 : p,
                                  backButtonEligible: !!h || void 0,
                                  disableSubmit: x,
                                  onPaymentSourceAdd: v,
                              }),
                          }),
                      ],
                  });
        },
    },
    TENANT_PROVIDER_CONFIGS: {
        tenantProvidesCheckoutRoot: !1,
        CustomTenantProvider: (e) => {
            let { tenantParams: t, children: n } = e,
                { guildId: l, showBenefitsFirst: i } = t;
            return (0, s.jsx)(a_, { guildId: l, showBenefitsFirst: i, children: (0, s.jsx)(d.Qt, { children: n }) });
        },
        TenantPaymentModalRenderer: (e) => {
            let {
                    originalPaymentModalProps: t,
                    renderPaymentModal: n,
                    tenantParams: { forcesTransitionToGuild: l, guildId: i },
                } = e,
                r = m.useMemo(
                    () => ({ ...t.analyticsDataOverride, guild_id: i ?? void 0 }),
                    [t.analyticsDataOverride, i],
                ),
                a = m.useCallback(
                    (e) => {
                        e &&
                            null != i &&
                            (nP.hP(), (0, aA.f5)(i), (l || av.A.getGuildId() !== i) && (0, lK.pX)(eF.BVt.CHANNEL(i)));
                    },
                    [l, i],
                );
            return n({ ...t, analyticsDataOverride: r, tenantHandlers: { onClose: a } });
        },
        tenantAnalyticsLocation: o.A.APPLICATION_SUBSCRIPTION_CHECKOUT,
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(ak, { ...e }) },
};
var aB = n(683166),
    aH = n(869038),
    aW = n(852218),
    aV = n(7133),
    aY = n(83617);
let [aK, aZ] = (0, p.A)();
function aq(e) {
    let { code: t, onClose: n, children: l } = e,
        i = (0, G.bG)([eC.A], () => eC.A.getMostRecentPremiumTypeSubscription()),
        r = (0, G.bG)([eC.A], () => eC.A.hasFetchedMostRecentPremiumTypeSubscription()),
        a = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription()),
        o = (0, G.bG)([eC.A], () => eC.A.getIsFetchingMostRecentSubscription()),
        u = m.useRef(0),
        [d, p] = m.useState(!1),
        [h, f] = m.useState(null),
        [C, g] = m.useState(null),
        [E, S] = m.useState(!1),
        [y, A] = m.useState(!1);
    (m.useEffect(() => {
        d ||
            (0, ia.GM)(t, { withSubscriptionPlan: !0 })
                .then((e) => {
                    let t = aV.A.createFromServer(e);
                    (f(t), p(!0), S(t.promotion?.promotionType === aW.pt.THIRD_PARTY_DIRECT_FULFILLMENT));
                })
                .catch((e) => {
                    (g(e), p(!0));
                });
    }, [t, d]),
        m.useEffect(() => {
            r || o || u.current >= 2 || ((u.current += 1), (0, nP.I8)());
        }, [r, o]));
    let v = (0, eb.p)(),
        { paymentSources: P, paymentSourceId: x, paymentAuthenticationState: _, setIsSubmittingCurrentStep: T } = v,
        b = (0, eo.qv)(),
        N = (0, eo.s2)(),
        {
            setPurchaseState: j,
            setPurchaseError: R,
            purchaseState: O,
            contextMetadata: M,
            renewalInvoicePreview: L,
        } = (0, I.t4)((e) => ({
            setPurchaseState: e.setPurchaseState,
            setPurchaseError: e.setPurchaseError,
            purchaseState: e.purchaseState,
            contextMetadata: e.contextMetadata,
            renewalInvoicePreview: e.checkoutInvoicePreview,
        })),
        { displayCurrency: w } = (0, eP.Jn)(),
        D = h?.subscriptionPlan,
        U = h?.promotion,
        F = h?.subscriptionTrial,
        B = null != D ? (0, aY._w)(D, x, !1) : [],
        H = L?.currency ?? w ?? B[0],
        W = m.useMemo(() => (null != x ? { paymentSourceId: x, currency: H } : { currency: H }), [x, H]),
        V = m.useMemo(
            () => ({
                load_id: M.loadId,
                location: eF.ThZ.INBOUND_PARTNER_PROMOTION_REDEMPTION_MODAL,
                subscription_type: eF.rzx.PREMIUM,
                payment_type: e1.fr[e1.VV.SUBSCRIPTION],
                subscription_plan_id: D?.id,
                sku_id: D?.skuId,
                checkout_flow: ei.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT,
            }),
            [M.loadId, D?.id, D?.skuId],
        ),
        Y = m.useCallback(() => {
            n?.(O === ep.h.COMPLETED);
        }, [n, O]),
        K = m.useCallback(async () => {
            let e = (0, k.W)(P, x);
            if (null == e) return !1;
            (T(!0), R(null), j(ep.h.PURCHASING));
            try {
                return (
                    await aH.Ay.redeemGiftCode({ code: t, options: { paymentSource: e, loadId: M.loadId } }),
                    j(ep.h.COMPLETED),
                    eT.default.track(eF.HAw.PAYMENT_FLOW_COMPLETED, { ...V }),
                    !0
                );
            } catch (t) {
                return (
                    j(ep.h.FAIL),
                    R(t),
                    eT.default.track(eF.HAw.PAYMENT_FLOW_FAILED, {
                        ...V,
                        payment_error_code: t?.code,
                        payment_source_id: e.id,
                    }),
                    !1
                );
            } finally {
                T(!1);
            }
        }, [V, M.loadId, t, x, P, T, R, j]),
        Z = m.useRef(!1),
        q = m.useCallback(() => {
            Z.current ||
                ((Z.current = !0),
                K()
                    .then((e) => {
                        b(e ? c.pn.CONFIRM : c.pn.REVIEW);
                    })
                    .finally(() => {
                        Z.current = !1;
                    }));
        }, [K, b]);
    ((0, ea.QR)(_),
        (0, ea.b)({
            currentStep: N,
            paymentAuthenticationState: _,
            setStep: b,
            setPurchaseState: j,
            requiresSeparateAuthentication: !0,
            handlePurchase: q,
            disabled: !1,
        }));
    let z = m.useMemo(
        () => ({
            code: t,
            giftCode: h,
            plan: D,
            promotion: U,
            trial: F,
            isDirectFulfillment: E,
            hasResolvedGiftCode: d,
            giftCodeResolveError: C,
            hasFetchedMostRecentPremiumTypeSubscription: r,
            recentSubscription: i,
            premiumSubscription: a,
            addPaymentMethodStepState: v,
            priceOptions: W,
            analyticsData: V,
            handleClose: Y,
            redeemPromotion: K,
            confirmedUpgrade: y,
            setConfirmedUpgrade: A,
        }),
        [t, h, D, U, F, E, d, C, r, i, a, v, W, V, Y, K, y],
    );
    return (0, s.jsx)(aK.Provider, { value: z, children: l });
}
var az = n(830215),
    aQ = n(264779),
    a$ = n(314019),
    aJ = n(554632);
function aX(e) {
    let { user: t, code: n, className: l } = e;
    return (0, s.jsx)(y.E, {
        className: te()(l, a$.iZ),
        variant: "body-md/normal",
        children: V.intl.format(V.t["TcA3+W"], {
            avatarHook: function (e, n) {
                return (0, s.jsx)(
                    rk.eu,
                    {
                        className: a$.FL,
                        size: lh._3.SIZE_24,
                        src: t.getAvatarURL(null, 24),
                        "aria-label": lO.Ay.getUserTag(t, { decoration: "never" }),
                    },
                    n,
                );
            },
            tag: lO.Ay.getUserTag(t),
            logoutHook: () => {
                az.A.logout("inbound_promotion_redemption_modal", eF.BVt.BILLING_PROMOTION_REDEMPTION(n));
            },
        }),
    });
}
function a0(e) {
    let { promotion: t, code: n, isDirectFulfillment: l } = e,
        i = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
        r = (0, tU.Ay)(),
        a = (0, aQ.WD)(t.id, r);
    return (0, s.jsxs)("div", {
        className: a$.rN,
        children: [
            (0, s.jsxs)("div", {
                className: a$.u5,
                children: [
                    (0, s.jsx)("img", { alt: "", src: a, className: a$.hb }),
                    (0, s.jsxs)("div", {
                        children: [
                            (0, s.jsx)(ts.D, {
                                variant: "heading-xl/semibold",
                                className: a$.DD,
                                children: t.inboundHeaderText,
                            }),
                            (0, s.jsx)(y.E, {
                                variant: "body-sm/normal",
                                className: a$.G3,
                                children: t.inboundBodyText,
                            }),
                        ],
                    }),
                ],
            }),
            l || null == i ? null : (0, s.jsx)(aX, { className: a$.KZ, user: i, code: n }),
        ],
    });
}
function a2(e) {
    let t = e?.inboundHelpCenterLink;
    return null != t && "" !== t ? t : e0.A.getArticleURL(eF.MVz.BILLING);
}
function a1(e) {
    let { title: t, bodyText: n, helpCenterLink: l, showUser: i = !1, user: r, code: a, handleClose: o } = e,
        u = m.useMemo(() => ({ text: V.intl.string(V.t.BddRzS), onClick: o }), [o]);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsxs)("div", {
                className: a$.t4,
                children: [
                    (0, s.jsx)("img", { alt: "", src: aJ, className: a$.M6 }),
                    (0, s.jsx)(ts.D, { variant: "heading-lg/semibold", className: a$.DD, children: t }),
                    (0, s.jsx)(y.E, { variant: "body-md/normal", className: a$.G3, children: n }),
                    null != l
                        ? (0, s.jsx)(y.E, {
                              variant: "body-md/normal",
                              className: a$.G3,
                              children: V.intl.format(V.t["4uSp2y"], { helpCenterLink: l }),
                          })
                        : null,
                    i && null != r ? (0, s.jsx)(aX, { className: a$.EF, user: r, code: a }) : null,
                ],
            }),
            (0, s.jsx)(ec.lo, { primaryButtonProps: u }),
        ],
    });
}
function a3(e) {
    let { handleStepChange: t, handleClose: n } = e,
        {
            code: l,
            giftCode: i,
            plan: r,
            promotion: a,
            trial: o,
            hasResolvedGiftCode: u,
            giftCodeResolveError: d,
            hasFetchedMostRecentPremiumTypeSubscription: p,
            recentSubscription: h,
        } = aZ(),
        f = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
        C = (0, eA.Hp)(),
        g = !u || !p,
        E = (function (e) {
            let {
                user: t,
                giftCode: n,
                giftCodeResolveError: l,
                recentSubscription: i,
                plan: r,
                promotion: a,
                trial: s,
            } = e;
            if (null != t && !t.verified)
                return {
                    title: V.intl.string(V.t.ARIsMA),
                    body: V.intl.string(V.t.oDWkjN),
                    showUser: !0,
                    errorCode: eU.JR.USER_NOT_VERIFIED,
                };
            if (null != l && l.code === eF.t02.INVALID_GIFT_REDEMPTION_PREVIOUSLY_OWNED)
                return {
                    title: V.intl.string(V.t.BHxy59),
                    body: V.intl.string(V.t["1wokFq"]),
                    errorCode: eU.JR.PREVIOUS_SUBSCRIBER,
                };
            if (null == n)
                return {
                    title: V.intl.string(V.t.ARIsMA),
                    body:
                        null != l && l.code === eF.t02.INVALID_GIFT_REDEMPTION_INCORRECT_USER
                            ? V.intl.string(V.t.S8TNKh)
                            : V.intl.string(V.t["1AceQR"]),
                    errorCode: eU.JR.NO_CODE_BODY,
                };
            if (null != l || null == a || null == s || null == r)
                return {
                    title: V.intl.string(V.t.ARIsMA),
                    body: V.intl.string(V.t["3u+6q7"]),
                    errorCode: eU.JR.NO_PROMOTION,
                };
            if (n.isClaimed)
                return {
                    title: V.intl.string(V.t.ARIsMA),
                    body: V.intl.string(V.t.u9IQuM),
                    errorCode: eU.JR.CODE_CLAIMED,
                };
            if (null == i) return null;
            let o = (0, D.EL)(i)?.planId;
            return null != o && i.status === eF.Dmq.ACTIVE && D.Ay.getPremiumType(o) === eU.PremiumTypes.TIER_2
                ? {
                      title: V.intl.string(V.t.BHxy59),
                      body: V.intl.formatToPlainString(V.t.wpwuoV, {
                          months: s.intervalCount,
                          planName: (0, D.RH)(r.id),
                      }),
                      errorCode: eU.JR.EXISTING_SUBSCRIBER,
                  }
                : null;
        })({ user: f, giftCode: i, giftCodeResolveError: d, recentSubscription: h, plan: r, promotion: a, trial: o });
    return (m.useEffect(() => {
        g ||
            eT.default.track(eF.HAw.INBOUND_PROMOTION_ELIGIBILITY_CHECKED, {
                is_eligible: null == E && !C,
                error_code: null != E ? E.errorCode : C ? eU.JR.BLOCKED_PAYMENT : null,
                promotion_id: i?.promotion?.id,
            });
    }, [g, E, C, i]),
    m.useEffect(() => {
        g || null != E || C || t(c.pn.PROMOTION_INFO);
    }, [g, E, C, t]),
    g)
        ? (0, s.jsx)(ex.A, {})
        : null != E
          ? (0, s.jsx)(a1, {
                title: E.title,
                bodyText: E.body,
                helpCenterLink: a2(a),
                showUser: E.showUser,
                handleClose: n,
                user: f ?? void 0,
                code: l,
            })
          : C
            ? (0, s.jsx)(ev.oO, {})
            : null;
}
function a4(e) {
    let { plan: t, isDirectFulfillment: n, addPaymentMethodStepState: l, handleClose: i } = aZ();
    eK()(null != t, "Missing plan");
    let { paymentSources: r, paymentSourceId: a } = l,
        o = (0, k.g)(r, a);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(eV.dZ, {
                children: (0, s.jsx)(i0.Ay, { hideClose: !0, planId: t.id, onClose: i, paymentSourceType: o }),
            }),
            n
                ? (0, s.jsx)(eV.UX, {
                      children: (0, s.jsx)(it.H, {
                          actions: [{ text: V.intl.string(V.t.UQvCf7), variant: "primary", onClick: i, size: "md" }],
                      }),
                  })
                : null,
        ],
    });
}
function a7(e) {
    let { handleStepChange: t } = e,
        { promotion: n, code: l, isDirectFulfillment: i } = aZ();
    return (
        eK()(null != n, "Missing promotion"),
        (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(eV.dZ, { children: (0, s.jsx)(a0, { promotion: n, code: l, isDirectFulfillment: i }) }),
                (0, s.jsx)(eV.UX, {
                    children: (0, s.jsx)(ec.lo, {
                        primaryButtonProps: { text: V.intl.string(V.t.PDTjLN), onClick: () => t(c.pn.REVIEW) },
                    }),
                }),
            ],
        })
    );
}
var a6 = n(962378),
    a8 = n(262427),
    a5 = n(71766);
let a9 = { headerBadgePreset: "trial" };
function se(e) {
    let {
            plan: t,
            renewalInvoicePreview: n,
            subscriptionTrial: l,
            shouldShowFractionalPremiumBanner: i,
            fractionalPremiumInfo: r,
            paymentMethodContent: a,
            legalContent: o,
        } = e,
        [u, c] = m.useMemo(
            () =>
                null == n
                    ? [V.intl.string(z.default.R0cZsM), void 0]
                    : [V.intl.string(z.default.R0cZsM), (0, U.$g)(0, n.currency)],
            [n],
        );
    if (null == n) return (0, s.jsx)(T.Ed, { shouldShowUnifiedHeader: !0 });
    let d = i
            ? [{ key: "fractional-premium-notice", directContent: (0, s.jsx)(st, { fractionalPremiumInfo: r }) }]
            : null,
        p = (0, s.jsx)(sn, { plan: t, renewalInvoicePreview: n }),
        h = (0, s.jsx)(sl, { renewalInvoicePreview: n, subscriptionTrial: l });
    return (0, s.jsx)(T.T_, {
        shouldShowGlobalNotices: !0,
        headerBadgeConfig: a9,
        upperInlineNoticeProps: d,
        purchaseItemContent: p,
        subscriptionDetailsContent: h,
        invoiceSummaryContent: null,
        paymentMethodContent: a,
        legalContent: o,
        invoiceTotalDueLabel: u,
        invoiceTotalDueValue: c,
        promotionalNoticeContent:
            null != l &&
            (0, s.jsx)(a8.J, {
                text: V.intl.format(V.t.A1MiZN, { months: l.intervalCount, planName: (0, D.RH)(t.id) }),
            }),
    });
}
function st(e) {
    let { fractionalPremiumInfo: t } = e,
        n = (0, tv.NQ)({ fractionalPremiumInfo: t, variant: tv.uA.TRIAL });
    return null != n && "" !== n ? (0, s.jsx)(e8.w, { type: "info", message: n, role: "none" }) : null;
}
function sn(e) {
    let { plan: t, renewalInvoicePreview: n } = e;
    return (0, s.jsx)(a5._, {
        type: A.u$.PREMIUM_WITH_TRIAL,
        invoicePreview: n,
        subscriptionPlan: t,
        isPrepaidPaymentSource: !1,
    });
}
function sl(e) {
    let { renewalInvoicePreview: t, subscriptionTrial: n } = e;
    if (null == t) return (0, s.jsx)(td.y, {});
    let l = (0, L.Gj)(null, t, n, { isSubscriptionUpdate: !1 });
    return (0, s.jsx)(B._D, { ...l, defaultExpanded: !0 });
}
let si = [...eU.oz],
    sr = [
        {
            key: c.pn.PROMOTION_INFO,
            renderStep: (e) => (0, s.jsx)(a7, { ...e }),
            options: { renderHeader: !0, modalSizeGetter: () => "md" },
        },
    ],
    sa = {
        CHECKOUT_FLOW: ei.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT,
        CUSTOM_PREDICATE_STEP_CONFIG: {
            renderStep: (e) => (0, s.jsx)(a3, { ...e }),
            options: { modalSizeGetter: () => "md" },
        },
        STEPS_BEFORE_CHECKOUT: sr,
        CHECKOUT_STEPS: {
            [c.pn.REVIEW]: function (e) {
                let { handleStepChange: t } = e,
                    {
                        code: n,
                        plan: l,
                        trial: i,
                        promotion: r,
                        priceOptions: a,
                        addPaymentMethodStepState: o,
                        redeemPromotion: u,
                        confirmedUpgrade: d,
                        setConfirmedUpgrade: p,
                        handleClose: h,
                    } = aZ();
                eK()(null != l && null != i, "Missing plan or trial");
                let { paymentSources: f, paymentSourceId: C, setPaymentSourceId: g, isSubmittingCurrentStep: E } = o,
                    S = (0, k.W)(f, C),
                    A = (0, tH.iB)({ paymentSourceId: C, location: "InboundPromotionReviewStep" }),
                    v = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription()),
                    { analyticsLocations: P } = (0, tp.Ay)(),
                    {
                        hasAcceptedTerms: _,
                        checkoutInvoicePreview: T,
                        isReviewSubmitDisabled: b,
                    } = (0, I.t4)((e) => ({
                        hasAcceptedTerms: e.hasAcceptedTerms,
                        checkoutInvoicePreview: e.checkoutInvoicePreview,
                        isReviewSubmitDisabled: e.getIsReviewSubmitDisabled({
                            paymentSource: S,
                            isWalletPurchaseDisabled: A,
                        }),
                    })),
                    N = (0, th.A)(),
                    { immediateDelivery: R } = (0, j.U)(),
                    [O, M] = (0, tg.YV)({
                        items: [{ planId: l.id, quantity: 1 }],
                        renewal: !0,
                        paymentSourceId: C,
                        code: n,
                        subscriptionId: v?.id,
                        analyticsLocations: P,
                        analyticsLocation: eF.ThZ.INBOUND_PARTNER_PROMOTION_REDEMPTION_MODAL,
                    });
                (0, tf.F)(O, M);
                let F = m.useCallback(async () => {
                        function e() {
                            return t(c.pn.CONFIRM);
                        }
                        null == v || d || null == i || null == r
                            ? (await u()) && e()
                            : (0, nO.qf)((t) => {
                                  let n;
                                  if (null == T) n = (0, s.jsx)(td.y, { className: a$.wG });
                                  else {
                                      let e = (0, D.y8)(l.id, !1, !1, a);
                                      n = (0, s.jsxs)(s.Fragment, {
                                          children: [
                                              (0, s.jsx)(y.E, {
                                                  className: a$.ex,
                                                  variant: "body-md/normal",
                                                  children: V.intl.format(V.t.DLsu0k, {
                                                      lineItemsHook: function (e, t) {
                                                          return (0, s.jsx)(
                                                              "ul",
                                                              {
                                                                  children: v.items.map((e) => {
                                                                      let t = eU.hd[e.planId],
                                                                          n = V.intl.formatToPlainString(V.t.G0EnAP, {
                                                                              quantity: e.quantity,
                                                                              lineItem: t.name,
                                                                          });
                                                                      return (0, s.jsx)(
                                                                          "li",
                                                                          { children: n },
                                                                          `${v.id}-${e.planId}`,
                                                                      );
                                                                  }),
                                                              },
                                                              t,
                                                          );
                                                      },
                                                      newPlanName: eU.hd[l.id].name,
                                                  }),
                                              }),
                                              (0, s.jsx)(y.E, {
                                                  className: a$.ex,
                                                  variant: "body-sm/normal",
                                                  children: V.intl.format(V.t.KHvyu5, {
                                                      newPlanName: eU.hd[l.id].name,
                                                      trialMonths: i.intervalCount,
                                                      helpCenterLink: a2(r),
                                                      planPrice: (0, U.$g)(e.amount, T.currency),
                                                  }),
                                              }),
                                          ],
                                      });
                                  }
                                  return (0, s.jsx)(a6.u, {
                                      onConfirm: async () => {
                                          (p(!0), (await u()) && e());
                                      },
                                      title: V.intl.string(V.t.MaZ28z),
                                      cancelText: V.intl.string(V.t["ETE/oC"]),
                                      confirmText: V.intl.string(V.t["wfx/Hp"]),
                                      ...t,
                                      variant: "primary",
                                      children: n,
                                  });
                              });
                    }, [t, v, d, i, r, l, a, T, u, p]),
                    H = (0, eL.Y)(),
                    W = m.useMemo(
                        () => ({
                            prependOption:
                                0 === Object.keys(f).length ? { label: V.intl.string(V.t.iA5vA1), value: null } : null,
                            isTrial: !0,
                        }),
                        [f],
                    );
                if (null != M && null == T)
                    return (0, s.jsx)(a1, {
                        title: V.intl.string(V.t.ARIsMA),
                        bodyText: V.intl.string(V.t["3u+6q7"]),
                        helpCenterLink: a2(r),
                        handleClose: h,
                        user: void 0,
                        code: n,
                    });
                if (!H || null == T) return (0, s.jsx)(td.y, {});
                let Y = (0, s.jsx)(x.N, {
                        setPaymentSourceId: g,
                        paymentSourceId: C,
                        location: "InboundPromotionReview",
                        label: V.intl.string(V.t["mmDvV+"]),
                        additionalPaymentSourceDropdownProps: W,
                        onPaymentSourceAdd: () => t(c.pn.ADD_PAYMENT_STEPS),
                        hideCurrencySelect: !0,
                    }),
                    K = (0, w.de)({ renewalInvoice: T, isSubscriptionUpdate: !1 }),
                    { renewalPrice: Z, multiPeriodDiscountAttributes: q } = (0, L.QM)(T, l, {
                        discountOffer: null,
                        subscriptionTrial: i,
                    }),
                    z = V.intl.formatToPlainString(V.t.BQPav6, { planPremiumType: D.Ay.getDisplayName(l.id) }),
                    Q = (0, s.jsx)(B._P, {
                        variant: {
                            type: B.I0.SubscriptionTrial,
                            purchaseButtonText: z,
                            totalDue: 0,
                            renewalPrice: Z,
                            currency: T.currency,
                            interval: l.interval,
                            intervalCount: l.intervalCount,
                            startDate: K,
                            multiPeriodDiscountAttributes: q,
                        },
                        paymentSourceType: null != S ? S.type : null,
                        immediateDelivery: R,
                    }),
                    $ = null;
                return (
                    null == S ? ($ = V.intl.string(V.t.L7jbQV)) : _ || ($ = V.intl.string(V.t.XdvBLS)),
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsxs)(eV.dZ, {
                                children: [
                                    (0, s.jsx)(li.A, {}),
                                    (0, s.jsx)(se, {
                                        plan: l,
                                        renewalInvoicePreview: T,
                                        subscriptionTrial: i,
                                        shouldShowFractionalPremiumBanner: N.isFractionalPremiumActive,
                                        fractionalPremiumInfo: N,
                                        paymentMethodContent: Y,
                                        legalContent: Q,
                                    }),
                                ],
                            }),
                            (0, s.jsx)(eV.UX, {
                                children: (0, s.jsx)(ec.lo, {
                                    onBackClick: () => t(c.pn.PROMOTION_INFO),
                                    primaryButtonProps: {
                                        text: z,
                                        tooltipText: $ ?? void 0,
                                        disabled: b,
                                        loading: E,
                                        onClick: () => {
                                            if (null != S && _) return F();
                                        },
                                        variant: (0, as.CY)(as.ti.PURCHASE),
                                    },
                                }),
                            }),
                        ],
                    })
                );
            },
        },
        TENANT_PROVIDER_CONFIGS: {
            tenantProvidesCheckoutRoot: !0,
            CustomTenantProvider: (e) => {
                let {
                        tenantParams: { code: t },
                        onClose: n,
                        children: l,
                        ...i
                    } = e,
                    r = (0, G.bG)([eC.A], () => eC.A.getPremiumTypeSubscription());
                return (0, s.jsx)(er.M, {
                    ...i,
                    activeSubscription: r,
                    skuIDs: si,
                    children: (0, s.jsx)(d.Qt, { children: (0, s.jsx)(aq, { code: t, onClose: n, children: l }) }),
                });
            },
            TenantPaymentModalRenderer: (e) => {
                let { originalPaymentModalProps: t, renderPaymentModal: n } = e;
                return n({ ...t, shakeWhilePurchasing: !0 });
            },
        },
        CustomHeaderComponent: function (e) {
            let { step: t } = e,
                { plan: n, handleClose: l } = aZ(),
                i = (0, I.t4)((e) => e.purchaseState);
            return (0, s.jsx)(aB.A, {
                enablePremiumBrandRefresh: !0,
                forceBrandRefreshHeader: !0,
                premiumType: n?.premiumSubscriptionType ?? eU.PremiumTypes.TIER_2,
                className: a$.X9,
                currentStep: t,
                purchaseState: i,
                hideCloseButton: !0,
                onClose: l,
            });
        },
        CUSTOM_CONFIRM_STEP_CONFIG: {
            renderStep: (e) => (0, s.jsx)(a4, { ...e }),
            options: { renderHeader: !0, modalSizeGetter: () => "md" },
        },
    };
var ss = n(429913),
    so = n(733391),
    su = n(638495),
    sc = n(871123),
    sd = n(26594),
    sm = n(510022),
    sp = n(317560),
    sh = n(275256),
    sf = n(910200),
    sC = n(40570);
function sg(e) {
    let { handleClose: t } = e,
        n = (0, su.k)(),
        { analyticsLocations: l } = (0, tp.Ay)(),
        { selectedSkuId: i, entitlementsGranted: r } = (0, I.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            entitlementsGranted: e.entitlementsGranted,
        })),
        { application: a } = (0, n6.V)(),
        o = (0, n8.gU)(),
        { isGift: u, giftRecipient: c } = (0, nq.Pv)();
    (eK()(null != i, "Expected selectedSkuId"), eK()(null != a, "Expected application"));
    let d = o[i];
    eK()(null != d, "Expected sku");
    let p = r.find((e) => e.sku_id === i),
        h = (0, sd.G)(p, { isGift: u });
    return (m.useEffect(() => {
        u ||
            ((0, sp.j)(n),
            t(),
            (0, sm.n)({ sku: d, application: a, analyticsLocations: l, entitlement: p, contextKey: n }));
    }, [u, d, a, t, l, p, n]),
    u)
        ? (0, s.jsxs)(eV.dZ, {
              children: [
                  (0, s.jsx)(li.A, {}),
                  (0, s.jsxs)("div", {
                      className: sC.EL,
                      children: [
                          (0, s.jsx)("div", {
                              className: sC.KD,
                              children: (0, s.jsx)(sh.default, {
                                  imageUrl: (0, sc.fq)(d) ?? void 0,
                                  backgroundImageUrl: (0, sc.xf)(d),
                                  altText: d.name,
                                  rewardGraphic: h?.graphic,
                              }),
                          }),
                          (0, s.jsx)(ts.D, {
                              variant: "heading-xl/semibold",
                              className: sC.RS,
                              children: V.intl.string(V.t["5glWta"]),
                          }),
                          (0, s.jsx)(y.E, {
                              variant: "body-md/normal",
                              children: V.intl.formatToPlainString(V.t["2VjPTw"], {
                                  itemName: d.name,
                                  giftRecipient: c?.username ?? "your recipient",
                              }),
                          }),
                          null != h &&
                              (0, s.jsx)("div", {
                                  className: sC.Is,
                                  children: (0, s.jsx)(sf.O0, { Icon: h.Icon, text: h.text }),
                              }),
                          (0, s.jsx)("div", {
                              className: sC.UD,
                              children: (0, s.jsx)(e$.$, {
                                  onClick: t,
                                  text: V.intl.string(V.t.cpT0Cq),
                                  fullWidth: !0,
                              }),
                          }),
                      ],
                  }),
              ],
          })
        : null;
}
n(801541);
var sE = n(889137),
    sS = n(742158),
    sI = n(628983),
    sy = n(354972),
    sA = n(650588),
    sv = n(993046),
    sP = n(495867),
    sx = n(403362),
    s_ = n(969724),
    sT = n(832163),
    sb = n(2157),
    sN = n(44724),
    sj = n(980094),
    sR = n(366523),
    sO = n(581487),
    sM = n(806931),
    sL = n(733211);
function sk(e) {
    let { handleClose: t, sku: n, application: l } = e,
        i = m.useCallback(() => {
            (0, sN.G)({ applicationId: n.applicationId });
        }, [n.applicationId]),
        r = m.useCallback(() => {
            t();
            let e = sT.A.getStorefrontState(n.applicationId)?.activePage;
            (0, sc.uV)({
                pathname: window.location.pathname,
                search: window.location.search,
                applicationId: n.applicationId,
                pageIndex: e ?? 0,
                guildId: l?.guildId,
                skuId: n.id,
            }) ||
                ((0, nO.s7)(),
                (0, sN.default)({ applicationId: n.applicationId, pageIndex: e ?? 0, skuId: n.id, slug: n.slug }));
        }, [n.applicationId, n.id, n.slug, t, l]);
    return (0, s.jsx)("div", {
        className: sL.$O,
        children: (0, s.jsx)(ez.Q, {
            text: V.intl.string(V.t.ImioFL),
            onMouseDown: i,
            onClick: r,
            textVariant: "body-sm/medium",
            lineClamp: void 0,
        }),
    });
}
let sw = {
    CHECKOUT_FLOW: u.C.SLAYER_STOREFRONT_CHECKOUT,
    CHECKOUT_STEPS: {
        [c.pn.GIFT_CUSTOMIZATION]: (e) => {
            let { handleStepChange: t, handleClose: n } = e,
                { renderStepBody: l, disabled: i } = (function (e) {
                    var t;
                    let n,
                        l,
                        i,
                        { handleStepChange: r, handleClose: a } = e,
                        {
                            customGiftMessage: o = "",
                            setCustomGiftMessage: u,
                            giftRecipient: c,
                            emojiConfetti: d,
                            soundEffect: p,
                            setEmojiConfetti: h,
                            setSoundEffect: f,
                            giftingOrigin: C,
                            additionalUserIds: g,
                        } = (0, nq.Pv)(),
                        E = (0, I.t4)((e) => e.selectedSkuId),
                        { application: S } = (0, n6.V)(),
                        A = (0, G.bG)([H.default], () => H.default.getCurrentUser()),
                        v =
                            ((t = A?.id),
                            (n = lF()),
                            (l = (function (e) {
                                let t = (0, G.bG)([sP.A], () => (sP.A.isConnected() ? sP.A.getChannelId() : null)),
                                    [n, l] = m.useState([]);
                                return (
                                    m.useEffect(() => {
                                        let n = null != t ? sI.A.getParticipants(t) : [],
                                            i = [],
                                            r = new Set();
                                        for (let t of n)
                                            (!(0, sM.Xw)(t) && !(0, sM.Ay)(t)) ||
                                                t.user.id === e ||
                                                r.has(t.user.id) ||
                                                (r.add(t.user.id), i.push(t));
                                        (i.sort((e, t) =>
                                            (0, sM.Ay)(e) && !(0, sM.Ay)(t)
                                                ? -1
                                                : (0, sM.Ay)(t) && !(0, sM.Ay)(e)
                                                  ? 1
                                                  : 0,
                                        ),
                                            l(i.map((e) => e.user)));
                                    }, [t, e]),
                                    n
                                );
                            })(t)),
                            (i = (0, G.yK)([H.default], () => g?.map(H.default.getUser).filter(sx.Vq) ?? [], [g])),
                            m.useMemo(
                                () =>
                                    lk().uniqWith(
                                        [...(null != c ? [c] : []), ...i, ...l, ...n],
                                        (e, t) => e.id === t.id,
                                    ),
                                [c, i, l, n],
                            )),
                        P = (0, G.bG)([ag.A], () => (null != E ? ag.A.get(E) : null), [E]),
                        {
                            userPrice: x,
                            normalPrice: _,
                            discountedPrice: T,
                            discountPercent: b,
                        } = (0, sv.CD)({ sku: P, priceSetAssignmentPurchaseType: eF.lid.GIFT }),
                        N = (0, sb.D)({ surface: "gift_customization", applicationId: S?.id, skuId: P?.id }),
                        j = (0, sc.fq)(P),
                        R = (0, sc.xf)(P);
                    async function O(e, t) {}
                    function M(e) {
                        null != f && f(null == e ? void 0 : e);
                    }
                    function L() {
                        return (0, s.jsxs)("div", {
                            className: sL.mT,
                            children: [
                                null != j &&
                                    (0, s.jsx)(sR.A, {
                                        containerClassName: sL.T3,
                                        cardImage: j,
                                        cardBackgroundImage: R,
                                        altText: P?.name ?? "",
                                        shape: "square",
                                    }),
                                (0, s.jsxs)("div", {
                                    className: sL._T,
                                    children: [
                                        (0, s.jsx)(sA.A, { sound: p, onSelect: M }),
                                        (0, s.jsx)(sy.A, {
                                            setEmojiConfetti: h,
                                            emojiConfetti: null == d ? void 0 : d,
                                        }),
                                    ],
                                }),
                            ],
                        });
                    }
                    function k() {
                        return (0, s.jsxs)("div", {
                            className: sL.Tc,
                            children: [
                                null != c && (C === eU.vQ.USER_PROFILE_WISHLIST || C === eU.vQ.DM_CHANNEL_WISHLIST)
                                    ? (0, s.jsx)(lY.Z, { giftRecipient: c })
                                    : (0, s.jsx)(lU, { selectedSkuId: E, validateSelectedGift: O, recipients: v }),
                                (0, s.jsx)(lW.A, {
                                    onTextChange: (e) => u?.(e),
                                    pendingText: o,
                                    currentText: o,
                                    disableThemedBackground: !0,
                                    className: sL.iX,
                                    innerClassName: sL.pt,
                                }),
                                (function () {
                                    if (null == P) return null;
                                    let e = (0, s.jsx)(y.E, { variant: "body-md/semibold", children: x }),
                                        t =
                                            null != _
                                                ? (0, s.jsx)(sO.k, {
                                                      normalPrice: _,
                                                      discountedPrice: T,
                                                      discountPercent: b,
                                                      hasNitroOffer: !1,
                                                      wrap: !0,
                                                      fallback: e,
                                                  })
                                                : e;
                                    return (0, s.jsxs)("div", {
                                        className: sL.AN,
                                        children: [
                                            (0, s.jsx)(sS.z, { className: sL.jr, children: V.intl.string(V.t.PpoJzt) }),
                                            (0, s.jsxs)("div", {
                                                className: sL.Wx,
                                                children: [
                                                    (0, s.jsx)("div", {
                                                        className: sL.Xb,
                                                        children:
                                                            null != P &&
                                                            null != j &&
                                                            (0, s.jsx)(sR.A, {
                                                                containerClassName: sL.Iy,
                                                                cardImage: j,
                                                                cardBackgroundImage: R,
                                                                altText: P.name,
                                                                shape: "square",
                                                            }),
                                                    }),
                                                    (0, s.jsxs)("div", {
                                                        className: sL.vz,
                                                        children: [
                                                            null != S && (0, s.jsx)(sj.Q, { application: S }),
                                                            (0, s.jsx)(y.E, {
                                                                variant: "body-sm/semibold",
                                                                children: P.name,
                                                            }),
                                                        ],
                                                    }),
                                                    t,
                                                ],
                                            }),
                                        ],
                                    });
                                })(),
                                null != P &&
                                    (0, s_.Ri)(P) &&
                                    (0, s.jsx)(e8.w, {
                                        type: "info",
                                        message: V.intl.string(V.t.lORYb6),
                                        role: "none",
                                    }),
                                null != N &&
                                    (0, s.jsx)(sf.O0, {
                                        Icon: N.Icon,
                                        text: N.text,
                                        endDatetime: N.endsAt,
                                        tooltip: N.tooltip,
                                    }),
                                null != P && (0, s.jsx)(sk, { handleClose: a, sku: P, application: S }),
                            ],
                        });
                    }
                    return {
                        renderStepBody: function () {
                            return (0, s.jsxs)("div", { className: sL.Du, children: [L(), k()] });
                        },
                        getLeftColumnComponent: L,
                        getRightColumnComponent: k,
                        onStepChange: r,
                        onBackClick: a,
                        disabled: null == c || c.id === A?.id || o.length > 190,
                    };
                })({ handleStepChange: t, handleClose: n }),
                r = m.useMemo(() => ({ disabled: i }), [i]);
            return (0, s.jsx)(nZ.M, {
                paymentModalStepProps: e,
                layout: u.X.CUSTOM_STEP_BODY,
                renderStepBody: l,
                primaryCTAButtonProps: r,
            });
        },
        [c.pn.REVIEW]: nR.p,
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, s.jsx)(sg, { ...e }) },
    TENANT_PROVIDER_CONFIGS: {
        tenantProvidesCheckoutRoot: !0,
        CustomTenantProvider: (e) => {
            let { children: t, discoverySessionId: n, loadId: l, applicationId: i, isGift: r, skuId: a, ...o } = e;
            return (
                !(function (e) {
                    let { applicationId: t, skuId: n } = e,
                        l = (0, ss.h)(t);
                    m.useEffect(() => {
                        null == l || null == n || ag.A.isFetching(n) || null != ag.A.get(n) || (0, so.Pp)(l.id, n);
                    }, [l, n]);
                })({ applicationId: i, skuId: a }),
                (0, s.jsx)(er.M, {
                    loadId: l,
                    discoverySessionId: n,
                    applicationId: i,
                    skuIDs: [a],
                    purchaseType: e1.VV.ONE_TIME,
                    isGift: r,
                    ...o,
                    activeSubscription: null,
                    children: t,
                })
            );
        },
        TenantPaymentModalRenderer: (e) => {
            let { originalPaymentModalProps: t, renderPaymentModal: n } = e;
            return n({ ...t, analyticsObject: t.analyticsSourceLocation });
        },
        tenantAnalyticsLocation: o.A.SLAYER_STOREFRONT_PAYMENT_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { step: t } = e,
            n = (0, sE.YW)(t)
                .with(c.pn.GIFT_CUSTOMIZATION, () => V.intl.string(V.t["JCFN/y"]))
                .with(c.pn.AWAITING_PURCHASE_TOKEN_AUTH, () => V.intl.string(V.t.lDbi6H))
                .with(c.pn.CONFIRM, () => "")
                .otherwise(() => null);
        return null == n ? null : (0, s.jsx)(nf.rQ, { title: n, titleTextVariant: "heading-lg/semibold" });
    },
};
var sD = n(587895),
    sU = n(761496),
    sG = n(977445),
    sF = n(52635),
    sB = n(525877),
    sH = n(623373),
    sW = n(949192),
    sV = n(310829),
    sY = n(715054),
    sK = n(955945),
    sZ = n(145659);
function sq(e) {
    let { skuId: t, shouldCaptureExceptions: n } = e,
        { skuProductLine: l, skuApplicationId: i } = (function (e) {
            let { skuId: t, shouldCaptureExceptions: n } = e,
                l = (0, G.bG)([H.default], () => D.Ay.canUseShopDiscounts(H.default.getCurrentUser())),
                i = (0, G.bG)([ag.A], () => ag.A.get(t), [t]),
                r = (0, sv.JL)({ sku: i }),
                a = null != i ? i.productLine : null,
                s = i?.applicationId ?? (0, sV.P)(t),
                { product: o } = (0, lE.q)(t),
                u = (0, m.useMemo)(() => {
                    if (null != r) return { orbPriceAmount: r.amount };
                    if (null != o) {
                        let e = (0, sH.CW)({ product: o, hasShopDiscount: l });
                        return { orbPriceAmount: null !== e ? e.amount : null };
                    }
                    return null;
                }, [r, o, l]);
            return (
                n &&
                    u?.orbPriceAmount == null &&
                    (0, sW.hD)("Orb price not found for product", {
                        tags: { sku_id: t },
                        fingerprint: ["orb-price-not-found-for-product"],
                    }),
                { orbProductContext: u, isLoading: null == u, skuProductLine: a, skuApplicationId: s }
            );
        })({ skuId: t, shouldCaptureExceptions: n }),
        r = (0, I.t4)((e) => {
            let n = null != e.orderRecord ? e.orderRecord.getInvoicePreview() : null;
            return null != n ? n.getInvoicePreviewLineItemUnitPriceForSku(t) : null;
        }),
        a = m.useMemo(() => ({ orbPriceAmount: r }), [r]);
    return { isLoading: null == a, orbProductContext: a, skuProductLine: l, skuApplicationId: i };
}
function sz() {
    let e = (0, nx.gN)(),
        { orbBalanceOnCheckout: t } = (0, I.t4)((e) => ({ orbBalanceOnCheckout: e.orbBalanceOnCheckout }));
    return { orbBalanceToDisplay: t ?? e };
}
n(322076);
var sQ = n(318254),
    s$ = n(466797),
    sJ = n(120992),
    sX = n(83276),
    s0 = n(319820),
    s2 = n(188275),
    s1 = n(831123);
function s3(e) {
    let t,
        { sku: n, orbPriceAmount: l } = e,
        { product: i, isSocialLayerGameItem: r } = (0, s0.AO)({ sku: n }),
        a = (0, sX.oO)(i);
    r ? (a = V.intl.string(z.default.qwSlCO)) : (0, sH.Ab)(i) && (a = V.intl.string(V.t["0TmQRG"]));
    let o = (0, sX.dL)(n);
    return (
        (t = (0, n0.EZ)(n.id)
            ? s$.m[n.id].render({ className: s1.$ })
            : s2.xO.has(n.id)
              ? (0, s.jsx)("img", {
                    src: "https://cdn.discordapp.com/assets/content/07fc7c8c8a40a12e6c6ebe438da46b8fc7fadf4b26011e7caf83c3613fe13143.png",
                    alt: "",
                    className: s1.$,
                })
              : (0, s.jsx)(tV.WH, { sku: n, product: i })),
        (0, s.jsx)(tV.f7, {
            label: o,
            description: a,
            graphic: t,
            price: null != l ? `${l}` : "",
            PriceIcon: sQ.OrbsIcon,
        })
    );
}
function s4(e) {
    let { skuId: t } = e,
        { orbProductContext: n } = sq({ skuId: t }),
        l = null != n ? n.orbPriceAmount : null;
    (0, sJ.c)({ applicationId: (0, sV.P)(t), skuIDs: [t] });
    let i = (0, n4.bG)([ag.A], () => ag.A.get(t), [t]);
    return null == i
        ? (0, s.jsx)(td.y, { type: td.y.Type.PULSING_ELLIPSIS })
        : (0, s.jsx)(s3, { sku: i, orbPriceAmount: l });
}
function s7() {
    let { orbBalanceToDisplay: e } = sz();
    return (0, s.jsx)(B.vW, { label: V.intl.string(V.t.y0WGqP), value: null != e ? `${e}` : "", Icon: sQ.OrbsIcon });
}
function s6() {
    return V.intl.string(V.t.wmcDyu);
}
let s8 = (e) => {
    let { skuId: t, purchaseButtonText: n } = e,
        l = (0, sF.Bi)({ skuId: t, purchaseButtonText: n, checkoutLegalType: B.I0.OrbsGameShop });
    return (0, s.jsx)(B._P, { variant: l, paymentSourceType: null });
};
function s5(e) {
    let { skuId: t } = e,
        { skuProductLine: n } = sq({ skuId: t }),
        l = s6(),
        i = (0, m.useMemo)(() => ({ type: B.I0.OrbsRedemption, purchaseButtonText: l }), [l]);
    return n === eF.EZt.SOCIAL_LAYER_GAME_ITEM
        ? (0, s.jsx)(s8, { skuId: t, purchaseButtonText: l })
        : (0, s.jsx)(B._P, { variant: i, paymentSourceType: null });
}
function s9(e) {
    let { skuId: t } = e,
        { upperInlineNoticeProps: n } = (function (e) {
            let { skuId: t } = e,
                { skuApplicationId: n } = sq({ skuId: t }),
                { orderSigningError: l, blockingOrderConstraintMessage: i } = (0, I.t4)((e) => ({
                    orderSigningError: e.orderSigningError,
                    blockingOrderConstraintMessage: e.getBlockingOrderConstraintMessage(V.intl.string(V.t.fqJZ11)),
                })),
                r = (0, m.useMemo)(() => (0, sK.$9)(l, i), [l, i]),
                a = (0, sU.S)(V.intl.string(V.t.fqJZ11)),
                s = r ?? a,
                o = (0, sG.uS)(n) ? V.intl.string(V.t.OvMyMd) : null;
            return {
                upperInlineNoticeProps: (0, m.useMemo)(() => {
                    if (null != o || null != s) {
                        let e = [];
                        return (
                            null != o &&
                                e.push({ type: "warning", message: o, role: "none", key: "test-mode-warning-notice" }),
                            null != s &&
                                e.push({
                                    type: "critical",
                                    message: s,
                                    role: "alert",
                                    key: "orb-checkout-error-notice",
                                }),
                            e
                        );
                    }
                    return null;
                }, [o, s]),
            };
        })({ skuId: t });
    return (0, s.jsx)(T.zJ, { upperInlineNoticeProps: n });
}
function oe(e) {
    let { skuId: t } = e,
        { skuApplicationId: n, skuProductLine: l } = sq({ skuId: t }),
        i = (0, G.bG)([sD.A], () => (l === eF.EZt.SOCIAL_LAYER_GAME_ITEM ? sD.A.getApplication(n) : null), [n, l]),
        r = (0, sB.o)({ application: i, productLine: l });
    return (0, s.jsx)(T.Wl, { footerInlineNoticeProps: r });
}
function ot(e) {
    let { skuId: t, handleStepChange: n, analyticsSourceLocation: l } = e,
        { primaryButtonProps: i } = (function (e) {
            let { handleStepChange: t, skuId: n, analyticsSourceLocation: l } = e,
                { skuApplicationId: i } = sq({ skuId: n }),
                r = (0, I.t4)((e) => {
                    let t = null != e.orderRecord ? e.orderRecord.getInvoicePreview() : null;
                    return null != t ? t.total : null;
                }),
                { orbBalanceToDisplay: a } = sz(),
                { onClickCheckout: o, isRedeeming: u } = (function (e) {
                    let { handleStepChange: t, analyticsSourceLocation: n, skuId: l } = e,
                        { orbProductContext: i, skuApplicationId: r, skuProductLine: a } = sq({ skuId: l }),
                        { analyticsLocations: s } = (0, tp.Ay)(),
                        {
                            setPurchaseState: o,
                            getOrbBalanceOnCheckout: u,
                            setOrbBalanceOnCheckout: d,
                            order: p,
                            setOrder: h,
                            loadId: f,
                            orderSigningError: C,
                            setOrderSigningError: g,
                            setIsOrderSigning: E,
                        } = (0, I.t4)((e) => ({
                            setPurchaseState: e.setPurchaseState,
                            setOrbBalanceOnCheckout: e.setOrbBalanceOnCheckout,
                            getOrbBalanceOnCheckout: e.getOrbBalanceOnCheckout,
                            order: e.order,
                            setOrder: e.setOrder,
                            loadId: e.contextMetadata.loadId,
                            orderSigningError: e.orderSigningError,
                            setOrderSigningError: e.setOrderSigningError,
                            setIsOrderSigning: e.setIsOrderSigning,
                        })),
                        {
                            onRedeemVirtualCurrency: S,
                            isRedeeming: y,
                            orbRedemptionError: A,
                        } = (function (e) {
                            let {
                                    skuId: t,
                                    loadId: n,
                                    onCheckoutSuccess: l,
                                    onSignFailure: i,
                                    order: r,
                                    onSetIsSubmitting: a,
                                } = e,
                                {
                                    redeemVirtualCurrency: s,
                                    isSubmitting: o,
                                    error: u,
                                } = (0, sY.Q)({
                                    skuId: t,
                                    loadId: n,
                                    order: r,
                                    onSignFailure: i,
                                    onSetIsSubmitting: a,
                                });
                            return {
                                onRedeemVirtualCurrency: (0, m.useCallback)(
                                    (e) => {
                                        s(t, n, (n) => {
                                            (l?.({ entitlements: n, skuId: t }), e(n));
                                        });
                                    },
                                    [t, n, s, l],
                                ),
                                isRedeeming: o,
                                orbRedemptionError: u,
                            };
                        })({ skuId: l, loadId: f, order: p, onSignFailure: h, onSetIsSubmitting: E });
                    (0, m.useEffect)(() => {
                        g(A ?? null);
                    }, [A, g]);
                    let v = (0, nx.gN)(),
                        { emitOrbCheckoutPaymentFlowEvent: P } = (function (e) {
                            let {
                                    skuId: t,
                                    skuApplicationId: n,
                                    skuProductLine: l,
                                    orbProductContext: i,
                                    analyticsLocations: r,
                                    analyticsSourceLocation: a,
                                } = e,
                                { activitySessionId: s } = (0, n6.V)(),
                                { hasPaymentSources: o } = (0, b.j)(),
                                {
                                    loadId: u,
                                    startTime: d,
                                    discoverySessionId: p,
                                } = (0, I.t4)((e) => e.contextMetadata),
                                h = (0, nx.gN)(),
                                f = (0, m.useMemo)(
                                    () => ({
                                        load_id: u,
                                        discovery_session_id: p,
                                        application_id: n,
                                        sku_product_line: l,
                                        location: r,
                                        location_stack: r,
                                        sku_id: t,
                                        activity_session_id: s,
                                        payment_gateway: e1.ps.VIRTUAL_CURRENCY,
                                        ...(null != i && {
                                            price: i.orbPriceAmount ?? void 0,
                                            regular_price: i.orbPriceAmount ?? void 0,
                                        }),
                                        currency: eF.Yri.DISCORD_ORB,
                                        virtual_currency_balance: h,
                                        ...(null != a && { source: a }),
                                        ...{
                                            payment_type: eF.frM[eF.VVm.ONE_TIME],
                                            is_gift: !1,
                                            eligible_for_trial: !1,
                                            payment_modal_version: "v2",
                                            checkout_design: sZ.r.UNIFIED,
                                            checkout_flow: ei.C.ORB_CHECKOUT,
                                        },
                                    }),
                                    [u, p, s, t, n, l, r, a, i, h],
                                );
                            return {
                                emitOrbCheckoutPaymentFlowEvent: (0, m.useCallback)(
                                    (e, t) => {
                                        let n = Date.now() - d;
                                        e === eF.HAw.PAYMENT_FLOW_STARTED
                                            ? eT.default.track(eF.HAw.PAYMENT_FLOW_STARTED, {
                                                  ...f,
                                                  has_saved_payment_source: o,
                                                  payment_gateway: e1.ps.VIRTUAL_CURRENCY,
                                                  continue_session_initial_step: null,
                                              })
                                            : e === eF.HAw.PAYMENT_FLOW_LOADED
                                              ? eT.default.track(eF.HAw.PAYMENT_FLOW_LOADED, {
                                                    ...f,
                                                    has_saved_payment_source: o,
                                                    initial_step: c.pn.REVIEW,
                                                    duration_ms: n,
                                                })
                                              : e === eF.HAw.PAYMENT_FLOW_CANCELED
                                                ? eT.default.track(eF.HAw.PAYMENT_FLOW_CANCELED, {
                                                      ...f,
                                                      duration_ms: n,
                                                  })
                                                : e === eF.HAw.PAYMENT_FLOW_COMPLETED
                                                  ? eT.default.track(eF.HAw.PAYMENT_FLOW_COMPLETED, {
                                                        ...f,
                                                        duration_ms: n,
                                                    })
                                                  : e === eF.HAw.PAYMENT_FLOW_SUCCEEDED
                                                    ? eT.default.track(eF.HAw.PAYMENT_FLOW_SUCCEEDED, {
                                                          ...f,
                                                          duration_ms: n,
                                                      })
                                                    : eT.default.track(eF.HAw.PAYMENT_FLOW_FAILED, {
                                                          ...f,
                                                          duration_ms: n,
                                                          ...(null != t
                                                              ? { payment_error_code: t.code, error_message: t.message }
                                                              : {}),
                                                      });
                                    },
                                    [d, f, o],
                                ),
                            };
                        })({
                            skuId: l,
                            skuApplicationId: r,
                            skuProductLine: a,
                            orbProductContext: i,
                            analyticsLocations: s,
                            analyticsSourceLocation: n,
                        });
                    return (
                        (0, m.useEffect)(() => {
                            let e = u();
                            null != C && null != e && (P(eF.HAw.PAYMENT_FLOW_FAILED, C), d(null));
                        }, [C, P, u, d]),
                        {
                            onClickCheckout: (0, m.useCallback)(() => {
                                (d(v),
                                    P(eF.HAw.PAYMENT_FLOW_COMPLETED),
                                    S((e) => {
                                        (o(ep.h.COMPLETED), t(c.pn.CONFIRM, { fulfillment: { entitlements: e } }));
                                    }));
                            }, [S, o, v, P, t, d]),
                            isRedeeming: y,
                        }
                    );
                })({ skuId: n, handleStepChange: t, analyticsSourceLocation: l }),
                {
                    disabled: d,
                    tooltipText: p,
                    text: h,
                } = (function (e) {
                    let {
                            orbBalance: t,
                            orbPriceAmount: n,
                            isInTestMode: l = !1,
                            blockingOrderConstraintMessage: i,
                        } = e,
                        { disabled: r, tooltipText: a } = (0, m.useMemo)(
                            () =>
                                null == n
                                    ? { disabled: !0, tooltipText: V.intl.string(V.t["c/rcUu"]) }
                                    : !l && (null == t || n > t)
                                      ? { disabled: !0, tooltipText: V.intl.string(V.t.keFvXM) }
                                      : null != i
                                        ? { disabled: !0, tooltipText: i }
                                        : { disabled: !1, tooltipText: null },
                            [n, t, l, i],
                        );
                    return { disabled: r, tooltipText: a, text: s6() };
                })({
                    orbBalance: a,
                    orbPriceAmount: r,
                    isInTestMode: (0, sG.uS)(i),
                    blockingOrderConstraintMessage: (0, I.t4)((e) =>
                        e.getBlockingOrderConstraintMessage(V.intl.string(V.t.fqJZ11)),
                    ),
                });
            return {
                primaryButtonProps: (0, m.useMemo)(
                    () => ({ onClick: o, loading: u, text: h, disabled: d, tooltipText: p }),
                    [o, u, h, d, p],
                ),
                legalContent: (0, s.jsx)(s5, { skuId: n }),
                invoiceSummaryContent: null,
                invoiceTotalDueLabel: null,
                invoiceTotalDueValue: null,
            };
        })({ handleStepChange: n, skuId: t, analyticsSourceLocation: l });
    return (0, s.jsx)(ec.lo, { primaryButtonProps: i });
}
let on = (0, m.createContext)({ skuId: "" });
function ol() {
    return (0, m.useContext)(on);
}
let oi = { payment_gateway: e1.kM.VIRTUAL_CURRENCY, currency: eF.Yri.DISCORD_ORB },
    or = {
        CHECKOUT_FLOW: u.C.ORB_CHECKOUT,
        CHECKOUT_STEPS: {
            [c.pn.REVIEW]: (e) => {
                let { skuId: t } = ol(),
                    { handleStepChange: n, analyticsSourceLocation: l } = e,
                    i = (function (e) {
                        let { skuId: t } = e,
                            { isLoading: n } = sq({ skuId: t, shouldCaptureExceptions: !0 });
                        return {
                            isStepLoading: n,
                            upperInlineNoticeContent: (0, s.jsx)(s9, { skuId: t }),
                            purchaseItemContent: (0, s.jsx)(s4, { skuId: t }),
                            paymentMethodContent: (0, s.jsx)(s7, {}),
                            footerInlineNoticeContent: (0, s.jsx)(oe, { skuId: t }),
                            legalContent: (0, s.jsx)(s5, { skuId: t }),
                            invoiceSummaryContent: null,
                            invoiceTotalDueLabel: null,
                            invoiceTotalDueValue: null,
                        };
                    })({ skuId: t });
                return (0, s.jsxs)(s.Fragment, {
                    children: [
                        (0, s.jsx)(eV.dZ, { children: (0, s.jsx)(T.T_, { ...i }) }),
                        (0, s.jsx)(eV.UX, {
                            children: (0, s.jsx)(ot, { skuId: t, handleStepChange: n, analyticsSourceLocation: l }),
                        }),
                    ],
                });
            },
        },
        TENANT_PROVIDER_CONFIGS: {
            tenantProvidesCheckoutRoot: !1,
            CustomTenantProvider: (e) => {
                let { skuId: t, children: n } = e,
                    l = (0, m.useMemo)(() => ({ skuId: t }), [t]);
                return (0, s.jsx)(on.Provider, { value: l, children: n });
            },
            TenantPaymentModalRenderer: (e) => {
                let { originalPaymentModalProps: t, renderPaymentModal: n } = e,
                    { skuId: l } = ol(),
                    { orbProductContext: i, skuProductLine: r } = sq({ skuId: l }),
                    a = (function (e) {
                        let { orbProductContext: t, skuProductLine: n, overrideAnalyticParams: l } = e;
                        return {
                            analyticsDataOverride: (0, m.useMemo)(
                                () => ({
                                    ...l,
                                    sku_product_line: n ?? void 0,
                                    ...(null != t && {
                                        price: t.orbPriceAmount ?? void 0,
                                        regular_price: t.orbPriceAmount ?? void 0,
                                    }),
                                }),
                                [t, n, l],
                            ),
                        };
                    })({ orbProductContext: i, skuProductLine: r, overrideAnalyticParams: oi });
                return n({ ...t, ...a });
            },
            overrideAnalyticParams: oi,
        },
    },
    oa = {
        [u.C.ORB_CHECKOUT]: {
            flowType: u.C.ORB_CHECKOUT,
            implemented: !0,
            purchaseType: eF.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: or,
        },
        [u.C.COLLECTIBLES_CHECKOUT]: {
            flowType: u.C.COLLECTIBLES_CHECKOUT,
            implemented: !0,
            purchaseType: eF.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: lJ,
        },
        [u.C.SLAYER_STOREFRONT_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.SLAYER_STOREFRONT_CHECKOUT,
            purchaseType: eF.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: sw,
        },
        [u.C.PREMIUM_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.PREMIUM_CHECKOUT,
            purchaseType: eF.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: ar,
        },
        [u.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT,
            purchaseType: eF.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: sa,
        },
        [u.C.PREMIUM_APPS_OTP_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.PREMIUM_APPS_OTP_CHECKOUT,
            purchaseType: eF.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: ay,
        },
        [u.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT,
            purchaseType: eF.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: aF,
        },
        [u.C.GUILD_PRODUCT_CHECKOUT]: {
            implemented: !0,
            purchaseType: eF.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: nK,
            flowType: u.C.GUILD_PRODUCT_CHECKOUT,
        },
        [u.C.GUILD_ROLE_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.GUILD_ROLE_CHECKOUT,
            TENANT_CHECKOUT_FLOW_CONFIG: i8,
            purchaseType: eF.VVm.SUBSCRIPTION,
        },
        [u.C.GUILD_BOOST_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.GUILD_BOOST_CHECKOUT,
            purchaseType: eF.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: nj,
        },
        [u.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT]: {
            implemented: !0,
            flowType: u.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT,
            purchaseType: eF.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: et,
        },
        [u.C.PAST_DUE_MAGIC_LINK_CHECKOUT]: { implemented: !1, flowType: u.C.PAST_DUE_MAGIC_LINK_CHECKOUT },
    };
