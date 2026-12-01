n.d(t, { Y: () => sI });
var l,
    i,
    r = n(477900),
    a = n(793574),
    s = n(998312),
    o = n(166532),
    u = n(491057),
    c = n(582128),
    d = n(786300);
let [m, p] = (0, d.A)();
function h(e) {
    let {
            serverName: t,
            regionId: n,
            gameId: l,
            gameName: i,
            isPlanChange: a = !1,
            isPlanUpgrade: s = !1,
            onBack: o,
            children: u,
        } = e,
        d = c.useMemo(() => {
            let e = {};
            return ("" !== t && (e.game_server_name = t), "" !== n && (e.game_server_region = n), e);
        }, [t, n]),
        p = c.useMemo(
            () => ({
                subscriptionMetadataRequest: d,
                gameId: l,
                gameName: i,
                isPlanChange: a,
                isPlanUpgrade: s,
                onBack: o,
            }),
            [d, l, i, a, s, o],
        );
    return (0, r.jsx)(m.Provider, { value: p, children: u });
}
var C = n(660505),
    f = n(71804),
    E = n(558620),
    S = n(682689),
    g = n(834730),
    I = n(860841),
    y = n(854354),
    A = n(987666),
    P = n(886767),
    v = n(482419),
    x = n(69882),
    _ = n(202475),
    T = n(473617),
    b = n(818824),
    N = n(596034),
    j = n(669510),
    R = n(602787),
    O = n(232423),
    L = n(216641),
    M = n(563020),
    k = n(448645),
    w = n(580630);
n(321073);
var D = n(855986),
    U = n(403581),
    G = n(677959),
    F = n(287809),
    B = n(269249),
    H = n(792996);
function W(e, t) {
    let { nitroPriceLabel: n, nitroPriceAmount: l, standardPriceAmount: i } = e;
    return t && null != n && null != l && null != i && l < i;
}
let V = {
    standardPriceLabel: void 0,
    nitroPriceLabel: void 0,
    standardPriceAmount: void 0,
    nitroPriceAmount: void 0,
    priceCurrency: void 0,
};
function Y(e) {
    let t = (0, E.A)(),
        { games: n } = (0, B.Y)();
    return c.useMemo(() => {
        let l, i;
        if (null == t || null == e) return V;
        let { subscriptionPlanInvoiceItem: r } = (0, M.Sb)(e, t.id),
            a = r?.subscriptionPlanPrice;
        if (null == a) return V;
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
            nitroPriceLabel: H.intl.formatToPlainString(H.t.AbOLNu, { price: (0, w.$g)(a, s) }),
            standardPriceAmount: i,
            nitroPriceAmount: a,
            priceCurrency: s,
        };
    }, [t, e, n]);
}
var K = n(53776),
    Z = n(60498);
function q(e) {
    let { fallback: t, invoicePreview: n } = e,
        { gameName: l } = p(),
        i = (0, E.A)(),
        a = W(
            Y(n),
            (0, D.bG)([F.default], () => k.Ay.canUseShopDiscounts(F.default.getCurrentUser())),
        ),
        s = null != i ? n.findInvoiceItemByPlanId(i.id) : null;
    if (null == s) return t;
    let o = s.subscriptionPlanPrice * s.quantity,
        u = n.subtotal - o,
        c = 0 !== u;
    if (!a && !c) return t;
    let d = [
        {
            id: "subscription",
            label: H.intl.formatToPlainString(K.default["6AKZvg"], { gameName: l }),
            amount: o,
            lineItemType: "main",
            valueIcon: a ? U.NitroWheelIcon : void 0,
        },
    ];
    return (
        c &&
            d.push({
                id: "proration",
                label: H.intl.string(K.default["0PL2mz"]),
                amount: u,
                lineItemType: "adjustment",
                tooltip: H.intl.string(H.t.JmwQJM),
            }),
        d.push({ id: "tax", label: H.intl.string(H.t.jiRvC7), amount: n.tax }),
        (0, r.jsx)(G.Vm, { label: H.intl.string(Z.default.eoXh7B), lineItems: d, currency: n.currency })
    );
}
var z = n(349085),
    $ = n(219940);
function Q(e) {
    let { planName: t, invoicePreview: n } = e,
        { gameId: l, gameName: i } = p(),
        a = Y(n),
        s = (0, z.A)(l, "cover"),
        o = W(
            a,
            (0, D.bG)([F.default], () => k.Ay.canUseShopDiscounts(F.default.getCurrentUser())),
        ),
        u = null != s ? (0, r.jsx)("img", { className: $.I, src: s, alt: "" }) : void 0;
    return (0, r.jsx)(G.f7, {
        graphic: u,
        omitDefaultIconBackground: !0,
        label: H.intl.formatToPlainString(K.default["6AKZvg"], { gameName: i }),
        description: t,
        price: a.nitroPriceLabel ?? a.standardPriceLabel ?? "",
        PriceIcon: o ? U.NitroWheelIcon : void 0,
        priceSubText: o ? a.standardPriceLabel : null,
        priceSubTextHasStrikethrough: !0,
    });
}
function J(e) {
    let { verifiedPlanId: t, selectedPlan: n, handlePaymentSourceAdd: l } = e,
        {
            checkoutPriceOptions: i,
            checkoutInvoiceError: a,
            activeSubscription: s,
        } = (0, S.t4)((e) => ({
            checkoutPriceOptions: e.checkoutPriceOptions,
            checkoutInvoiceError: e.checkoutInvoiceError,
            activeSubscription: e.activeSubscription,
        })),
        { isPlanChange: o, isPlanUpgrade: u } = p(),
        d = o && !u,
        m = c.useMemo(() => {
            if (!o || null == s || 0 === s.items.length) return;
            let [e] = s.items;
            return [{ ...e, quantity: 1, planId: t }];
        }, [o, s, t]),
        { discriminatedInvoicePreview: h, purchaseDisabled: C } = (function (e) {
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
                    primaryInvoicesError: d,
                    discriminatedInvoicePreview: m,
                    activeSubscription: p,
                    setPurchasePreviewError: h,
                } = (0, S.t4)((e) => ({
                    setFetchCheckoutInvoicePreviewRequest: e.setFetchCheckoutInvoicePreviewRequest,
                    setFetchRenewalInvoicePreviewRequest: e.setFetchRenewalInvoicePreviewRequest,
                    discriminatedInvoicePreview: e.getGenericDiscriminatedInvoicePreview({
                        invoiceTypeDiscriminator: I.u$.SUBSCRIPTION_NEW_PURCHASE,
                    }),
                    primaryInvoicesError: e.get("primaryInvoicesError"),
                    activeSubscription: e.activeSubscription,
                    setPurchasePreviewError: e.setPurchasePreviewError,
                })),
                {
                    purchaseDisabled: C,
                    preventInvoiceFetch: f,
                    newItems: E,
                } = (0, T.TP)({ selectedPlanId: t, priceOptions: n }),
                { checkoutInvoiceRequestParams: g, renewalInvoiceRequestParams: y } = (0, T.jq)({
                    items: r ?? E,
                    preventFetch: f,
                    priceOptions: n,
                    trialId: l,
                    subscriptionMetadata: i,
                }),
                A = null != p ? p.id : void 0,
                P = c.useMemo(
                    () => ({
                        type: "subscription_checkout_invoice",
                        params: { ...g, subscriptionId: s ? A : void 0, renewal: a ?? !1 },
                    }),
                    [g, a, s, A],
                ),
                v = c.useMemo(() => ({ type: "subscription_renewal_invoice", params: y }), [y]);
            return (
                c.useEffect(() => {
                    o(P);
                }, [P, o]),
                c.useEffect(() => {
                    u(v);
                }, [v, u]),
                c.useEffect(() => {
                    h(d);
                }, [d, h]),
                { discriminatedInvoicePreview: m, purchaseDisabled: C }
            );
        })({
            selectedPlanId: t,
            priceOptions: i,
            newItemsOverride: m,
            immediateInvoiceUsesRenewal: d,
            previewAsSubscriptionUpdate: o,
        }),
        { immediateDelivery: f } = (0, b.U)(),
        { discountOffer: E } = (0, R.i)(),
        { paymentSources: D } = (0, _.j)(),
        { paymentGatewayRestrictions: U } = (0, _.Y)(),
        G = i.paymentSourceId,
        F = (0, L.g)(D, G),
        B = (0, k.J$)(G),
        W = null != h && "invoicePreview" in h ? h.invoicePreview : null,
        V = (0, r.jsx)(Q, { planName: n.name, invoicePreview: W }),
        Y = d
            ? (0, r.jsx)(g.E, {
                  variant: "body-sm/medium",
                  color: "text-muted",
                  tag: "p",
                  children: H.intl.string(K.default.MmcIbA),
              })
            : null,
        z = {
            shouldShowGlobalNotices: !0,
            purchaseItemContent: V,
            paymentMethodContent: (0, r.jsx)(P.N, {
                label: H.intl.string(H.t["u+Cw58"]),
                onPaymentSourceAdd: l,
                disabled: C,
                additionalPaymentSourceDropdownProps: { paymentGatewayRestrictions: U },
            }),
            upperInlineNoticeProps: null != Y ? { directContent: Y, key: "gsh-plan-change-notice" } : void 0,
        };
    if (null == h && null != a) return (0, r.jsx)(x.T_, { ...z, legalContent: null });
    if (null == h || h.type === I.u$.LOADING) return (0, r.jsx)(x.Ed, { shouldShowUnifiedHeader: !0 });
    let $ = (0, r.jsx)(v.k, {
            discriminatedInvoicePreview: h,
            subscriptionPlan: n,
            subscriptionTrial: void 0,
            isPrepaidPaymentSource: B,
        }),
        J = h.invoicePreview,
        X =
            (E?.discount != null && (0, M.Ro)(J, E.discount.id)) || J.invoiceItems.some((e) => e.discounts.length > 0)
                ? $
                : (0, r.jsx)(q, { fallback: $, invoicePreview: J }),
        ee = null;
    if (!B && I.ME.has(h.type) && "renewalInvoicePreview" in h && null != h.renewalInvoicePreview) {
        let e = (0, O.Gj)(h.invoicePreview, h.renewalInvoicePreview, void 0, { isSubscriptionUpdate: null != s });
        ee = (0, r.jsx)(j._, { ...e });
    }
    let et = "renewalInvoicePreview" in h ? h.renewalInvoicePreview : null,
        en =
            d && null != et && null != s
                ? (0, r.jsx)(N._, {
                      immediateDelivery: f,
                      paymentSourceType: F,
                      variant: {
                          type: N.I.Subscription,
                          purchaseButtonText: H.intl.string(K.default.UGbET9),
                          totalDue: 0,
                          renewalPrice: et.total,
                          currency: h.invoicePreview.currency,
                          interval: n.interval,
                          intervalCount: n.intervalCount,
                          startDate: s.currentPeriodEnd,
                      },
                  })
                : (0, r.jsx)(A.$, {
                      activeSubscription: s,
                      plan: n,
                      paymentSourceType: F,
                      discriminatedInvoicePreview: h,
                      discountOffer: E,
                      unifiedLegalType: N.I.Subscription,
                  }),
        el = d ? (0, w.$g)(0, h.invoicePreview.currency) : (0, y.kw)({ subscriptionInvoiceRecord: h.invoicePreview });
    return (0, r.jsx)(x.T_, {
        ...z,
        subscriptionDetailsContent: ee,
        invoiceSummaryContent: X,
        legalContent: en,
        invoiceTotalDueValue: el,
        invoiceTotalDueLabel: H.intl.string(Z.default.R0cZsM),
    });
}
let X = {
    CHECKOUT_FLOW: s.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT,
    CHECKOUT_STEPS: {
        [o.pn.REVIEW]: function (e) {
            let { subscriptionMetadataRequest: t, isPlanChange: n, isPlanUpgrade: l, onBack: i } = p(),
                a = (0, E.A)(),
                { selectedPlanId: s, selectedSkuId: o } = (0, S.t4)((e) => ({
                    selectedPlanId: e.selectedPlanId,
                    selectedSkuId: e.selectedSkuId,
                })),
                { handlePaymentSourceAdd: u } = e,
                d = (0, S.t4)((e) => e.getEffectivePlanGroup()),
                m = n
                    ? l
                        ? H.intl.string(K.default.yUWVlo)
                        : H.intl.string(K.default.UGbET9)
                    : H.intl.string(H.t.YScQSF),
                h = c.useMemo(() => ({ variant: "active", text: m, dataTestId: "purchase" }), [m]),
                g = c.useCallback(() => {
                    if (null == a)
                        throw new f.v({
                            message: "Expected plan to be selected",
                            extraSentryInformation: { selectedPlanId: s, selectedSkuId: o },
                        });
                    return (0, r.jsx)(J, { handlePaymentSourceAdd: u, verifiedPlanId: a.id, selectedPlan: a });
                }, [a, s, o, u]),
                I = c.useCallback(() => {
                    (e.handleClose(), i?.());
                }, [e, i]),
                y = c.useMemo(
                    () => ({
                        onBack: I,
                        tenantProvidedReviewButtonProps: h,
                        metadata: t,
                        backButtonEligible: null != i,
                        planGroup: d,
                    }),
                    [I, h, t, i, d],
                );
            return (0, r.jsx)(C.Y, { ...e, renderStepBody: g, tenantCheckoutFooterProps: y });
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
                    isPlanChange: a,
                    isPlanUpgrade: s,
                    onBack: o,
                },
                children: c,
            } = e;
            return (0, r.jsx)(h, {
                serverName: t,
                regionId: n,
                gameId: l,
                gameName: i,
                isPlanChange: a,
                isPlanUpgrade: s,
                onBack: o,
                children: (0, r.jsx)(u.Qt, { children: c }),
            });
        },
        tenantProvidesCheckoutRoot: !1,
        tenantAnalyticsLocation: a.A.GAME_SERVER_SETUP_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { step: t } = e;
        return t === o.pn.CONFIRM ? (0, r.jsx)("div", {}) : null;
    },
};
var ee = n(444927),
    et = n(964486),
    en = n(120700),
    el = n(199453),
    ei = n(624413),
    er = n(211083),
    ea = n(883645),
    es = n(584160),
    eo = n(169797),
    eu = n(832286),
    ec = n(958340),
    ed = n(566980),
    em = n(71393),
    ep = n(178368),
    eh = n(166403),
    eC = n(473145),
    ef = n(636441),
    eE = n(88671),
    eS = n(750922),
    eg = n(430993),
    eI = n(86379),
    ey = n(500597),
    eA = n(655857),
    eP = n(534479),
    ev = n(121005),
    ex = n(129230),
    e_ = n(671334),
    eT = n(295405);
let [eb, eN, ej] = (0, d.A)();
function eR(e) {
    let {
            initialNumGuildBoostsToPurchase: t,
            disablePremiumUpsell: n = !1,
            closeGuildPerksModal: l,
            children: i,
            guildId: a,
            analyticsLocation: s,
            analyticsSourceLocation: o,
            applicationId: u,
            intent: d,
            onSubscribeComplete: m,
        } = e,
        [p, h] = c.useState(!0),
        C = (0, ee.A)(() => Date.now()),
        f = (0, ee.A)(() => (0, eC.D$)(ep.A.boostSlots).length),
        {
            activeSubscription: E,
            setQuantity: g,
            selectedSkuId: I,
        } = (0, S.t4)((e) => ({
            activeSubscription: e.activeSubscription,
            setQuantity: e.setQuantity,
            selectedSkuId: e.selectedSkuId,
        }));
    c.useEffect(() => {
        null != I && g(t);
    }, [I]);
    let y = (0, D.bG)([eh.A], () => eh.A.hasFetchedSubscriptions()),
        A = (0, D.bG)([eT.A], () => eT.A.defaultPaymentSourceId),
        P = null != E ? E.paymentSourceId : null,
        v = (0, e_.p)(null != P ? P : y ? A : null),
        x = c.useMemo(
            () => ({
                disablePremiumUpsell: n,
                closeGuildPerksModal: l,
                guildId: a,
                addPaymentMethodStepState: v,
                premiumSubscriptionPaymentSourceId: P,
                analyticsLocation: s,
                analyticsSourceLocation: o,
                forceDisableSubmitButton: p,
                setForceDisableSubmitButton: h,
                applicationId: u,
                intent: d,
                onSubscribeComplete: m,
                flowStartTime: C,
                existingAvailableSlotCount: f,
            }),
            [n, l, a, v, P, s, o, p, u, d, m, C, f],
        );
    return (0, r.jsx)(eb.Provider, { value: x, children: i });
}
var eO = n(160946),
    eL = n(253390),
    eM = n(97352),
    ek = n(615396),
    ew = n(682901);
function eD() {
    let { activeSubscription: e, quantity: t } = (0, S.t4)((e) => ({
            activeSubscription: e.activeSubscription,
            quantity: e.quantity,
        })),
        n = (0, D.bG)([eM.A], () => null == e || null != eM.A.get(e.planId)),
        l = (0, eO.Y)(),
        i = (0, D.bG)([eM.A], () => (null != e ? (0, ek.c9)(e.planId) : null)),
        r = c.useMemo(
            () => (null != e && n && l ? (0, eL.v)(e, t) : [{ planId: ew.gD.PREMIUM_MONTH_GUILD, quantity: t }]),
            [e, n, l, t],
        ),
        a = c.useMemo(
            () =>
                r.find((e) => {
                    let { planId: t } = e;
                    return ew.pW.has(t);
                })?.planId ?? ew.gD.PREMIUM_MONTH_GUILD,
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
var eU = n(652215),
    eG = n(278651);
function eF(e) {
    let { message: t } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eo.s3, { title: H.intl.string(H.t.q9EGps) }),
            (0, r.jsx)(eg.c, { children: (0, r.jsx)("p", { className: eG.C, children: t }) }),
        ],
    });
}
function eB(e) {
    let { handleStepChange: t } = e,
        n = (0, S.t4)((e) => e.activeSubscription),
        { guildId: l, analyticsLocation: i } = eN(),
        a = (0, eI.Hp)(),
        s = (0, ev.A)(),
        { hasFetchedRelatedSubscriptionPlans: u, displayCurrency: d } = (0, eA.Jn)(),
        { hasFetchedPremiumSubscriptionPlan: m } = eD(),
        p = null != n && null != n.renewalMutations,
        h = null != n && n.isPausedOrPausePending && !n.isPausedAllowsUpdatesButNotResume,
        C = !s || !u || !m || null == d || "" === d;
    return ((0, et.Ay)(() => {
        p && ex.default.track(eU.HAw.PREMIUM_GUILD_PENDING_MODAL, { location: i, guild_id: l });
    }),
    c.useEffect(() => {
        C || a || h || p || t(o.pn.PLAN_SELECT);
    }, [C, a, h, p, t]),
    h)
        ? (0, r.jsx)(eF, { message: H.intl.string(H.t.mOWsF1) })
        : p
          ? (0, r.jsx)(eF, { message: H.intl.string(H.t.npfhh0) })
          : C
            ? (0, r.jsx)(eP.A, {})
            : a
              ? (0, r.jsx)(ey.oO, {})
              : null;
}
var eH = n(482132),
    eW = n(284009),
    eV = n.n(eW),
    eY = n(364840),
    eK = n(331322),
    eZ = n(123292),
    eq = n(38021),
    ez = n(821609),
    e$ = n(312335),
    eQ = n(659746),
    eJ = n(975571),
    eX = n(26279),
    e0 = n(818348),
    e2 = n(75048);
function e1(e) {
    let {
        currentStep: t,
        backStep: n,
        handleStepChange: l,
        primaryButtonProps: i,
        secondaryButton: a,
        legacySubmitButton: s,
    } = e;
    return t === o.pn.CONFIRM
        ? null
        : t === o.pn.REVIEW
          ? (eV()(null != i, "Missing primaryButtonProps for review step"),
            (0, r.jsx)(eo.lo, { onBackClick: null != n ? () => l(n) : void 0, primaryButtonProps: i }))
          : (0, r.jsx)(eY.j, {
                children: (0, r.jsxs)(eK.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: null != n ? "space-between" : "end",
                    fullWidth: !0,
                    children: [
                        null != n
                            ? (0, r.jsx)(eZ.Q, {
                                  text: H.intl.string(H.t["13/7kX"]),
                                  onClick: () => l(n),
                                  variant: "secondary",
                              })
                            : null,
                        (0, r.jsxs)(eK.B, {
                            direction: "horizontal",
                            align: "center",
                            justify: "space-between",
                            ...(t === o.pn.PLAN_SELECT ? { gap: 8 } : {}),
                            fullWidth: !1,
                            children: [a, s],
                        }),
                    ],
                }),
            });
}
function e3(e) {
    let t,
        {
            onClose: n,
            guild: l,
            guildBoostQuantity: i,
            isTransfer: a = !1,
            withAnimation: s = !0,
            paymentSourceType: o,
            didPurchaseOnFractionalPremium: u = !1,
            fallbackGuildName: d,
            customCheckoutFlow: m,
        } = e,
        { theme: p } = (0, eq.wR)(),
        [h, C] = c.useState(e$.V1.Scenes.ENTRY),
        [f, E] = c.useState(!1),
        S = l?.name ?? d;
    return (
        (t = a
            ? null == S
                ? H.intl.format(H.t.P52e1r, {})
                : H.intl.format(H.t["4UnIk9"], { guildName: S })
            : u
              ? H.intl.format(H.t.gFaKd1, { helpCenterLink: eJ.A.getArticleURL(eU.MVz.FRACTIONAL_PREMIUM_ABOUT) })
              : null == S
                ? H.intl.format(H.t.SZ5ohR, { guildSubscriptionQuantity: i })
                : H.intl.format(H.t.GxK3Mv, { guildName: S, guildSubscriptionQuantity: i })),
        (0, r.jsxs)("div", {
            className: e2.RP,
            children: [
                s
                    ? (0, r.jsx)(e$.V1, {
                          className: e2.ud,
                          nextScene: h,
                          onScenePlay: (e) => {
                              if (!f)
                                  switch (e) {
                                      case e$.V1.Scenes.ENTRY:
                                          return C(e$.V1.Scenes.IDLE);
                                      case e$.V1.Scenes.IDLE:
                                          return C(e$.V1.Scenes.SUCCESS);
                                      case e$.V1.Scenes.SUCCESS:
                                          return (E(!0), C(e$.V1.Scenes.IDLE));
                                  }
                          },
                          pauseWhileUnfocused: !1,
                      })
                    : null,
                (0, r.jsx)(eQ.Ay, {
                    className: e2.E,
                    theme: p,
                    premiumType: ew.PremiumTypes.TIER_2,
                    type: e0.Nc.has(o ?? e0.he.UNKNOWN)
                        ? eQ.Ay.Types.PREMIUM_PAYMENT_STARTED
                        : eQ.Ay.Types.GUILD_BOOST_APPLIED,
                }),
                (0, r.jsx)(g.E, {
                    variant: "body-md/medium",
                    color: "interactive-text-default",
                    className: e2.xR,
                    children: t,
                }),
                m === eX.uH.META_QUEST_WEB_REDIRECT_CHECKOUT
                    ? (0, r.jsx)(g.E, {
                          variant: "body-md/medium",
                          color: "interactive-text-default",
                          className: e2.xR,
                          children: (0, r.jsxs)("p", {
                              children: [H.intl.string(H.t.bIVRSQ), " ", H.intl.string(H.t["0UJqOy"])],
                          }),
                      })
                    : (0, r.jsx)(ez.$, {
                          variant: "primary",
                          text:
                              m === eX.uH.MOBILE_WEB_REDIRECT_CHECKOUT
                                  ? H.intl.string(H.t.sRApon)
                                  : H.intl.string(H.t["/iTxgz"]),
                          onClick: n,
                      }),
            ],
        })
    );
}
function e4(e) {
    let { handleClose: t } = e,
        { guildId: n, addPaymentMethodStepState: l, existingAvailableSlotCount: i } = eN(),
        {
            activeSubscription: a,
            startingFractionalPremiumEndsAt: s,
            customCheckoutFlow: o,
            paymentSourceId: u,
            quantity: c,
        } = (0, S.t4)((e) => ({
            activeSubscription: e.activeSubscription,
            startingFractionalPremiumEndsAt: e.startingFractionalPremiumEndsAt,
            customCheckoutFlow: e.customCheckoutFlow,
            paymentSourceId: e.paymentSourceId,
            quantity: e.quantity,
        })),
        d = (0, D.bG)([ec.A], () => (null != n ? ec.A.getGuild(n) : void 0), [n]),
        m = null != n ? em.A.getGuild(n) : null,
        p = (0, ee.A)(() => (0, ek.b2)(s)),
        h = (0, D.bG)([eM.A], () => (null != a ? (0, ek.c9)(a.planId) : null)),
        { paymentSources: C } = l,
        f = (0, L.g)(C, u),
        E = null != m ? m.name : null != d ? d.name : void 0,
        g = p && null != h && !ew.YV.has(h.id);
    return (0, r.jsx)(eH.dZ, {
        children: (0, r.jsx)(e3, {
            guild: m,
            guildBoostQuantity: c + i,
            onClose: t,
            withAnimation: !1,
            paymentSourceType: f,
            fallbackGuildName: E,
            didPurchaseOnFractionalPremium: g,
            customCheckoutFlow: o,
        }),
    });
}
var e7 = n(683071),
    e6 = n(87719),
    e8 = n(503698),
    e5 = n.n(e8),
    e9 = n(118751),
    te = n(646514),
    tt = n(408278),
    tn = n(834040),
    tl = n(499373),
    ti = n(320448),
    tr = n(534514),
    ta = n(104510),
    ts = n(866665),
    to = n(695366),
    tu = n(289873),
    tc = n(726656),
    td = n(688810),
    tm = n(531260),
    tp = n(666646),
    th = n(404374),
    tC = n(543767),
    tf = n(881489),
    tE = n(620295),
    tS = n(774962),
    tg = n(477421),
    tI = n(77528),
    ty = n(781949),
    tA = n(361567);
function tP() {
    return (0, r.jsxs)("div", {
        className: e5()(tA.dt, tA.dE),
        children: [
            (0, r.jsx)("img", {
                src: "https://cdn.discordapp.com/assets/content/0253ce7b3c383fba5cadfd162724ef1769e45a69203a87698bf89d6b87a53acd.svg",
                alt: "reverse trial unlock",
                className: tA.qq,
            }),
            (0, r.jsx)(g.E, { variant: "body-sm/medium", className: tA.tD, children: H.intl.format(H.t.f5VHKm, {}) }),
        ],
    });
}
var tv = n(773669),
    tx = n(517352),
    t_ = n(28863),
    tT = n(406810),
    tb = n(641436),
    tN = n(807098),
    tj = n(637706),
    tR = n(788883),
    tO = n(7667),
    tL = n(396559);
function tM() {
    let e = (0, tb.uF)(tx.oW.GUILD_BOOST_CHECKOUT_BANNER),
        t = (0, tN.T)(e?.surface.asset),
        { countdownText: n, terms: l } = (0, tO.A)(e?.promotionId ?? "");
    if (null == e) return null;
    let { surface: i, id: a, promotionId: s, componentType: o } = e,
        u = (0, tj.C)(i.helpArticle, ""),
        c = [i.body, l].filter((e) => "" !== e).join(" ");
    return (0, r.jsxs)("div", {
        className: tL.kL,
        children: [
            (0, r.jsx)(tR.A, { componentType: o, componentId: a, promotionId: s }),
            (0, r.jsxs)("div", {
                className: tL.Qs,
                children: [
                    null != t && "" !== t && (0, r.jsx)("img", { src: t, className: tL.LY, alt: "" }),
                    (0, r.jsxs)("div", {
                        className: tL.er,
                        children: [
                            (0, r.jsx)(g.E, { variant: "body-sm/semibold", color: "text-default", children: i.header }),
                            (0, r.jsxs)(g.E, {
                                variant: "body-xs/medium",
                                color: "text-muted",
                                children: [
                                    c,
                                    null != u &&
                                        (0, r.jsxs)(r.Fragment, {
                                            children: [
                                                "" !== c && " ",
                                                (0, r.jsx)(t_.Anchor, {
                                                    className: tL.nf,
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
                (0, r.jsxs)("div", {
                    className: tL.qW,
                    children: [
                        (0, r.jsx)(tT.ClockIcon, {
                            size: "custom",
                            width: 12,
                            height: 12,
                            color: "currentColor",
                            className: tL.y,
                        }),
                        (0, r.jsx)(g.E, { variant: "body-xs/semibold", color: "text-default", children: n }),
                    ],
                }),
        ],
    });
}
var tk = n(462887),
    tw = n(736653),
    tD = n(347005);
function tU(e) {
    let { children: t } = e,
        n = (0, tk.M)((0, tw.Ay)());
    return (0, r.jsxs)("div", {
        className: tD.v,
        children: [
            (0, r.jsx)(U.NitroWheelIcon, { size: "sm", color: "currentColor" }),
            (0, r.jsx)(g.E, {
                variant: "body-sm/medium",
                color: n ? "text-default" : "text-overlay-dark",
                children: t,
            }),
        ],
    });
}
var tG = n(155718),
    tF = n(417604),
    tB = n(744615),
    tH = n(241989),
    tW = n(874638),
    tV = n(24659);
function tY(e) {
    let {
            paymentSourceType: t,
            premiumSubscriptionPlan: n,
            renewalPrice: l,
            totalDue: i,
            currency: a,
            startDate: s,
        } = e,
        { immediateDelivery: o } = (0, b.U)();
    return (0, r.jsx)(N._, {
        variant: {
            type: N.I.Subscription,
            purchaseButtonText: H.intl.string(H.t.eUEeCt),
            totalDue: i,
            renewalPrice: l,
            currency: a,
            interval: n.interval,
            intervalCount: n.intervalCount,
            startDate: s,
        },
        paymentSourceType: t,
        immediateDelivery: o,
    });
}
function tK(e) {
    return H.intl.format(H.t.IeaYqg, { endDate: e });
}
function tZ(e) {
    let { text: t, className: n } = e;
    return (0, r.jsxs)("div", {
        className: n,
        children: [
            (0, r.jsx)("div", { className: e2.bU }),
            (0, r.jsx)(g.E, { variant: "body-sm/normal", className: e2.b7, children: t }),
            (0, r.jsx)("div", { className: e2.bU }),
        ],
    });
}
function tq(e) {
    let {
            originalAmount: t,
            basePlanAdjustment: n,
            basePlanInvoiceItems: l,
            guildBoostingAdjustment: i,
            checkoutInvoicePreview: a,
        } = e,
        s = (function (e) {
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
                label: H.intl.formatToPlainString(H.t.a3cAOg, {
                    numGuildSubscriptions: t,
                    planName: (0, k.Mn)(n.id, !1, l),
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
            label: H.intl.formatToPlainString(H.t.ZSVged, { planName: (0, k.RH)(l[0].subscriptionPlanId) }),
            tooltip: H.intl.string(H.t.JmwQJM),
            amount: n,
            lineItemType: "adjustment",
        }),
        0 !== i &&
            o.push({
                id: "guild-boosting-adjustment",
                label: H.intl.string(H.t["+as5ZZ"]),
                tooltip: H.intl.string(H.t.JmwQJM),
                amount: i,
                lineItemType: "adjustment",
            }),
        0 !== a.tax && o.push({ id: "tax", label: H.intl.string(H.t.jiRvC7), amount: a.tax, lineItemType: "tax" }));
    let { lineItems: u, currency: c } = (0, O.EA)({ id: "main-line-item", amount: t, ...s }),
        d = [...u, ...o];
    return (0, r.jsx)(tB.Vm, {
        defaultExpanded: !0,
        label: H.intl.string(Z.default.eoXh7B),
        lineItems: d,
        currency: c,
    });
}
function tz(e) {
    let { isSubscriptionUpdate: t, premiumSubscription: n, checkoutInvoicePreview: l, renewalInvoicePreview: i } = e;
    return null != n
        ? (0, r.jsx)(tV.Hc, { currentInvoice: l, renewalInvoice: i, isUpdate: t })
        : (0, r.jsx)(tV.Hc, { renewalInvoice: i });
}
function t$(e) {
    let {
            guildId: t,
            paymentSources: n,
            priceOptions: l,
            currentPremiumSubscription: i,
            premiumSubscriptionPaymentSourceId: s,
            premiumSubscriptionPlan: o,
            newAdditionalPlans: u,
            paymentSourceId: d,
            setPaymentSourceId: m,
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
                s = (0, D.bG)(
                    [em.A, ec.A],
                    () => {
                        let e = em.A.getGuild(t);
                        return null != e ? e : ec.A.isGuildFetching(t) ? null : ec.A.getGuild(t);
                    },
                    [t],
                ),
                o = i.interval,
                u = i.intervalCount,
                d = (0, D.bG)([eM.A], () => eM.A.getForSkuAndInterval((0, k.mH)(ew.pe.GUILD), o, u));
            eV()(null != d, "Missing guildBoostingSubscriptionPlan");
            let m = (0, k.J$)(n.paymentSourceId),
                p = (0, tf.ds)(),
                h = c.useMemo(() => {
                    if (null != l) {
                        let e = r[0];
                        return (0, k.Om)(l, e.quantity, e.planId);
                    }
                    return r;
                }, [l, r]),
                { analyticsLocations: C } = (0, td.Ay)(),
                {
                    setFetchCheckoutInvoicePreviewRequest: f,
                    setFetchRenewalInvoicePreviewRequest: E,
                    checkoutInvoicePreview: g,
                    renewalInvoicePreview: I,
                } = (0, S.t4)((e) => ({
                    setFetchCheckoutInvoicePreviewRequest: e.setFetchCheckoutInvoicePreviewRequest,
                    setFetchRenewalInvoicePreviewRequest: e.setFetchRenewalInvoicePreviewRequest,
                    checkoutInvoicePreview: e.checkoutInvoicePreview,
                    renewalInvoicePreview: e.renewalInvoicePreview,
                })),
                y = null != l ? l.id : void 0,
                { checkoutInvoicePreviewRequest: A, renewalInvoicePreviewRequest: P } = c.useMemo(() => {
                    let e = {
                        subscriptionId: y,
                        items: h,
                        paymentSourceId: n.paymentSourceId,
                        currency: void 0,
                        analyticsLocations: C,
                    };
                    return {
                        checkoutInvoicePreviewRequest: {
                            type: "subscription_checkout_invoice",
                            params: {
                                ...e,
                                renewal: !1,
                                applyEntitlements: !0,
                                analyticsLocation: a.A.GUILD_BOOSTING_REVIEW_PRORATED,
                            },
                        },
                        renewalInvoicePreviewRequest: {
                            type: "subscription_renewal_invoice",
                            params: { ...e, renewal: !0, analyticsLocation: a.A.GUILD_BOOSTING_REVIEW_RENEWAL },
                        },
                    };
                }, [y, h, n.paymentSourceId, C]);
            return (
                c.useEffect(() => {
                    (f(A), E(P));
                }, [f, E, A, P]),
                {
                    guild: s ?? null,
                    guildBoostingSubscriptionPlan: d,
                    isPrepaid: m,
                    isReverseTrial: p,
                    checkoutInvoicePreview: g,
                    renewalInvoicePreview: I,
                    isSubscriptionUpdate: null != l,
                }
            );
        })({
            guildId: t,
            priceOptions: l,
            currentPremiumSubscription: i,
            premiumSubscriptionPlan: o,
            newAdditionalPlans: u,
        }),
        {
            isSubscriptionUpdate: C,
            guild: f,
            isPrepaid: E,
            isReverseTrial: g,
            checkoutInvoicePreview: I,
            renewalInvoicePreview: y,
        } = h,
        A = (0, tF.A)({ location: "GuildBoostReview", message: H.intl.string(Z.default["tK8A/8"]) });
    if (null == I || null == y || null == f) return (0, r.jsx)(x.Ed, { shouldShowUnifiedHeader: !0 });
    let v = (0, r.jsx)(tz, {
            isSubscriptionUpdate: C,
            premiumSubscription: i,
            checkoutInvoicePreview: I,
            renewalInvoicePreview: y,
        }),
        _ = (0, r.jsx)(P.n, {
            setPaymentSourceId: m,
            paymentSourceId: d,
            location: "GuildBoostReview",
            label: H.intl.string(H.t["u+Cw58"]),
            onPaymentSourceAdd: p,
            premiumSubscriptionPaymentSourceId: s,
            hideCurrencySelect: !0,
        }),
        T = (function (e) {
            let {
                isSubscriptionUpdate: t,
                premiumSubscriptionPlan: n,
                renewalInvoicePreview: l,
                checkoutInvoicePreview: i,
                paymentSources: r,
                paymentSourceId: a,
            } = e;
            return {
                paymentSourceType: (0, L.g)(r, a),
                premiumSubscriptionPlan: n,
                renewalPrice: l.subtotal,
                totalDue: i.total,
                currency: i.currency,
                startDate: (0, M.de)({ isSubscriptionUpdate: t, currentInvoice: i, renewalInvoice: l }),
            };
        })({
            isSubscriptionUpdate: C,
            premiumSubscriptionPlan: o,
            renewalInvoicePreview: y,
            checkoutInvoicePreview: I,
            paymentSources: n,
            paymentSourceId: d,
        }),
        b = (0, r.jsx)(tY, { ...T }),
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
                return (0, tW.Z)(l.invoiceItems).find((t) => ew.pW.has(t.subscriptionPlanId) && e(t));
            }
            let p = m((e) => e.amount >= 0);
            eV()(null != p, "Missing guild boosting invoice item");
            let h = m((e) => e.amount < 0),
                C = null != h ? p.quantity - h.quantity : p.quantity,
                f = l.invoiceItems.filter((e) => (0, k.xq)(e.subscriptionPlanId)),
                E = f.reduce((e, t) => e + t.amount, 0),
                S = (0, tC.sL)(p) * C,
                g = (0, w.$g)(S, l.currency),
                I = (0, w.CE)(g, c, d),
                y = (0, w.$g)(l.total, l.currency) + (l.currency !== e0.Yr.USD ? "*" : ""),
                A = l.subtotal - S - E,
                P = p.discounts.map((e) => {
                    let t = e.amount / p.quantity;
                    return { ...e, amount: t * C };
                }),
                v = P.find((e) => e.type === tG.iS.SUBSCRIPTION_PLAN),
                x = P.find((e) => e.type === tG.iS.ENTITLEMENT),
                _ = p.subscriptionPlanPrice * C;
            return {
                addedQuantity: C,
                guildBoostingSubscriptionPlan: s,
                isPrepaid: o,
                isReverseTrial: u,
                formattedGuildBoostPrice: g,
                formattedGuildBoostRate: I,
                formattedOriginalAmountGuildBoostRate: (0, w.CE)((0, w.$g)(_, l.currency), c, d),
                formattedTotal: y,
                basePlanAdjustment: E,
                basePlanInvoiceItems: f,
                guildBoostingAdjustment: A,
                subscriptionDiscount: v,
                entitlementDiscount: x,
                originalAmount: _,
                premiumSubscription: t,
                checkoutInvoicePreview: l,
                renewalInvoicePreview: i,
                priceOptions: r,
            };
        })({
            premiumSubscription: i,
            premiumSubscriptionPlan: o,
            checkoutInvoicePreview: I,
            renewalInvoicePreview: y,
            priceOptions: l,
            reviewState: h,
        }),
        j = (0, r.jsx)(tq, { ...N }),
        R = (function (e, t, n) {
            let {
                    addedQuantity: l,
                    guildBoostingSubscriptionPlan: i,
                    isPrepaid: a,
                    formattedGuildBoostRate: s,
                    formattedOriginalAmountGuildBoostRate: o,
                    subscriptionDiscount: u,
                } = t,
                c = null != u;
            return {
                label: H.intl.formatToPlainString(H.t.a3cAOg, {
                    numGuildSubscriptions: l,
                    planName: (0, k.Mn)(i.id, !1, a),
                }),
                target: { type: "boost", guild: e },
                graphic: (0, r.jsx)(tH.a6, {}),
                price: s,
                PriceIcon: c ? U.NitroWheelIcon : void 0,
                priceTooltip: c ? H.intl.string(Z.default.YUNJJa) : void 0,
                priceSubText: c ? o : void 0,
                bottomSubText: n?.text ?? null,
            };
        })(
            f,
            N,
            (function (e) {
                let { isPrepaid: t, isReverseTrial: n, premiumSubscription: l } = e;
                return !t && n && null != l ? { type: "reverseTrial", text: tK(l.currentPeriodEnd) } : null;
            })({ isPrepaid: E, isReverseTrial: g, premiumSubscription: i }),
        ),
        O = (0, r.jsx)(tH.f7, { ...R });
    return (0, r.jsx)(x.T_, {
        shouldShowGlobalNotices: !0,
        upperInlineNoticeProps: A,
        purchaseItemContent: O,
        subscriptionDetailsContent: v,
        paymentMethodContent: _,
        invoiceSummaryContent: j,
        legalContent: b,
        invoiceTotalDueValue: N.formattedTotal,
        invoiceTotalDueLabel: H.intl.string(Z.default.R0cZsM),
    });
}
var tQ = n(703176);
function tJ(e) {
    return "" === e || "-" === e;
}
function tX(e) {
    let { value: t, onChange: n, minValue: l = 1, maxValue: i = 30, ariaLabel: a } = e,
        [s, o] = c.useState(t);
    c.useEffect(() => {
        o(t);
    }, [t]);
    let u = "number" == typeof s;
    function d(e) {
        (o(e), tJ(e) || n(e));
    }
    return (0, r.jsxs)("div", {
        className: tQ.U$,
        children: [
            (0, r.jsx)(tt.K, {
                variant: "secondary",
                size: "md",
                icon: tn.MinusIcon,
                onClick: () => {
                    u && !(s <= l) && d(s - 1);
                },
                "aria-label": H.intl.string(H.t["k+ohJm"]),
                disabled: !u || s <= l,
            }),
            (0, r.jsx)("div", {
                className: tQ.WJ,
                children: (0, r.jsx)("input", {
                    className: tQ.Zh,
                    "aria-label": a,
                    inputMode: "numeric",
                    value: `${s}`,
                    onChange: (e) =>
                        (function (e) {
                            if (tJ(e)) return void d(e);
                            let t = parseInt(e, 10);
                            if (!isNaN(t)) {
                                if (t <= l) return void d(l);
                                if (t >= i) return void d(i);
                                d(t);
                            }
                        })(e.currentTarget.value),
                    onBlur: function () {
                        tJ(s) && o(t);
                    },
                }),
            }),
            (0, r.jsx)(tt.K, {
                variant: "secondary",
                size: "md",
                icon: tl.PlusMediumIcon,
                onClick: () => {
                    u && !(s >= i) && d(s + 1);
                },
                "aria-label": H.intl.string(H.t.w8Sc4B),
                disabled: !u || s >= i,
            }),
        ],
    });
}
function t0(e) {
    let { message: t } = e;
    return (0, r.jsx)(g.E, { variant: "body-xs/normal", color: "text-muted", className: tQ.jH, children: t });
}
function t2(e) {
    let { text: t } = e;
    return (0, r.jsxs)("div", {
        className: tQ.Vk,
        children: [
            (0, r.jsx)("div", {
                className: tQ.D0,
                children: (0, r.jsx)(U.NitroWheelIcon, {
                    "aria-hidden": "true",
                    size: "custom",
                    width: 20,
                    height: 20,
                    className: tQ.ue,
                    color: th.k0.PREMIUM_TIER_2,
                }),
            }),
            (0, r.jsx)("div", { className: tQ.yP, children: t }),
        ],
    });
}
function t1(e) {
    let {
        isLoading: t,
        numGuildBoosts: n,
        setNumGuildBoosts: l,
        refreshNextStepLabel: i,
        planLabel: a,
        planPriceContent: s,
        refreshSubtotalContent: o,
        refreshDescriptionContent: u,
        fractionalBanner: d,
        existingSlotNotice: m,
        refreshDiscountCallout: p,
        promoBanner: h,
        refreshPricingNotes: C,
    } = e;
    return (0, r.jsxs)("div", {
        className: tQ.xY,
        children: [
            d,
            (0, r.jsxs)("div", {
                className: tQ.K3,
                children: [
                    (0, r.jsx)(g.E, {
                        variant: "body-md/medium",
                        className: tQ.bk,
                        children: H.intl.string(H.t["r+SebU"]),
                    }),
                    (0, r.jsx)(ti.ChevronSmallRightIcon, { className: tQ.bN, color: "currentColor", size: "xs" }),
                    (0, r.jsx)(g.E, { variant: "body-md/medium", className: tQ.kX, children: i }),
                ],
            }),
            u,
            m,
            (0, r.jsxs)("div", {
                className: tQ.fh,
                children: [
                    (0, r.jsxs)("div", {
                        className: tQ.fX,
                        children: [
                            (0, r.jsx)(tX, {
                                value: n,
                                onChange: (e) => l(e),
                                ariaLabel: a,
                                minValue: 1,
                                maxValue: 30,
                            }),
                            (0, r.jsx)(g.E, { variant: "body-md/medium", className: tQ.ny, children: a }),
                        ],
                    }),
                    (0, r.jsx)("div", { className: e5()(tQ.El, { [e2.S]: t }), children: s }),
                ],
            }),
            (0, r.jsxs)("div", { className: tQ.pw, children: [h, p] }),
            (0, r.jsxs)("div", {
                className: tQ.fh,
                children: [
                    (0, r.jsx)(tr.D, {
                        variant: "heading-lg/semibold",
                        className: tQ.O3,
                        children: H.intl.string(H.t.RtA7nR),
                    }),
                    (0, r.jsx)("div", { className: e5()(tQ.BU, { [e2.S]: t }), children: o }),
                ],
            }),
            C.map((e, t) => (0, r.jsx)(c.Fragment, { children: e }, t)),
        ],
    });
}
function t3(e) {
    let { existingAvailableSlots: t, canceledCount: n, premiumSubscription: l } = e;
    return (0, r.jsxs)("div", {
        className: e2.Mv,
        children: [
            (0, r.jsx)(ta.BoostGemIcon, { className: e2.T5, color: te.A.unsafe_rawColors.GUILD_BOOSTING_PINK_REFRESH }),
            (0, r.jsxs)("div", {
                children: [
                    H.intl.format(H.t.F8xlhr, { slotCount: t.length }),
                    n > 0 && null != l
                        ? (0, r.jsx)(ts.m, {
                              text: H.intl.formatToPlainString(H.t.SFpsCH, {
                                  canceledCount: n,
                                  date: l.currentPeriodEnd,
                              }),
                              children: (0, r.jsx)(to.CircleErrorIcon, {
                                  size: "custom",
                                  width: 20,
                                  height: 20,
                                  className: e2.Y5,
                                  color: te.A.unsafe_rawColors.YELLOW_300.css,
                              }),
                          })
                        : null,
                ],
            }),
        ],
    });
}
function t4(e) {
    let {
            premiumSubscriptionPlan: t,
            numGuildBoosts: n,
            setNumGuildBoosts: l,
            setForceDisableSubmitButton: i,
            premiumSubscription: s,
            onClickPremiumSubscriptionLink: o,
            existingAvailableSlots: u = [],
            priceOptions: d,
            refreshNextStepLabel: m = H.intl.string(H.t.QBnNHq),
        } = e,
        p = (function (e) {
            let t,
                n,
                {
                    premiumSubscriptionPlan: l,
                    numGuildBoosts: i,
                    setForceDisableSubmitButton: s,
                    premiumSubscription: o,
                    onClickPremiumSubscriptionLink: u,
                    existingAvailableSlots: d,
                    priceOptions: m,
                } = e,
                p =
                    ((t = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription())),
                    (0, D.bG)([eT.A], () =>
                        t?.paymentSourceId != null ? eT.A.getPaymentSource(t.paymentSourceId)?.country : null,
                    )),
                h = l.interval,
                C = l.intervalCount,
                f = (0, D.bG)([eM.A], () => eM.A.getForSkuAndInterval((0, k.mH)(ew.pe.GUILD), h, C)),
                E = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
                S = (0, tm.A)({ forceFetch: !1 });
            eV()(null != f, "Missing guildBoostingSubscriptionPlan");
            let I = [{ planId: f.id, quantity: 1 }],
                y = o?.items.find(
                    (e) => e.planId === ew.gD.PREMIUM_MONTH_TIER_2 || e.planId === ew.gD.PREMIUM_YEAR_TIER_2,
                );
            null != y && I.push(y);
            let A = o?.items.find(
                    (e) => e.planId === ew.gD.PREMIUM_MONTH_GUILD || e.planId === ew.gD.PREMIUM_YEAR_GUILD,
                ),
                P = null == p || !ew.uJ.has(p) || null == A,
                { analyticsLocations: v } = (0, td.Ay)(),
                [x, _] = (0, tC.YV)({
                    subscriptionId: o?.id,
                    items: I,
                    renewal: !0,
                    paymentSourceId: o?.paymentSourceId,
                    currency: m.currency,
                    preventFetch: P,
                    analyticsLocations: v,
                    analyticsLocation: a.A.GUILD_BOOSTING_PLAN_SELECT,
                });
            (0, tp.T)(x, _);
            let T = !P && null == x && null == _;
            c.useLayoutEffect(() => {
                s(T);
            }, [T, s]);
            let b = tE.R.useConfig({ location: "guild_boost_checkout_nitro_banner" }),
                N = (0, tI.V)()?.subscriptionTrial?.skuId === ew.pe.TIER_2,
                j = k.Ay.hasBoostDiscount(E),
                R = j && null != o && k.Ay.isPremiumAtLeast(k.Ay.getPremiumType(o.planId), ew.PremiumTypes.TIER_1),
                O = x?.findInvoiceItemByPlanId(f.id),
                L =
                    null != O
                        ? { amount: O.amount, tax: 0, taxInclusive: !0, currency: x.currency }
                        : k.Ay.getPrice(f.id, j, !1, m),
                M = i * L.amount,
                U = (0, tf.ds)() && j && null != o,
                G = (function (e) {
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
                            showFractionalPremiumBanner: l === ew.xc.FP_SUB_PAUSED,
                            upsellVariant: t,
                        }
                    );
                })({
                    existingAvailableSlotsCount: d.length,
                    fractionalPremiumState: S.fractionalState,
                    isReverseTrial: U,
                    hasDiscountUpsell: R,
                    withTrialOfferCopyVariant: N,
                });
            "discount" === G.upsellVariant
                ? (eV()(null != o, "Missing premiumSubscription for discount upsell variant"),
                  (n = H.intl.format(H.t.hf6YOY, { planName: k.Ay.getTierDisplayNameByPlanId(o.planId) })))
                : (n = H.intl.format("upsell_trial" === G.upsellVariant ? H.t.ba1L74 : H.t.fkffDT, {
                      onPremiumSubscriptionClick: u,
                      discountPercentage: (0, e9.l9)(tv.default.locale, 0.3),
                      freeSubscriptionCount: 2,
                  }));
            let B = d.filter((e) => (0, eC.I5)(e)).length,
                W = (0, k.J$)(m.paymentSourceId),
                { ipCountryCode: V } = (0, tg.A)(),
                Y = "HR" === V && L.currency === e0.Yr.EUR,
                K =
                    U && null != o
                        ? (0, r.jsx)(tZ, { text: tK(o.currentPeriodEnd), className: e2.jk })
                        : (0, r.jsx)(g.E, {
                              variant: "body-md/medium",
                              color: "text-subtle",
                              className: tQ._X,
                              children: H.intl.string(H.t.jNY1FO),
                          }),
                Z = G.showExistingSlotNotice
                    ? (0, r.jsx)(t3, { existingAvailableSlots: d, canceledCount: B, premiumSubscription: o })
                    : null,
                q = G.showFractionalPremiumBanner ? (0, r.jsx)(ty.vi, { fractionalPremiumInfo: S }) : null,
                z = W
                    ? ((function (e) {
                          let { intervalType: t, intervalCount: n = 1 } = e;
                          return t === ew.WT.YEAR
                              ? H.intl.string(H.t.YDpAzZ)
                              : t === ew.WT.MONTH && 1 === n
                                ? H.intl.string(H.t["6ZR3By"])
                                : null;
                      })({ intervalType: h, intervalCount: C }) ?? H.intl.string(H.t.K9Bmze))
                    : H.intl.string(H.t.K9Bmze),
                $ = T
                    ? (0, r.jsx)(tu.y, {})
                    : W
                      ? (0, w.$g)(L.amount, L.currency)
                      : (function (e) {
                            let { amount: t, currency: n, intervalType: l, intervalCount: i = 1 } = e,
                                r = (0, w.$g)(t, n);
                            return l === ew.WT.YEAR
                                ? H.intl.formatToPlainString(H.t["8M04YJ"], { price: r })
                                : l === ew.WT.MONTH && 1 === i
                                  ? H.intl.formatToPlainString(H.t.VStWCR, { price: r })
                                  : l === ew.WT.MONTH && i > 1
                                    ? H.intl.formatToPlainString(H.t.xJvAFU, { price: r })
                                    : null;
                        })({ intervalType: h, intervalCount: C, amount: L.amount, currency: L.currency }),
                Q = T ? (0, r.jsx)(tu.y, {}) : W ? (0, w.$g)(M, L.currency) : (0, w.CE)((0, w.$g)(M, L.currency), h, C),
                J = [];
            Y &&
                J.push(
                    (0, r.jsx)(
                        tc.A,
                        {
                            message: H.intl.formatToPlainString(H.t["9hnZoK"], {
                                kunaPriceWithCurrency: (0, w.$g)(7.5345 * M, e0.Yr.HRK),
                            }),
                        },
                        "hrk-warning",
                    ),
                );
            let X = (0, tS.p)("GuildBoostPurchaseModalPlanSelect")
                ? H.intl.string(H.t["+nPHMl"])
                : H.intl.format(H.t.Om31w8, { documentationLink: eJ.A.getArticleURL(eU.MVz.LOCALIZED_PRICING) });
            J.push((0, r.jsx)(t0, { message: X }, "localized-pricing"));
            let ee = (0, r.jsx)(tM, {});
            return {
                isLoading: T,
                planLabel: z,
                planPriceContent: $,
                refreshSubtotalContent: Q,
                refreshDescriptionContent: K,
                existingSlotNotice: Z,
                fractionalBanner: q,
                refreshPricingNotes: J,
                refreshDiscountCallout:
                    "reverse_trial" === G.upsellVariant
                        ? (0, r.jsx)(tP, {})
                        : b
                          ? (0, r.jsx)(tU, { children: n })
                          : (0, r.jsx)(t2, { text: n }),
                promoBanner: ee,
            };
        })({
            premiumSubscriptionPlan: t,
            numGuildBoosts: n,
            setForceDisableSubmitButton: i,
            premiumSubscription: s,
            onClickPremiumSubscriptionLink: o,
            existingAvailableSlots: u,
            priceOptions: d,
        });
    return (0, r.jsx)(t1, {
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
        refreshNextStepLabel: m,
    });
}
let t7 = ew.gD.NONE_MONTH,
    t6 = [ew.pe.GUILD];
function t8(e) {
    let { handleClose: t, handleStepChange: n } = e,
        {
            guildId: l,
            closeGuildPerksModal: i,
            disablePremiumUpsell: a,
            setForceDisableSubmitButton: s,
            forceDisableSubmitButton: u,
            addPaymentMethodStepState: c,
            premiumSubscriptionPaymentSourceId: d,
        } = eN(),
        {
            paymentSourceId: m,
            activeSubscription: p,
            quantity: h,
            setQuantity: C,
        } = (0, S.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            activeSubscription: e.activeSubscription,
            quantity: e.quantity,
            setQuantity: e.setQuantity,
        })),
        { displayCurrency: E } = (0, eA.Jn)(),
        g = null != d || Object.keys(c.paymentSources).length > 0,
        I = (0, o.Ir)(g ? o.pn.REVIEW : o.pn.ADD_PAYMENT_STEPS),
        y = (0, ee.A)(() => (0, eC.D$)(ep.A.boostSlots)),
        A = (0, D.bG)([ec.A], () => (null != l ? ec.A.getGuild(l) : void 0), [l]),
        P = null != l ? em.A.getGuild(l) : null,
        v = null == A && null == P,
        x = null != p && p.isPurchasedExternally,
        _ = Object.keys(c.paymentSources).length > 0,
        T = (0, D.bG)([eM.A], () => (null != p ? (0, ek.c9)(p.planId) : null)),
        b = (0, D.bG)([eM.A], () => (null == T ? eM.A.get(t7) : T));
    if (null == l) throw new f.v({ message: "Missing guildId" });
    eV()(null != b, "Missing nextPremiumSubscriptionPlan");
    let N = (0, r.jsx)(t4, {
        premiumSubscriptionPlan: b,
        numGuildBoosts: h,
        setNumGuildBoosts: C,
        setForceDisableSubmitButton: s,
        premiumSubscription: p,
        existingAvailableSlots: y,
        onClickPremiumSubscriptionLink: () => {
            if (__BILLING_STANDALONE__) {
                window.location.href = "discord://app/settings/nitro";
                return;
            }
            (t(), null != i && i(), (0, e6.e)());
        },
        priceOptions:
            null != m ? { paymentSourceId: m, currency: null != E ? E : void 0 } : { currency: null != E ? E : void 0 },
        refreshNextStepLabel: I,
    });
    return (
        x && null != p && null != p.paymentGateway
            ? (N = (0, r.jsxs)("div", {
                  className: eG.xK,
                  children: [
                      (0, r.jsx)(e7.w, {
                          type: "critical",
                          message: p.isACOM
                              ? H.intl.string(H.t.nv1IqK)
                              : H.intl.format(H.t["/m3Y3s"], { paymentGatewayName: e0.qm[p.paymentGateway] }),
                          role: "none",
                      }),
                      N,
                  ],
              }))
            : null != l &&
              !ec.A.isGuildFetching(l) &&
              v &&
              (N = (0, r.jsxs)(r.Fragment, {
                  children: [
                      (0, r.jsx)("div", {
                          className: eG.MR,
                          children: (0, r.jsx)(e7.w, {
                              type: "critical",
                              message: H.intl.string(H.t.eAn6z2),
                              role: "alert",
                          }),
                      }),
                      N,
                  ],
              })),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(eH.dZ, { children: N }),
                (0, r.jsx)(eH.UX, {
                    children: (0, r.jsx)(e1, {
                        currentStep: o.pn.PLAN_SELECT,
                        backStep: void 0,
                        handleStepChange: n,
                        primaryButtonProps: null,
                        secondaryButton: (0, r.jsx)(ez.$, {
                            variant: "secondary",
                            text: H.intl.string(H.t["ETE/oC"]),
                            onClick: t,
                        }),
                        legacySubmitButton: (0, r.jsx)(ez.$, {
                            variant: "primary",
                            text: H.intl.string(H.t["3PatSz"]),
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
                                forceDisableSubmitButton: u,
                                numGuildBoostsToPurchase: h,
                                isDisabledBecauseExternalSubscription: x,
                                isMissingGuildInformation: v,
                            }),
                            onClick: function () {
                                a || (null != T && T.premiumSubscriptionType === ew.PremiumTypes.TIER_2)
                                    ? n(null != d || _ ? o.pn.REVIEW : o.pn.ADD_PAYMENT_STEPS)
                                    : n(o.pn.PREMIUM_UPSELL);
                            },
                        }),
                    }),
                }),
            ],
        })
    );
}
var t5 = n(935462),
    t9 = n(460905),
    ne = n(183623),
    nt = n(95635),
    nn = n(778705),
    nl = n(739053),
    ni = n(82498),
    nr = n(219882),
    na = n(811611),
    ns = n(742078);
function no(e) {
    let { icon: t, iconClassName: n, description: l, color: i } = e;
    return (0, r.jsxs)("div", {
        className: ns.bK,
        children: [
            (0, r.jsx)("div", {
                className: ns.f8,
                children: (0, r.jsx)(t, { color: i ?? "currentColor", className: e5()(ns.kf, n) }),
            }),
            (0, r.jsx)(g.E, { variant: "body-md/medium", color: "interactive-text-active", children: l }),
        ],
    });
}
var nu = n(20742),
    nc = n(988747),
    nd = n(387103);
function nm(e) {
    let { shouldUpsellFromNoneTier: t } = e,
        n = (0, D.bG)([tv.default], () => tv.default.locale),
        l = [
            {
                id: "included-boosts",
                icon: ta.BoostGemIcon,
                description: H.intl.formatToPlainString(H.t.sQBgs2, { numFreeGuildSubscriptions: 2 }),
            },
            {
                id: "boost-discount",
                icon: ta.BoostGemIcon,
                description: H.intl.formatToPlainString(H.t["1A6vXi"], { percent: (0, e9.l9)(n, 0.3) }),
            },
            ...(t ? [{ id: "chat-perks", icon: t9.ReactionIcon, description: H.intl.string(H.t.Z9b2x2) }] : []),
            { id: "streaming", icon: ne.ScreenArrowIcon, description: H.intl.string(H.t["8dqG5E"]) },
            {
                id: "upload-limit",
                icon: nt.UploadIcon,
                description: (0, nr.M6)({
                    legacyCopy: H.intl.string(H.t.cBorIy),
                    rolloutCopy: H.intl.formatToPlainString(H.t["3MdBF7"], {
                        maxFileSize: (0, k.EJ)(ew.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
            },
        ];
    return (0, r.jsx)(eK.B, {
        gap: 12,
        padding: { left: 16, right: 16 },
        fullWidth: !1,
        className: nc.mH,
        children: l.map((e, t) => {
            let { id: n, icon: l, description: i } = e;
            return (0, r.jsxs)(
                c.Fragment,
                {
                    children: [
                        t > 0 && (0, r.jsx)("div", { className: nc.KH }),
                        (0, r.jsxs)(eK.B, {
                            direction: "horizontal",
                            align: "center",
                            gap: 20,
                            children: [
                                (0, r.jsx)(l, { className: nc.kf, color: "currentColor" }),
                                (0, r.jsx)(g.E, {
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    className: nc.jV,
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
function np(e) {
    let { intro: t, hasTrial: n, primaryCTA: l, shouldUpsellFromNoneTier: i, onBack: a, onSkip: s, onSubscribe: o } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(nu.V6, {
                graphic: { type: "image", src: nd.A, aspectRatio: "6/4" },
                gradientColor: "nitro-pink",
                badge: n ? { type: "free_trial", variant: "expressive" } : void 0,
                subtitle: t,
            }),
            (0, r.jsx)(eg.c, { children: (0, r.jsx)(nm, { shouldUpsellFromNoneTier: i }) }),
            (0, r.jsx)(eY.j, {
                children: (0, r.jsxs)(eK.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    wrap: !0,
                    gap: 8,
                    fullWidth: !0,
                    children: [
                        (0, r.jsx)(eZ.Q, { text: H.intl.string(H.t["13/7kX"]), onClick: a, variant: "secondary" }),
                        (0, r.jsxs)(eK.B, {
                            direction: "horizontal",
                            align: "center",
                            wrap: !0,
                            gap: 8,
                            fullWidth: !1,
                            children: [
                                (0, r.jsx)(ez.$, {
                                    text: H.intl.string(H.t["SI/adm"]),
                                    onClick: s,
                                    variant: "secondary",
                                }),
                                (0, r.jsx)(ez.$, {
                                    text: l,
                                    onClick: o,
                                    variant: "expressive",
                                    icon: U.NitroWheelIcon,
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
var nh = n(73359);
function nC(e) {
    let { shouldUpsellFromNoneTier: t } = e,
        n = (0, D.bG)([tv.default], () => tv.default.locale);
    return (0, r.jsxs)("div", {
        className: nh.mH,
        children: [
            (0, r.jsx)(no, {
                icon: ta.BoostGemIcon,
                iconClassName: nh.pl,
                description: H.intl.formatToPlainString(H.t.sQBgs2, { numFreeGuildSubscriptions: 2 }),
                color: te.A.unsafe_rawColors.GUILD_BOOSTING_PINK.css,
            }),
            (0, r.jsx)(no, {
                icon: ta.BoostGemIcon,
                iconClassName: nh.pl,
                description: H.intl.formatToPlainString(H.t["1A6vXi"], { percent: (0, e9.l9)(n, 0.3) }),
                color: te.A.unsafe_rawColors.GUILD_BOOSTING_PINK.css,
            }),
            t
                ? (0, r.jsx)(no, {
                      icon: t9.ReactionIcon,
                      iconClassName: nh.zO,
                      description: H.intl.string(H.t.Z9b2x2),
                  })
                : null,
            (0, r.jsx)(no, {
                icon: ne.ScreenArrowIcon,
                iconClassName: nh.Kg,
                description: H.intl.string(H.t["8dqG5E"]),
            }),
            (0, r.jsx)(no, {
                icon: nt.UploadIcon,
                iconClassName: nh.$z,
                description: (0, nr.M6)({
                    legacyCopy: H.intl.string(H.t.cBorIy),
                    rolloutCopy: H.intl.formatToPlainString(H.t["3MdBF7"], {
                        maxFileSize: (0, k.EJ)(ew.PremiumTypes.TIER_2, { useSpace: !1 }),
                    }),
                }),
            }),
        ],
    });
}
function nf(e) {
    let {
            premiumSubscriptionPlan: t,
            onClose: n,
            onBack: l,
            onSkip: i,
            onSubscriptionConfirmation: s,
            analyticsLocation: o,
            analyticsSourceLocation: u,
            priceOptions: d,
        } = e,
        m = tE.R.useConfig({ location: "guild_boost_premium_upsell" }),
        { analyticsLocations: p, sourceAnalyticsLocations: h } = (0, td.Ay)(a.A.GUILD_BOOSTING_PREMIUM_UPSELL),
        C = null == t || null == t.premiumSubscriptionType,
        f = k.Ay.getPrice(ew.gD.PREMIUM_MONTH_TIER_2, !1, !1, d),
        E = (0, w.$g)(f.amount, f.currency),
        S = (0, tI.V)(),
        I = S?.trialId,
        y = S?.subscriptionTrial?.skuId === ew.pe.TIER_2;
    function A(e) {
        (n(),
            (0, nn.A)({
                initialPlanId: null,
                subscriptionTier: ew.pe.TIER_2,
                analyticsLocations: p,
                analyticsObject: { ...o, section: eU.JJy.PREMIUM_GUILD_PURCHASE_MODAL },
                analyticsSourceLocation: u,
                onSubscriptionConfirmation: s,
                trialId: e,
            }));
    }
    if (
        (c.useEffect(() => {
            (ex.default.track(eU.HAw.PREMIUM_UPSELL_VIEWED, {
                type: ew.e.GUILD_PREMIUM_UPSELL_MODAL,
                location_stack: h,
            }),
                (0, nl.sq)(eU.U7l.PREMIUM_UPSELL_VIEWED, h, () => (0, ni.uq)(ew.e.GUILD_PREMIUM_UPSELL_MODAL)));
        }, [h]),
        m)
    ) {
        let e = y ? S?.subscriptionTrial : null;
        return (0, r.jsx)(np, {
            intro: null != e ? H.intl.string(H.t.AoSzEr) : H.intl.format(H.t["7vePZb"], { monthlyPrice: E }),
            hasTrial: null != e,
            shouldUpsellFromNoneTier: C,
            primaryCTA: null != e ? H.intl.string(H.t["Gd/XHF"]) : H.intl.string(H.t.p2moip),
            onBack: l,
            onSkip: i,
            onSubscribe: () => A(e?.id),
        });
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(t5.s_, { "data-migration-pending": !0, onClick: n, className: nh.b }),
            (0, r.jsxs)(eg.c, {
                children: [
                    y && (0, r.jsx)(na.Vq, { className: nh.Fg }),
                    (0, r.jsx)("div", { className: e5()(nh.Tn, { [nh.NH]: y }) }),
                    (0, r.jsx)(g.E, {
                        variant: "body-md/medium",
                        color: "interactive-text-default",
                        children:
                            null != I ? H.intl.string(H.t.AoSzEr) : H.intl.format(H.t["7vePZb"], { monthlyPrice: E }),
                    }),
                    (0, r.jsx)(nC, { shouldUpsellFromNoneTier: C }),
                ],
            }),
            (0, r.jsx)(eY.j, {
                children: (0, r.jsxs)(eK.B, {
                    direction: "horizontal",
                    align: "center",
                    justify: "space-between",
                    fullWidth: !0,
                    children: [
                        (0, r.jsx)(eZ.Q, { text: H.intl.string(H.t["13/7kX"]), onClick: l, variant: "secondary" }),
                        (0, r.jsxs)(eK.B, {
                            direction: "horizontal",
                            align: "center",
                            fullWidth: !1,
                            children: [
                                (0, r.jsx)(eZ.Q, {
                                    text: H.intl.string(H.t["SI/adm"]),
                                    onClick: i,
                                    variant: "secondary",
                                }),
                                (0, r.jsx)(ez.$, {
                                    variant: "active",
                                    text: null != I ? H.intl.string(H.t["Gd/XHF"]) : H.intl.string(H.t.p2moip),
                                    type: "submit",
                                    onClick: () => A(I),
                                }),
                            ],
                        }),
                    ],
                }),
            }),
        ],
    });
}
function nE(e) {
    let { handleClose: t, handleStepChange: n } = e,
        { addPaymentMethodStepState: l, analyticsLocation: i, analyticsSourceLocation: a } = eN(),
        s = (0, S.t4)((e) => e.getTenantParams(en.C.GUILD_BOOST_CHECKOUT)),
        u = null != s ? s.onSubscriptionConfirmation : void 0,
        { paymentSourceId: d, activeSubscription: m } = (0, S.t4)((e) => ({
            paymentSourceId: e.paymentSourceId,
            activeSubscription: e.activeSubscription,
        })),
        { displayCurrency: p } = (0, eA.Jn)(),
        h = (0, D.bG)([eM.A], () => (null != m ? (0, ek.c9)(m.planId) : null)),
        C = (0, D.bG)([eM.A], () => (null == h ? eM.A.get(t7) : h));
    (eV()(null != C, "Missing nextPremiumSubscriptionPlan"), eV()(null != p && "" !== p, "Currency not defined"));
    let { paymentSources: f } = l,
        E = null != m ? m.paymentSourceId : null,
        g = Object.keys(f).length > 0,
        I = c.useCallback(() => n(o.pn.PLAN_SELECT), [n]),
        y = c.useCallback(() => n(null != E || g ? o.pn.REVIEW : o.pn.ADD_PAYMENT_STEPS), [n, E, g]);
    return (0, r.jsx)(nf, {
        premiumSubscriptionPlan: C,
        analyticsLocation: i,
        analyticsSourceLocation: a,
        onClose: t,
        onBack: I,
        onSkip: y,
        onSubscriptionConfirmation: u,
        priceOptions: null != d ? { paymentSourceId: d, currency: p } : { currency: p },
    });
}
var nS = n(669815),
    ng = n(855104),
    nI = n(559201);
async function ny(e, t) {
    await (0, nI.CD)();
    let n = (0, eC.D$)(ep.A.boostSlots);
    return (0, nI.VA)(
        e,
        n.map((e) => e.id),
        { disablePowerupAutoApply: t },
    );
}
function nA() {
    let { guildId: e, intent: t, onSubscribeComplete: n, addPaymentMethodStepState: l } = eN(),
        { setIsSubmittingCurrentStep: i } = l,
        { paymentAuthenticationState: r } = (0, er.o)(),
        { setPurchaseState: a, setPurchaseError: s } = (0, S.t4)((e) => ({
            setPurchaseState: e.setPurchaseState,
            setPurchaseError: e.setPurchaseError,
        })),
        o = c.useRef(!1);
    return (
        c.useEffect(() => {
            if (r === ei.oc.PENDING) {
                o.current = !0;
                return;
            }
            o.current &&
                ((o.current = !1),
                i(!1),
                r === ei.oc.NONE &&
                    null != e &&
                    (async function () {
                        if (null != e)
                            try {
                                (await ny(e, null != t), n?.());
                            } catch (e) {
                                (a(ed.h.FAIL), s(e));
                            }
                    })());
        }, [r, e, t, n, i, a, s]),
        null
    );
}
let nP = [
        { key: o.pn.PLAN_SELECT, renderStep: (e) => (0, r.jsx)(t8, { ...e }), options: { renderHeader: !0 } },
        {
            key: o.pn.PREMIUM_UPSELL,
            renderStep: (e) => (0, r.jsx)(nE, { ...e }),
            options: { renderHeader: !1, hideSlider: !0 },
        },
    ],
    nv = {
        CHECKOUT_FLOW: en.C.GUILD_BOOST_CHECKOUT,
        CUSTOM_PREDICATE_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(eB, { ...e }) },
        STEPS_BEFORE_CHECKOUT: nP,
        CHECKOUT_STEPS: {
            [o.pn.REVIEW]: function (e) {
                let { handleStepChange: t, handleClose: n, analyticsData: l, handlePaymentSourceAdd: i } = e,
                    { guildId: a, addPaymentMethodStepState: s, premiumSubscriptionPaymentSourceId: u } = eN(),
                    {
                        activeSubscription: d,
                        paymentSourceId: m,
                        setPaymentSourceId: p,
                    } = (0, S.t4)((e) => ({
                        activeSubscription: e.activeSubscription,
                        paymentSourceId: e.paymentSourceId,
                        setPaymentSourceId: e.setPaymentSourceId,
                    })),
                    { displayCurrency: h } = (0, eA.Jn)();
                if (null == a) throw new f.v({ message: "Missing guildId" });
                eV()(null != h && "" !== h, "Currency not defined");
                let { paymentSources: C } = s,
                    { newAdditionalPlans: E, currentPremiumSubscriptionPlan: g } = eD(),
                    I = (0, D.bG)([eM.A], () => (null == g ? eM.A.get(t7) : g));
                eV()(null != I, "Missing nextPremiumSubscriptionPlan");
                let y = null != m ? { paymentSourceId: m, currency: h } : { currency: h },
                    A = (function (e) {
                        let { handleStepChange: t, handleClose: n, analyticsData: l } = e,
                            {
                                guildId: i,
                                addPaymentMethodStepState: r,
                                premiumSubscriptionPaymentSourceId: a,
                                analyticsLocation: s,
                                analyticsSourceLocation: u,
                                flowStartTime: d,
                                applicationId: m,
                                intent: p,
                                onSubscribeComplete: h,
                            } = eN(),
                            { displayCurrency: C } = (0, eA.Jn)(),
                            { paymentSources: f, setIsSubmittingCurrentStep: E, isSubmittingCurrentStep: g } = r,
                            {
                                activeSubscription: I,
                                paymentSourceId: y,
                                setPurchaseError: A,
                                setPurchaseState: P,
                                quantity: v,
                                invoicePreview: x,
                                loadId: _,
                            } = (0, S.t4)((e) => ({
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
                            } = eD(),
                            j = (0, tF.A)({
                                location: "GuildBoostPurchaseModal",
                                message: H.intl.string(Z.default["tK8A/8"]),
                            }),
                            R = (0, tF.iB)({ paymentSourceId: y, location: "GuildBoostPurchaseModal" }),
                            O = (0, S.t4)((e) =>
                                e.getIsReviewSubmitDisabled({ isWalletPurchaseDisabled: null != j || R }),
                            ),
                            M = (0, ng.gN)(),
                            w = c.useMemo(
                                () => ({
                                    ...l,
                                    location: s,
                                    source: u,
                                    subscription_plan_id: N,
                                    sku_id: (0, k.mH)(ew.pe.GUILD),
                                    quantity: v,
                                    virtual_currency_balance: M,
                                }),
                                [l, s, u, v, N, M],
                            ),
                            D = c.useMemo(() => {
                                let { guild_id: e, ...t } = w;
                                return t;
                            }, [w]),
                            U = null != y ? { paymentSourceId: y, currency: C ?? void 0 } : { currency: C ?? void 0 };
                        return {
                            text: H.intl.string(H.t.eUEeCt),
                            loading: g,
                            disabled: O || null == y,
                            onClick: async function () {
                                eV()(null != T, "Missing newAdditionalPlans");
                                let e = (0, L.W)(f, y);
                                A(null);
                                let r = !1;
                                try {
                                    (P(ed.h.PURCHASING),
                                        E(!0),
                                        eV()(null != y, "Missing paymentSourceId"),
                                        eV()(null != x, "Missing invoicePreview"));
                                    let s = { amount: x.total, currency: x.currency },
                                        u = U.currency ?? x.currency,
                                        c = (0, k.U8)(I, T, u.toLowerCase(), U.paymentSourceId);
                                    if (
                                        (ex.default.track(eU.HAw.PAYMENT_FLOW_COMPLETED, {
                                            ...w,
                                            duration_ms: Date.now() - d,
                                            guild_id: i ?? void 0,
                                            application_id: m,
                                        }),
                                        null == I || null == b)
                                    ) {
                                        eV()(null != e, "Missing paymentSource");
                                        let t = await (0, nS.Ky)({
                                            items: T,
                                            loadId: _,
                                            paymentSource: e,
                                            currency: u,
                                            expectedInvoicePrice: s,
                                            expectedRenewalPrice: c,
                                        });
                                        if (t.redirectConfirmation) {
                                            r = !0;
                                            return;
                                        }
                                        if (t.pendingCustomerAction) return;
                                    } else {
                                        let t = { items: (0, k.aE)(I, T) };
                                        ((t.currency = I.currency ?? u),
                                            (t.paymentSource = null != a ? f[a] : void 0),
                                            null == t.paymentSource &&
                                                (eV()(null != e, "Missing paymentSource"),
                                                (t.paymentSource = e),
                                                (t.currency = u)));
                                        let n = await (0, nS.nV)(I, t, s, c, l.location_stack, void 0, _);
                                        if (n.redirectConfirmation) {
                                            r = !0;
                                            return;
                                        }
                                        if (n.pendingCustomerAction) return;
                                    }
                                    (null == p && t(o.pn.CONFIRM),
                                        P(ed.h.COMPLETED),
                                        null != i && (await ny(i, null != p)),
                                        null != p && n(),
                                        h?.());
                                } catch (t) {
                                    (P(ed.h.FAIL),
                                        A(t),
                                        ex.default.track(eU.HAw.PAYMENT_FLOW_FAILED, {
                                            ...D,
                                            payment_error_code: t?.code,
                                            payment_gateway:
                                                null != e
                                                    ? e.type === eU.hes.CARD
                                                        ? eU.kM_.STRIPE
                                                        : eU.kM_.BRAINTREE
                                                    : null,
                                            payment_source_id: y,
                                            duration_ms: Date.now() - d,
                                        }));
                                } finally {
                                    r || E(!1);
                                }
                            },
                            variant: "active",
                        };
                    })({ handleStepChange: t, handleClose: n, analyticsData: l });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(eH.dZ, {
                            children: (0, r.jsx)(t$, {
                                guildId: a,
                                paymentSources: C,
                                priceOptions: y,
                                currentPremiumSubscription: d,
                                premiumSubscriptionPaymentSourceId: u,
                                premiumSubscriptionPlan: I,
                                newAdditionalPlans: E,
                                paymentSourceId: m,
                                setPaymentSourceId: p,
                                onPaymentSourceAdd: i,
                            }),
                        }),
                        (0, r.jsx)(eH.UX, {
                            children: (0, r.jsx)(eo.lo, {
                                onBackClick: () => t(o.pn.PLAN_SELECT),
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
                            onSubscribeComplete: a,
                            closeGuildPerksModal: s,
                            analyticsLocation: o,
                        },
                        applicationId: u,
                        analyticsSourceLocation: c,
                        children: d,
                        ...m
                    } = e,
                    p = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription()),
                    h = (0, ee.A)(() => n - (0, eC.D$)(ep.A.boostSlots).length);
                return (
                    (0, et.Ay)(() => {
                        null != ec.A.getGuild(t) || ec.A.isGuildFetching(t) || (0, eu.y)(t);
                    }),
                    (0, r.jsx)(el.M, {
                        ...m,
                        activeSubscription: p,
                        skuIDs: t6,
                        children: (0, r.jsxs)(eR, {
                            initialNumGuildBoostsToPurchase: h,
                            disablePremiumUpsell: i,
                            closeGuildPerksModal: s,
                            guildId: t,
                            analyticsLocation: o,
                            analyticsSourceLocation: c,
                            applicationId: u,
                            intent: l,
                            onSubscribeComplete: a,
                            children: [(0, r.jsx)(nA, {}), d],
                        }),
                    })
                );
            },
            TenantPaymentModalRenderer: (e) => {
                let { originalPaymentModalProps: t, renderPaymentModal: n } = e,
                    { guildId: l, existingAvailableSlotCount: i } = eN(),
                    a = (0, ea.s2)(),
                    { purchaseState: s, quantity: u } = (0, S.t4)((e) => ({
                        purchaseState: e.purchaseState,
                        quantity: e.quantity,
                    })),
                    d = a === o.pn.REVIEW || a === o.pn.CONFIRM,
                    m = (0, eS.A)(d),
                    p = c.useMemo(() => ({ quantity: u, guild_id: null != l ? l : void 0 }), [u, l]);
                return a === o.pn.CONFIRM
                    ? (0, r.jsx)(eE.A, {
                          mediaUrls: m.mediaUrls,
                          isSuccess: m.isSuccess,
                          transitionState: t.transitionState,
                          onClose: () => (t.onClose(s === ed.h.COMPLETED), Promise.resolve()),
                          children: (e, n) =>
                              (0, r.jsx)(ef.A, {
                                  transitionState: t.transitionState,
                                  guild: em.A.getGuild(l),
                                  guildBoostQuantity: u + i,
                                  isTransfer: !1,
                                  graphic: e,
                                  onClose: n,
                              }),
                      })
                    : n({ ...t, analyticsDataOverride: p, modalSizeOverride: "md" });
            },
            tenantAnalyticsLocation: a.A.GUILD_BOOST_PURCHASE_MODAL,
        },
        CustomHeaderComponent: function (e) {
            let { step: t } = e,
                n = (0, E.A)();
            if (t === o.pn.PREMIUM_UPSELL) return null;
            if (t === o.pn.REVIEW) {
                let e = null != n ? n.skuId : null;
                return (0, r.jsx)(eo.s3, { ...(0, es.u)({ skuId: e, step: t }) });
            }
            return (0, r.jsx)(eo.s3, { title: (0, es.u)({ skuId: null, step: t }).title });
        },
        CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(e4, { ...e }), options: { renderHeader: !0 } },
    };
var nx = n(773882),
    n_ = n(192308),
    nT = n(871109);
let nb = c.createContext(void 0);
function nN() {
    let e = c.useContext(nb);
    return (eV()(null != e, "GuildProductPurchaseContext not found"), e);
}
function nj(e) {
    let { children: t, skuId: n, guildId: l } = e,
        i = (0, D.bG)([nT.A], () => nT.A.getGuildProduct(n));
    eV()(null != i, "guildProductListing cannot be null");
    let a = c.useMemo(() => ({ guildProductListing: i, guildId: l }), [i, l]);
    return (0, r.jsx)(nb.Provider, { value: a, children: t });
}
function nR(e) {
    let { handleClose: t } = e,
        { guildProductListing: l, guildId: i } = nN(),
        a = (0, S.t4)((e) => e.checkoutInvoicePreview);
    return (
        (0, et.Ay)(() => {
            var e;
            (eV()(null != a, "invoicePreview cannot be null"),
                (e = { guildId: i, guildProductListingId: l.id, invoicePreview: a }),
                (0, n_.mM)(async () => {
                    let { default: t } = await Promise.all([
                        n.e(24774),
                        n.e(767837),
                        n.e(434691),
                        n.e(835778),
                        n.e(47812),
                        n.e(813583),
                        n.e(228090),
                    ]).then(n.bind(n, 779457));
                    return (n) => (0, r.jsx)(t, { ...e, ...n });
                }),
                t());
        }),
        null
    );
}
var nO = n(939249),
    nL = n(789645),
    nM = n(303612),
    nk = n(171036),
    nw = n(200791);
function nD(e) {
    let { className: t, onClose: n } = e;
    return (0, r.jsx)(nO.D, {
        className: e5()(nk.cG, t),
        onClick: n,
        children: (0, r.jsx)(nL.XSmallIcon, { size: "xs", color: "currentColor", className: nk.yP }),
    });
}
function nU(e) {
    let { guildProductListing: t, onClose: n, className: l } = e;
    return (0, r.jsxs)(t5.rQ, {
        className: e5()(nk.wx, nw.G, l),
        separator: !1,
        "data-migration-pending": !0,
        children: [
            (0, r.jsx)(nM.A, { className: nk.F0, listing: t, imageSize: 500, alt: "" }),
            (0, r.jsx)(nD, { className: nk.b, onClose: n }),
        ],
    });
}
var nG = n(621328);
let nF = {
    CHECKOUT_FLOW: s.C.GUILD_PRODUCT_CHECKOUT,
    CHECKOUT_STEPS: { [o.pn.REVIEW]: nx.p },
    TENANT_PROVIDER_CONFIGS: {
        CustomTenantProvider: (e) => {
            let {
                tenantParams: { guildId: t },
                skuId: n,
                children: l,
            } = e;
            return (0, r.jsx)(nj, { guildId: t, skuId: n, children: l });
        },
        tenantProvidesCheckoutRoot: !1,
        tenantAnalyticsLocation: a.A.GUILD_PRODUCT_PAYMENT_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { onClose: t, step: n } = e,
            { guildProductListing: l } = nN();
        return n === o.pn.CONFIRM
            ? null
            : (0, r.jsx)(nU, { guildProductListing: l, className: nG.w, onClose: () => t(!1) });
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(nR, { ...e }) },
};
var nB = n(684477),
    nH = n(418200),
    nW = n(1076),
    nV = n(776310),
    nY = n(73153),
    nK = n(213530),
    nZ = n(894585),
    nq = n(758836),
    nz = n(395797);
let n$ = { sliderBodyClassName: nz.Bz };
function nQ(e) {
    let { environment: t, setConfettiCanvas: n, customConfettiDisplayOptions: l, customConfettiVisible: i } = e;
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(nV.Fk, { ref: n, className: nz.Lb, environment: t.current }),
            (0, r.jsx)(nK.K, { options: l, className: e5()(nz.Oh, { [nz.R]: !i }) }),
        ],
    });
}
var nJ = n(164636),
    nX = n(775602),
    n0 = n(31823),
    n2 = n(427675),
    n1 = n(590180),
    n3 = n(959281),
    n4 = n(524246),
    n7 = n(14368),
    n6 = n(61750),
    n8 = n(998035),
    n5 = n(901930);
function n9(e) {
    let {
            handleClose: t,
            analyticsLocations: n,
            collectedModalOverrideTitle: l,
            collectedModalOverrideDescription: i,
            collectedModalGradientColor: a,
            completesCollectAndClaimPromotion: s,
            orbsBack: o,
        } = e,
        {
            selectedSkuId: u,
            purchaseError: d,
            purchasePreviewError: m,
            appliedUserDiscounts: p,
        } = (0, S.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            purchaseError: e.purchaseError,
            purchasePreviewError: e.purchasePreviewError,
            appliedUserDiscounts: e.appliedUserDiscounts,
        })),
        { paymentError: h } = (0, er.o)(),
        { application: C } = (0, n0.V)(),
        f = (0, n2.gU)(),
        E = (0, nJ.bG)([n1.A], () => n1.A.getProduct(u)),
        g = c.useRef(!1);
    (eV()(null != u, "Expected selectedSkuId"), eV()(null != C, "Expected application"));
    let I = f[u];
    eV()(null != I, "Expected sku");
    let y = null != h || null != d || null != m,
        A =
            l ??
            (p.length > 0
                ? H.intl.formatToPlainString(H.t.VuV3Td, { discountOfferAmount: p[0].discount.amount })
                : void 0);
    return (c.useEffect(() => {
        null == E ||
            y ||
            g.current ||
            ((g.current = !0),
            (0, n6.A)({
                product: E,
                overrideTitle: A,
                overrideDescription: i,
                overrideGradientColor: a,
                analyticsLocations: n,
                onCloseCallback: t,
                purchaseType: nq.gs.FIAT,
                completesCollectAndClaimPromotion: s,
                orbsBack: o,
            }));
    }, [E, n, t, y, A, i, a, s, o]),
    y)
        ? (0, r.jsx)(eH.dZ, { children: (0, r.jsx)(n5.A, {}) })
        : null;
}
function le(e) {
    let {
            isGift: t,
            giftCode: n,
            selectedGiftStyle: l,
            hasSentMessage: i,
            giftRecipient: a,
            giftMessageError: s,
            isSendingMessage: o,
            giftingOrigin: u,
        } = (0, nH.Pv)(),
        d = (0, nJ.bG)([nX.Ay], () => nX.Ay.useReducedMotion),
        m = c.useRef(null),
        { selectedSkuId: p, orbsBack: h } = (0, S.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            orbsBack: e.checkoutInvoicePreview?.orbsReward ?? null,
        })),
        C = (0, nJ.bG)([n1.A], () => n1.A.getProduct(p)),
        { confettiColors: f } = (0, n3.A)(C?.styles);
    return (
        c.useEffect(() => {
            t &&
                null != a &&
                null != p &&
                (u === ew.vQ.USER_PROFILE_WISHLIST || u === ew.vQ.DM_CHANNEL_WISHLIST) &&
                nY.h.dispatch({ type: "WISHLIST_GIFT_SENT", skuId: p, recipientId: a.id });
        }, [t, a, p, u]),
        t
            ? (0, r.jsxs)("div", {
                  ref: m,
                  children: [
                      (0, r.jsx)(n8.A, {
                          giftCode: n,
                          onClose: e.handleClose,
                          selectedGiftStyle: l,
                          hasSentMessage: i,
                          giftRecipient: a,
                          giftMessageError: s,
                          isSendingMessage: o,
                          orbsBack: h,
                      }),
                      !e.hideConfetti &&
                          !d &&
                          (0, r.jsx)(n4.A, {
                              confettiTarget: m.current,
                              confettiCanvas: e.confettiCanvas,
                              sprites: (0, n7.rA)(C?.categorySkuId),
                              colors: f?.map((e) => e.toHexString()),
                          }),
                  ],
              })
            : (0, r.jsx)(n9, { ...e, orbsBack: h })
    );
}
var lt = n(70283),
    ln = n(982240),
    ll = n(969935),
    li = n(993408),
    lr = n(575593),
    la = n(452027),
    ls = n(265872),
    lo = n(778712),
    lu = n(641318),
    lc = n(527212),
    ld = n(917445),
    lm = n(674658),
    lp = n(898461),
    lh = n(203632),
    lC = n(892118),
    lf = n(536572),
    lE = n(14702),
    lS = n(219103),
    lg = n(431898);
function lI(e) {
    let {
            skuId: t,
            priceAmount: n,
            priceCurrency: l,
            className: i,
            previewHeaderClassName: a,
            hideProfilePreview: s,
        } = e,
        { giftRecipient: o, giftRecipientError: u } = (0, nH.Pv)(),
        d = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
        m = k.Ay.canUseShopDiscounts(d),
        p = (0, lc.Ay)(o?.id),
        h = c.useRef(null),
        [C, f] = c.useState(!1),
        { product: E } = (0, lm.q)(t, !0),
        S = c.useMemo(() => (0, li.fT)(E, m), [E, m]);
    if (null == E || 0 === E.items.length) return null;
    let [I] = E.items,
        y = (0, lf.VG)(E),
        A = null != o && o.id !== d?.id && E.type !== lr.R.BUNDLE && I.type !== lr.R.NAMEPLATE && !s;
    return (0, r.jsxs)("div", {
        className: i,
        children: [
            (0, r.jsx)("div", {
                className: e5()(lg.QU, a),
                children: (0, r.jsx)(la.D, {
                    label: H.intl.string(H.t.PpoJzt),
                    children:
                        A &&
                        (0, r.jsx)(
                            ls.Y,
                            {
                                targetElementRef: h,
                                align: "center",
                                shouldShow: C,
                                onRequestClose: () => f(!1),
                                preload: () => (0, ld.A)(o.id, o.getAvatarURL(null, 80)),
                                renderPopout: (e) =>
                                    (0, r.jsx)(lu.A, {
                                        ...e,
                                        user: o,
                                        pendingAvatar: o.getAvatarURL(null, (0, lo.FT)(lo._3.SIZE_80)),
                                        pendingAvatarDecoration: (0, lp.T)(I) ? I : null,
                                        pendingProfileEffect: (0, lh.C3)(I) ? I : null,
                                        pendingProfileFrame: (0, lC.s)(I) ? I : null,
                                        canUsePremiumCustomization: !0,
                                        disabledInputs: !0,
                                        hideExampleButton: !0,
                                    }),
                                children: (e) => {
                                    let { onClick: t, onMouseDown: n, ...l } = e;
                                    return (0, r.jsx)(nO.D, {
                                        ...l,
                                        className: lg.Nx,
                                        innerRef: h,
                                        onClick: (e) => {
                                            (f((e) => !e), t?.(e));
                                        },
                                        onMouseDown: (e) => {
                                            C ? e.stopPropagation() : n?.(e);
                                        },
                                        children: (0, r.jsx)(g.E, {
                                            variant: "body-xs/medium",
                                            color: "text-link",
                                            children: H.intl.string(H.t["2GnJQL"]),
                                        }),
                                    });
                                },
                            },
                            p?.userId,
                        ),
                }),
            }),
            (0, r.jsxs)("div", {
                className: e5()(lg.i1, null != u ? lg.cN : lg.no),
                children: [
                    (0, r.jsxs)("div", {
                        className: lg.Ug,
                        children: [
                            (0, r.jsx)(lE.O, { product: E }),
                            (0, r.jsxs)("div", {
                                className: lg.JZ,
                                children: [
                                    (0, r.jsx)(g.E, { variant: "body-md/semibold", children: y }),
                                    (0, r.jsx)(tr.D, {
                                        variant: "heading-xs/medium",
                                        color: "text-default",
                                        children:
                                            E?.type === lr.R.BUNDLE
                                                ? null
                                                : I.type === lr.R.AVATAR_DECORATION
                                                  ? H.intl.string(H.t["7v0T9P"])
                                                  : I.type === lr.R.NAMEPLATE
                                                    ? H.intl.string(H.t.x5CoXR)
                                                    : I.type === lr.R.PROFILE_EFFECT
                                                      ? H.intl.string(H.t.wR5wOo)
                                                      : I.type === lr.R.PROFILE_FRAME
                                                        ? H.intl.string(H.t.GWrZOd)
                                                        : null,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(lS.x, {
                                priceAmount: n,
                                priceCurrency: l,
                                discount: S,
                                variant: "body-md/semibold",
                            }),
                        ],
                    }),
                    null != u &&
                        (0, r.jsx)("div", {
                            className: lg.Wh,
                            children: (0, r.jsx)(g.E, {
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
var ly = n(890497),
    lA = n(896170),
    lP = n(966327),
    lv = n(565860),
    lx = n(994500),
    l_ = n(427262),
    lT = n(428863),
    lb = n(435558),
    lN = n.n(lb),
    lj = n(812020);
function lR(e) {
    let t,
        { selectedSkuId: n, validateSelectedGift: l, className: i, recipients: a } = e,
        { giftRecipient: s, setGiftRecipient: o } = (0, nH.Pv)(),
        { options: u, customMatchSorter: d } = (function (e) {
            let { entriesByUserId: t, options: n } = c.useMemo(() => {
                let t = new Map(),
                    n = e.map((e) => {
                        let n,
                            l,
                            i =
                                ((n = lx.A.getNickname(e.id) ?? l_.Ay.getName(e)),
                                (l = l_.Ay.getUserTag(e)),
                                {
                                    names: Object.keys((0, lv.jP)(e).names),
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
                                        ? (0, r.jsx)(g.E, {
                                              tag: "span",
                                              variant: "body-md/normal",
                                              color: "text-subtle",
                                              className: lT.X,
                                              children: i.userTag,
                                          })
                                        : void 0,
                                leading: (0, r.jsx)(lP.A, { user: e, size: lo._3.SIZE_20 }),
                            }
                        );
                    });
                return { entriesByUserId: t, options: n };
            }, [e]);
            return {
                options: n,
                customMatchSorter: c.useMemo(
                    () => (e, n) =>
                        (0, lA.Ht)(e, n, { keys: ["label", (e) => t.get(e.value)?.names ?? []] }).map((e) => {
                            let l = t.get(e.value);
                            if (null == l) return e;
                            let i = (function (e, t) {
                                let n = (0, lv.HI)(t);
                                if ("" !== n) return e.find((e) => (0, lv.HI)(e).includes(n));
                            })(l.names, n);
                            return null == i || i === l.username || i === e.label ? e : { ...e, label: i };
                        }),
                    [t],
                ),
            };
        })(
            ((t = (0, D.bG)([lj.A], () => lj.A.getUserAffinitiesMap())),
            c.useMemo(() => lN().sortBy(a, (e) => -(t.get(e.id)?.communicationProbability ?? 0)), [a, t])),
        );
    return (0, r.jsx)("div", {
        className: e5()(i, lT.N),
        children: (0, r.jsx)(ly.Z, {
            selectionMode: "single",
            label: H.intl.string(H.t.xFn72s),
            placeholder: H.intl.string(H.t.R0vK0N),
            value: s?.id,
            onSelectionChange: function (e) {
                let t = a.find((t) => t.id === e);
                null != t && (l(t, n), o(t));
            },
            customMatchSorter: d,
            options: u,
        }),
    });
}
let lO = function (e) {
    let { selectedSkuId: t, validateSelectedGift: n, className: l, recipients: i } = e;
    return null == t
        ? null
        : (0, r.jsx)(lR, { selectedSkuId: t, validateSelectedGift: n, className: l, recipients: i });
};
var lL = n(570287);
function lM() {
    let e = (0, D.yK)([lx.A], () => lx.A.getFriendIDs()),
        t = (0, D.yK)([lj.A], () =>
            lj.A.getUserAffinities()
                .filter((e) => {
                    let { isFriend: t, communicationProbability: n, vcProbability: l, otherUserId: i } = e,
                        r = (0, lL.q)(i);
                    return !t && (n >= 0.1 || l >= 0.1) && r;
                })
                .map((e) => {
                    let { otherUserId: t } = e;
                    return t;
                }),
        ),
        n = c.useMemo(() => lN().uniq([...e, ...t]), [e, t]);
    return (0, D.yK)(
        [F.default],
        () =>
            n.reduce((e, t) => {
                let n = F.default.getUser(t);
                return (null == n || n.bot || e.push(n), e);
            }, []),
        [n],
    );
}
var lk = n(284518),
    lw = n(492275),
    lD = n(968060),
    lU = n(274076),
    lG = n(948388),
    lF = n(976860),
    lB = n(619940);
function lH(e) {
    let { handleClose: t, selectedSkuId: n } = e,
        { analyticsLocations: l } = (0, td.Ay)(a.A.COLLECTIBLES_GIFT_CUSTOMIZATION_MODAL);
    return (0, r.jsx)(eZ.Q, {
        text: H.intl.string(H.t.J82mpK),
        onClick: function () {
            (t(),
                (0, n_.s7)(),
                null == n
                    ? (0, ll.Cz)({ analyticsLocations: l, analyticsSource: a.A.COLLECTIBLES_GIFT_CUSTOMIZATION_MODAL })
                    : (0, lF.pX)(`${eU.BVt.COLLECTIBLES_SHOP}#itemSkuId=${n}`));
        },
        textVariant: "body-sm/medium",
    });
}
function lW(e) {
    let {
            hideConfirmStepConfetti: t,
            confettiCanvas: n,
            collectedModalOverrideTitle: l,
            collectedModalOverrideDescription: i,
            collectedModalGradientColor: a,
            completesCollectAndClaimPromotion: s,
        } = (0, nW.z)(),
        { analyticsLocations: o } = (0, td.Ay)();
    return (0, r.jsx)(le, {
        analyticsLocations: o,
        hideConfetti: t,
        confettiCanvas: n,
        collectedModalOverrideTitle: l,
        collectedModalOverrideDescription: i,
        collectedModalGradientColor: a,
        completesCollectAndClaimPromotion: s,
        ...e,
    });
}
let lV = {
    [o.pn.GIFT_CUSTOMIZATION]: () => H.intl.string(H.t["JCFN/y"]),
    [o.pn.AWAITING_PURCHASE_TOKEN_AUTH]: () => H.intl.string(H.t.lDbi6H),
    [o.pn.CONFIRM]: () => "",
};
function lY(e) {
    let { step: t } = e,
        n = lV[t];
    return null == n ? null : (0, r.jsx)(nu.rQ, { title: n(), titleTextVariant: "heading-lg/semibold" });
}
let lK = {
    CHECKOUT_FLOW: s.C.COLLECTIBLES_CHECKOUT,
    CHECKOUT_STEPS: {
        [o.pn.GIFT_CUSTOMIZATION]: (e) => {
            let { handleStepChange: t, handleClose: n } = e,
                {
                    renderLeftColumn: l,
                    renderRightColumn: i,
                    renderBottomContent: o,
                    ctaDisabled: u,
                    loading: d,
                } = (function (e) {
                    let { handleStepChange: t, handleClose: n } = e,
                        {
                            customGiftMessage: l = "",
                            setCustomGiftMessage: i,
                            giftRecipientError: s,
                            setGiftRecipientError: o,
                            validatingGiftRecipient: u,
                            giftRecipient: c,
                            giftingOrigin: d,
                            setValidatingGiftRecipient: m,
                        } = (0, nH.Pv)(),
                        { selectedSkuId: p, checkoutInvoicePreview: h } = (0, S.t4)((e) => ({
                            selectedSkuId: e.selectedSkuId,
                            checkoutInvoicePreview: e.checkoutInvoicePreview,
                        })),
                        C = (0, n2.gU)(),
                        f = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
                        E = lM(),
                        { analyticsLocations: g } = (0, td.Ay)(a.A.COLLECTIBLES_GIFT_CUSTOMIZATION_MODAL),
                        { nextTier: I, giftsToNextTier: y } = (0, D.cf)([ln.Ay], () => ({
                            nextTier: ln.Ay.getNextTier(lt.$.GIFTING),
                            giftsToNextTier: ln.Ay.getRemainingToNextTier(lt.$.GIFTING),
                        })),
                        A = null != I;
                    async function P(e, t) {
                        (m(!0),
                            null != s && o(),
                            (await (0, ll.JJ)(e.id, t)) || o(H.intl.string(H.t["4kgVqQ"])),
                            m(!1));
                    }
                    function v() {
                        return (0, r.jsx)(lD.A, {
                            onTextChange: (e) => i?.(e),
                            pendingText: l,
                            currentText: l,
                            disableThemedBackground: !0,
                            className: lB.iX,
                            innerClassName: lB.pt,
                        });
                    }
                    return (
                        (0, et.Ay)(() => {
                            null != p &&
                                null != c &&
                                (d !== ew.vQ.DM_CHANNEL_WISHLIST &&
                                    ex.default.track(eU.HAw.COLLECTIBLES_GIFTING_SHOP_ITEM_CLICKED, { sku_id: p }),
                                P(c, p));
                        }),
                        {
                            renderLeftColumn: function () {
                                return (0, r.jsx)("div", {
                                    className: lB.qL,
                                    children: (0, r.jsx)(lU.t, { isShopGift: !0 }),
                                });
                            },
                            renderRightColumn: function () {
                                let e = (0, li.pA)({ invoicePreview: h, selectedSkuId: p, skusById: C });
                                return d === ew.vQ.USER_PROFILE_WISHLIST || d === ew.vQ.DM_CHANNEL_WISHLIST
                                    ? (0, r.jsxs)("div", {
                                          children: [
                                              (0, r.jsx)(lG.Z, { giftRecipient: c }),
                                              v(),
                                              null != e &&
                                                  null != p &&
                                                  (0, r.jsx)(lI, {
                                                      skuId: p,
                                                      priceAmount: e.amount,
                                                      priceCurrency: e.currency,
                                                      className: lB.uW,
                                                      previewHeaderClassName: lB.vX,
                                                      hideProfilePreview: !0,
                                                  }),
                                              (0, r.jsx)("div", {
                                                  className: lB.fi,
                                                  children: (0, r.jsx)(lH, { handleClose: n, selectedSkuId: p }),
                                              }),
                                          ],
                                      })
                                    : (0, r.jsxs)("div", {
                                          children: [
                                              (0, r.jsx)(lO, {
                                                  selectedSkuId: p,
                                                  recipients: E,
                                                  className: lB.uh,
                                                  validateSelectedGift: P,
                                              }),
                                              v(),
                                              null != e &&
                                                  null != p &&
                                                  (0, r.jsx)(lI, {
                                                      skuId: p,
                                                      priceAmount: e.amount,
                                                      priceCurrency: e.currency,
                                                      className: lB.Ng,
                                                  }),
                                          ],
                                      });
                            },
                            renderBottomContent: function () {
                                return A
                                    ? (0, r.jsx)(lw.A, {
                                          giftsToNextTier: y,
                                          nextTierName: I.name ?? "",
                                          nextTierIcon: (0, lk.Se)(I),
                                          analyticsLocations: g,
                                          className: lB.qr,
                                      })
                                    : null;
                            },
                            onStepChange: t,
                            onBackClick: n,
                            ctaDisabled: null != s || null == c || c.id === f?.id || l.length > 190,
                            loading: u,
                        }
                    );
                })({ handleStepChange: t, handleClose: n }),
                m = c.useMemo(() => ({ loading: d, disabled: u }), [d, u]);
            return (0, r.jsx)(nB.M, {
                paymentModalStepProps: e,
                layout: s.X.TWO_COLUMN,
                renderLeftColumn: l,
                renderRightColumn: i,
                renderBottomContent: o,
                primaryCTAButtonProps: m,
            });
        },
        [o.pn.REVIEW]: nx.p,
    },
    TENANT_PROVIDER_CONFIGS: {
        tenantProvidesCheckoutRoot: !0,
        CustomTenantProvider: (e) => {
            let { skuId: t, children: n, ...l } = e,
                {
                    environment: i,
                    confettiCanvas: a,
                    setConfettiCanvas: s,
                    customConfettiVisible: o,
                    setCustomConfettiVisible: u,
                    customConfettiDisplayOptions: d,
                    hideConfirmStepConfetti: m,
                } = (function (e) {
                    let { skuId: t } = e,
                        n = c.useRef(new nV.OH()),
                        [l, i] = c.useState(null),
                        [r, a] = c.useState(!1),
                        s = c.useMemo(() => (0, nZ.AB)({ purchaseType: nq.gs.FIAT, skuId: t }), [t]);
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
                [h, C] = (0, c.useState)(void 0),
                [f, E] = (0, c.useState)(void 0),
                [S, g] = (0, c.useState)(void 0),
                [I, y] = (0, c.useState)(!1),
                A = (0, c.useMemo)(
                    () => ({
                        skuIDs: p,
                        setCustomConfettiVisible: u,
                        hideConfirmStepConfetti: m,
                        confettiCanvas: a,
                        collectedModalOverrideTitle: h,
                        setCollectedModalOverrideTitle: C,
                        collectedModalOverrideDescription: f,
                        setCollectedModalOverrideDescription: E,
                        collectedModalGradientColor: S,
                        setCollectedModalGradientColor: g,
                        completesCollectAndClaimPromotion: I,
                        setCompletesCollectAndClaimPromotion: y,
                    }),
                    [p, u, m, a, h, f, S, I],
                );
            return (0, r.jsxs)(r.Fragment, {
                children: [
                    (0, r.jsx)(nQ, {
                        environment: i,
                        setConfettiCanvas: s,
                        customConfettiDisplayOptions: d,
                        customConfettiVisible: o,
                    }),
                    (0, r.jsx)(el.M, {
                        ...l,
                        skuIDs: p,
                        stepConfigs: l.stepConfigs,
                        activeSubscription: null,
                        purchaseType: e0.VV.ONE_TIME,
                        excludeSubscriptionPlansBySKU: !0,
                        children: (0, r.jsx)(nW.i.Provider, { value: A, children: n }),
                    }),
                ],
            });
        },
        TenantPaymentModalRenderer: (e) => {
            let { originalPaymentModalProps: t, renderPaymentModal: n } = e,
                { skuIDs: l, setCustomConfettiVisible: i } = (0, nW.z)(),
                { paymentModalSkuId: r, tenantHandlers: a } = (function (e) {
                    let { skuIDs: t, setCustomConfettiVisible: n } = e;
                    return {
                        paymentModalSkuId: t[0] ?? null,
                        tenantHandlers: c.useMemo(
                            () => ({
                                onComplete: () => n(!0),
                                onClose: () => {
                                    (n(!1), nY.h.dispatch({ type: "SKU_PURCHASE_MODAL_CLOSE", error: null }));
                                },
                            }),
                            [n],
                        ),
                    };
                })({ skuIDs: l, setCustomConfettiVisible: i });
            return n({ ...t, skuId: r, tenantHandlers: a, applicationId: eU.FYj });
        },
        tenantAnalyticsLocation: a.A.COLLECTIBLES_PAYMENT_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { step: t } = e,
            { isGift: n } = (0, nH.Pv)();
        return n ? (0, r.jsx)(lY, { step: t }) : null;
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(lW, { ...e }), options: n$ },
};
var lZ = n(809029),
    lq = n(354033),
    lz = n(554146),
    l$ = n(841702),
    lQ = n(758461),
    lJ = n(543862),
    lX = n(163074),
    l0 = n(810498),
    l2 = n(742655),
    l1 = n(709870),
    l3 = n(37126),
    l4 = n(412260),
    l7 = n(607399),
    l6 = n(795791);
function l8(e, t) {
    return !e && t === ew.pe.TIER_2 && !l7.Ct && !l7.KY && null == (0, l6.uM)();
}
var l5 = n(231308),
    l9 = n(188567),
    ie = n(45938),
    it = n(450047);
function il(e) {
    let { rewardSkuIds: t, onClose: n, onRewardModalClose: l } = e,
        { analyticsLocations: i } = (0, td.Ay)(),
        a = (0, it.D)(t),
        [s, ...o] = (0, D.yK)([n1.A], () => t.map((e) => n1.A.getProduct(e)).filter((e) => null != e));
    return (0, r.jsx)(eH.UX, {
        children: (0, r.jsx)(eY.j, {
            children: (0, r.jsx)(ez.$, {
                variant: "primary",
                text: H.intl.formatToPlainString(H.t.o18gVZ, { count: t.length }),
                loading: a,
                fullWidth: !0,
                onClick: () => {
                    null != s &&
                        (n(),
                        (0, n6.A)({
                            product: s,
                            remainingProducts: o,
                            shouldShowPromotionalExperience: !0,
                            analyticsLocations: i,
                            purchaseType: nq.gs.PROMOTIONAL,
                            onCloseCallback: l,
                        }));
                },
            }),
        }),
    });
}
var ii = n(49999);
function ir(e) {
    let t,
        { handleClose: l } = e,
        { premiumTenantParams: i, guildRoleTenantParams: a } = (0, S.t4)((e) => ({
            premiumTenantParams: e.getTenantParams(en.C.PREMIUM_CHECKOUT) ?? {},
            guildRoleTenantParams: e.getTenantParams(en.C.GUILD_ROLE_CHECKOUT) ?? {
                renderPurchaseConfirmation: void 0,
            },
        })),
        { onSubscriptionConfirmation: s, postSuccessGuild: o, followupSKUInfo: d } = i,
        { renderPurchaseConfirmation: m } = a,
        { paymentSources: p } = (0, _.j)(),
        {
            planGroup: h,
            continueSessionToInitialStep: C,
            activeSubscription: g,
            selectedSkuId: I,
            updatedSubscription: y,
            paymentSourceId: A,
            isPremiumGroupPurchase: P,
            startingPremiumSubscriptionPlanId: v,
            startingFractionalPremiumEndsAt: x,
            checkoutInvoicePreview: T,
            shouldShowFreeSkuSelectStep: b,
        } = (0, S.t4)((e) => ({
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
        N = (0, E.A)(),
        j = (0, ea.s2)(),
        {
            isGift: R,
            giftRecipient: O,
            giftCode: M,
            hasSentMessage: k,
            isSendingMessage: w,
            sendGiftMessage: U,
            selectedGiftingPromotionRewards: G,
            openGiftingBadgePostPurchaseModal: F,
            canShowGiftingBadgePostPurchase: B,
        } = (0, nH.Pv)(),
        { confirmationFooter: H } = (0, u.cG)(),
        W = (0, l0.Mq)(N),
        { enabled: V } = lX.A.useConfig({ location: "PremiumPaymentConfirmStep" }),
        Y = V && (0, l2.MW)({ isGift: R, giftRecipient: O, selectedPlanId: N?.id }),
        { purchases: K } = (0, l$.Wg)(!1),
        Z = (0, D.bG)([l4.A], () => l4.A.getGiftPromotion()?.id),
        q = (0, D.bG)([l4.A], () => {
            let e = l4.A.getMarketingComponentBySurface(tx.oW.GIFT_REMINDER_NAGBAR);
            return e?.surface ?? null;
        }),
        z = (0, L.g)(p, A),
        $ = null != T ? T.orbsReward : null,
        Q = null != $ && $ > 0,
        J = R && !Y && !Q && G.length > 0 && G.every((e) => null != K.get(e)) && W,
        X = { selectedPlan: N, selectedSkuId: I, step: j };
    if (null == N) throw new f.v({ message: "Expected plan to be selected", extraSentryInformation: X });
    if (null == I) throw new f.v({ message: "Expected selectedSkuId", extraSentryInformation: X });
    if (null == j) throw new f.v({ message: "Step should be set", extraSentryInformation: X });
    let ee = c.useCallback(() => {
        (l(), s?.());
    }, [l, s]);
    (0, et.Ay)(() => {
        P &&
            ex.default.track(eU.HAw.PREMIUM_GROUP_PURCHASE_CONFIRMATION_VIEWED, {
                has_updated_subscription: null != y,
                has_any_premium_group: y?.hasAnyPremiumGroup ?? !1,
                subscription_id: y?.id,
            });
    });
    let el = (0, lQ.HH)();
    (c.useEffect(() => {
        function e() {
            if (P)
                if (null != y && y.hasAnyPremiumGroup) {
                    ex.default.track(eU.HAw.PREMIUM_GROUP_PURCHASE_FRIEND_SELECTOR_OPENED, { subscription_id: y.id });
                    let e = (0, lb.uniqueId)("premium-group-purchase-flow-modal");
                    (0, n_.mM)(
                        async () => {
                            let { default: e } = await Promise.all([
                                n.e(768071),
                                n.e(634508),
                                n.e(490010),
                                n.e(720064),
                                n.e(787462),
                                n.e(967884),
                            ]).then(n.bind(n, 307399));
                            return (t) =>
                                (0, r.jsx)(e, {
                                    ...t,
                                    subscription: y,
                                    isFromPurchaseFlow: !0,
                                    onClose: async () => {
                                        (l9._.dispatch(eU.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED),
                                            await t.onClose());
                                    },
                                });
                        },
                        {
                            onCloseRequest: () => {
                                (l9._.dispatch(eU.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED), (0, n_.Oo)(e));
                            },
                            modalKey: e,
                        },
                    );
                } else
                    (ex.default.track(eU.HAw.PREMIUM_GROUP_PURCHASE_FRIEND_SELECTOR_SKIPPED, {
                        has_updated_subscription: null != y,
                        has_any_premium_group: y?.hasAnyPremiumGroup ?? !1,
                    }),
                        l9._.dispatch(eU.jej.PREMIUM_GROUP_PURCHASE_FLOW_COMPLETED));
            else
                null != $ && $ > 0
                    ? (0, l1.$)({ orbsAmount: $, openGiftingBadgePostPurchaseModal: R && B ? F : void 0 })
                    : l8(R, I) && (el?.id === l3.Ym || el?.name?.includes(l3.YX)) && (0, l3.tu)();
        }
        return (
            l9._.subscribe(eU.jej.WOW_MOMENT_CONFIRMATION_MODAL_CLOSED, e),
            () => {
                l9._.unsubscribe(eU.jej.WOW_MOMENT_CONFIRMATION_MODAL_CLOSED, e);
            }
        );
    }, [P, y, $, el, R, I, g, F, B]),
        c.useEffect(() => {
            !R || null == O || null == M || k || w || (0, ie.Ik)(O) || U({ onSubscriptionConfirmation: s });
        }, [U, R, O, M, k, w, s]),
        c.useEffect(() => {
            b &&
                null != q &&
                null != Z &&
                (0, lJ.qr)(lz.M.GIFTING_PROMOTION_REMINDER, Z, { dismissAction: ii.i.INDIRECT_ACTION });
        }, [q, Z, b]));
    let ei = null != C ? l5.Rs.DEEPLINK_TO_DESKTOP_APP : void 0;
    if (null != m) t = m(N, ee, y);
    else if (R) t = (0, r.jsx)(l5.fw, { planId: N.id, onClose: ee, shouldUsePostPurchaseRecipientDelivery: Y });
    else {
        let e =
            v === N.id
                ? { postSuccessGuild: o }
                : {
                      followupSKUInfo: d,
                      startingPremiumSubscriptionPlanId: v,
                      isDowngrade: null != g && (0, ek.vT)(g, N.id, h),
                  };
        t = (0, r.jsx)(l5.Ay, {
            planId: N.id,
            onClose: ee,
            paymentSourceType: z,
            hideClose: null != H,
            startingFractionalPremiumEndsAt: x,
            customCTAType: ei,
            ...e,
        });
    }
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)(eH.dZ, { children: [(0, r.jsx)(n5.A, {}), t] }),
            null != H && H,
            J && (0, r.jsx)(il, { rewardSkuIds: G, onClose: ee, onRewardModalClose: F }),
        ],
    });
}
let [ia, is] = (0, d.A)(),
    io = {
        CHECKOUT_FLOW: s.C.GUILD_ROLE_CHECKOUT,
        CHECKOUT_STEPS: { [o.pn.REVIEW]: lZ.E },
        TENANT_PROVIDER_CONFIGS: {
            CustomTenantProvider: (e) => {
                let {
                        tenantParams: { guildId: t, listing: n },
                        children: l,
                    } = e,
                    i = c.useMemo(() => ({ guildId: t, listing: n }), [t, n]);
                return (0, r.jsx)(ia.Provider, { value: i, children: (0, r.jsx)(u.Qt, { children: l }) });
            },
            tenantProvidesCheckoutRoot: !1,
        },
        CustomHeaderComponent: function (e) {
            let { onClose: t, step: n } = e,
                { guildId: l, listing: i } = is();
            return (0, r.jsx)(lq.Y, { onClose: t, listing: i, step: n, guildId: l });
        },
        CUSTOM_CONFIRM_STEP_CONFIG: {
            renderStep: (e) => (0, r.jsx)(ir, { ...e }),
            options: { modalSizeGetter: () => "md" },
        },
    };
var iu = n(158032),
    ic = n(73825),
    id = n(45787),
    im = n(51501),
    ip = n(892349),
    ih = n(423814),
    iC = n(728666),
    iE = n(35587),
    iS = n(511484),
    ig = n(436102),
    iI = n(634110),
    iy = n(327113),
    iA = n(890856),
    iP = n(947641),
    iv = n(713517),
    ix = n(139136),
    i_ = n(395744),
    iT = n(837015),
    ib = n(929283),
    iN = n(761365),
    ij = n(47840);
function iR(e) {
    let { responsive: t } = e;
    return !0 !== t;
}
function iO(e) {
    let t,
        n,
        { skuId: l, user: i, claimed: a, onSelect: s, isSelected: o, disabled: u = !1 } = e,
        [d, m] = c.useState(null),
        p = c.useMemo(() => {
            let e = null;
            return {
                get current() {
                    return e;
                },
                set current(t) {
                    ((e = t), m(t));
                },
            };
        }, []),
        h = c.useMemo(() => ({ current: d }), [d]),
        { isHoveringOrFocusing: C } = (0, iv.A)(h),
        f = !a && !u && C,
        { product: E } = (0, lm.q)(l);
    if (null == E) return null;
    let S = E.items[0];
    return null == S
        ? null
        : ((0, lp.T)(S)
              ? ((n = lr.R.AVATAR_DECORATION),
                (t = (0, r.jsx)(ib.i, { item: S, user: i, isHighlighted: f, avatarSize: lo._3.SIZE_96 })))
              : (0, iT.F)(S)
                ? ((n = lr.R.NAMEPLATE),
                  (t = (0, r.jsx)(iN.A, { nameplate: S, user: i, isHighlighted: f, size: "small" })))
                : (0, lh.C3)(S)
                  ? ((n = lr.R.PROFILE_EFFECT),
                    (t = (0, r.jsx)(ix.A, {
                        skuId: S.skuId,
                        isHighlighted: f,
                        removeSetHeight: !0,
                        hideBackground: !0,
                    })))
                  : (0, lC.s)(S) &&
                    ((n = lr.R.PROFILE_FRAME),
                    (t = (0, r.jsx)("div", {
                        className: ij.ft,
                        children: (0, r.jsx)(i_.A, { frame: S, filterLayer: iR }),
                    }))),
          (0, r.jsxs)(iA.s, {
              ref: p,
              "aria-label": E.name ?? "",
              onClick: function () {
                  null == l || null == s || a || u || s(l);
              },
              focusProps: { within: !0, offset: -2 },
              className: e5()(ij._x, { [ij.Vp]: !a, [ij.mr]: f, [ij.md]: o }),
              children: [
                  (0, r.jsx)("div", {
                      className: e5()(ij.VH, {
                          [ij._Q]: n === lr.R.AVATAR_DECORATION,
                          [ij.M4]: n === lr.R.NAMEPLATE,
                          [ij.xC]: n === lr.R.PROFILE_EFFECT,
                          [ij.pI]: n === lr.R.PROFILE_FRAME,
                      }),
                      children:
                          null != t
                              ? (0, r.jsxs)(r.Fragment, {
                                    children: [
                                        (0, r.jsx)("div", { className: e5()(ij.i1, { [ij.r9]: a || u }), children: t }),
                                        a &&
                                            (0, r.jsx)(iP.CheckmarkLargeBoldIcon, {
                                                size: "custom",
                                                width: 48,
                                                height: 48,
                                                color: te.A.colors.INTERACTIVE_TEXT_ACTIVE,
                                                className: ij.j0,
                                            }),
                                    ],
                                })
                              : null,
                  }),
                  (0, r.jsxs)("div", {
                      className: ij.tZ,
                      children: [
                          (0, r.jsx)(tr.D, { variant: "heading-sm/semibold", children: E.name }),
                          (0, r.jsx)(g.E, {
                              variant: "body-sm/normal",
                              children: a ? H.intl.string(H.t["6cfuDj"]) : H.intl.string(H.t.QQsaCc),
                          }),
                      ],
                  }),
              ],
          }));
}
var iL = n(696208),
    iM = n(820287);
function ik(e) {
    let {
            onStepChange: t,
            selectedPlanId: n,
            paymentSources: l,
            onBackClick: i,
            showBackButton: a,
            planOptions: s,
            shouldRenderUpdatedPaymentModal: u = !1,
            isTrial: d,
            isNextDisabled: m = !1,
            useFullWidthActions: p = !1,
        } = e,
        { paymentSources: h } = (0, _.j)(),
        C = (0, E.A)(),
        { isGift: f } = (0, nH.Pv)();
    l = l ?? h;
    let {
            variant: g,
            text: I,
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
                u = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription()),
                c = (0, ea.s2)(),
                d = (0, S.t4)((e) => e.getShouldShowSelectFreeSkuStep()),
                { hasEntitlements: m } = (0, ig.X)(n, l),
                p = (null != u && null != u.paymentSourceId) || Object.keys(i).length > 0 || (m && !a);
            var h = r ? H.intl.string(H.t.PDTjLN) : H.intl.string(H.t.XqMe3N),
                C = o.pn.ADD_PAYMENT_STEPS;
            return (
                p && (C = o.pn.REVIEW),
                d && c !== o.pn.SELECT_FREE_SKU && (C = o.pn.SELECT_FREE_SKU),
                { variant: "primary", text: h, onClick: () => t(C), disabled: s }
            );
        })({
            onStepChange: t,
            selectedPlanId: (n = n ?? C?.id),
            isGift: f,
            paymentSources: l,
            shouldRenderUpdatedPaymentModal: u,
            isTrial: d,
            isNextDisabled: m,
        }),
        P = c.useMemo(() => {
            let e =
                null != n && s.includes(n)
                    ? { variant: g, text: I, onClick: y, disabled: A }
                    : { variant: "primary", text: H.intl.string(H.t.XqMe3N), disabled: !0 };
            return p && a && null != i
                ? [{ variant: "secondary", text: H.intl.string(H.t["13/7kX"]), onClick: i }, e]
                : [e];
        }, [g, I, y, A, n, s, p, a, i]);
    return (0, r.jsx)(iL.H, {
        leading: !p && a && null != i ? (0, r.jsx)(iM.A, { onClick: i }) : void 0,
        actions: P,
        actionsFullWidth: p,
    });
}
var iw = n(144281);
function iD(e) {
    let { handleStepChange: t } = e,
        n = (0, S.t4)((e) => e.selectedSkuId),
        l = (0, E.A)(),
        i = (0, ea.s2)(),
        {
            selectedGiftingPromotionRewards: a,
            setSelectedGiftingPromotionRewards: s,
            claimableRewards: u,
        } = (0, nH.Pv)(),
        d = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
        m = (0, D.yK)([l4.A], () => l4.A.getGiftPromotionRewardSkuIds()),
        p = (function (e, t) {
            if (null != e && 0 !== e.length) return null != t && e.includes(t) ? t : e[0];
        })(u, a[0]),
        [h, C] = c.useState(p),
        [g, I] = c.useState(!1);
    c.useEffect(() => {
        g || null != a[0] || null == p || (s([p]), C(p));
    }, [p, g, a, s]);
    let y = { selectedPlan: l, selectedSkuId: n, step: i };
    if (null == l) throw new f.v({ message: "Expected plan to be selected", extraSentryInformation: y });
    if (null == n) throw new f.v({ message: "Expected selectedSkuId", extraSentryInformation: y });
    if (null == i) throw new f.v({ message: "Step should be set", extraSentryInformation: y });
    let A = c.useMemo(() => null != h && (u ?? []).includes(h), [h, u]),
        P = c.useMemo(() => 0 === m.length || null == h || !A, [m, h, A]);
    function v(e) {
        (s([e]), C(e), I(!0));
    }
    c.useEffect(() => {
        if (0 === m.length) {
            (C(void 0), s([]));
            return;
        }
        (null != h && A && m.includes(h)) || null == h || (C(void 0), s([]));
    }, [m, A, h, s]);
    let x = m.map((e) =>
            (0, r.jsx)(
                iO,
                { skuId: e, claimed: null != u && !u.includes(e), user: d, onSelect: v, isSelected: e === h },
                e,
            ),
        ),
        _ = (0, r.jsx)(eH.UX, {
            children: (0, r.jsx)(ik, {
                onStepChange: t,
                onBackClick: () => t(o.pn.PLAN_SELECT),
                shouldRenderUpdatedPaymentModal: !0,
                showBackButton: !0,
                planOptions: [l.id],
                selectedPlanId: l.id,
                isNextDisabled: P,
            }),
        });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(nu.rQ, {
                titleTextVariant: "heading-lg/semibold",
                title: H.intl.string(H.t.OEtqpm),
                subtitle: H.intl.string(H.t.h2nMp0),
            }),
            (0, r.jsx)(eg.c, { children: (0, r.jsx)("div", { className: iw.Dq, children: x }) }),
            _,
        ],
    });
}
function iU(e) {
    let { handleStepChange: t } = e,
        n = (0, S.t4)((e) => e.selectedSkuId),
        l = (0, S.t4)((e) => e.quantity),
        i = (0, E.A)(),
        a = (0, ea.s2)(),
        {
            setSelectedGiftingPromotionRewards: s,
            selectedGiftingPromotionRewards: u,
            claimableRewards: d,
        } = (0, nH.Pv)(),
        m = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
        p = (0, D.yK)([l4.A], () => l4.A.getGiftPromotionRewardSkuIds()),
        h = Math.min(l, d?.length ?? 0);
    c.useEffect(() => {
        null == d || (h > 0 && h === d.length ? s(d) : u.length > h && s([]));
    }, [d, h, s, u.length]);
    let C = { selectedPlan: i, selectedSkuId: n, step: a };
    if (null == i) throw new f.v({ message: "Expected plan to be selected", extraSentryInformation: C });
    if (null == n) throw new f.v({ message: "Expected selectedSkuId", extraSentryInformation: C });
    if (null == a) throw new f.v({ message: "Step should be set", extraSentryInformation: C });
    let g = c.useMemo(() => h > 0 && u.length === h && u.every((e) => (d ?? []).includes(e)), [u, d, h]),
        I = c.useMemo(() => 0 === p.length || !g, [p, g]);
    function y(e) {
        1 === h ? s([e]) : u.includes(e) ? s(u.filter((t) => t !== e)) : u.length >= h || s([...u, e]);
    }
    c.useEffect(() => {
        if (0 === p.length) return void s([]);
        let e = u.filter((e) => p.includes(e) && (d ?? []).includes(e));
        e.length !== u.length && s(e);
    }, [p, d, u, s]);
    let A = null != d && h > 0 && u.length >= h,
        P = p.map((e) => {
            let t = u.includes(e);
            return (0, r.jsx)(
                iO,
                {
                    skuId: e,
                    claimed: null != d && !d.includes(e),
                    user: m,
                    onSelect: y,
                    isSelected: t,
                    disabled: !t && A && h > 1,
                },
                e,
            );
        }),
        v = (0, r.jsx)(eH.UX, {
            children: (0, r.jsx)(ik, {
                onStepChange: t,
                onBackClick: () => t(o.pn.PLAN_SELECT),
                shouldRenderUpdatedPaymentModal: !0,
                showBackButton: !0,
                planOptions: [i.id],
                selectedPlanId: i.id,
                isNextDisabled: I,
            }),
        });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(nu.rQ, {
                titleTextVariant: "heading-lg/semibold",
                title: H.intl.string(H.t.B2MCEq),
                subtitle: H.intl.formatToPlainString(H.t.UGXnmY, { rewardCount: u.length, maxRewardCount: h }),
            }),
            (0, r.jsx)(eg.c, { children: (0, r.jsx)("div", { className: iw.Dq, children: P }) }),
            v,
        ],
    });
}
function iG(e) {
    let { enabled: t } = lX.A.useConfig({ location: "PremiumPaymentFreeSKUSelectStep" });
    return t ? (0, r.jsx)(iU, { ...e }) : (0, r.jsx)(iD, { ...e });
}
var iF = n(428644),
    iB = n(396533),
    iH = n(764724),
    iW = n(421108),
    iV = n(860300),
    iY = n(298305),
    iK = n(67640),
    iZ = n(799636);
function iq(e) {
    let { className: t } = e,
        { enabled: n } = iV.J.useConfig({ location: "PremiumGiftPromotionPlanSelectBanner" }),
        l = (0, D.bG)([l4.A], () => {
            let e = l4.A.getMarketingComponentBySurface(tx.oW.GIFT_CUSTOMIZATION_BANNER);
            return null == e ? null : e.surface;
        }),
        { claimableRewards: i } = (0, nH.Pv)(),
        a = Math.min(
            (0, S.t4)((e) => e.quantity),
            i?.length ?? 0,
        ),
        s = (0, tN.T)(l?.asset),
        o = (0, tN.T)(l?.backgroundAsset),
        u = (0, D.bG)([l4.A], () => l4.A.getGiftPromotion()),
        c = (0, iW.dA)(u?.endDate, n),
        d = (0, l0.gc)(o);
    return (null != d && ((d.backgroundSize = "cover, auto"), (d.backgroundPosition = "right center, 0% 0%")),
    null == l || null == i || 0 === i.length)
        ? null
        : (0, r.jsx)(iz, {
              className: t,
              graphic: (0, r.jsx)(iY.A, {
                  claimableRewards: i,
                  maxRewardImageSrc: s ?? "",
                  size: lo._3.SIZE_40,
                  imageScaling: 1.25,
              }),
              header: H.intl.formatToPlainString(iK.default.sUvNeI, { count: a }),
              body: i.length > 0 ? H.intl.formatToPlainString(H.t["2h5M+X"], { availableCount: i.length }) : void 0,
              countdown: c,
          });
}
function iz(e) {
    let { className: t, graphic: n, header: l, body: i, countdown: a } = e;
    return (0, r.jsxs)("div", {
        className: e5()(iZ.KE, t),
        children: [
            (0, r.jsxs)("div", {
                className: iZ.SV,
                children: [
                    n,
                    (0, r.jsxs)("div", {
                        className: iZ.ST,
                        children: [
                            (0, r.jsx)(g.E, { variant: "body-md/medium", color: "text-default", children: l }),
                            null != i &&
                                (0, r.jsx)(g.E, { variant: "body-md/normal", color: "text-subtle", children: i }),
                        ],
                    }),
                ],
            }),
            null != a &&
                (0, r.jsxs)("div", {
                    className: iZ.gO,
                    children: [
                        (0, r.jsx)(tT.ClockIcon, { size: "xs", color: "currentColor" }),
                        (0, r.jsx)(g.E, { variant: "body-md/medium", color: "text-default", children: a }),
                    ],
                }),
        ],
    });
}
var i$ = n(97808),
    iQ = n(854627),
    iJ = n(236834);
let iX = (e) => {
        let { className: t, width: n = 83, height: l = 45 } = e;
        return (0, r.jsxs)("svg", {
            width: n,
            height: l,
            viewBox: "0 0 83 45",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t,
            children: [
                (0, r.jsxs)("g", {
                    opacity: "0.6",
                    children: [
                        (0, r.jsx)("path", {
                            opacity: "0.3",
                            d: "M13.3691 45.2126H0V42.6549C0 38.5773 2.662 35.2411 5.91554 35.2411H7.09865C7.74936 35.2411 8.28176 34.5739 8.28176 33.7584V24.6765C8.28176 18.5231 12.2452 13.5559 17.1551 13.5559H32.8017C34.3102 13.5559 35.5228 12.0361 35.5228 10.1456V9.99731C35.5228 5.88268 38.1848 2.58356 41.4384 2.58356C46.23 2.58356 52.9145 2.58356 57.7061 2.58356C60.9597 2.58356 63.6217 5.91974 63.6217 9.99731V24.8248H76.3105C85.3022 24.8248 92.5783 33.9437 92.5783 45.2126H13.3691Z",
                            fill: "url(#paint0_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M77.3871 32.1522C61.2134 44.5441 47.5062 29.1694 27.3108 43.0819L25.5314 36.8238C26.3415 36.122 27.0215 35.0254 27.4916 33.6875C27.6861 33.1253 27.8361 32.5484 27.9401 31.9621C28.0988 31.1113 28.1787 30.2473 28.1788 29.3814C28.1788 25.7479 26.8406 22.6627 24.9817 21.5296C24.6547 21.3277 24.2946 21.1865 23.9184 21.1128C23.747 21.0777 23.5725 21.0606 23.3976 21.0617C22.6453 21.0617 21.9292 21.3687 21.2927 21.9097L19.5205 15.6663C39.716 1.74644 53.4231 17.1284 69.5968 4.73657L71.3618 10.9508C70.6674 11.543 70.0742 12.4276 69.6258 13.5023C69.4146 13.9945 69.2429 14.503 69.1122 15.0229C68.8364 16.1296 68.6979 17.2666 68.6999 18.4078C68.6999 22.3338 70.2695 25.6309 72.3744 26.5009C72.6949 26.6309 73.0349 26.705 73.3799 26.7203H73.4811C74.2406 26.7203 74.964 26.4132 75.6005 25.8649L77.3871 32.1522Z",
                            fill: "url(#paint1_linear_1558_55666)",
                        }),
                        (0, r.jsxs)("g", {
                            clipPath: "url(#clip0_1558_55666)",
                            children: [
                                (0, r.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "url(#paint2_linear_1558_55666)",
                                }),
                                (0, r.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "white",
                                }),
                                (0, r.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "url(#paint3_linear_1558_55666)",
                                }),
                                (0, r.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "white",
                                }),
                                (0, r.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "url(#paint4_linear_1558_55666)",
                                }),
                                (0, r.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "white",
                                }),
                            ],
                        }),
                        (0, r.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "url(#paint5_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "white",
                        }),
                        (0, r.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "url(#paint6_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "white",
                        }),
                        (0, r.jsx)("path", {
                            d: "M75.2327 4.05689L73.4501 4.68353C73.3584 4.71488 73.2788 4.77401 73.2224 4.85265C73.166 4.9313 73.1357 5.02553 73.1357 5.12218C73.1357 5.21883 73.166 5.31307 73.2224 5.39171C73.2788 5.47036 73.3584 5.52949 73.4501 5.56083L75.2327 6.18748C75.299 6.21027 75.3592 6.24778 75.4087 6.29718C75.4583 6.34658 75.4959 6.40657 75.5188 6.4726L76.1476 8.24914C76.179 8.34056 76.2384 8.41991 76.3173 8.47609C76.3962 8.53226 76.4907 8.56246 76.5877 8.56246C76.6847 8.56246 76.7793 8.53226 76.8582 8.47609C76.9371 8.41991 76.9964 8.34056 77.0279 8.24914L77.6566 6.4726C77.6799 6.40679 77.7177 6.34701 77.7672 6.29767C77.8167 6.24833 77.8767 6.21067 77.9427 6.18748L79.7285 5.56083C79.8202 5.52949 79.8998 5.47036 79.9562 5.39171C80.0125 5.31307 80.0428 5.21883 80.0428 5.12218C80.0428 5.02553 80.0125 4.9313 79.9562 4.85265C79.8998 4.77401 79.8202 4.71488 79.7285 4.68353L77.9427 4.05689C77.877 4.03311 77.8173 3.99525 77.7679 3.94599C77.7185 3.89673 77.6805 3.83725 77.6566 3.77176L77.0279 1.99209C76.9964 1.90067 76.9371 1.82132 76.8582 1.76515C76.7793 1.70897 76.6847 1.67877 76.5877 1.67877C76.4907 1.67877 76.3962 1.70897 76.3173 1.76515C76.2384 1.82132 76.179 1.90067 76.1476 1.99209L75.5188 3.77176C75.4955 3.83758 75.4577 3.89735 75.4082 3.9467C75.3587 3.99604 75.2987 4.03369 75.2327 4.05689Z",
                            fill: "url(#paint7_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M73.9497 0.749596L73.7229 0.112508C73.7119 0.0797504 73.6909 0.0512546 73.6628 0.0310608C73.6348 0.010867 73.601 0 73.5663 0C73.5317 0 73.4979 0.010867 73.4699 0.0310608C73.4418 0.0512546 73.4208 0.0797504 73.4098 0.112508L73.1999 0.749596C73.1917 0.772911 73.1783 0.794088 73.1608 0.811554C73.1433 0.82902 73.122 0.842326 73.0986 0.850484L72.45 1.0616C72.4178 1.07291 72.3899 1.0939 72.3702 1.12167C72.3504 1.14945 72.3398 1.18264 72.3398 1.21667C72.3398 1.2507 72.3504 1.28389 72.3702 1.31167C72.3899 1.33944 72.4178 1.36043 72.45 1.37174L73.0818 1.5922C73.1051 1.60035 73.1264 1.61366 73.1439 1.63113C73.1614 1.64859 73.1748 1.66977 73.183 1.69308L73.4023 2.32083C73.4133 2.35359 73.4343 2.38208 73.4624 2.40228C73.4904 2.42247 73.5242 2.43334 73.5589 2.43334C73.5935 2.43334 73.6273 2.42247 73.6553 2.40228C73.6834 2.38208 73.7044 2.35359 73.7154 2.32083L73.9497 1.69308C73.9579 1.66977 73.9713 1.64859 73.9888 1.63113C74.0063 1.61366 74.0276 1.60035 74.0509 1.5922L74.6827 1.37174C74.7149 1.36043 74.7428 1.33944 74.7625 1.31167C74.7823 1.28389 74.7929 1.2507 74.7929 1.21667C74.7929 1.18264 74.7823 1.14945 74.7625 1.12167C74.7428 1.0939 74.7149 1.07291 74.6827 1.0616L74.0434 0.841142C74.0224 0.833086 74.0032 0.820804 73.9871 0.805058C73.9709 0.789311 73.9582 0.770434 73.9497 0.749596Z",
                            fill: "url(#paint8_linear_1558_55666)",
                            fillOpacity: "0.9",
                        }),
                        (0, r.jsx)("path", {
                            d: "M16.0485 33.5518L15.6681 32.4834C15.6497 32.4285 15.6145 32.3807 15.5674 32.3468C15.5203 32.313 15.4636 32.2947 15.4055 32.2947C15.3475 32.2947 15.2908 32.313 15.2437 32.3468C15.1966 32.3807 15.1614 32.4285 15.143 32.4834L14.7909 33.5518C14.7772 33.5909 14.7548 33.6265 14.7254 33.6558C14.696 33.685 14.6604 33.7074 14.6211 33.721L13.5334 34.0751C13.4794 34.0941 13.4326 34.1293 13.3995 34.1758C13.3664 34.2224 13.3486 34.2781 13.3486 34.3352C13.3486 34.3922 13.3664 34.4479 13.3995 34.4945C13.4326 34.541 13.4794 34.5762 13.5334 34.5952L14.5929 34.9649C14.6321 34.9786 14.6677 35.0009 14.6971 35.0302C14.7265 35.0595 14.7489 35.095 14.7626 35.1341L15.1305 36.1869C15.1488 36.2418 15.184 36.2896 15.2311 36.3235C15.2783 36.3573 15.3349 36.3756 15.393 36.3756C15.4511 36.3756 15.5077 36.3573 15.5548 36.3235C15.6019 36.2896 15.6371 36.2418 15.6555 36.1869L16.0485 35.1341C16.0622 35.095 16.0846 35.0595 16.114 35.0302C16.1434 35.0009 16.179 34.9786 16.2182 34.9649L17.2777 34.5952C17.3317 34.5762 17.3785 34.541 17.4116 34.4945C17.4447 34.4479 17.4625 34.3922 17.4625 34.3352C17.4625 34.2781 17.4447 34.2224 17.4116 34.1758C17.3785 34.1293 17.3317 34.0941 17.2777 34.0751L16.2057 33.7054C16.1703 33.6919 16.1381 33.6713 16.1111 33.6449C16.084 33.6185 16.0627 33.5868 16.0485 33.5518Z",
                            fill: "url(#paint9_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M77.193 39.5802L76.8126 38.5118C76.7942 38.4569 76.759 38.4091 76.7119 38.3752C76.6648 38.3413 76.6082 38.3231 76.5501 38.3231C76.492 38.3231 76.4354 38.3413 76.3882 38.3752C76.3411 38.4091 76.3059 38.4569 76.2876 38.5118L75.9354 39.5802C75.9217 39.6193 75.8993 39.6548 75.8699 39.6841C75.8405 39.7134 75.8049 39.7357 75.7657 39.7494L74.6779 40.1035C74.6239 40.1224 74.5771 40.1576 74.544 40.2042C74.5109 40.2508 74.4932 40.3065 74.4932 40.3635C74.4932 40.4206 74.5109 40.4763 74.544 40.5229C74.5771 40.5694 74.6239 40.6046 74.6779 40.6236L75.7374 40.9933C75.7766 41.007 75.8123 41.0293 75.8416 41.0586C75.871 41.0879 75.8934 41.1234 75.9072 41.1625L76.275 42.2153C76.2933 42.2702 76.3286 42.318 76.3757 42.3519C76.4228 42.3857 76.4794 42.404 76.5375 42.404C76.5956 42.404 76.6522 42.3857 76.6993 42.3519C76.7464 42.318 76.7817 42.2702 76.8 42.2153L77.193 41.1625C77.2067 41.1234 77.2291 41.0879 77.2585 41.0586C77.2879 41.0293 77.3235 41.007 77.3628 40.9933L78.4223 40.6236C78.4763 40.6046 78.523 40.5694 78.5561 40.5229C78.5892 40.4763 78.607 40.4206 78.607 40.3635C78.607 40.3065 78.5892 40.2508 78.5561 40.2042C78.523 40.1576 78.4763 40.1224 78.4223 40.1035L77.3502 39.7338C77.3148 39.7202 77.2827 39.6997 77.2556 39.6732C77.2286 39.6468 77.2073 39.6152 77.193 39.5802Z",
                            fill: "url(#paint10_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M19.0894 35.4102L18.8625 34.7731C18.8516 34.7403 18.8306 34.7118 18.8025 34.6916C18.7744 34.6715 18.7406 34.6606 18.706 34.6606C18.6714 34.6606 18.6376 34.6715 18.6095 34.6916C18.5814 34.7118 18.5604 34.7403 18.5495 34.7731L18.3395 35.4102C18.3313 35.4335 18.318 35.4547 18.3004 35.4721C18.2829 35.4896 18.2617 35.5029 18.2383 35.5111L17.5896 35.7222C17.5574 35.7335 17.5295 35.7545 17.5098 35.7823C17.4901 35.81 17.4795 35.8432 17.4795 35.8773C17.4795 35.9113 17.4901 35.9445 17.5098 35.9722C17.5295 36 17.5574 36.021 17.5896 36.0323L18.2214 36.2528C18.2448 36.2609 18.266 36.2742 18.2836 36.2917C18.3011 36.3092 18.3144 36.3304 18.3226 36.3537L18.542 36.9814C18.5529 37.0142 18.5739 37.0427 18.602 37.0629C18.6301 37.0831 18.6639 37.0939 18.6985 37.0939C18.7331 37.0939 18.7669 37.0831 18.795 37.0629C18.8231 37.0427 18.8441 37.0142 18.855 36.9814L19.0894 36.3537C19.0975 36.3304 19.1109 36.3092 19.1284 36.2917C19.1459 36.2742 19.1672 36.2609 19.1906 36.2528L19.8223 36.0323C19.8546 36.021 19.8824 36 19.9022 35.9722C19.9219 35.9445 19.9325 35.9113 19.9325 35.8773C19.9325 35.8432 19.9219 35.81 19.9022 35.7823C19.8824 35.7545 19.8546 35.7335 19.8223 35.7222L19.1831 35.5017C19.162 35.4937 19.1428 35.4814 19.1267 35.4656C19.1106 35.4499 19.0979 35.431 19.0894 35.4102Z",
                            fill: "url(#paint11_linear_1558_55666)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M80.2349 41.4386L80.008 40.8015C79.9971 40.7687 79.9761 40.7402 79.948 40.72C79.9199 40.6998 79.8861 40.689 79.8515 40.689C79.8169 40.689 79.7831 40.6998 79.755 40.72C79.7269 40.7402 79.7059 40.7687 79.695 40.8015L79.485 41.4386C79.4768 41.4619 79.4635 41.4831 79.4459 41.5005C79.4284 41.518 79.4072 41.5313 79.3838 41.5394L78.7352 41.7506C78.7029 41.7619 78.6751 41.7829 78.6553 41.8106C78.6356 41.8384 78.625 41.8716 78.625 41.9056C78.625 41.9397 78.6356 41.9729 78.6553 42.0006C78.6751 42.0284 78.7029 42.0494 78.7352 42.0607L79.3669 42.2812C79.3903 42.2893 79.4116 42.3026 79.4291 42.3201C79.4466 42.3376 79.46 42.3587 79.4681 42.382L79.6875 43.0098C79.6984 43.0426 79.7194 43.071 79.7475 43.0912C79.7756 43.1114 79.8094 43.1223 79.844 43.1223C79.8786 43.1223 79.9124 43.1114 79.9405 43.0912C79.9686 43.071 79.9896 43.0426 80.0005 43.0098L80.2349 42.382C80.2431 42.3587 80.2564 42.3376 80.2739 42.3201C80.2915 42.3026 80.3127 42.2893 80.3361 42.2812L80.9679 42.0607C81.0001 42.0494 81.028 42.0284 81.0477 42.0006C81.0674 41.9729 81.078 41.9397 81.078 41.9056C81.078 41.8716 81.0674 41.8384 81.0477 41.8106C81.028 41.7829 81.0001 41.7619 80.9679 41.7506L80.3286 41.5301C80.3075 41.5221 80.2883 41.5098 80.2722 41.494C80.2561 41.4783 80.2434 41.4594 80.2349 41.4386Z",
                            fill: "url(#paint12_linear_1558_55666)",
                        }),
                    ],
                }),
                (0, r.jsxs)("defs", {
                    children: [
                        (0, r.jsxs)("linearGradient", {
                            id: "paint0_linear_1558_55666",
                            x1: "0",
                            y1: "23.8981",
                            x2: "92.5783",
                            y2: "23.8981",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint1_linear_1558_55666",
                            x1: "19.5205",
                            y1: "23.9092",
                            x2: "77.3871",
                            y2: "23.9092",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint2_linear_1558_55666",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint3_linear_1558_55666",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint4_linear_1558_55666",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint5_linear_1558_55666",
                            x1: "22.6953",
                            y1: "23.8106",
                            x2: "74.5438",
                            y2: "23.8106",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint6_linear_1558_55666",
                            x1: "33.8516",
                            y1: "23.5132",
                            x2: "64.6392",
                            y2: "23.5132",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint7_linear_1558_55666",
                            x1: "73.1357",
                            y1: "5.12062",
                            x2: "80.0428",
                            y2: "5.12062",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint8_linear_1558_55666",
                            x1: "72.3398",
                            y1: "1.21667",
                            x2: "74.7929",
                            y2: "1.21667",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint9_linear_1558_55666",
                            x1: "13.3486",
                            y1: "34.3352",
                            x2: "17.4625",
                            y2: "34.3352",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint10_linear_1558_55666",
                            x1: "74.4932",
                            y1: "40.3635",
                            x2: "78.607",
                            y2: "40.3635",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint11_linear_1558_55666",
                            x1: "17.4795",
                            y1: "35.8773",
                            x2: "19.9325",
                            y2: "35.8773",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint12_linear_1558_55666",
                            x1: "78.625",
                            y1: "41.9056",
                            x2: "81.078",
                            y2: "41.9056",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsx)("clipPath", {
                            id: "clip0_1558_55666",
                            children: (0, r.jsx)("rect", {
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
    i0 = (e) => {
        let { className: t, width: n = 83, height: l = 45 } = e;
        return (0, r.jsxs)("svg", {
            width: n,
            height: l,
            viewBox: "0 0 83 45",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t,
            children: [
                (0, r.jsxs)("g", {
                    opacity: "0.4",
                    children: [
                        (0, r.jsx)("path", {
                            opacity: "0.3",
                            d: "M13.3691 45.2126H0V42.6549C0 38.5773 2.662 35.2411 5.91554 35.2411H7.09865C7.74936 35.2411 8.28176 34.5739 8.28176 33.7584V24.6765C8.28176 18.5231 12.2452 13.5559 17.1551 13.5559H32.8017C34.3102 13.5559 35.5228 12.0361 35.5228 10.1456V9.99731C35.5228 5.88268 38.1848 2.58356 41.4384 2.58356C46.23 2.58356 52.9145 2.58356 57.7061 2.58356C60.9597 2.58356 63.6217 5.91974 63.6217 9.99731V24.8248H76.3105C85.3022 24.8248 92.5783 33.9437 92.5783 45.2126H13.3691Z",
                            fill: "url(#paint0_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M77.3871 32.1522C61.2134 44.5441 47.5062 29.1694 27.3108 43.0819L25.5314 36.8238C26.3415 36.122 27.0215 35.0254 27.4916 33.6875C27.6861 33.1253 27.8361 32.5484 27.9401 31.9621C28.0988 31.1113 28.1787 30.2473 28.1788 29.3814C28.1788 25.7479 26.8406 22.6627 24.9817 21.5296C24.6547 21.3277 24.2946 21.1865 23.9184 21.1128C23.747 21.0777 23.5725 21.0606 23.3976 21.0617C22.6453 21.0617 21.9292 21.3687 21.2927 21.9097L19.5205 15.6663C39.716 1.74644 53.4231 17.1284 69.5968 4.73657L71.3618 10.9508C70.6674 11.543 70.0742 12.4276 69.6258 13.5023C69.4146 13.9945 69.2429 14.503 69.1122 15.0229C68.8364 16.1296 68.6979 17.2666 68.6999 18.4078C68.6999 22.3338 70.2695 25.6309 72.3744 26.5009C72.6949 26.6309 73.0349 26.705 73.3799 26.7203H73.4811C74.2406 26.7203 74.964 26.4132 75.6005 25.8649L77.3871 32.1522Z",
                            fill: "url(#paint1_linear_1521_51082)",
                        }),
                        (0, r.jsxs)("g", {
                            clipPath: "url(#clip0_1521_51082)",
                            children: [
                                (0, r.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "url(#paint2_linear_1521_51082)",
                                }),
                                (0, r.jsx)("path", {
                                    d: "M49.8354 24.5264C50.588 24.5264 51.1982 23.9162 51.1982 23.1636C51.1982 22.411 50.588 21.8008 49.8354 21.8008C49.0827 21.8008 48.4726 22.411 48.4726 23.1636C48.4726 23.9162 49.0827 24.5264 49.8354 24.5264Z",
                                    fill: "white",
                                }),
                                (0, r.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "url(#paint3_linear_1521_51082)",
                                }),
                                (0, r.jsx)("path", {
                                    fillRule: "evenodd",
                                    clipRule: "evenodd",
                                    d: "M44.3842 17.7125C44.0079 17.7125 43.7029 18.0175 43.7029 18.3939C43.7029 18.7702 44.0079 19.0752 44.3842 19.0752H46.4284C46.8047 19.0752 47.1098 19.3803 47.1098 19.7566C47.1098 20.133 46.8047 20.438 46.4284 20.438L43.3622 20.438C42.9858 20.438 42.6808 20.7431 42.6808 21.1194C42.6808 21.4957 42.9858 21.8008 43.3622 21.8008H45.0656C45.442 21.8008 45.747 22.1059 45.747 22.4822C45.747 22.8585 45.442 23.1636 45.0656 23.1636H43.7029C43.3265 23.1636 43.0215 23.4687 43.0215 23.845C43.0215 24.2213 43.3265 24.5264 43.7029 24.5264H44.556C45.1611 26.8775 47.2954 28.6147 49.8354 28.6147C52.846 28.6147 55.2865 26.1742 55.2865 23.1636C55.2865 20.153 52.846 17.7125 49.8354 17.7125H44.3842ZM49.8354 25.8892C51.3407 25.8892 52.5609 24.6689 52.5609 23.1636C52.5609 21.6583 51.3407 20.438 49.8354 20.438C48.3301 20.438 47.1098 21.6583 47.1098 23.1636C47.1098 24.6689 48.3301 25.8892 49.8354 25.8892Z",
                                    fill: "white",
                                }),
                                (0, r.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "url(#paint4_linear_1521_51082)",
                                }),
                                (0, r.jsx)("path", {
                                    d: "M41.318 21.8008C41.6943 21.8008 41.9994 21.4957 41.9994 21.1194C41.9994 20.7431 41.6943 20.438 41.318 20.438H40.9773C40.601 20.438 40.2959 20.7431 40.2959 21.1194C40.2959 21.4957 40.601 21.8008 40.9773 21.8008H41.318Z",
                                    fill: "white",
                                }),
                            ],
                        }),
                        (0, r.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "url(#paint5_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M73.3792 26.7203C73.0342 26.705 72.6943 26.6309 72.3738 26.501L73.4805 30.3976C69.6034 32.7225 65.6179 33.7168 60.3014 33.7168C58.1892 33.7168 56.0916 33.5705 53.871 33.4097C51.6503 33.2489 49.2778 33.088 46.8763 33.088C42.3772 33.088 36.3808 33.5925 29.4802 37.3941L27.9395 31.9622C27.8355 32.5484 27.6855 33.1253 27.491 33.6875L28.9304 38.7686C35.4838 34.8865 41.3573 34.0019 46.8763 34.0019C51.5346 34.0019 55.9469 34.6306 60.3014 34.6306C65.0247 34.6306 69.6902 33.8922 74.5438 30.8144L73.3792 26.7203ZM40.6484 12.954C42.9776 12.954 45.285 13.1221 47.5129 13.2757C49.7407 13.4292 51.8818 13.5827 54.059 13.5827C57.7625 13.5827 62.6088 13.1879 67.7589 10.249L69.1116 15.0229C69.2423 14.503 69.414 13.9945 69.6251 13.5023L68.3014 8.8526C63.4479 11.9305 58.7824 12.6689 54.059 12.6689C49.6973 12.6689 45.2995 12.0401 40.6484 12.0401C35.1222 12.0401 29.2415 12.932 22.6953 16.8068L23.9177 21.1129C24.2939 21.1866 24.654 21.3277 24.981 21.5296L23.7586 17.2381C30.4494 13.4511 36.2795 12.9613 40.6484 12.954Z",
                            fill: "white",
                        }),
                        (0, r.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "url(#paint6_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M63.2674 25.068L63.0865 25.0973C62.6029 25.1794 62.1063 25.0787 61.6914 24.8144C61.2765 24.5501 60.9723 24.1408 60.837 23.6643L60.7863 23.4889C60.7231 23.2642 60.7075 23.0286 60.7406 22.7975C60.7737 22.5663 60.8546 22.3448 60.9782 22.1475C61.1018 21.9501 61.2652 21.7813 61.4577 21.6522C61.6503 21.523 61.8676 21.4364 62.0956 21.398L62.2764 21.3687C62.7594 21.2829 63.2568 21.3812 63.6723 21.6445C64.0878 21.9078 64.392 22.3175 64.526 22.7944L64.5766 22.9698C64.6398 23.1949 64.6554 23.431 64.6224 23.6626C64.5894 23.8942 64.5085 24.1161 64.385 24.3141C64.2615 24.512 64.0982 24.6814 63.9056 24.8113C63.713 24.9412 63.4956 25.0287 63.2674 25.068ZM37.6541 23.3573C37.5187 22.8814 37.2143 22.4727 36.7992 22.2096C36.384 21.9465 35.8874 21.8476 35.4046 21.9317L35.2165 21.9609C34.9892 22.0002 34.7727 22.0875 34.581 22.217C34.3893 22.3466 34.2267 22.5155 34.1039 22.7127C33.9811 22.91 33.9007 23.1312 33.8681 23.3619C33.8355 23.5926 33.8513 23.8277 33.9145 24.0518L33.9651 24.2273C34.099 24.7031 34.4018 25.1124 34.8155 25.3767C35.2292 25.6411 35.7248 25.742 36.2075 25.6602L36.3955 25.631C36.623 25.5915 36.8396 25.5042 37.0316 25.3748C37.2235 25.2453 37.3865 25.0766 37.5099 24.8796C37.6333 24.6825 37.7144 24.4614 37.7479 24.2307C37.7815 24 37.7668 23.7647 37.7048 23.5401L37.6541 23.3573Z",
                            fill: "white",
                        }),
                        (0, r.jsx)("path", {
                            d: "M75.2327 4.05689L73.4501 4.68353C73.3584 4.71488 73.2788 4.77401 73.2224 4.85265C73.166 4.9313 73.1357 5.02553 73.1357 5.12218C73.1357 5.21883 73.166 5.31307 73.2224 5.39171C73.2788 5.47036 73.3584 5.52949 73.4501 5.56083L75.2327 6.18748C75.299 6.21027 75.3592 6.24778 75.4087 6.29718C75.4583 6.34658 75.4959 6.40657 75.5188 6.4726L76.1476 8.24914C76.179 8.34056 76.2384 8.41991 76.3173 8.47609C76.3962 8.53226 76.4907 8.56246 76.5877 8.56246C76.6847 8.56246 76.7793 8.53226 76.8582 8.47609C76.9371 8.41991 76.9964 8.34056 77.0279 8.24914L77.6566 6.4726C77.6799 6.40679 77.7177 6.34701 77.7672 6.29767C77.8167 6.24833 77.8767 6.21067 77.9427 6.18748L79.7285 5.56083C79.8202 5.52949 79.8998 5.47036 79.9562 5.39171C80.0125 5.31307 80.0428 5.21883 80.0428 5.12218C80.0428 5.02553 80.0125 4.9313 79.9562 4.85265C79.8998 4.77401 79.8202 4.71488 79.7285 4.68353L77.9427 4.05689C77.877 4.03311 77.8173 3.99525 77.7679 3.94599C77.7185 3.89673 77.6805 3.83725 77.6566 3.77176L77.0279 1.99209C76.9964 1.90067 76.9371 1.82132 76.8582 1.76515C76.7793 1.70897 76.6847 1.67877 76.5877 1.67877C76.4907 1.67877 76.3962 1.70897 76.3173 1.76515C76.2384 1.82132 76.179 1.90067 76.1476 1.99209L75.5188 3.77176C75.4955 3.83758 75.4577 3.89735 75.4082 3.9467C75.3587 3.99604 75.2987 4.03369 75.2327 4.05689Z",
                            fill: "url(#paint7_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M73.9497 0.749596L73.7229 0.112508C73.7119 0.0797504 73.6909 0.0512546 73.6628 0.0310608C73.6348 0.010867 73.601 0 73.5663 0C73.5317 0 73.4979 0.010867 73.4699 0.0310608C73.4418 0.0512546 73.4208 0.0797504 73.4098 0.112508L73.1999 0.749596C73.1917 0.772911 73.1783 0.794088 73.1608 0.811554C73.1433 0.82902 73.122 0.842326 73.0986 0.850484L72.45 1.0616C72.4178 1.07291 72.3899 1.0939 72.3702 1.12167C72.3504 1.14945 72.3398 1.18264 72.3398 1.21667C72.3398 1.2507 72.3504 1.28389 72.3702 1.31167C72.3899 1.33944 72.4178 1.36043 72.45 1.37174L73.0818 1.5922C73.1051 1.60035 73.1264 1.61366 73.1439 1.63113C73.1614 1.64859 73.1748 1.66977 73.183 1.69308L73.4023 2.32083C73.4133 2.35359 73.4343 2.38208 73.4624 2.40228C73.4904 2.42247 73.5242 2.43334 73.5589 2.43334C73.5935 2.43334 73.6273 2.42247 73.6553 2.40228C73.6834 2.38208 73.7044 2.35359 73.7154 2.32083L73.9497 1.69308C73.9579 1.66977 73.9713 1.64859 73.9888 1.63113C74.0063 1.61366 74.0276 1.60035 74.0509 1.5922L74.6827 1.37174C74.7149 1.36043 74.7428 1.33944 74.7625 1.31167C74.7823 1.28389 74.7929 1.2507 74.7929 1.21667C74.7929 1.18264 74.7823 1.14945 74.7625 1.12167C74.7428 1.0939 74.7149 1.07291 74.6827 1.0616L74.0434 0.841142C74.0224 0.833086 74.0032 0.820804 73.9871 0.805058C73.9709 0.789311 73.9582 0.770434 73.9497 0.749596Z",
                            fill: "url(#paint8_linear_1521_51082)",
                            fillOpacity: "0.9",
                        }),
                        (0, r.jsx)("path", {
                            d: "M16.0485 33.5518L15.6681 32.4834C15.6497 32.4285 15.6145 32.3807 15.5674 32.3468C15.5203 32.313 15.4636 32.2947 15.4055 32.2947C15.3475 32.2947 15.2908 32.313 15.2437 32.3468C15.1966 32.3807 15.1614 32.4285 15.143 32.4834L14.7909 33.5518C14.7772 33.5909 14.7548 33.6265 14.7254 33.6558C14.696 33.685 14.6604 33.7074 14.6211 33.721L13.5334 34.0751C13.4794 34.0941 13.4326 34.1293 13.3995 34.1758C13.3664 34.2224 13.3486 34.2781 13.3486 34.3352C13.3486 34.3922 13.3664 34.4479 13.3995 34.4945C13.4326 34.541 13.4794 34.5762 13.5334 34.5952L14.5929 34.9649C14.6321 34.9786 14.6677 35.0009 14.6971 35.0302C14.7265 35.0595 14.7489 35.095 14.7626 35.1341L15.1305 36.1869C15.1488 36.2418 15.184 36.2896 15.2311 36.3235C15.2783 36.3573 15.3349 36.3756 15.393 36.3756C15.4511 36.3756 15.5077 36.3573 15.5548 36.3235C15.6019 36.2896 15.6371 36.2418 15.6555 36.1869L16.0485 35.1341C16.0622 35.095 16.0846 35.0595 16.114 35.0302C16.1434 35.0009 16.179 34.9786 16.2182 34.9649L17.2777 34.5952C17.3317 34.5762 17.3785 34.541 17.4116 34.4945C17.4447 34.4479 17.4625 34.3922 17.4625 34.3352C17.4625 34.2781 17.4447 34.2224 17.4116 34.1758C17.3785 34.1293 17.3317 34.0941 17.2777 34.0751L16.2057 33.7054C16.1703 33.6919 16.1381 33.6713 16.1111 33.6449C16.084 33.6185 16.0627 33.5868 16.0485 33.5518Z",
                            fill: "url(#paint9_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M77.193 39.5802L76.8126 38.5118C76.7942 38.4569 76.759 38.4091 76.7119 38.3752C76.6648 38.3413 76.6082 38.3231 76.5501 38.3231C76.492 38.3231 76.4354 38.3413 76.3882 38.3752C76.3411 38.4091 76.3059 38.4569 76.2876 38.5118L75.9354 39.5802C75.9217 39.6193 75.8993 39.6548 75.8699 39.6841C75.8405 39.7134 75.8049 39.7357 75.7657 39.7494L74.6779 40.1035C74.6239 40.1224 74.5771 40.1576 74.544 40.2042C74.5109 40.2508 74.4932 40.3065 74.4932 40.3635C74.4932 40.4206 74.5109 40.4763 74.544 40.5229C74.5771 40.5694 74.6239 40.6046 74.6779 40.6236L75.7374 40.9933C75.7766 41.007 75.8123 41.0293 75.8416 41.0586C75.871 41.0879 75.8934 41.1234 75.9072 41.1625L76.275 42.2153C76.2933 42.2702 76.3286 42.318 76.3757 42.3519C76.4228 42.3857 76.4794 42.404 76.5375 42.404C76.5956 42.404 76.6522 42.3857 76.6993 42.3519C76.7464 42.318 76.7817 42.2702 76.8 42.2153L77.193 41.1625C77.2067 41.1234 77.2291 41.0879 77.2585 41.0586C77.2879 41.0293 77.3235 41.007 77.3628 40.9933L78.4223 40.6236C78.4763 40.6046 78.523 40.5694 78.5561 40.5229C78.5892 40.4763 78.607 40.4206 78.607 40.3635C78.607 40.3065 78.5892 40.2508 78.5561 40.2042C78.523 40.1576 78.4763 40.1224 78.4223 40.1035L77.3502 39.7338C77.3148 39.7202 77.2827 39.6997 77.2556 39.6732C77.2286 39.6468 77.2073 39.6152 77.193 39.5802Z",
                            fill: "url(#paint10_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M19.0894 35.4102L18.8625 34.7731C18.8516 34.7403 18.8306 34.7118 18.8025 34.6916C18.7744 34.6715 18.7406 34.6606 18.706 34.6606C18.6714 34.6606 18.6376 34.6715 18.6095 34.6916C18.5814 34.7118 18.5604 34.7403 18.5495 34.7731L18.3395 35.4102C18.3313 35.4335 18.318 35.4547 18.3004 35.4721C18.2829 35.4896 18.2617 35.5029 18.2383 35.5111L17.5896 35.7222C17.5574 35.7335 17.5295 35.7545 17.5098 35.7823C17.4901 35.81 17.4795 35.8432 17.4795 35.8773C17.4795 35.9113 17.4901 35.9445 17.5098 35.9722C17.5295 36 17.5574 36.021 17.5896 36.0323L18.2214 36.2528C18.2448 36.2609 18.266 36.2742 18.2836 36.2917C18.3011 36.3092 18.3144 36.3304 18.3226 36.3537L18.542 36.9814C18.5529 37.0142 18.5739 37.0427 18.602 37.0629C18.6301 37.0831 18.6639 37.0939 18.6985 37.0939C18.7331 37.0939 18.7669 37.0831 18.795 37.0629C18.8231 37.0427 18.8441 37.0142 18.855 36.9814L19.0894 36.3537C19.0975 36.3304 19.1109 36.3092 19.1284 36.2917C19.1459 36.2742 19.1672 36.2609 19.1906 36.2528L19.8223 36.0323C19.8546 36.021 19.8824 36 19.9022 35.9722C19.9219 35.9445 19.9325 35.9113 19.9325 35.8773C19.9325 35.8432 19.9219 35.81 19.9022 35.7823C19.8824 35.7545 19.8546 35.7335 19.8223 35.7222L19.1831 35.5017C19.162 35.4937 19.1428 35.4814 19.1267 35.4656C19.1106 35.4499 19.0979 35.431 19.0894 35.4102Z",
                            fill: "url(#paint11_linear_1521_51082)",
                        }),
                        (0, r.jsx)("path", {
                            d: "M80.2349 41.4386L80.008 40.8015C79.9971 40.7687 79.9761 40.7402 79.948 40.72C79.9199 40.6998 79.8861 40.689 79.8515 40.689C79.8169 40.689 79.7831 40.6998 79.755 40.72C79.7269 40.7402 79.7059 40.7687 79.695 40.8015L79.485 41.4386C79.4768 41.4619 79.4635 41.4831 79.4459 41.5005C79.4284 41.518 79.4072 41.5313 79.3838 41.5394L78.7352 41.7506C78.7029 41.7619 78.6751 41.7829 78.6553 41.8106C78.6356 41.8384 78.625 41.8716 78.625 41.9056C78.625 41.9397 78.6356 41.9729 78.6553 42.0006C78.6751 42.0284 78.7029 42.0494 78.7352 42.0607L79.3669 42.2812C79.3903 42.2893 79.4116 42.3026 79.4291 42.3201C79.4466 42.3376 79.46 42.3587 79.4681 42.382L79.6875 43.0098C79.6984 43.0426 79.7194 43.071 79.7475 43.0912C79.7756 43.1114 79.8094 43.1223 79.844 43.1223C79.8786 43.1223 79.9124 43.1114 79.9405 43.0912C79.9686 43.071 79.9896 43.0426 80.0005 43.0098L80.2349 42.382C80.2431 42.3587 80.2564 42.3376 80.2739 42.3201C80.2915 42.3026 80.3127 42.2893 80.3361 42.2812L80.9679 42.0607C81.0001 42.0494 81.028 42.0284 81.0477 42.0006C81.0674 41.9729 81.078 41.9397 81.078 41.9056C81.078 41.8716 81.0674 41.8384 81.0477 41.8106C81.028 41.7829 81.0001 41.7619 80.9679 41.7506L80.3286 41.5301C80.3075 41.5221 80.2883 41.5098 80.2722 41.494C80.2561 41.4783 80.2434 41.4594 80.2349 41.4386Z",
                            fill: "url(#paint12_linear_1521_51082)",
                        }),
                    ],
                }),
                (0, r.jsxs)("defs", {
                    children: [
                        (0, r.jsxs)("linearGradient", {
                            id: "paint0_linear_1521_51082",
                            x1: "0",
                            y1: "23.8981",
                            x2: "92.5783",
                            y2: "23.8981",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint1_linear_1521_51082",
                            x1: "19.5205",
                            y1: "23.9092",
                            x2: "77.3871",
                            y2: "23.9092",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint2_linear_1521_51082",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint3_linear_1521_51082",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint4_linear_1521_51082",
                            x1: "40.2959",
                            y1: "23.1636",
                            x2: "55.2865",
                            y2: "23.1636",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint5_linear_1521_51082",
                            x1: "22.6953",
                            y1: "23.8106",
                            x2: "74.5438",
                            y2: "23.8106",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint6_linear_1521_51082",
                            x1: "33.8516",
                            y1: "23.5132",
                            x2: "64.6392",
                            y2: "23.5132",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint7_linear_1521_51082",
                            x1: "73.1357",
                            y1: "5.12062",
                            x2: "80.0428",
                            y2: "5.12062",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint8_linear_1521_51082",
                            x1: "72.3398",
                            y1: "1.21667",
                            x2: "74.7929",
                            y2: "1.21667",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint9_linear_1521_51082",
                            x1: "13.3486",
                            y1: "34.3352",
                            x2: "17.4625",
                            y2: "34.3352",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint10_linear_1521_51082",
                            x1: "74.4932",
                            y1: "40.3635",
                            x2: "78.607",
                            y2: "40.3635",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint11_linear_1521_51082",
                            x1: "17.4795",
                            y1: "35.8773",
                            x2: "19.9325",
                            y2: "35.8773",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsxs)("linearGradient", {
                            id: "paint12_linear_1521_51082",
                            x1: "78.625",
                            y1: "41.9056",
                            x2: "81.078",
                            y2: "41.9056",
                            gradientUnits: "userSpaceOnUse",
                            children: [
                                (0, r.jsx)("stop", { stopColor: "#B473F5" }),
                                (0, r.jsx)("stop", { offset: "1", stopColor: "#E292AA" }),
                            ],
                        }),
                        (0, r.jsx)("clipPath", {
                            id: "clip0_1521_51082",
                            children: (0, r.jsx)("rect", {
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
var i2 = n(940223);
let i1 = function (e) {
    let { className: t } = e,
        n = (0, iJ.A)(),
        { avatarSrc: l, eventHandlers: i } = (0, iQ.A)({ userId: n?.id, size: lo._3.SIZE_32, animateOnHover: !0 }),
        a = (0, tw.DP)(),
        s = (0, tk.q)(a),
        o = l_.Ay.getName(n);
    return null == n
        ? null
        : (0, r.jsxs)("div", {
              className: e5()(i2.$6, t),
              children: [
                  (0, r.jsx)("div", {
                      className: i2.H,
                      children: (0, r.jsx)(i$.eu, { src: l, "aria-label": n.username, size: lo._3.SIZE_32, ...i }),
                  }),
                  (0, r.jsx)(g.E, {
                      variant: "body-xs/semibold",
                      className: i2.U_,
                      children: H.intl.format(H.t.oxhCOl, { userName: o }),
                  }),
                  (0, r.jsx)(s ? iX : i0, { className: i2.q3 }),
              ],
          });
};
var i3 = n(814576),
    i4 = n(770020),
    i7 = n(69494),
    i6 = n(597770),
    i8 = n(235986),
    i5 = n(164503),
    i9 =
        (((l = i9 || {}).PRIMARY = "primary"),
        (l.SECONDARY = "secondary"),
        (l.WARNING = "warning"),
        (l.ERROR = "error"),
        l),
    re = (((i = re || {}).SMALL = "small"), (i.LARGE = "large"), (i.NONE = "none"), i);
let rt = { primary: i5.cG, secondary: i5.QU, warning: i5.SO, error: i5._r },
    rn = { small: i5.EX, large: i5.as, none: null };
class rl extends c.PureComponent {
    static Colors = i9;
    static Sizes = re;
    render() {
        let { icon: e, color: t, children: n, iconSize: l, className: i, iconClassName: a } = this.props;
        return (0, r.jsxs)(i8.A, {
            className: e5()(i5.N4, rt[t], i),
            align: i8.A.Align.CENTER,
            children: [
                (0, r.jsx)(e, { className: e5()(i5.Kk, rn[l], a), color: "currentColor" }),
                (0, r.jsx)("div", { children: n }),
            ],
        });
    }
}
var ri = n(651540);
function rr(e) {
    let { giftMessage: t = H.intl.string(H.t["DrgnS+"]) } = e,
        { isGift: n, giftRecipient: l } = (0, nH.Pv)();
    return !n || (0, ie.Ik)(l)
        ? null
        : (0, r.jsx)(rl, {
              className: ri.z,
              iconSize: rl.Sizes.SMALL,
              icon: i6.GiftIcon,
              color: null == t ? rl.Colors.PRIMARY : rl.Colors.SECONDARY,
              children: t,
          });
}
var ra = n(84674),
    rs = n(593675);
function ro(e) {
    let { handleStepChange: t, handleClose: n } = e,
        {
            priceOptions: l,
            activeSubscription: i,
            premiumPlanOptions: a,
            premiumTenantParams: s,
            planGroup: u,
            trialId: d,
            initialPlanId: m,
        } = (0, S.t4)((e) => ({
            premiumTenantParams: e.getTenantParams(en.C.PREMIUM_CHECKOUT) ?? {},
            initialPlanId: e.getInitialPlanId(),
            planGroup: e.getEffectivePlanGroup(),
            trialId: e.getSharedCheckoutParams().trialId,
            priceOptions: e.checkoutPriceOptions,
            activeSubscription: e.activeSubscription,
            premiumPlanOptions: e.getPremiumPlanOptionsOrNull() ?? [],
        })),
        { subscriptionTier: p } = s,
        { isEligibleForTrial: h, isEligibleForDiscount: C, discountOffer: f, userTrialOffer: I } = (0, R.i)(),
        y = (0, iS.YJ)(f),
        A = (0, E.A)(),
        P = (0, ea.s2)(),
        { isGift: v, giftRecipient: _, giftMessage: T, claimableRewards: b } = (0, nH.Pv)(),
        N = (0, ip.p)("PremiumPaymentPlanSelectStep"),
        j = (0, l0.Mq)(A),
        O = (0, nJ.bG)([l4.A], () => null != l4.A.getMarketingComponentBySurface(tx.oW.GIFT_CUSTOMIZATION_BANNER)),
        L = v && j && null != b && b.length > 0 && O,
        { nextTier: M, giftsToNextTier: k } = (0, D.cf)([ln.Ay], () => ({
            nextTier: ln.Ay.getNextTier(lt.$.GIFTING),
            giftsToNextTier: ln.Ay.getRemainingToNextTier(lt.$.GIFTING),
        })),
        w = v && null != M,
        U = null;
    L
        ? (U = N
              ? (0, r.jsx)("div", {
                    className: e5()(rs.RC, rs.oq, rs.lz),
                    children: (0, r.jsx)(iq, { className: rs.j2 }),
                })
              : (0, r.jsx)(iq, {}))
        : w &&
          (U = (0, r.jsx)("div", {
              className: e5()(rs.RC, rs.lz),
              children: (0, r.jsx)(lw.A, {
                  giftsToNextTier: k,
                  nextTierName: M.name ?? "",
                  nextTierIcon: (0, lk.Se)(M),
              }),
          }));
    let G = (h || C) ?? !1,
        F = (0, iE.Wi)(ew.ZC),
        B = G || F,
        W = null == m && null == p,
        V = (0, S.t4)((e) => e.getHasPreviousStepOutsideCheckout()),
        Y = c.useCallback(() => {
            W ? t(o.pn.SKU_SELECT) : V && n();
        }, [W, V, t, n]),
        K = C && null != y && a.includes(y) ? y : a[0],
        Z = (0, nJ.bG)([eM.A], () => eM.A.get(K)),
        q = [{ planId: Z?.id, quantity: 1 }],
        [z, $] = c.useState(G),
        [Q, J] = (0, tC.YV)({
            items: q,
            renewal: !1,
            preventFetch: !B,
            applyEntitlements: !0,
            trialId: d,
            paymentSourceId: l.paymentSourceId,
            currency: l.currency,
        });
    (c.useEffect(() => {
        G && $(Q?.subscriptionPeriodEnd == null);
    }, [Q, G]),
        (0, iF.A)(
            "Payment Modal Plan Select Step",
            z,
            5,
            { proratedInvoicePreview: Q, proratedInvoiceError: J, isEligibleForOffer: G },
            { tags: { app_context: "billing" } },
        ));
    let X = J?.message ?? H.intl.string(H.t.R0RpRX),
        ee = G && null == J,
        et = G && null != J,
        el = ee && null == i && Q?.subscriptionPeriodEnd == null;
    (0, iH.W)({ priceOptions: l, trialId: d, discountInvoicePreview: Q });
    let ei = (0, ra.i)({ planSkuId: Z?.skuId, invoice: Q }),
        { ref: er, onTransitionEnd: es } = (0, iB.A)({ isExpanded: null != ei, minHeightOverride: 0 }),
        eo = c.useMemo(
            () =>
                v || Z?.skuId !== ew.pe.TIER_2 || I?.referrerId == null
                    ? (0, r.jsx)("div", { ref: er, onTransitionEnd: es, style: { overflow: "hidden" }, children: ei })
                    : (0, r.jsx)(i1, { className: rs.ZB }),
            [ei, v, Z?.skuId, I?.referrerId, er, es],
        ),
        eu = c.useMemo(
            () => ({
                planOptions: a,
                selectedPlanId: A?.id,
                planGroup: u,
                subscriptionPeriodEnd: Q?.subscriptionPeriodEnd,
                useCompactGiftComponents: L,
            }),
            [a, A?.id, u, Q?.subscriptionPeriodEnd, L],
        );
    if (el) return (0, r.jsx)(x.Ed, { className: rs.QW });
    (eV()(null != P, "Step should be set"), eV()(a.length > 0, "Premium plan options should be set"));
    let ec = v
        ? (0, r.jsx)(i3.$p, { ...eu })
        : (0, r.jsx)(i4.X, { ...eu, isInPlanSelectStep: !0, showPlanStatusSubText: !0 });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(rr, { giftMessage: T }),
            !(v && (0, ie.Ik)(_)) && (0, r.jsx)(i7.A, { isEligibleForTrial: h }),
            (0, r.jsxs)(eH.dZ, {
                children: [
                    !N && eo,
                    (0, r.jsx)(n5.A, { className: rs.tg }),
                    et ? (0, r.jsx)(e7.w, { type: "critical", message: X, role: "alert" }) : ec,
                    !N &&
                        ee &&
                        (0, r.jsxs)(r.Fragment, {
                            children: [
                                (0, r.jsx)("hr", { className: e5()(rs.IM, rs.Go) }),
                                (0, r.jsx)(g.E, {
                                    variant: "body-xs/normal",
                                    children: H.intl.format(H.t.BHtnqA, {
                                        link: eJ.A.getArticleURL(eU.MVz.PREMIUM_DETAILS_CANCEL_SUB),
                                    }),
                                }),
                            ],
                        }),
                ],
            }),
            (0, r.jsxs)(eH.UX, {
                children: [
                    U,
                    (0, r.jsx)(ik, {
                        onStepChange: t,
                        onBackClick: Y,
                        showBackButton: W || (N && V),
                        planOptions: a,
                        shouldRenderUpdatedPaymentModal: ee,
                        isTrial: h,
                        useFullWidthActions: N,
                    }),
                ],
            }),
        ],
    });
}
var ru = n(110862),
    rc = n(800471),
    rd = n(169801),
    rm = n(876491);
function rp(e) {
    let { handleStepChange: t } = e,
        {
            setSelectedSkuId: n,
            setSelectedPlanId: l,
            priceOptions: i,
            activeSubscription: a,
            getAvailableDefaultPlanId: s,
            premiumTenantParams: u,
            getIsInOneStepSubscriptionCheckout: c,
        } = (0, S.t4)((e) => ({
            setSelectedSkuId: e.setSelectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            priceOptions: e.checkoutPriceOptions,
            activeSubscription: e.activeSubscription,
            getAvailableDefaultPlanId: e.getAvailableDefaultPlanId,
            premiumTenantParams: e.getTenantParams(en.C.PREMIUM_CHECKOUT) ?? {},
            getIsInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout,
        })),
        { referralTrialOfferId: d } = u,
        { hasPaymentSources: m } = (0, _.j)(),
        { isGift: p, claimableRewards: h } = (0, nH.Pv)(),
        C = p && null != h && h.length > 0,
        f = (0, tI.V)(d);
    return (0, r.jsx)(rh, {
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
                    getAvailableDefaultPlanId: u,
                    getIsInOneStepSubscriptionCheckout: c,
                } = e;
                l(n);
                let d = o.pn.PLAN_SELECT,
                    m = (0, k.aZ)(t);
                (m !== ew.pe.TIER_1 && m !== ew.pe.TIER_2) || n !== ew.pe.TIER_0 || r || (d = o.pn.WHAT_YOU_LOSE);
                let p = c({ isTrial: (0, rd.t)({ userTrialOffer: a, isGift: r, skuId: n }), selectedSkuId: n });
                (d !== o.pn.WHAT_YOU_LOSE && p && ((d = o.pn.REVIEW), s((0, rc.x)(n, t, u({ skuId: n })))),
                    i(d, { analyticsDataOverride: { sku_id: n } }));
            })({
                getIsInOneStepSubscriptionCheckout: c,
                activeSubscription: a,
                newSkuId: e,
                setSelectedSkuId: n,
                handleStepChange: t,
                isGift: p,
                userTrialOffer: f,
                setSelectedPlanId: l,
                getAvailableDefaultPlanId: s,
            }),
        onSelectPremiumGroup: () =>
            (function (e) {
                let { setSelectedPlanId: t, handleStepChange: n, hasPaymentSources: l, setSelectedSkuId: i } = e;
                (i((0, k.mH)(ew.pe.TIER_2)),
                    t(ew.gD.PREMIUM_GROUP_MONTH),
                    n(l ? o.pn.REVIEW : o.pn.ADD_PAYMENT_STEPS, { analyticsDataOverride: { sku_id: ew.pe.TIER_2 } }));
            })({ setSelectedPlanId: l, handleStepChange: t, hasPaymentSources: m, setSelectedSkuId: n }),
        isGift: p,
        priceOptions: i,
        showPromotionalGiftBanner: C,
    });
}
function rh(e) {
    let { selectSku: t, isGift: n, priceOptions: l, showPromotionalGiftBanner: i, onSelectPremiumGroup: a } = e,
        s = (0, iC.FY)({ isGift: n });
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(nu.rQ, { titleTextVariant: "heading-lg/semibold", title: H.intl.string(H.t["r+SebU"]) }),
            s
                ? (0, r.jsx)(eg.c, {
                      children: (0, r.jsx)("div", {
                          className: rm.eE,
                          children: (0, r.jsx)(ru.yS, {
                              onSelectSku: (e) => t((0, k.mH)(e)),
                              onSelectPremiumGroup: a,
                              priceOptions: l,
                              showPromotionalGiftBanner: i,
                          }),
                      }),
                  })
                : (0, r.jsx)(eg.c, {
                      children: (0, r.jsx)("div", {
                          className: rm.a2,
                          children: (0, r.jsx)(ru.Ay, {
                              onSelectSku: (e) => t((0, k.mH)(e)),
                              isGift: n,
                              priceOptions: l,
                              showPromotionalGiftBanner: i,
                          }),
                      }),
                  }),
        ],
    });
}
var rC = n(825484),
    rf = n(736560);
function rE(e) {
    let { handleStepChange: t, handleClose: n } = e,
        {
            selectedSkuId: l,
            setSelectedPlanId: i,
            activeSubscription: a,
            isInOneStepSubscriptionCheckout: s,
        } = (0, S.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            activeSubscription: e.activeSubscription,
            isInOneStepSubscriptionCheckout: e.getIsInOneStepSubscriptionCheckout({ isTrial: !1 }),
        })),
        u = null != a ? (0, k.EL)(a) : null,
        c = null != u ? (0, k.RH)(u.planId) : null,
        d = null != u ? (0, k.m6)(u.planId) : null;
    return (
        eV()(null != d, "Expected premium type"),
        (0, r.jsx)(rf.A, {
            premiumType: d,
            titleText: H.intl.string(H.t["7VcWW0"]),
            subtitleText: H.intl.format(H.t.Qk34Ik, { subscriptionName: c }),
            footer: (0, r.jsxs)(rC.e, {
                direction: "horizontal-reverse",
                align: "center",
                children: [
                    (0, r.jsx)(ez.$, {
                        variant: "primary",
                        text: H.intl.string(H.t["3PatSz"]),
                        onClick: () => {
                            s ? (i((0, rc.x)(l, a)), t(o.pn.REVIEW)) : t(o.pn.PLAN_SELECT);
                        },
                    }),
                    (0, r.jsx)(ez.$, { variant: "secondary", onClick: n, text: H.intl.string(H.t.rzVN6j) }),
                ],
            }),
            onClose: n,
            isDowngrade: !0,
        })
    );
}
var rS = n(750532);
let rg = [
        {
            key: o.pn.SKU_SELECT,
            renderStep: (e) => (0, r.jsx)(rp, { ...e }),
            options: { renderHeader: !1, hideSlider: !0 },
        },
        {
            key: o.pn.WHAT_YOU_LOSE,
            renderStep: (e) => (0, r.jsx)(rE, { ...e }),
            options: { modalSizeGetter: () => "md", renderHeader: !1, hideSlider: !0 },
        },
        {
            key: o.pn.PLAN_SELECT,
            renderStep: (e) => (0, r.jsx)(ro, { ...e }),
            options: {
                renderHeader: !0,
                useBreadcrumbLabel: (e) =>
                    (0, S.t4)((t) => t.getIsInOneStepSubscriptionCheckout({ isTrial: e ?? !1 }))
                        ? null
                        : H.intl.string(H.t["r+SebU"]),
                sectionHeaderText: () => H.intl.string(H.t.UKbp1N),
                modalSizeGetter: (e) => {
                    let { isGift: t } = e;
                    return t ? "xl" : "md";
                },
            },
        },
        {
            key: o.pn.SELECT_FREE_SKU,
            renderStep: (e) => (0, r.jsx)(iG, { ...e }),
            options: { modalSizeGetter: () => "lg", hideDefaultModalBody: !0 },
        },
    ],
    rI = {
        CustomHeaderComponent: rS.kc,
        CHECKOUT_FLOW: en.C.PREMIUM_CHECKOUT,
        STEPS_BEFORE_CHECKOUT: rg,
        CHECKOUT_STEPS: { [o.pn.REVIEW]: lZ.E },
        TENANT_PROVIDER_CONFIGS: {
            tenantProvidesCheckoutRoot: !0,
            CustomTenantProvider: (e) => {
                let {
                        tenantParams: { confirmationFooter: t, defaultPlanId: n, subscriptionTier: l, subscription: i },
                        giftContextProps: a = { isGift: !1, giftRecipient: null },
                        renderModalProps: s,
                        children: o,
                        ...d
                    } = e,
                    m = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription()),
                    p = (0, iE.Sq)() ? ew.gD.PREMIUM_MONTH_TIER_2 : void 0,
                    { isGift: h } = a;
                if (null != l && !Object.values(ew.pe).includes(l))
                    throw Error("subscriptionTier must be a premium subscription");
                let C = null != i ? i : m,
                    f = !h && null != C && C.isPurchasedExternally && null != C.paymentGateway;
                (0, ig.s)(C, () => s.onClose(), h ?? !1);
                let E = c.useMemo(() => [...ew.oz], []);
                return f
                    ? null
                    : (0, r.jsx)(el.M, {
                          ...d,
                          activeSubscription: C,
                          skuIDs: E,
                          isGift: h,
                          defaultPlanId: p ?? n,
                          children: (0, r.jsx)(u.Qt, { confirmationFooter: t, children: o }),
                      });
            },
            TenantPaymentModalRenderer: (e) => {
                let {
                        originalPaymentModalProps: t,
                        renderPaymentModal: n,
                        tenantParams: { subscriptionTier: l },
                    } = e,
                    { onClose: i, analyticsLocation: a } = t;
                c.useEffect(() => {
                    eM.A.isLoadedForPremiumSKUs() || (0, ic.zS)();
                }, []);
                let {
                        selectedSkuId: s,
                        selectedPlanId: u,
                        purchaseState: d,
                        isRecurringGiftCheckout: m,
                        giftSubscriptionPlanId: p,
                    } = (0, S.t4)((e) => ({
                        selectedSkuId: e.selectedSkuId,
                        selectedPlanId: e.selectedPlanId,
                        purchaseState: e.purchaseState,
                        isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
                        giftSubscriptionPlanId: e.getGiftSubscriptionPlanId(),
                    })),
                    h = (0, S.t4)((e) => e.getSharedCheckoutParams().continueSessionToInitialStep),
                    C = (0, ea.s2)(),
                    { isGift: f, giftRecipient: E } = (0, nH.Pv)(),
                    { enabled: g } = lX.A.useConfig({ location: "PremiumPaymentModalRenderer" }),
                    I = (0, ip.p)("PremiumPaymentModalRenderer"),
                    y = (0, iC.FY)({ isGift: f }),
                    A = (0, iI.tA)({ giftRecipient: E, isGift: f }),
                    P = C === o.pn.SKU_SELECT ? (A || y ? "xl" : "md") : void 0,
                    v = C === o.pn.CONFIRM && g && (0, l2.MW)({ isGift: f, giftRecipient: E, selectedPlanId: u }),
                    x = l8(f, s),
                    _ = d === ed.h.PURCHASING,
                    T = (0, ih.O)(),
                    b = c.useMemo(
                        () => ({
                            ...t.analyticsDataOverride,
                            eligible_for_discount: null != l && !f && (0, iS.U9)(T, l),
                            is_recurring_gift: f ? m : null,
                            gift_subscription_plan_id: p,
                            startedAttributes: { discount_id: null != T ? T.discountId : void 0 },
                        }),
                        [l, f, m, p, T, t.analyticsDataOverride],
                    ),
                    N = c.useCallback(() => {
                        let e = null != a ? (0, im.NE)(a) : null;
                        f && null != E && null != e && (0, id.Yd)(E.id, e);
                    }, [a, f, E]),
                    j = c.useCallback((e) => {
                        e === o.pn.ADD_PAYMENT_STEPS && (0, iu.ET)();
                    }, []);
                return (0, r.jsx)(iy.A, {
                    isConfirmationStep: C === o.pn.CONFIRM && null == h,
                    isEligibleForWowMoment: x,
                    shouldPrefetchWowMoment: _,
                    children: n({
                        ...t,
                        onClose: i,
                        analyticsDataOverride: b,
                        tenantHandlers: { onComplete: N, onStepChange: j },
                        shakeWhilePurchasing: !0,
                        disableDefaultSlideTransformStyling: v,
                        modalSizeOverride: I ? "md" : (t.modalSizeOverride ?? P),
                    }),
                });
            },
            tenantAnalyticsLocation: a.A.PREMIUM_PAYMENT_MODAL,
        },
        CUSTOM_CONFIRM_STEP_CONFIG: {
            renderStep: (e) => (0, r.jsx)(ir, { ...e }),
            options: { modalSizeGetter: () => "md" },
        },
    };
var ry = n(241524),
    rA = n(19311),
    rP = n(881892),
    rv = n(376747),
    rx = n(875632),
    r_ = n(938430);
function rT(e) {
    let { step: t, onClose: n } = e,
        l = (0, ry.A)(rv.T);
    return t === o.pn.CONFIRM || t === o.pn.BENEFITS
        ? (0, r.jsx)("div", {})
        : (0, r.jsxs)("div", {
              className: e5()(rx.N1, nw.G),
              children: [
                  !l &&
                      (0, r.jsx)("div", {
                          className: rx.oZ,
                          "aria-hidden": "true",
                          children: (0, r.jsx)("img", {
                              src: "/assets/6a6a49ffafe96618.svg",
                              alt: "",
                              className: rx.F0,
                          }),
                      }),
                  (0, r.jsx)(nO.D, {
                      className: rx.G3,
                      onClick: () => n(),
                      "aria-label": H.intl.string(H.t.cpT0Cq),
                      children: (0, r.jsx)(nL.XSmallIcon, { size: "md", color: "currentColor", className: rx.ut }),
                  }),
              ],
          });
}
function rb(e) {
    let { icon: t, storeListingBenefits: n, skuBenefits: l, application: i, title: a, subtitle: s, description: o } = e;
    return null == i
        ? null
        : (0, r.jsx)("div", {
              className: rx.RP,
              children: (0, r.jsxs)(rP.$K, {
                  children: [
                      (0, r.jsx)(rP.KF, { application: i, asset: t }),
                      (0, r.jsx)(rP.kj, { children: a }),
                      (0, r.jsx)(rP.ri, {}),
                      (0, r.jsx)(rP.Mx, { title: s, description: o }),
                      (0, r.jsx)(rP.iH, { applicationId: i.id, storeListingBenefits: n, skuBenefits: l }),
                  ],
              }),
          });
}
function rN(e) {
    let { tierName: t, onConfirm: n, subscription: l } = e;
    return (0, r.jsxs)("div", {
        className: rx.NV,
        children: [
            (0, r.jsx)("img", { src: r_, alt: "", width: 300, height: 126 }),
            (0, r.jsx)(tr.D, {
                className: rx.i1,
                variant: "heading-xl/semibold",
                color: "text-strong",
                children: H.intl.format(H.t.wLFT6z, { tier: t }),
            }),
            (0, r.jsx)(g.E, {
                className: rx.sT,
                variant: "body-md/medium",
                color: "text-default",
                children: H.intl.format(H.t.OsAK9h, { timestamp: l?.currentPeriodEnd }),
            }),
            (0, r.jsx)(eH.UX, {
                children: (0, r.jsx)(rA.Ay, {
                    onPrimary: n,
                    primaryCTA: rA.ti.CONTINUE,
                    primaryText: H.intl.string(H.t["JtWl+a"]),
                }),
            }),
        ],
    });
}
var rj = n(694306);
function rR(e) {
    let { handleClose: t } = e,
        n = (0, S.t4)((e) => e.selectedSkuId),
        { application: l } = (0, n0.V)(),
        i = (0, n2.gU)(),
        { isGift: a, giftRecipient: s } = (0, nH.Pv)();
    (eV()(null != n, "Expected selectedSkuId"), eV()(null != l, "Expected application"));
    let o = i[n];
    eV()(null != o, "Expected sku");
    let u = a
        ? H.intl.formatToPlainString(H.t["2VjPTw"], {
              itemName: o.name,
              giftRecipient: s?.username ?? "your recipient",
          })
        : H.intl.formatToPlainString(H.t.wK0IbP, { applicationName: l.name, itemName: o.name });
    return (0, r.jsxs)(eH.dZ, {
        children: [
            (0, r.jsx)(n5.A, {}),
            (0, r.jsxs)("div", {
                className: rj.EL,
                children: [
                    (0, r.jsx)(tr.D, { variant: "heading-xxl/semibold", className: rj.RS, children: "Success!" }),
                    (0, r.jsx)(g.E, { variant: "body-md/normal", children: u }),
                    (0, r.jsx)("div", { className: rj.yF }),
                    (0, r.jsx)(ez.$, { onClick: t, text: H.intl.string(H.t.cpT0Cq), fullWidth: !0 }),
                ],
            }),
        ],
    });
}
var rO = n(67480),
    rL = n(328968),
    rM = n(371794),
    rk = n(78741);
o.pn.GIFT_CUSTOMIZATION;
let rw = {
    CustomHeaderComponent: function (e) {
        let { step: t, onClose: n } = e,
            l = c.useCallback(() => n(!1), [n]);
        return (0, r.jsx)(rT, { step: t, onClose: l });
    },
    CHECKOUT_FLOW: s.C.PREMIUM_APPS_OTP_CHECKOUT,
    CHECKOUT_STEPS: {
        [o.pn.GIFT_CUSTOMIZATION]: (e) => {
            let { customGiftMessage: t = "", setCustomGiftMessage: n, giftRecipient: l } = (0, nH.Pv)(),
                i = (0, S.t4)((e) => e.selectedSkuId),
                a = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
                o = (0, D.bG)([rO.A], () => (null != i ? rO.A.get(i) : null), [i]),
                u = lM(),
                d = (0, D.bG)([rL.A], () => (null != i ? rL.A.getForSKU(i) : null), [i]),
                m =
                    d?.headerBackground != null && o?.applicationId != null
                        ? (0, rM.YE)(o.applicationId, d.headerBackground, 256)
                        : void 0;
            async function p(e, t) {}
            let h = null == l || l.id === a?.id || t.length > 190,
                C = c.useMemo(() => ({ disabled: h }), [h]);
            return (0, r.jsx)(nB.M, {
                onBackClick: e.handleClose,
                paymentModalStepProps: e,
                layout: s.X.TWO_COLUMN,
                renderLeftColumn: function () {
                    return (0, r.jsxs)("div", {
                        className: rk.P6,
                        children: [
                            o?.name != null &&
                                (0, r.jsx)(tr.D, {
                                    variant: "heading-lg/semibold",
                                    color: "text-strong",
                                    children: o.name,
                                }),
                            null != m && (0, r.jsx)("img", { src: m, alt: o?.name ?? "", className: rk.LC }),
                        ],
                    });
                },
                renderRightColumn: function () {
                    return (0, r.jsxs)("div", {
                        className: rk.P6,
                        children: [
                            (0, r.jsx)(lO, { recipients: u, selectedSkuId: i, validateSelectedGift: p }),
                            (0, r.jsx)(lD.A, {
                                onTextChange: (e) => n?.(e),
                                pendingText: t,
                                currentText: t,
                                disableThemedBackground: !0,
                                className: rk.iX,
                                innerClassName: rk.pt,
                            }),
                        ],
                    });
                },
                primaryCTAButtonProps: C,
            });
        },
        [o.pn.REVIEW]: nx.p,
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(rR, { ...e }) },
    TENANT_PROVIDER_CONFIGS: {
        CustomTenantProvider: (e) => e.children,
        tenantProvidesCheckoutRoot: !1,
        tenantAnalyticsLocation: a.A.APPLICATION_OTP_PAYMENT_MODAL,
    },
};
var rD = n(143582),
    rU = n(967198);
let [rG, rF] = (0, d.A)();
function rB(e) {
    let { guildId: t, showBenefitsFirst: n, children: l } = e,
        [i, a] = c.useState(null),
        s = c.useMemo(
            () => ({
                guildId: t,
                showBenefitsFirst: n,
                subscriptionMetadataRequest: i,
                setSubscriptionMetadataRequest: a,
            }),
            [t, n, i],
        );
    return (0, r.jsx)(rG.Provider, { value: s, children: l });
}
n(938796);
var rH = n(266060),
    rW = n(163437),
    rV = n(701273),
    rY = n(859860);
function rK(e) {
    let { onConfirm: t, onCancel: n, title: l, subtitle: i, confirmCta: a, showOpenDiscord: s = !0 } = e;
    return (0, r.jsxs)("div", {
        className: rY.RP,
        children: [
            (0, r.jsx)(tr.D, { className: rY.RS, variant: "heading-lg/semibold", children: l }),
            null != i
                ? (0, r.jsx)(g.E, { className: rY.sT, variant: "body-sm/normal", color: "text-default", children: i })
                : null,
            (0, r.jsxs)("div", {
                className: rY.UD,
                children: [
                    s &&
                        (0, r.jsx)(ez.$, {
                            variant: "primary",
                            text: H.intl.string(H.t["8L5bZG"]),
                            fullWidth: !0,
                            onClick: () => (0, rV.A)("application_sub_mweb_success_modal"),
                        }),
                    (0, r.jsx)(ez.$, { variant: "secondary", text: a, fullWidth: !0, onClick: t }),
                    null != n &&
                        (0, r.jsx)(ez.$, {
                            variant: "secondary",
                            text: H.intl.string(H.t.iAfxo3),
                            fullWidth: !0,
                            onClick: n,
                        }),
                ],
            }),
        ],
    });
}
function rZ(e) {
    let { onConfirm: t, tierName: n, subscription: l } = e;
    return (0, r.jsxs)("div", {
        className: rY.RP,
        children: [
            (0, r.jsx)(tr.D, {
                className: rY.RS,
                variant: "heading-lg/semibold",
                children: H.intl.format(H.t.wLFT6z, { tier: n }),
            }),
            (0, r.jsx)(g.E, {
                className: rY.sT,
                variant: "body-sm/normal",
                color: "text-default",
                children: H.intl.format(H.t.OsAK9h, { timestamp: l?.currentPeriodEnd }),
            }),
            (0, r.jsxs)("div", {
                className: rY.UD,
                children: [
                    (0, r.jsx)("div", {
                        "data-button-hoisted-classname-wrapper": !0,
                        className: rY.__invalid_openDiscordButton,
                        children: (0, r.jsx)(ez.$, {
                            variant: "primary",
                            text: H.intl.string(H.t["8L5bZG"]),
                            onClick: () => (0, rV.A)("application_sub_mweb_success_modal"),
                        }),
                    }),
                    (0, r.jsx)(ez.$, { variant: "secondary", text: H.intl.string(H.t.nlkywz), onClick: t }),
                ],
            }),
        ],
    });
}
function rq(e) {
    let { handleStepChange: t, handleClose: n } = e,
        l = (0, rH.K)(),
        { subscriptionMetadataRequest: i } = rF(),
        { application: a } = (0, n0.V)(),
        s = (0, n2.S3)(),
        u = (0, ry.A)(rv.Y),
        d = (0, D.bG)([em.A], () => em.A.getGuild(i?.guild_id)),
        m = c.useCallback(() => t(o.pn.REVIEW), [t]);
    if (null == s) return null;
    let p = (0, rW.bg)(s.flags);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eH.dZ, {
                children: u
                    ? (0, r.jsx)(rK, {
                          confirmCta: H.intl.string(H.t.PBHFSq),
                          onConfirm: m,
                          onCancel: n,
                          title: H.intl.format(H.t["6n6oXA"], { tier: s.name }),
                          subtitle: p
                              ? H.intl.string(H.t.lzAoKB)
                              : H.intl.formatToPlainString(H.t["GqaY/j"], { guildName: d?.name }),
                          showOpenDiscord: !1,
                      })
                    : (0, r.jsx)(rb, {
                          icon: l?.thumbnail,
                          storeListingBenefits: l?.benefits,
                          application: a ?? void 0,
                          title: H.intl.format(H.t.haiCxc, { tier: s.name }),
                          subtitle: p ? H.intl.string(H.t.RvtbP5) : H.intl.string(H.t.zY39Zu),
                          description: p
                              ? H.intl.formatToPlainString(H.t.QCe4rY, { applicationName: a?.name })
                              : H.intl.string(H.t.n1Pu8C),
                      }),
            }),
            !u &&
                (0, r.jsx)(eH.UX, {
                    children: (0, r.jsx)(rA.Ay, {
                        onBack: n,
                        backText: H.intl.string(H.t.TQBY1J),
                        onPrimary: m,
                        primaryCTA: rA.ti.CONTINUE,
                        primaryText: H.intl.string(H.t["gZhF+3"]),
                    }),
                }),
        ],
    });
}
var rz = n(21161);
function r$(e) {
    let t,
        n,
        { handleClose: l } = e,
        i = (0, rH.K)(),
        { application: a } = (0, n0.V)(),
        { readySlideId: s, updatedSubscription: u } = (0, S.t4)((e) => ({
            readySlideId: e.readySlideId,
            updatedSubscription: e.updatedSubscription,
        })),
        d = (0, n2.S3)(),
        m = (0, ry.A)(rv.Y),
        { createMultipleConfettiAt: p } = c.useContext(rz.x),
        h = d?.name ?? "",
        C = s === o.pn.CONFIRM,
        f = (0, rW.bg)(d?.flags ?? 0),
        E =
            null != i && i.benefits.length > 0
                ? H.intl.formatToPlainString(H.t["+IQQVM"], { benefitCount: i.benefits.length })
                : null,
        { showBenefitsFirst: g } = rF();
    return (
        g
            ? (t = m
                  ? (0, r.jsx)(rZ, { tierName: h, onConfirm: l, subscription: u })
                  : (0, r.jsx)(rN, { tierName: h, onConfirm: l, subscription: u }))
            : m
              ? (t = (0, r.jsx)(rK, {
                    title: H.intl.format(H.t.ea6tZr, { tierName: h }),
                    subtitle:
                        null != i && i.benefits.length > 0
                            ? H.intl.formatToPlainString(H.t.HNepft, { benefits: E })
                            : null,
                    onConfirm: l,
                    confirmCta: H.intl.string(H.t.nlkywz),
                }))
              : ((t =
                    null != i && null != a
                        ? (0, r.jsx)(rb, {
                              icon: i.thumbnail,
                              storeListingBenefits: i.benefits,
                              application: a,
                              title: H.intl.format(H.t["Q+qktS"], { tier: h }),
                              subtitle: H.intl.string(H.t.ECKxXU),
                              description: f
                                  ? H.intl.format(H.t["MAtQk/"], { applicationName: a?.name })
                                  : H.intl.format(H.t.vHkMF4, { tier: h }),
                          })
                        : (0, r.jsx)(eP.A, {})),
                (n = (0, r.jsx)(rA.Ay, {
                    onPrimary: l,
                    primaryCTA: rA.ti.CONTINUE,
                    primaryText: H.intl.string(H.t["JtWl+a"]),
                }))),
        c.useEffect(() => {
            nX.Ay.useReducedMotion && C && p(window.innerWidth / 2, window.innerHeight / 2);
        }, [p, C]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsxs)(eH.dZ, { children: [(0, r.jsx)(n5.A, {}), t] }),
                null != n && (0, r.jsx)(eH.UX, { children: n }),
            ],
        })
    );
}
function rQ(e) {
    let { setAnalyticsData: t } = e,
        {
            selectedSkuId: n,
            setSelectedSkuId: l,
            setSelectedPlanId: i,
            priceOptions: a,
            initialPlanId: s,
        } = (0, S.t4)((e) => ({
            initialPlanId: e.getInitialPlanId(),
            selectedSkuId: e.selectedSkuId,
            setSelectedSkuId: e.setSelectedSkuId,
            setSelectedPlanId: e.setSelectedPlanId,
            priceOptions: e.checkoutPriceOptions,
        })),
        {
            hasFetchedRelatedSubscriptionPlans: u,
            subscriptionPriceOptionsLoading: d,
            displayCurrency: m,
        } = (0, eA.Jn)(),
        { setSubscriptionMetadataRequest: p, guildId: h, showBenefitsFirst: C } = rF(),
        f = (0, eI.Hp)(),
        E = (0, ev.A)(),
        g = (0, ea.qv)(),
        { isGift: I } = (0, nH.Pv)(),
        y = C ? o.pn.BENEFITS : o.pn.REVIEW,
        [A, P] = c.useState(!E || !u || d);
    return (c.useEffect(() => {
        P(!E || !u || d);
    }, [d, u, E]),
    c.useEffect(() => {
        null != h && p({ guild_id: h });
    }, [h, p]),
    c.useEffect(() => {
        i(s);
        let e = null != s ? eM.A.get(s) : null;
        A ||
            f ||
            (t((t) => {
                let n = null != e ? (0, k.y8)(e.id, !1, I, { paymentSourceId: a.paymentSourceId }) : void 0;
                return { ...t, subscription_plan_id: e?.id, price: n?.amount, regular_price: e?.price, currency: m };
            }),
            null != e && (l(e?.skuId), g(y)));
    }, [f, s, I, A, a, m, n, t, i, l, g, y]),
    A)
        ? (0, r.jsx)(eP.A, {})
        : f
          ? (0, r.jsx)(ey.oO, {})
          : null;
}
var rJ = n(375299),
    rX = n(335056),
    r0 = n(367210);
let r2 = {
    CHECKOUT_FLOW: en.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT,
    CUSTOM_PREDICATE_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(rQ, { ...e }) },
    CustomHeaderComponent: function (e) {
        let { step: t, onClose: n } = e,
            l = c.useCallback(() => n(!1), [n]);
        return (0, r.jsx)(rT, { step: t, onClose: l });
    },
    STEPS_BEFORE_CHECKOUT: [
        {
            key: o.pn.BENEFITS,
            renderStep: (e) => (0, r.jsx)(rq, { ...e }),
            options: { useBreadcrumbLabel: () => H.intl.string(H.t["5LD2+B"]) },
        },
    ],
    CHECKOUT_STEPS: {
        [o.pn.REVIEW]: function (e) {
            let { handleStepChange: t, analyticsData: n, analyticsLocation: l } = e,
                {
                    purchaseState: i,
                    purchaseError: a,
                    activeSubscription: s,
                    selectedPlanId: u,
                    planGroup: d,
                    openInvoiceId: m,
                } = (0, S.t4)((e) => ({
                    planGroup: e.getEffectivePlanGroup(),
                    openInvoiceId: e.getSharedCheckoutParams().openInvoiceId,
                    purchaseState: e.purchaseState,
                    purchaseError: e.purchaseError,
                    activeSubscription: e.activeSubscription,
                    selectedPlanId: e.selectedPlanId,
                })),
                { subscriptionMetadataRequest: p, showBenefitsFirst: h } = rF(),
                C = h ? o.pn.BENEFITS : void 0,
                g = (0, E.A)(),
                I = (0, n2.S3)();
            if (null == g)
                throw new f.v({
                    message: "ApplicationPaymentReviewStep: expected plan to be selected, but selected plan is null",
                    extraSentryInformation: { selectedPlan: g, selectedPlanId: u },
                });
            let y = c.useRef(null),
                A = (0, rW.bg)(I?.flags ?? 0);
            c.useEffect(() => {
                null != a && null != y.current && y.current.scrollIntoView({ behavior: "smooth" });
            }, [a]);
            let P = c.useCallback(() => {
                    t(o.pn.ADD_PAYMENT_STEPS);
                }, [t]),
                v = c.useMemo(
                    () => ({ variant: "active", text: H.intl.string(H.t.YScQSF), dataTestId: "purchase" }),
                    [],
                ),
                x = (0, S.t4)((e) => e.getIsReviewSubmitDisabled({})) || (p?.guild_id == null && !A);
            return i === ed.h.PURCHASING
                ? (0, r.jsx)(eP.A, {})
                : (0, r.jsxs)(r.Fragment, {
                      children: [
                          (0, r.jsx)(eH.dZ, {
                              children:
                                  null == s
                                      ? (0, r.jsx)(r0.M, {
                                            planGroup: d,
                                            handlePaymentSourceAdd: P,
                                            metadata: A ? void 0 : p,
                                        })
                                      : (0, r.jsx)(rX.A, {
                                            handlePaymentSourceAdd: P,
                                            planGroup: d,
                                            hasOpenInvoice: null != m,
                                        }),
                          }),
                          (0, r.jsx)(eH.UX, {
                              children: (0, r.jsx)(rJ.U, {
                                  tenantProvidedReviewButtonProps: v,
                                  onBack: () => null != C && t(C),
                                  handleStepChange: t,
                                  postPurchaseStep: o.pn.CONFIRM,
                                  analyticsLocation: l,
                                  baseAnalyticsData: n,
                                  planGroup: d,
                                  metadata: A ? void 0 : p,
                                  backButtonEligible: !!h || void 0,
                                  disableSubmit: x,
                                  onPaymentSourceAdd: P,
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
            return (0, r.jsx)(rB, { guildId: l, showBenefitsFirst: i, children: (0, r.jsx)(u.Qt, { children: n }) });
        },
        TenantPaymentModalRenderer: (e) => {
            let {
                    originalPaymentModalProps: t,
                    renderPaymentModal: n,
                    tenantParams: { forcesTransitionToGuild: l, guildId: i },
                } = e,
                r = c.useMemo(
                    () => ({ ...t.analyticsDataOverride, guild_id: i ?? void 0 }),
                    [t.analyticsDataOverride, i],
                ),
                a = c.useCallback(
                    (e) => {
                        e &&
                            null != i &&
                            (nS.hP(), (0, rD.f5)(i), (l || rU.A.getGuildId() !== i) && (0, lF.pX)(eU.BVt.CHANNEL(i)));
                    },
                    [l, i],
                );
            return n({ ...t, analyticsDataOverride: r, tenantHandlers: { onClose: a } });
        },
        tenantAnalyticsLocation: a.A.APPLICATION_SUBSCRIPTION_CHECKOUT,
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(r$, { ...e }) },
};
var r1 = n(683166),
    r3 = n(869038),
    r4 = n(852218),
    r7 = n(7133),
    r6 = n(83617);
let [r8, r5] = (0, d.A)();
function r9(e) {
    let { code: t, onClose: n, children: l } = e,
        i = (0, D.bG)([eh.A], () => eh.A.getMostRecentPremiumTypeSubscription()),
        a = (0, D.bG)([eh.A], () => eh.A.hasFetchedMostRecentPremiumTypeSubscription()),
        s = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription()),
        [u, d] = c.useState(!1),
        [m, p] = c.useState(null),
        [h, C] = c.useState(null),
        [f, E] = c.useState(!1),
        [g, I] = c.useState(!1);
    c.useEffect(() => {
        (u ||
            (0, ie.GM)(t, { withSubscriptionPlan: !0 })
                .then((e) => {
                    let t = r7.A.createFromServer(e);
                    (p(t), d(!0), E(t.promotion?.promotionType === r4.pt.THIRD_PARTY_DIRECT_FULFILLMENT));
                })
                .catch((e) => {
                    (C(e), d(!0));
                }),
            a || (0, nS.I8)());
    }, [t, a, u]);
    let y = (0, e_.p)(),
        { paymentSources: A, paymentSourceId: P, paymentAuthenticationState: v, setIsSubmittingCurrentStep: x } = y,
        _ = (0, ea.qv)(),
        T = (0, ea.s2)(),
        {
            setPurchaseState: b,
            setPurchaseError: N,
            purchaseState: j,
            contextMetadata: R,
            renewalInvoicePreview: O,
        } = (0, S.t4)((e) => ({
            setPurchaseState: e.setPurchaseState,
            setPurchaseError: e.setPurchaseError,
            purchaseState: e.purchaseState,
            contextMetadata: e.contextMetadata,
            renewalInvoicePreview: e.checkoutInvoicePreview,
        })),
        { displayCurrency: M } = (0, eA.Jn)(),
        k = m?.subscriptionPlan,
        w = m?.promotion,
        U = m?.subscriptionTrial,
        G = null != k ? (0, r6._w)(k, P, !1) : [],
        F = O?.currency ?? M ?? G[0],
        B = c.useMemo(() => (null != P ? { paymentSourceId: P, currency: F } : { currency: F }), [P, F]),
        H = c.useMemo(
            () => ({
                load_id: R.loadId,
                location: eU.ThZ.INBOUND_PARTNER_PROMOTION_REDEMPTION_MODAL,
                subscription_type: eU.rzx.PREMIUM,
                payment_type: e0.fr[e0.VV.SUBSCRIPTION],
                subscription_plan_id: k?.id,
                sku_id: k?.skuId,
                checkout_flow: en.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT,
            }),
            [R.loadId, k?.id, k?.skuId],
        ),
        W = c.useCallback(() => {
            n?.(j === ed.h.COMPLETED);
        }, [n, j]),
        V = c.useCallback(async () => {
            let e = (0, L.W)(A, P);
            if (null == e) return !1;
            (x(!0), N(null), b(ed.h.PURCHASING));
            try {
                return (
                    await r3.Ay.redeemGiftCode({ code: t, options: { paymentSource: e, loadId: R.loadId } }),
                    b(ed.h.COMPLETED),
                    ex.default.track(eU.HAw.PAYMENT_FLOW_COMPLETED, { ...H }),
                    !0
                );
            } catch (t) {
                return (
                    b(ed.h.FAIL),
                    N(t),
                    ex.default.track(eU.HAw.PAYMENT_FLOW_FAILED, {
                        ...H,
                        payment_error_code: t?.code,
                        payment_source_id: e.id,
                    }),
                    !1
                );
            } finally {
                x(!1);
            }
        }, [H, R.loadId, t, P, A, x, N, b]),
        Y = c.useRef(!1),
        K = c.useCallback(() => {
            Y.current ||
                ((Y.current = !0),
                V()
                    .then((e) => {
                        _(e ? o.pn.CONFIRM : o.pn.REVIEW);
                    })
                    .finally(() => {
                        Y.current = !1;
                    }));
        }, [V, _]);
    ((0, ei.QR)(v),
        (0, ei.b)({
            currentStep: T,
            paymentAuthenticationState: v,
            setStep: _,
            setPurchaseState: b,
            requiresSeparateAuthentication: !0,
            handlePurchase: K,
            disabled: !1,
        }));
    let Z = c.useMemo(
        () => ({
            code: t,
            giftCode: m,
            plan: k,
            promotion: w,
            trial: U,
            isDirectFulfillment: f,
            hasResolvedGiftCode: u,
            giftCodeResolveError: h,
            hasFetchedMostRecentPremiumTypeSubscription: a,
            recentSubscription: i,
            premiumSubscription: s,
            addPaymentMethodStepState: y,
            priceOptions: B,
            analyticsData: H,
            handleClose: W,
            redeemPromotion: V,
            confirmedUpgrade: g,
            setConfirmedUpgrade: I,
        }),
        [t, m, k, w, U, f, u, h, a, i, s, y, B, H, W, V, g],
    );
    return (0, r.jsx)(r8.Provider, { value: Z, children: l });
}
var ae = n(830215),
    at = n(264779),
    an = n(314019),
    al = n(554632);
function ai(e) {
    let { user: t, code: n, className: l } = e;
    return (0, r.jsx)(g.E, {
        className: e5()(l, an.iZ),
        variant: "body-md/normal",
        children: H.intl.format(H.t["TcA3+W"], {
            avatarHook: function (e, n) {
                return (0, r.jsx)(
                    i$.eu,
                    {
                        className: an.FL,
                        size: lo._3.SIZE_24,
                        src: t.getAvatarURL(null, 24),
                        "aria-label": l_.Ay.getUserTag(t, { decoration: "never" }),
                    },
                    n,
                );
            },
            tag: l_.Ay.getUserTag(t),
            logoutHook: () => {
                ae.A.logout("inbound_promotion_redemption_modal", eU.BVt.BILLING_PROMOTION_REDEMPTION(n));
            },
        }),
    });
}
function ar(e) {
    let { promotion: t, code: n, isDirectFulfillment: l } = e,
        i = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
        a = (0, tw.Ay)(),
        s = (0, at.WD)(t.id, a);
    return (0, r.jsxs)("div", {
        className: an.rN,
        children: [
            (0, r.jsxs)("div", {
                className: an.u5,
                children: [
                    (0, r.jsx)("img", { alt: "", src: s, className: an.hb }),
                    (0, r.jsxs)("div", {
                        children: [
                            (0, r.jsx)(tr.D, {
                                variant: "heading-xl/semibold",
                                className: an.DD,
                                children: t.inboundHeaderText,
                            }),
                            (0, r.jsx)(g.E, {
                                variant: "body-sm/normal",
                                className: an.G3,
                                children: t.inboundBodyText,
                            }),
                        ],
                    }),
                ],
            }),
            l || null == i ? null : (0, r.jsx)(ai, { className: an.KZ, user: i, code: n }),
        ],
    });
}
function aa(e) {
    let t = e?.inboundHelpCenterLink;
    return null != t && "" !== t ? t : eJ.A.getArticleURL(eU.MVz.BILLING);
}
function as(e) {
    let { title: t, bodyText: n, helpCenterLink: l, showUser: i = !1, user: a, code: s, handleClose: o } = e,
        u = c.useMemo(() => ({ text: H.intl.string(H.t.BddRzS), onClick: o }), [o]);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsxs)("div", {
                className: an.t4,
                children: [
                    (0, r.jsx)("img", { alt: "", src: al, className: an.M6 }),
                    (0, r.jsx)(tr.D, { variant: "heading-lg/semibold", className: an.DD, children: t }),
                    (0, r.jsx)(g.E, { variant: "body-md/normal", className: an.G3, children: n }),
                    null != l
                        ? (0, r.jsx)(g.E, {
                              variant: "body-md/normal",
                              className: an.G3,
                              children: H.intl.format(H.t["4uSp2y"], { helpCenterLink: l }),
                          })
                        : null,
                    i && null != a ? (0, r.jsx)(ai, { className: an.EF, user: a, code: s }) : null,
                ],
            }),
            (0, r.jsx)(eo.lo, { primaryButtonProps: u }),
        ],
    });
}
function ao(e) {
    let { handleStepChange: t, handleClose: n } = e,
        {
            code: l,
            giftCode: i,
            plan: a,
            promotion: s,
            trial: u,
            hasResolvedGiftCode: d,
            giftCodeResolveError: m,
            hasFetchedMostRecentPremiumTypeSubscription: p,
            recentSubscription: h,
        } = r5(),
        C = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
        f = (0, eI.Hp)(),
        E = !d || !p,
        S = (function (e) {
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
                    title: H.intl.string(H.t.ARIsMA),
                    body: H.intl.string(H.t.oDWkjN),
                    showUser: !0,
                    errorCode: ew.JR.USER_NOT_VERIFIED,
                };
            if (null != l && l.code === eU.t02.INVALID_GIFT_REDEMPTION_PREVIOUSLY_OWNED)
                return {
                    title: H.intl.string(H.t.BHxy59),
                    body: H.intl.string(H.t["1wokFq"]),
                    errorCode: ew.JR.PREVIOUS_SUBSCRIBER,
                };
            if (null == n)
                return {
                    title: H.intl.string(H.t.ARIsMA),
                    body:
                        null != l && l.code === eU.t02.INVALID_GIFT_REDEMPTION_INCORRECT_USER
                            ? H.intl.string(H.t.S8TNKh)
                            : H.intl.string(H.t["1AceQR"]),
                    errorCode: ew.JR.NO_CODE_BODY,
                };
            if (null != l || null == a || null == s || null == r)
                return {
                    title: H.intl.string(H.t.ARIsMA),
                    body: H.intl.string(H.t["3u+6q7"]),
                    errorCode: ew.JR.NO_PROMOTION,
                };
            if (n.isClaimed)
                return {
                    title: H.intl.string(H.t.ARIsMA),
                    body: H.intl.string(H.t.u9IQuM),
                    errorCode: ew.JR.CODE_CLAIMED,
                };
            if (null == i) return null;
            let o = (0, k.EL)(i)?.planId;
            return null != o && i.status === eU.Dmq.ACTIVE && k.Ay.getPremiumType(o) === ew.PremiumTypes.TIER_2
                ? {
                      title: H.intl.string(H.t.BHxy59),
                      body: H.intl.formatToPlainString(H.t.wpwuoV, {
                          months: s.intervalCount,
                          planName: (0, k.RH)(r.id),
                      }),
                      errorCode: ew.JR.EXISTING_SUBSCRIBER,
                  }
                : null;
        })({ user: C, giftCode: i, giftCodeResolveError: m, recentSubscription: h, plan: a, promotion: s, trial: u });
    return (c.useEffect(() => {
        E ||
            ex.default.track(eU.HAw.INBOUND_PROMOTION_ELIGIBILITY_CHECKED, {
                is_eligible: null == S && !f,
                error_code: null != S ? S.errorCode : f ? ew.JR.BLOCKED_PAYMENT : null,
                promotion_id: i?.promotion?.id,
            });
    }, [E, S, f, i]),
    c.useEffect(() => {
        E || null != S || f || t(o.pn.PROMOTION_INFO);
    }, [E, S, f, t]),
    E)
        ? (0, r.jsx)(eP.A, {})
        : null != S
          ? (0, r.jsx)(as, {
                title: S.title,
                bodyText: S.body,
                helpCenterLink: aa(s),
                showUser: S.showUser,
                handleClose: n,
                user: C ?? void 0,
                code: l,
            })
          : f
            ? (0, r.jsx)(ey.oO, {})
            : null;
}
function au(e) {
    let { plan: t, isDirectFulfillment: n, addPaymentMethodStepState: l, handleClose: i } = r5();
    eV()(null != t, "Missing plan");
    let { paymentSources: a, paymentSourceId: s } = l,
        o = (0, L.g)(a, s);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            (0, r.jsx)(eH.dZ, {
                children: (0, r.jsx)(l5.Ay, { hideClose: !0, planId: t.id, onClose: i, paymentSourceType: o }),
            }),
            n
                ? (0, r.jsx)(eH.UX, {
                      children: (0, r.jsx)(iL.H, {
                          actions: [{ text: H.intl.string(H.t.UQvCf7), variant: "primary", onClick: i, size: "md" }],
                      }),
                  })
                : null,
        ],
    });
}
function ac(e) {
    let { handleStepChange: t } = e,
        { promotion: n, code: l, isDirectFulfillment: i } = r5();
    return (
        eV()(null != n, "Missing promotion"),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(eH.dZ, { children: (0, r.jsx)(ar, { promotion: n, code: l, isDirectFulfillment: i }) }),
                (0, r.jsx)(eH.UX, {
                    children: (0, r.jsx)(eo.lo, {
                        primaryButtonProps: { text: H.intl.string(H.t.PDTjLN), onClick: () => t(o.pn.REVIEW) },
                    }),
                }),
            ],
        })
    );
}
var ad = n(732159),
    am = n(262427),
    ap = n(71766);
let ah = { headerBadgePreset: "trial" };
function aC(e) {
    let {
            plan: t,
            renewalInvoicePreview: n,
            subscriptionTrial: l,
            shouldShowFractionalPremiumBanner: i,
            fractionalPremiumInfo: a,
            paymentMethodContent: s,
            legalContent: o,
        } = e,
        [u, d] = c.useMemo(
            () =>
                null == n
                    ? [H.intl.string(Z.default.R0cZsM), void 0]
                    : [H.intl.string(Z.default.R0cZsM), (0, w.$g)(0, n.currency)],
            [n],
        );
    if (null == n) return (0, r.jsx)(x.Ed, { shouldShowUnifiedHeader: !0 });
    let m = i
            ? [{ key: "fractional-premium-notice", directContent: (0, r.jsx)(af, { fractionalPremiumInfo: a }) }]
            : null,
        p = (0, r.jsx)(aE, { plan: t, renewalInvoicePreview: n }),
        h = (0, r.jsx)(aS, { renewalInvoicePreview: n, subscriptionTrial: l });
    return (0, r.jsx)(x.T_, {
        shouldShowGlobalNotices: !0,
        headerBadgeConfig: ah,
        upperInlineNoticeProps: m,
        purchaseItemContent: p,
        subscriptionDetailsContent: h,
        invoiceSummaryContent: null,
        paymentMethodContent: s,
        legalContent: o,
        invoiceTotalDueLabel: u,
        invoiceTotalDueValue: d,
        promotionalNoticeContent:
            null != l &&
            (0, r.jsx)(am.J, {
                text: H.intl.format(H.t.A1MiZN, { months: l.intervalCount, planName: (0, k.RH)(t.id) }),
            }),
    });
}
function af(e) {
    let { fractionalPremiumInfo: t } = e,
        n = (0, ty.NQ)({ fractionalPremiumInfo: t, variant: ty.uA.TRIAL });
    return null != n && "" !== n ? (0, r.jsx)(e7.w, { type: "info", message: n, role: "none" }) : null;
}
function aE(e) {
    let { plan: t, renewalInvoicePreview: n } = e;
    return (0, r.jsx)(ap._, {
        type: I.u$.PREMIUM_WITH_TRIAL,
        invoicePreview: n,
        subscriptionPlan: t,
        isPrepaidPaymentSource: !1,
    });
}
function aS(e) {
    let { renewalInvoicePreview: t, subscriptionTrial: n } = e;
    if (null == t) return (0, r.jsx)(tu.y, {});
    let l = (0, O.Gj)(null, t, n, { isSubscriptionUpdate: !1 });
    return (0, r.jsx)(G._D, { ...l, defaultExpanded: !0 });
}
let ag = [...ew.oz],
    aI = [
        {
            key: o.pn.PROMOTION_INFO,
            renderStep: (e) => (0, r.jsx)(ac, { ...e }),
            options: { renderHeader: !0, modalSizeGetter: () => "md" },
        },
    ],
    ay = {
        CHECKOUT_FLOW: en.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT,
        CUSTOM_PREDICATE_STEP_CONFIG: {
            renderStep: (e) => (0, r.jsx)(ao, { ...e }),
            options: { modalSizeGetter: () => "md" },
        },
        STEPS_BEFORE_CHECKOUT: aI,
        CHECKOUT_STEPS: {
            [o.pn.REVIEW]: function (e) {
                let { handleStepChange: t } = e,
                    {
                        code: n,
                        plan: l,
                        trial: i,
                        promotion: a,
                        priceOptions: s,
                        addPaymentMethodStepState: u,
                        redeemPromotion: d,
                        confirmedUpgrade: m,
                        setConfirmedUpgrade: p,
                        handleClose: h,
                    } = r5();
                eV()(null != l && null != i, "Missing plan or trial");
                let { paymentSources: C, paymentSourceId: f, setPaymentSourceId: E, isSubmittingCurrentStep: I } = u,
                    y = (0, L.W)(C, f),
                    A = (0, tF.iB)({ paymentSourceId: f, location: "InboundPromotionReviewStep" }),
                    v = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription()),
                    { analyticsLocations: x } = (0, td.Ay)(),
                    {
                        hasAcceptedTerms: _,
                        checkoutInvoicePreview: T,
                        isReviewSubmitDisabled: N,
                    } = (0, S.t4)((e) => ({
                        hasAcceptedTerms: e.hasAcceptedTerms,
                        checkoutInvoicePreview: e.checkoutInvoicePreview,
                        isReviewSubmitDisabled: e.getIsReviewSubmitDisabled({
                            paymentSource: y,
                            isWalletPurchaseDisabled: A,
                        }),
                    })),
                    j = (0, tm.A)(),
                    { immediateDelivery: R } = (0, b.U)(),
                    [U, F] = (0, tC.YV)({
                        items: [{ planId: l.id, quantity: 1 }],
                        renewal: !0,
                        paymentSourceId: f,
                        code: n,
                        subscriptionId: v?.id,
                        analyticsLocations: x,
                        analyticsLocation: eU.ThZ.INBOUND_PARTNER_PROMOTION_REDEMPTION_MODAL,
                    });
                (0, tp.F)(U, F);
                let B = c.useCallback(async () => {
                        function e() {
                            return t(o.pn.CONFIRM);
                        }
                        null == v || m || null == i || null == a
                            ? (await d()) && e()
                            : (0, n_.qf)((t) => {
                                  let n;
                                  if (null == T) n = (0, r.jsx)(tu.y, { className: an.wG });
                                  else {
                                      let e = (0, k.y8)(l.id, !1, !1, s);
                                      n = (0, r.jsxs)(r.Fragment, {
                                          children: [
                                              (0, r.jsx)(g.E, {
                                                  className: an.ex,
                                                  variant: "body-md/normal",
                                                  children: H.intl.format(H.t.DLsu0k, {
                                                      lineItemsHook: function (e, t) {
                                                          return (0, r.jsx)(
                                                              "ul",
                                                              {
                                                                  children: v.items.map((e) => {
                                                                      let t = ew.hd[e.planId],
                                                                          n = H.intl.formatToPlainString(H.t.G0EnAP, {
                                                                              quantity: e.quantity,
                                                                              lineItem: t.name,
                                                                          });
                                                                      return (0, r.jsx)(
                                                                          "li",
                                                                          { children: n },
                                                                          `${v.id}-${e.planId}`,
                                                                      );
                                                                  }),
                                                              },
                                                              t,
                                                          );
                                                      },
                                                      newPlanName: ew.hd[l.id].name,
                                                  }),
                                              }),
                                              (0, r.jsx)(g.E, {
                                                  className: an.ex,
                                                  variant: "body-sm/normal",
                                                  children: H.intl.format(H.t.KHvyu5, {
                                                      newPlanName: ew.hd[l.id].name,
                                                      trialMonths: i.intervalCount,
                                                      helpCenterLink: aa(a),
                                                      planPrice: (0, w.$g)(e.amount, T.currency),
                                                  }),
                                              }),
                                          ],
                                      });
                                  }
                                  return (0, r.jsx)(ad.u, {
                                      onConfirm: async () => {
                                          (p(!0), (await d()) && e());
                                      },
                                      title: H.intl.string(H.t.MaZ28z),
                                      cancelText: H.intl.string(H.t["ETE/oC"]),
                                      confirmText: H.intl.string(H.t["wfx/Hp"]),
                                      ...t,
                                      variant: "primary",
                                      children: n,
                                  });
                              });
                    }, [t, v, m, i, a, l, s, T, d, p]),
                    W = (0, eO.Y)(),
                    V = c.useMemo(
                        () => ({
                            prependOption:
                                0 === Object.keys(C).length ? { label: H.intl.string(H.t.iA5vA1), value: null } : null,
                            isTrial: !0,
                        }),
                        [C],
                    );
                if (null != F && null == T)
                    return (0, r.jsx)(as, {
                        title: H.intl.string(H.t.ARIsMA),
                        bodyText: H.intl.string(H.t["3u+6q7"]),
                        helpCenterLink: aa(a),
                        handleClose: h,
                        user: void 0,
                        code: n,
                    });
                if (!W || null == T) return (0, r.jsx)(tu.y, {});
                let Y = (0, r.jsx)(P.N, {
                        setPaymentSourceId: E,
                        paymentSourceId: f,
                        location: "InboundPromotionReview",
                        label: H.intl.string(H.t["mmDvV+"]),
                        additionalPaymentSourceDropdownProps: V,
                        onPaymentSourceAdd: () => t(o.pn.ADD_PAYMENT_STEPS),
                        hideCurrencySelect: !0,
                    }),
                    K = (0, M.de)({ renewalInvoice: T, isSubscriptionUpdate: !1 }),
                    { renewalPrice: Z, multiPeriodDiscountAttributes: q } = (0, O.QM)(T, l, {
                        discountOffer: null,
                        subscriptionTrial: i,
                    }),
                    z = H.intl.formatToPlainString(H.t.BQPav6, { planPremiumType: k.Ay.getDisplayName(l.id) }),
                    $ = (0, r.jsx)(G._P, {
                        variant: {
                            type: G.I0.SubscriptionTrial,
                            purchaseButtonText: z,
                            totalDue: 0,
                            renewalPrice: Z,
                            currency: T.currency,
                            interval: l.interval,
                            intervalCount: l.intervalCount,
                            startDate: K,
                            multiPeriodDiscountAttributes: q,
                        },
                        paymentSourceType: null != y ? y.type : null,
                        immediateDelivery: R,
                    }),
                    Q = null;
                return (
                    null == y ? (Q = H.intl.string(H.t.L7jbQV)) : _ || (Q = H.intl.string(H.t.XdvBLS)),
                    (0, r.jsxs)(r.Fragment, {
                        children: [
                            (0, r.jsxs)(eH.dZ, {
                                children: [
                                    (0, r.jsx)(n5.A, {}),
                                    (0, r.jsx)(aC, {
                                        plan: l,
                                        renewalInvoicePreview: T,
                                        subscriptionTrial: i,
                                        shouldShowFractionalPremiumBanner: j.isFractionalPremiumActive,
                                        fractionalPremiumInfo: j,
                                        paymentMethodContent: Y,
                                        legalContent: $,
                                    }),
                                ],
                            }),
                            (0, r.jsx)(eH.UX, {
                                children: (0, r.jsx)(eo.lo, {
                                    onBackClick: () => t(o.pn.PROMOTION_INFO),
                                    primaryButtonProps: {
                                        text: z,
                                        tooltipText: Q ?? void 0,
                                        disabled: N,
                                        loading: I,
                                        onClick: () => {
                                            if (null != y && _) return B();
                                        },
                                        variant: (0, rA.CY)(rA.ti.PURCHASE),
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
                    a = (0, D.bG)([eh.A], () => eh.A.getPremiumTypeSubscription());
                return (0, r.jsx)(el.M, {
                    ...i,
                    activeSubscription: a,
                    skuIDs: ag,
                    children: (0, r.jsx)(u.Qt, { children: (0, r.jsx)(r9, { code: t, onClose: n, children: l }) }),
                });
            },
            TenantPaymentModalRenderer: (e) => {
                let { originalPaymentModalProps: t, renderPaymentModal: n } = e;
                return n({ ...t, shakeWhilePurchasing: !0 });
            },
        },
        CustomHeaderComponent: function (e) {
            let { step: t } = e,
                { plan: n, handleClose: l } = r5(),
                i = (0, S.t4)((e) => e.purchaseState);
            return (0, r.jsx)(r1.A, {
                enablePremiumBrandRefresh: !0,
                forceBrandRefreshHeader: !0,
                premiumType: n?.premiumSubscriptionType ?? ew.PremiumTypes.TIER_2,
                className: an.X9,
                currentStep: t,
                purchaseState: i,
                hideCloseButton: !0,
                onClose: l,
            });
        },
        CUSTOM_CONFIRM_STEP_CONFIG: {
            renderStep: (e) => (0, r.jsx)(au, { ...e }),
            options: { renderHeader: !0, modalSizeGetter: () => "md" },
        },
    };
var aA = n(429913),
    aP = n(733391),
    av = n(102726),
    ax = n(871123),
    a_ = n(26594),
    aT = n(510022),
    ab = n(317560),
    aN = n(275256),
    aj = n(910200),
    aR = n(40570);
function aO(e) {
    let { handleClose: t } = e,
        n = (0, av.k)(),
        { analyticsLocations: l } = (0, td.Ay)(),
        { selectedSkuId: i, entitlementsGranted: a } = (0, S.t4)((e) => ({
            selectedSkuId: e.selectedSkuId,
            entitlementsGranted: e.entitlementsGranted,
        })),
        { application: s } = (0, n0.V)(),
        o = (0, n2.gU)(),
        { isGift: u, giftRecipient: d } = (0, nH.Pv)();
    (eV()(null != i, "Expected selectedSkuId"), eV()(null != s, "Expected application"));
    let m = o[i];
    eV()(null != m, "Expected sku");
    let p = a.find((e) => e.sku_id === i),
        h = (0, a_.G)(p, { isGift: u });
    return (c.useEffect(() => {
        u ||
            ((0, ab.j)(n),
            t(),
            (0, aT.n)({ sku: m, application: s, analyticsLocations: l, entitlement: p, contextKey: n }));
    }, [u, m, s, t, l, p, n]),
    u)
        ? (0, r.jsxs)(eH.dZ, {
              children: [
                  (0, r.jsx)(n5.A, {}),
                  (0, r.jsxs)("div", {
                      className: aR.EL,
                      children: [
                          (0, r.jsx)("div", {
                              className: aR.KD,
                              children: (0, r.jsx)(aN.default, {
                                  imageUrl: (0, ax.fq)(m) ?? void 0,
                                  backgroundImageUrl: (0, ax.xf)(m),
                                  altText: m.name,
                                  rewardGraphic: h?.graphic,
                              }),
                          }),
                          (0, r.jsx)(tr.D, {
                              variant: "heading-xl/semibold",
                              className: aR.RS,
                              children: H.intl.string(H.t["5glWta"]),
                          }),
                          (0, r.jsx)(g.E, {
                              variant: "body-md/normal",
                              children: H.intl.formatToPlainString(H.t["2VjPTw"], {
                                  itemName: m.name,
                                  giftRecipient: d?.username ?? "your recipient",
                              }),
                          }),
                          null != h &&
                              (0, r.jsx)("div", {
                                  className: aR.Is,
                                  children: (0, r.jsx)(aj.O0, { Icon: h.Icon, text: h.text }),
                              }),
                          (0, r.jsx)("div", {
                              className: aR.UD,
                              children: (0, r.jsx)(ez.$, {
                                  onClick: t,
                                  text: H.intl.string(H.t.cpT0Cq),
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
var aL = n(889137),
    aM = n(742158),
    ak = n(628983),
    aw = n(354972),
    aD = n(650588),
    aU = n(993046),
    aG = n(495867),
    aF = n(403362),
    aB = n(969724),
    aH = n(832163),
    aW = n(2157),
    aV = n(44724),
    aY = n(980094),
    aK = n(366523),
    aZ = n(581487),
    aq = n(806931),
    az = n(733211);
function a$(e) {
    let { handleClose: t, sku: n, application: l } = e,
        i = c.useCallback(() => {
            (0, aV.G)({ applicationId: n.applicationId });
        }, [n.applicationId]),
        a = c.useCallback(() => {
            t();
            let e = aH.A.getStorefrontState(n.applicationId)?.activePage;
            (0, ax.uV)({
                pathname: window.location.pathname,
                search: window.location.search,
                applicationId: n.applicationId,
                pageIndex: e ?? 0,
                guildId: l?.guildId,
                skuId: n.id,
            }) ||
                ((0, n_.s7)(),
                (0, aV.default)({ applicationId: n.applicationId, pageIndex: e ?? 0, skuId: n.id, slug: n.slug }));
        }, [n.applicationId, n.id, n.slug, t, l]);
    return (0, r.jsx)("div", {
        className: az.$O,
        children: (0, r.jsx)(eZ.Q, {
            text: H.intl.string(H.t.ImioFL),
            onMouseDown: i,
            onClick: a,
            textVariant: "body-sm/medium",
            lineClamp: void 0,
        }),
    });
}
let aQ = {
    CHECKOUT_FLOW: s.C.SLAYER_STOREFRONT_CHECKOUT,
    CHECKOUT_STEPS: {
        [o.pn.GIFT_CUSTOMIZATION]: (e) => {
            let { handleStepChange: t, handleClose: n } = e,
                { renderStepBody: l, disabled: i } = (function (e) {
                    var t;
                    let n,
                        l,
                        i,
                        { handleStepChange: a, handleClose: s } = e,
                        {
                            customGiftMessage: o = "",
                            setCustomGiftMessage: u,
                            giftRecipient: d,
                            emojiConfetti: m,
                            soundEffect: p,
                            setEmojiConfetti: h,
                            setSoundEffect: C,
                            giftingOrigin: f,
                            additionalUserIds: E,
                        } = (0, nH.Pv)(),
                        I = (0, S.t4)((e) => e.selectedSkuId),
                        { application: y } = (0, n0.V)(),
                        A = (0, D.bG)([F.default], () => F.default.getCurrentUser()),
                        P =
                            ((t = A?.id),
                            (n = lM()),
                            (l = (function (e) {
                                let t = (0, D.bG)([aG.A], () => (aG.A.isConnected() ? aG.A.getChannelId() : null)),
                                    [n, l] = c.useState([]);
                                return (
                                    c.useEffect(() => {
                                        let n = null != t ? ak.A.getParticipants(t) : [],
                                            i = [],
                                            r = new Set();
                                        for (let t of n)
                                            (!(0, aq.Xw)(t) && !(0, aq.Ay)(t)) ||
                                                t.user.id === e ||
                                                r.has(t.user.id) ||
                                                (r.add(t.user.id), i.push(t));
                                        (i.sort((e, t) =>
                                            (0, aq.Ay)(e) && !(0, aq.Ay)(t)
                                                ? -1
                                                : (0, aq.Ay)(t) && !(0, aq.Ay)(e)
                                                  ? 1
                                                  : 0,
                                        ),
                                            l(i.map((e) => e.user)));
                                    }, [t, e]),
                                    n
                                );
                            })(t)),
                            (i = (0, D.yK)([F.default], () => E?.map(F.default.getUser).filter(aF.Vq) ?? [], [E])),
                            c.useMemo(
                                () =>
                                    lN().uniqWith(
                                        [...(null != d ? [d] : []), ...i, ...l, ...n],
                                        (e, t) => e.id === t.id,
                                    ),
                                [d, i, l, n],
                            )),
                        v = (0, D.bG)([rO.A], () => (null != I ? rO.A.get(I) : null), [I]),
                        {
                            userPrice: x,
                            normalPrice: _,
                            discountedPrice: T,
                            discountPercent: b,
                        } = (0, aU.CD)({ sku: v, priceSetAssignmentPurchaseType: eU.lid.GIFT }),
                        N = (0, aW.D)({ surface: "gift_customization", applicationId: y?.id, skuId: v?.id }),
                        j = (0, ax.fq)(v),
                        R = (0, ax.xf)(v);
                    async function O(e, t) {}
                    function L(e) {
                        null != C && C(null == e ? void 0 : e);
                    }
                    function M() {
                        return (0, r.jsxs)("div", {
                            className: az.mT,
                            children: [
                                null != j &&
                                    (0, r.jsx)(aK.A, {
                                        containerClassName: az.T3,
                                        cardImage: j,
                                        cardBackgroundImage: R,
                                        altText: v?.name ?? "",
                                        shape: "square",
                                    }),
                                (0, r.jsxs)("div", {
                                    className: az._T,
                                    children: [
                                        (0, r.jsx)(aD.A, { sound: p, onSelect: L }),
                                        (0, r.jsx)(aw.A, {
                                            setEmojiConfetti: h,
                                            emojiConfetti: null == m ? void 0 : m,
                                        }),
                                    ],
                                }),
                            ],
                        });
                    }
                    function k() {
                        return (0, r.jsxs)("div", {
                            className: az.Tc,
                            children: [
                                null != d && (f === ew.vQ.USER_PROFILE_WISHLIST || f === ew.vQ.DM_CHANNEL_WISHLIST)
                                    ? (0, r.jsx)(lG.Z, { giftRecipient: d })
                                    : (0, r.jsx)(lO, { selectedSkuId: I, validateSelectedGift: O, recipients: P }),
                                (0, r.jsx)(lD.A, {
                                    onTextChange: (e) => u?.(e),
                                    pendingText: o,
                                    currentText: o,
                                    disableThemedBackground: !0,
                                    className: az.iX,
                                    innerClassName: az.pt,
                                }),
                                (function () {
                                    if (null == v) return null;
                                    let e = (0, r.jsx)(g.E, { variant: "body-md/semibold", children: x }),
                                        t =
                                            null != _
                                                ? (0, r.jsx)(aZ.k, {
                                                      normalPrice: _,
                                                      discountedPrice: T,
                                                      discountPercent: b,
                                                      hasNitroOffer: !1,
                                                      wrap: !0,
                                                      fallback: e,
                                                  })
                                                : e;
                                    return (0, r.jsxs)("div", {
                                        className: az.AN,
                                        children: [
                                            (0, r.jsx)(aM.z, { className: az.jr, children: H.intl.string(H.t.PpoJzt) }),
                                            (0, r.jsxs)("div", {
                                                className: az.Wx,
                                                children: [
                                                    (0, r.jsx)("div", {
                                                        className: az.Xb,
                                                        children:
                                                            null != v &&
                                                            null != j &&
                                                            (0, r.jsx)(aK.A, {
                                                                containerClassName: az.Iy,
                                                                cardImage: j,
                                                                cardBackgroundImage: R,
                                                                altText: v.name,
                                                                shape: "square",
                                                            }),
                                                    }),
                                                    (0, r.jsxs)("div", {
                                                        className: az.vz,
                                                        children: [
                                                            null != y && (0, r.jsx)(aY.Q, { application: y }),
                                                            (0, r.jsx)(g.E, {
                                                                variant: "body-sm/semibold",
                                                                children: v.name,
                                                            }),
                                                        ],
                                                    }),
                                                    t,
                                                ],
                                            }),
                                        ],
                                    });
                                })(),
                                null != v &&
                                    (0, aB.Ri)(v) &&
                                    (0, r.jsx)(e7.w, {
                                        type: "info",
                                        message: H.intl.string(H.t.lORYb6),
                                        role: "none",
                                    }),
                                null != N &&
                                    (0, r.jsx)(aj.O0, {
                                        Icon: N.Icon,
                                        text: N.text,
                                        endDatetime: N.endsAt,
                                        tooltip: N.tooltip,
                                    }),
                                null != v && (0, r.jsx)(a$, { handleClose: s, sku: v, application: y }),
                            ],
                        });
                    }
                    return {
                        renderStepBody: function () {
                            return (0, r.jsxs)("div", { className: az.Du, children: [M(), k()] });
                        },
                        getLeftColumnComponent: M,
                        getRightColumnComponent: k,
                        onStepChange: a,
                        onBackClick: s,
                        disabled: null == d || d.id === A?.id || o.length > 190,
                    };
                })({ handleStepChange: t, handleClose: n }),
                a = c.useMemo(() => ({ disabled: i }), [i]);
            return (0, r.jsx)(nB.M, {
                paymentModalStepProps: e,
                layout: s.X.CUSTOM_STEP_BODY,
                renderStepBody: l,
                primaryCTAButtonProps: a,
            });
        },
        [o.pn.REVIEW]: nx.p,
    },
    CUSTOM_CONFIRM_STEP_CONFIG: { renderStep: (e) => (0, r.jsx)(aO, { ...e }) },
    TENANT_PROVIDER_CONFIGS: {
        tenantProvidesCheckoutRoot: !0,
        CustomTenantProvider: (e) => {
            let { children: t, discoverySessionId: n, loadId: l, applicationId: i, isGift: a, skuId: s, ...o } = e;
            return (
                !(function (e) {
                    let { applicationId: t, skuId: n } = e,
                        l = (0, aA.h)(t);
                    c.useEffect(() => {
                        null == l || null == n || rO.A.isFetching(n) || null != rO.A.get(n) || (0, aP.Pp)(l.id, n);
                    }, [l, n]);
                })({ applicationId: i, skuId: s }),
                (0, r.jsx)(el.M, {
                    loadId: l,
                    discoverySessionId: n,
                    applicationId: i,
                    skuIDs: [s],
                    purchaseType: e0.VV.ONE_TIME,
                    isGift: a,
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
        tenantAnalyticsLocation: a.A.SLAYER_STOREFRONT_PAYMENT_MODAL,
    },
    CustomHeaderComponent: function (e) {
        let { step: t } = e,
            n = (0, aL.YW)(t)
                .with(o.pn.GIFT_CUSTOMIZATION, () => H.intl.string(H.t["JCFN/y"]))
                .with(o.pn.AWAITING_PURCHASE_TOKEN_AUTH, () => H.intl.string(H.t.lDbi6H))
                .with(o.pn.CONFIRM, () => "")
                .otherwise(() => null);
        return null == n ? null : (0, r.jsx)(nu.rQ, { title: n, titleTextVariant: "heading-lg/semibold" });
    },
};
var aJ = n(587895),
    aX = n(977445),
    a0 = n(52635),
    a2 = n(461200),
    a1 = n(525877),
    a3 = n(623373),
    a4 = n(949192),
    a7 = n(310829),
    a6 = n(715054),
    a8 = n(955945),
    a5 = n(145659);
function a9(e) {
    let { skuId: t, shouldCaptureExceptions: n } = e,
        { skuProductLine: l, skuApplicationId: i } = (function (e) {
            let { skuId: t, shouldCaptureExceptions: n } = e,
                l = (0, D.bG)([F.default], () => k.Ay.canUseShopDiscounts(F.default.getCurrentUser())),
                i = (0, D.bG)([rO.A], () => rO.A.get(t), [t]),
                r = (0, aU.JL)({ sku: i }),
                a = null != i ? i.productLine : null,
                s = i?.applicationId ?? (0, a7.P)(t),
                { product: o } = (0, lm.q)(t),
                u = (0, c.useMemo)(() => {
                    if (null != r) return { orbPriceAmount: r.amount };
                    if (null != o) {
                        let e = (0, a3.CW)({ product: o, hasShopDiscount: l });
                        return { orbPriceAmount: null !== e ? e.amount : null };
                    }
                    return null;
                }, [r, o, l]);
            return (
                n &&
                    u?.orbPriceAmount == null &&
                    (0, a4.hD)("Orb price not found for product", {
                        tags: { sku_id: t },
                        fingerprint: ["orb-price-not-found-for-product"],
                    }),
                { orbProductContext: u, isLoading: null == u, skuProductLine: a, skuApplicationId: s }
            );
        })({ skuId: t, shouldCaptureExceptions: n }),
        r = (0, S.t4)((e) => {
            let n = null != e.orderRecord ? e.orderRecord.getInvoicePreview() : null;
            return null != n ? n.getInvoicePreviewLineItemUnitPriceForSku(t) : null;
        }),
        a = c.useMemo(() => ({ orbPriceAmount: r }), [r]);
    return { isLoading: null == a, orbProductContext: a, skuProductLine: l, skuApplicationId: i };
}
function se() {
    let e = (0, ng.gN)(),
        { orbBalanceOnCheckout: t } = (0, S.t4)((e) => ({ orbBalanceOnCheckout: e.orbBalanceOnCheckout }));
    return { orbBalanceToDisplay: t ?? e };
}
n(322076);
var st = n(318254),
    sn = n(132198),
    sl = n(120992),
    si = n(984184),
    sr = n(319820),
    sa = n(188275),
    ss = n(831123);
function so(e) {
    let t,
        { sku: n, orbPriceAmount: l } = e,
        { product: i, isSocialLayerGameItem: a } = (0, sr.AO)({ sku: n }),
        s = (0, si.oO)(i);
    a ? (s = H.intl.string(Z.default.qwSlCO)) : (0, a3.Ab)(i) && (s = H.intl.string(H.t["0TmQRG"]));
    let o = (0, si.dL)(n);
    return (
        (t = (0, nq.EZ)(n.id)
            ? sn.m[n.id].render({ className: ss.$ })
            : sa.xO.has(n.id)
              ? (0, r.jsx)("img", {
                    src: "https://cdn.discordapp.com/assets/content/07fc7c8c8a40a12e6c6ebe438da46b8fc7fadf4b26011e7caf83c3613fe13143.png",
                    alt: "",
                    className: ss.$,
                })
              : (0, r.jsx)(tH.WH, { sku: n, product: i })),
        (0, r.jsx)(tH.f7, {
            label: o,
            description: s,
            graphic: t,
            price: null != l ? `${l}` : "",
            PriceIcon: st.OrbsIcon,
        })
    );
}
function su(e) {
    let { skuId: t } = e,
        { orbProductContext: n } = a9({ skuId: t }),
        l = null != n ? n.orbPriceAmount : null;
    (0, sl.c)({ applicationId: (0, a7.P)(t), skuIDs: [t] });
    let i = (0, nJ.bG)([rO.A], () => rO.A.get(t), [t]);
    return null == i
        ? (0, r.jsx)(tu.y, { type: tu.y.Type.PULSING_ELLIPSIS })
        : (0, r.jsx)(so, { sku: i, orbPriceAmount: l });
}
function sc() {
    let { orbBalanceToDisplay: e } = se();
    return (0, r.jsx)(G.vW, { label: H.intl.string(H.t.y0WGqP), value: null != e ? `${e}` : "", Icon: st.OrbsIcon });
}
function sd() {
    return H.intl.string(H.t.wmcDyu);
}
function sm(e) {
    let { skuId: t } = e,
        { immediateDelivery: n } = (0, b.U)(),
        { skuProductLine: l } = a9({ skuId: t }),
        i = sd(),
        a = (0, c.useMemo)(() => ({ type: G.I0.OrbsRedemption, purchaseButtonText: i }), [i]);
    return l === eU.EZt.SOCIAL_LAYER_GAME_ITEM
        ? (0, r.jsx)(a0.EB, { skuId: t, purchaseButtonText: i, checkoutLegalType: G.I0.OrbsGameShop })
        : (0, r.jsx)(G._P, { variant: a, paymentSourceType: null, immediateDelivery: n });
}
function sp(e) {
    let { skuId: t } = e,
        { upperInlineNoticeProps: n } = (function (e) {
            let { skuId: t } = e,
                { skuApplicationId: n } = a9({ skuId: t }),
                {
                    orderSigningError: l,
                    firstConstraintReasonCode: i,
                    blockingOrderConstraintReasonCode: r,
                } = (0, S.t4)((e) => ({
                    orderSigningError: e.orderSigningError,
                    firstConstraintReasonCode:
                        null != e.orderRecord ? e.orderRecord.firstUnsatisfiedConstraintReasonCode() : null,
                    blockingOrderConstraintReasonCode: e.getBlockingOrderConstraintReasonCode(),
                })),
                a = (0, c.useMemo)(() => (0, a8.$9)(l, i), [l, i]),
                s = (0, a2.A)(r, H.intl.string(H.t.fqJZ11)),
                o = a ?? s,
                u = (0, aX.uS)(n) ? H.intl.string(H.t.OvMyMd) : null;
            return {
                upperInlineNoticeProps: (0, c.useMemo)(() => {
                    if (null != u || null != o) {
                        let e = [];
                        return (
                            null != u &&
                                e.push({ type: "warning", message: u, role: "none", key: "test-mode-warning-notice" }),
                            null != o &&
                                e.push({
                                    type: "critical",
                                    message: o,
                                    role: "alert",
                                    key: "orb-checkout-error-notice",
                                }),
                            e
                        );
                    }
                    return null;
                }, [u, o]),
            };
        })({ skuId: t });
    return (0, r.jsx)(x.zJ, { upperInlineNoticeProps: n });
}
function sh(e) {
    let { skuId: t } = e,
        { skuApplicationId: n, skuProductLine: l } = a9({ skuId: t }),
        i = (0, D.bG)([aJ.A], () => (l === eU.EZt.SOCIAL_LAYER_GAME_ITEM ? aJ.A.getApplication(n) : null), [n, l]),
        a = (0, a1.o)({ application: i, productLine: l });
    return (0, r.jsx)(x.Wl, { footerInlineNoticeProps: a });
}
function sC(e) {
    let { skuId: t, handleStepChange: n, analyticsSourceLocation: l } = e,
        { primaryButtonProps: i } = (function (e) {
            let { handleStepChange: t, skuId: n, analyticsSourceLocation: l } = e,
                { skuApplicationId: i } = a9({ skuId: n }),
                a = (0, S.t4)((e) => {
                    let t = null != e.orderRecord ? e.orderRecord.getInvoicePreview() : null;
                    return null != t ? t.total : null;
                }),
                { orbBalanceToDisplay: s } = se(),
                { onClickCheckout: u, isRedeeming: d } = (function (e) {
                    let { handleStepChange: t, analyticsSourceLocation: n, skuId: l } = e,
                        { orbProductContext: i, skuApplicationId: r, skuProductLine: a } = a9({ skuId: l }),
                        { analyticsLocations: s } = (0, td.Ay)(),
                        {
                            setPurchaseState: u,
                            getOrbBalanceOnCheckout: d,
                            setOrbBalanceOnCheckout: m,
                            order: p,
                            setOrder: h,
                            loadId: C,
                            orderSigningError: f,
                            setOrderSigningError: E,
                            setIsOrderSigning: g,
                        } = (0, S.t4)((e) => ({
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
                            onRedeemVirtualCurrency: I,
                            isRedeeming: y,
                            orbRedemptionError: A,
                        } = (function (e) {
                            let {
                                    skuId: t,
                                    loadId: n,
                                    useOrdersAPI: l,
                                    onCheckoutSuccess: i,
                                    onSignFailure: r,
                                    order: a,
                                    onSetIsSubmitting: s,
                                } = e,
                                {
                                    redeemVirtualCurrency: o,
                                    isSubmitting: u,
                                    error: d,
                                } = (0, a6.Q)({
                                    skuId: t,
                                    loadId: n,
                                    useOrdersAPI: l,
                                    order: a,
                                    onSignFailure: r,
                                    onSetIsSubmitting: s,
                                });
                            return {
                                onRedeemVirtualCurrency: (0, c.useCallback)(
                                    (e) => {
                                        o(t, n, (n) => {
                                            (i?.({ entitlements: n, skuId: t }), e(n));
                                        });
                                    },
                                    [t, n, o, i],
                                ),
                                isRedeeming: u,
                                orbRedemptionError: d,
                            };
                        })({ skuId: l, loadId: C, useOrdersAPI: !0, order: p, onSignFailure: h, onSetIsSubmitting: g });
                    (0, c.useEffect)(() => {
                        E(A ?? null);
                    }, [A, E]);
                    let P = (0, ng.gN)(),
                        { emitOrbCheckoutPaymentFlowEvent: v } = (function (e) {
                            let {
                                    skuId: t,
                                    skuApplicationId: n,
                                    skuProductLine: l,
                                    orbProductContext: i,
                                    analyticsLocations: r,
                                    analyticsSourceLocation: a,
                                } = e,
                                { activitySessionId: s } = (0, n0.V)(),
                                { hasPaymentSources: u } = (0, _.j)(),
                                {
                                    loadId: d,
                                    startTime: m,
                                    discoverySessionId: p,
                                } = (0, S.t4)((e) => e.contextMetadata),
                                h = (0, ng.gN)(),
                                C = (0, c.useMemo)(
                                    () => ({
                                        load_id: d,
                                        discovery_session_id: p,
                                        application_id: n,
                                        sku_product_line: l,
                                        location: r,
                                        location_stack: r,
                                        sku_id: t,
                                        activity_session_id: s,
                                        payment_gateway: e0.ps.VIRTUAL_CURRENCY,
                                        ...(null != i && {
                                            price: i.orbPriceAmount ?? void 0,
                                            regular_price: i.orbPriceAmount ?? void 0,
                                        }),
                                        currency: eU.Yri.DISCORD_ORB,
                                        virtual_currency_balance: h,
                                        ...(null != a && { source: a }),
                                        ...{
                                            payment_type: eU.frM[eU.VVm.ONE_TIME],
                                            is_gift: !1,
                                            eligible_for_trial: !1,
                                            payment_modal_version: "v2",
                                            checkout_design: a5.r.UNIFIED,
                                            checkout_flow: en.C.ORB_CHECKOUT,
                                        },
                                    }),
                                    [d, p, s, t, n, l, r, a, i, h],
                                );
                            return {
                                emitOrbCheckoutPaymentFlowEvent: (0, c.useCallback)(
                                    (e, t) => {
                                        let n = Date.now() - m;
                                        e === eU.HAw.PAYMENT_FLOW_STARTED
                                            ? ex.default.track(eU.HAw.PAYMENT_FLOW_STARTED, {
                                                  ...C,
                                                  has_saved_payment_source: u,
                                                  payment_gateway: e0.ps.VIRTUAL_CURRENCY,
                                                  continue_session_initial_step: null,
                                              })
                                            : e === eU.HAw.PAYMENT_FLOW_LOADED
                                              ? ex.default.track(eU.HAw.PAYMENT_FLOW_LOADED, {
                                                    ...C,
                                                    has_saved_payment_source: u,
                                                    initial_step: o.pn.REVIEW,
                                                    duration_ms: n,
                                                })
                                              : e === eU.HAw.PAYMENT_FLOW_CANCELED
                                                ? ex.default.track(eU.HAw.PAYMENT_FLOW_CANCELED, {
                                                      ...C,
                                                      duration_ms: n,
                                                  })
                                                : e === eU.HAw.PAYMENT_FLOW_COMPLETED
                                                  ? ex.default.track(eU.HAw.PAYMENT_FLOW_COMPLETED, {
                                                        ...C,
                                                        duration_ms: n,
                                                    })
                                                  : e === eU.HAw.PAYMENT_FLOW_SUCCEEDED
                                                    ? ex.default.track(eU.HAw.PAYMENT_FLOW_SUCCEEDED, {
                                                          ...C,
                                                          duration_ms: n,
                                                      })
                                                    : ex.default.track(eU.HAw.PAYMENT_FLOW_FAILED, {
                                                          ...C,
                                                          duration_ms: n,
                                                          ...(null != t
                                                              ? { payment_error_code: t.code, error_message: t.message }
                                                              : {}),
                                                      });
                                    },
                                    [m, C, u],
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
                        (0, c.useEffect)(() => {
                            let e = d();
                            null != f && null != e && (v(eU.HAw.PAYMENT_FLOW_FAILED, f), m(null));
                        }, [f, v, d, m]),
                        {
                            onClickCheckout: (0, c.useCallback)(() => {
                                (m(P),
                                    v(eU.HAw.PAYMENT_FLOW_COMPLETED),
                                    I((e) => {
                                        (u(ed.h.COMPLETED), t(o.pn.CONFIRM, { fulfillment: { entitlements: e } }));
                                    }));
                            }, [I, u, P, v, t, m]),
                            isRedeeming: y,
                        }
                    );
                })({ skuId: n, handleStepChange: t, analyticsSourceLocation: l }),
                {
                    disabled: m,
                    tooltipText: p,
                    text: h,
                } = (function (e) {
                    let {
                            orbBalance: t,
                            orbPriceAmount: n,
                            isInTestMode: l = !1,
                            blockingOrderConstraintReasonCode: i,
                        } = e,
                        { disabled: r, tooltipText: a } = (0, c.useMemo)(
                            () =>
                                null == n
                                    ? { disabled: !0, tooltipText: H.intl.string(H.t["c/rcUu"]) }
                                    : !l && (null == t || n > t)
                                      ? { disabled: !0, tooltipText: H.intl.string(H.t.keFvXM) }
                                      : null != i
                                        ? { disabled: !0, tooltipText: (0, a8.O5)(i) }
                                        : { disabled: !1, tooltipText: null },
                            [n, t, l, i],
                        );
                    return { disabled: r, tooltipText: a, text: sd() };
                })({
                    orbBalance: s,
                    orbPriceAmount: a,
                    isInTestMode: (0, aX.uS)(i),
                    blockingOrderConstraintReasonCode: (0, S.t4)((e) => e.getBlockingOrderConstraintReasonCode()),
                });
            return {
                primaryButtonProps: (0, c.useMemo)(
                    () => ({ onClick: u, loading: d, text: h, disabled: m, tooltipText: p }),
                    [u, d, h, m, p],
                ),
                legalContent: (0, r.jsx)(sm, { skuId: n }),
                invoiceSummaryContent: null,
                invoiceTotalDueLabel: null,
                invoiceTotalDueValue: null,
            };
        })({ handleStepChange: n, skuId: t, analyticsSourceLocation: l });
    return (0, r.jsx)(eo.lo, { primaryButtonProps: i });
}
let sf = (0, c.createContext)({ skuId: "" });
function sE() {
    return (0, c.useContext)(sf);
}
let sS = { payment_gateway: e0.kM.VIRTUAL_CURRENCY, currency: eU.Yri.DISCORD_ORB },
    sg = {
        CHECKOUT_FLOW: s.C.ORB_CHECKOUT,
        CHECKOUT_STEPS: {
            [o.pn.REVIEW]: (e) => {
                let { skuId: t } = sE(),
                    { handleStepChange: n, analyticsSourceLocation: l } = e,
                    i = (function (e) {
                        let { skuId: t } = e,
                            { isLoading: n } = a9({ skuId: t, shouldCaptureExceptions: !0 });
                        return {
                            isStepLoading: n,
                            upperInlineNoticeContent: (0, r.jsx)(sp, { skuId: t }),
                            purchaseItemContent: (0, r.jsx)(su, { skuId: t }),
                            paymentMethodContent: (0, r.jsx)(sc, {}),
                            footerInlineNoticeContent: (0, r.jsx)(sh, { skuId: t }),
                            legalContent: (0, r.jsx)(sm, { skuId: t }),
                            invoiceSummaryContent: null,
                            invoiceTotalDueLabel: null,
                            invoiceTotalDueValue: null,
                        };
                    })({ skuId: t });
                return (0, r.jsxs)(r.Fragment, {
                    children: [
                        (0, r.jsx)(eH.dZ, { children: (0, r.jsx)(x.T_, { ...i }) }),
                        (0, r.jsx)(eH.UX, {
                            children: (0, r.jsx)(sC, { skuId: t, handleStepChange: n, analyticsSourceLocation: l }),
                        }),
                    ],
                });
            },
        },
        TENANT_PROVIDER_CONFIGS: {
            tenantProvidesCheckoutRoot: !1,
            CustomTenantProvider: (e) => {
                let { skuId: t, children: n } = e,
                    l = (0, c.useMemo)(() => ({ skuId: t }), [t]);
                return (0, r.jsx)(sf.Provider, { value: l, children: n });
            },
            TenantPaymentModalRenderer: (e) => {
                let { originalPaymentModalProps: t, renderPaymentModal: n } = e,
                    { skuId: l } = sE(),
                    { orbProductContext: i, skuProductLine: r } = a9({ skuId: l }),
                    a = (function (e) {
                        let { orbProductContext: t, skuProductLine: n, overrideAnalyticParams: l } = e;
                        return {
                            analyticsDataOverride: (0, c.useMemo)(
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
                    })({ orbProductContext: i, skuProductLine: r, overrideAnalyticParams: sS });
                return n({ ...t, ...a });
            },
            overrideAnalyticParams: sS,
        },
    },
    sI = {
        [s.C.ORB_CHECKOUT]: {
            flowType: s.C.ORB_CHECKOUT,
            implemented: !0,
            purchaseType: eU.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: sg,
        },
        [s.C.COLLECTIBLES_CHECKOUT]: {
            flowType: s.C.COLLECTIBLES_CHECKOUT,
            implemented: !0,
            purchaseType: eU.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: lK,
        },
        [s.C.SLAYER_STOREFRONT_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.SLAYER_STOREFRONT_CHECKOUT,
            purchaseType: eU.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: aQ,
        },
        [s.C.PREMIUM_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.PREMIUM_CHECKOUT,
            purchaseType: eU.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: rI,
        },
        [s.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.INBOUND_PREMIUM_PROMOTION_CHECKOUT,
            purchaseType: eU.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: ay,
        },
        [s.C.PREMIUM_APPS_OTP_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.PREMIUM_APPS_OTP_CHECKOUT,
            purchaseType: eU.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: rw,
        },
        [s.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.PREMIUM_APPS_SUBSCRIPTION_CHECKOUT,
            purchaseType: eU.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: r2,
        },
        [s.C.GUILD_PRODUCT_CHECKOUT]: {
            implemented: !0,
            purchaseType: eU.VVm.ONE_TIME,
            TENANT_CHECKOUT_FLOW_CONFIG: nF,
            flowType: s.C.GUILD_PRODUCT_CHECKOUT,
        },
        [s.C.GUILD_ROLE_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.GUILD_ROLE_CHECKOUT,
            TENANT_CHECKOUT_FLOW_CONFIG: io,
            purchaseType: eU.VVm.SUBSCRIPTION,
        },
        [s.C.GUILD_BOOST_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.GUILD_BOOST_CHECKOUT,
            purchaseType: eU.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: nv,
        },
        [s.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT]: {
            implemented: !0,
            flowType: s.C.GAME_SERVER_SUBSCRIPTION_CHECKOUT,
            purchaseType: eU.VVm.SUBSCRIPTION,
            TENANT_CHECKOUT_FLOW_CONFIG: X,
        },
        [s.C.PAST_DUE_MAGIC_LINK_CHECKOUT]: { implemented: !1, flowType: s.C.PAST_DUE_MAGIC_LINK_CHECKOUT },
    };
