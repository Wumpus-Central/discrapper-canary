n.d(t, { U: () => ei });
var l = n(477900),
    i = n(582128),
    r = n(284009),
    a = n.n(r),
    s = n(391048),
    o = n(830382),
    u = n(688810),
    c = n(669815),
    d = n(11939),
    m = n(158317),
    p = n(125114),
    h = n(313125),
    f = n(418200),
    C = n(158032),
    g = n(389605),
    E = n(927578),
    S = n(652215),
    I = n(682901),
    y = n(166532),
    A = n(566980),
    v = n(216641),
    P = n(810498),
    x = n(436102),
    _ = n(635377),
    T = n.n(_),
    b = n(517846),
    N = n(46653),
    j = n(669700);
let R = new (T())({ max: 1e3 });
var O = n(672619),
    M = n(129230),
    L = n(949192),
    k = n(45938),
    w = n(107351),
    D = n(708791),
    U = n(120700),
    G = n(991690),
    F = n(855986),
    B = n(10716),
    H = n(878014),
    W = n(202475),
    V = n(31823),
    Y = n(682689),
    K = n(558620),
    Z = n(427675),
    q = n(169797),
    z = n(136857),
    $ = n(26279),
    Q = n(549652),
    J = n(146587);
function X() {
    let e = null,
        t = new Set();
    function n() {
        null != e && ((e.isActive = !1), (e = null));
    }
    async function l(e, n) {
        t.has(e.id) || (t.add(e.id), await n(e));
    }
    return {
        signAndFulfill: async function (t) {
            let i = { isActive: !0 };
            function r() {
                return i.isActive;
            }
            let a = { watching: null },
                s = await t.signOrder((e) => {
                    (n(), (a.watching = t.watch(e, r)));
                });
            if ("failed" === s.type) {
                null != a.watching &&
                    ((e = i),
                    (async function (e, t, i) {
                        let { fulfill: r, clearError: a } = i,
                            s = await e;
                        t.isActive && null != s && s.status === $.Re.SIGNED && (n(), a(), await l(s, r));
                    })(a.watching, i, t));
                return;
            }
            n();
            let o =
                "signed" === s.type
                    ? s.order
                    : await (async function (e, t, n) {
                          let l = await t;
                          if (null != l && l.status === $.Re.SIGNED) return l;
                          let i = (0, p.A9)(e);
                          return (
                              (null != l || i) && n(new z.Ay(J.intl.string(i ? Q.default.dw0taq : J.t.khEaRI))), null
                          );
                      })(s.order, a.watching ?? t.watch(s.order, r), t.onError);
            null != o && (await l(o, t.fulfill));
        },
        stop: n,
    };
}
var ee = n(705822);
function et(e, t) {
    let { order: n } = e;
    return null == n || n.id !== t.id || n.revision <= t.revision || n.status === $.Re.SIGNING_IN_PROGRESS ? null : n;
}
let en = [1e3, 2e3, 4e3, 8e3, 1e4];
function el(e) {
    let {
        renderFooter: t,
        tenantProvidedReviewButtonProps: n,
        onReviewButtonClick: l,
        onPaymentSourceAdd: r,
        disableSubmit: a,
        isSubmitting: s,
        needsPaymentSource: o,
    } = e;
    return t(
        (function (e) {
            let {
                    onReviewButtonClick: t,
                    needsPaymentSource: n,
                    isSubmitting: l,
                    disableSubmit: r,
                    onPaymentSourceAdd: a,
                    tenantProvidedReviewButtonProps: s,
                } = e,
                { hasPaymentSources: o } = (0, W.j)(),
                { setCheckoutReviewButtonLabel: u } = (0, Y.t4)((e) => ({
                    setCheckoutReviewButtonLabel: e.setCheckoutReviewButtonLabel,
                })),
                { application: c } = (0, V.V)(),
                d = (0, F.bG)([B.A], () => B.A.getFetchState()),
                m = (0, H.W)(c, G.U.MAIN) && d === B.$.LOADING,
                p = l ?? !1,
                h = r ?? !1,
                f = (0, Y.t4)((e) =>
                    e.getCheckoutReviewButtonProps({
                        tenantProvidedReviewButtonProps: s,
                        isReviewButtonDisabled: h,
                        isReviewButtonLoading: p,
                        needsPaymentSource: n,
                        hasPaymentSources: o,
                        isApplicationDevShelfLoading: m,
                        handlePaymentSourceAdd: a,
                        onReviewButtonClick: t,
                    }),
                );
            return (
                i.useEffect(() => {
                    u(f.text);
                }, [f.text, u]),
                f
            );
        })({
            onReviewButtonClick: l,
            isSubmitting: s,
            disableSubmit: a,
            onPaymentSourceAdd: r,
            tenantProvidedReviewButtonProps: n,
            needsPaymentSource: o,
        }),
    );
}
function ei(e) {
    let {
            onBack: t,
            baseAnalyticsData: n,
            trialId: r,
            planGroup: _ = [],
            analyticsLocation: T,
            metadata: G,
            backButtonEligible: F,
            disableSubmit: B,
            onPaymentSourceAdd: H,
            handleStepChange: V,
            postPurchaseStep: z = y.pn.CONFIRM,
            tenantProvidedReviewButtonProps: $,
        } = e,
        {
            activeSubscription: Q,
            selectedSkuId: J,
            invoicePreview: ei,
            renewalInvoicePreview: er,
            giftSubscriptionPlanId: ea,
            setHasAcceptedTerms: es,
            setPurchaseState: eo,
            contextMetadata: eu,
            paymentSourceId: ec,
            setPurchaseError: ed,
            priceOptions: em,
            purchaseType: ep,
            quantity: eh,
            setEntitlementsGranted: ef,
            setAppliedUserDiscounts: eC,
            setUpdatedSubscription: eg,
            isExpressCheckoutEnabledForFooter: eE,
            setExpressCheckoutStatus: eS,
            order: eI,
            expectedRevision: ey,
            fetchAndStoreOrder: eA,
            isOrderAwaitingSettlement: ev,
            setIsOrderSigning: eP,
            applyWalletBalance: ex,
            handleBillingErrorForPurchaseTokenAuth: e_,
            openInvoiceId: eT,
        } = (0, Y.t4)((e) => ({
            openInvoiceId: e.getSharedCheckoutParams().openInvoiceId,
            selectedSkuId: e.selectedSkuId,
            invoicePreview: e.checkoutInvoicePreview,
            renewalInvoicePreview: e.renewalInvoicePreview,
            giftSubscriptionPlanId: e.getGiftSubscriptionPlanId(),
            setHasAcceptedTerms: e.setHasAcceptedTerms,
            setPurchaseState: e.setPurchaseState,
            setPurchaseError: e.setPurchaseError,
            contextMetadata: e.contextMetadata,
            paymentSourceId: e.paymentSourceId,
            priceOptions: e.checkoutPriceOptions,
            purchaseType: e.purchaseType,
            quantity: e.quantity,
            setEntitlementsGranted: e.setEntitlementsGranted,
            setAppliedUserDiscounts: e.setAppliedUserDiscounts,
            setUpdatedSubscription: e.setUpdatedSubscription,
            activeSubscription: e.activeSubscription,
            isExpressCheckoutEnabledForFooter: e.getExpressCheckoutVisibilityState().isExpressCheckoutEnabledForFooter,
            setExpressCheckoutStatus: e.setExpressCheckoutStatus,
            order: e.order,
            expectedRevision: e.order?.revision,
            fetchAndStoreOrder: e.fetchAndStoreOrder,
            isOrderAwaitingSettlement: e.getIsOrderAwaitingSettlement(),
            setIsOrderSigning: e.setIsOrderSigning,
            applyWalletBalance: e.applyWalletBalance,
            handleBillingErrorForPurchaseTokenAuth: e.handleBillingErrorForPurchaseTokenAuth,
        })),
        eb = (0, Y.t4)((e) => e.getTenantParams(U.C.PREMIUM_CHECKOUT)),
        eN = null != eb ? eb.referralCode : void 0,
        ej = eu.startTime,
        eR = (0, Y.Q9)(),
        { paymentSources: eO } = (0, W.j)(),
        eM = (0, K.A)(),
        eL = (0, Z.gU)(),
        {
            isGift: ek,
            selectedGiftStyle: ew,
            customGiftMessage: eD,
            emojiConfetti: eU,
            soundEffect: eG,
            giftRecipient: eF,
            selectedGiftingPromotionRewards: eB,
        } = (0, f.Pv)(),
        eH = (0, P.Mq)(eM),
        eW = (0, k.lo)(eF),
        eV = {};
    ((eV.gift_style = ew),
        (eV.reward_sku_ids = eH ? eB : []),
        eW === k.tB.CUSTOM_MESSAGE_EMOJI_SOUNDBOARD &&
            (a()(null != eF, "Gift recipient must be set at purchase review step for these gift options."),
            (eV.recipient_id = eF.id),
            (eV.custom_message = eD),
            (eV.emoji_id = eU?.id),
            (eV.emoji_name = eU?.id == null ? eU?.surrogates : void 0),
            (eV.sound_id = eG?.soundId)));
    let eY = eM?.id,
        { analyticsLocations: eK } = (0, u.Ay)(),
        eZ = (0, v.W)(eO, ec),
        { giftCardBalance: eq, giftCardCurrency: ez } = (0, d.h)(),
        { balance: e$ } = (0, O.W0)(),
        [eQ, eJ] = i.useState(!1),
        [eX, e0] = i.useState(!1),
        e2 = i.useRef(!0),
        e1 = i.useRef(!1),
        [e3] = i.useState(X);
    i.useEffect(
        () => () => {
            ((e2.current = !1), e3.stop());
        },
        [e3],
    );
    let { hasEntitlements: e4 } = (0, x.X)(eY, ek),
        e7 = null;
    ep === S.VVm.ONE_TIME &&
        (a()(null != J, "SKU must be selected for one-time purchases"),
        (e7 = eL[J] ?? null),
        a()(null != e7, "SKU must exist and be fetched."));
    let e6 = i.useCallback(() => {
            (eo(A.h.PURCHASING),
                es(!0),
                eJ(!0),
                (0, s.ET)(),
                ed(null),
                M.default.track(S.HAw.PAYMENT_FLOW_COMPLETED, {
                    ...n,
                    subtotal: ei?.subtotal,
                    tax: ei?.tax,
                    expected_amount: ei?.total,
                    expected_currency: ei?.currency,
                    duration_ms: Date.now() - ej,
                    gift_card_balance: eq,
                    gift_card_currency: ez,
                    is_split_with_gift_card: ei?.isSplitWithGiftCard,
                    virtual_currency_balance: e$,
                }));
        }, [eo, es, ed, n, ej, ei, eq, ez, e$]),
        e8 = i.useCallback(
            (e) => {
                (eo(A.h.FAIL),
                    ed(e),
                    M.default.track(S.HAw.PAYMENT_FLOW_FAILED, {
                        ...n,
                        payment_error_code: e?.code,
                        payment_source_id: eZ?.id,
                        payment_source_type: eZ?.type,
                        duration_ms: Date.now() - ej,
                        gift_card_balance: eq,
                        gift_card_currency: ez,
                        is_split_with_gift_card: ei?.isSplitWithGiftCard,
                        virtual_currency_balance: e$,
                    }));
            },
            [eo, ed, n, ej, eZ, eq, ez, ei, e$],
        ),
        e5 = i.useCallback(() => ed(null), [ed]),
        e9 = i.useCallback(
            async (e) => {
                null != eI && e.revision > eI.revision && (await eA(e.id));
            },
            [eI, eA],
        ),
        { signOrder: te, reportError: tt } = (0, h.f)({
            order: eI,
            errorSource: "checkout_sign_order",
            onSignFailure: e9,
            onError: (e) => {
                (e8(e), e_(e));
            },
        }),
        tn = i.useCallback(
            (e) =>
                e.customerActionCancelled
                    ? ((0, c.fE)(), eo(A.h.WAITING), { shouldReturnEarly: !0 })
                    : e.redirectConfirmation || e.pendingCustomerAction
                      ? (e0(null != e.redirectURL), { shouldReturnEarly: !0 })
                      : (eo(A.h.COMPLETED), { shouldReturnEarly: !1 }),
            [eo],
        ),
        tl = i.useCallback(() => {
            eX || eJ(!1);
        }, [eX]),
        ti = i.useCallback(
            (e, t, n) => {
                let l = e ?? null;
                (eg(l),
                    null != t && ef(t),
                    null != n && eC(n),
                    V(z, { fulfillment: { subscription: l, entitlements: t } }));
            },
            [V, z, eg, ef, eC],
        );
    function tr(e, t) {
        return (async function (e, t, n, l) {
            let i;
            e.getState().storeServerOrder(t);
            let r = (async function (e, t, n) {
                    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
                    for (let i = 0; ; i++) {
                        let r = en[Math.min(i, en.length - 1)];
                        if (
                            (await new Promise((e) =>
                                setTimeout(e, null != l ? Math.max(Math.min(r, l - Date.now()), 0) : r),
                            ),
                            !n() || null != et(e.getState(), t) || (null != l && Date.now() >= l))
                        )
                            return;
                        await e.getState().fetchAndStoreOrder(t.id);
                    }
                })(e, t, l, n),
                a = await (null != (i = et(e.getState(), t))
                    ? Promise.resolve(i)
                    : new Promise((n) => {
                          let l = !1,
                              i = (e) => {
                                  l || ((l = !0), a(), n(e));
                              },
                              a = e.subscribe(() => {
                                  let n = et(e.getState(), t);
                                  null != n && i(n);
                              });
                          !(async function (e, t) {
                              try {
                                  await e;
                              } finally {
                                  t();
                              }
                          })(r, () => i(et(e.getState(), t)));
                      }));
            return null == a && l()
                ? (async function (e, t) {
                      return (await e.getState().fetchAndStoreOrder(t.id), et(e.getState(), t));
                  })(e, t)
                : a;
        })(eR, e, (0, p.FU)(e), () => e2.current && t());
    }
    async function ta(e) {
        try {
            var t;
            let n = await (0, m.Vw)(e.id);
            if (
                (n.length > 0 &&
                    null != J &&
                    (0, o.mF)({ skuId: J, entitlements: n, libraryApplications: [], loadId: eu.loadId }),
                !e2.current)
            )
                return;
            if (0 === n.length) throw new m.j2();
            (eo(A.h.COMPLETED),
                (t = `order:${e.id}`),
                !N.default.isAuthenticated() || R.has(t) || (R.set(t, !0), (0, j.hs)(b.w.CHECKOUT_SUCCEEDED)),
                ti(null, n));
        } catch (t) {
            tt(t, { orderId: e.id, loadId: eu.loadId });
        }
    }
    async function ts(e) {
        if (null != eI) {
            if (e1.current || (0, p.z1)(eR.getState().order)) return;
            e1.current = !0;
            try {
                if (
                    (await (async function (e) {
                        var t;
                        let n;
                        await ((n = (t = (e) => !e.getIsOrderLocked() || null)(e.getState())),
                        null != n
                            ? Promise.resolve(n)
                            : new Promise((n) => {
                                  let l = e.subscribe(() => {
                                      let i = t(e.getState());
                                      null != i && (l(), n(i));
                                  });
                              }));
                    })(eR),
                    !e2.current)
                )
                    return;
                await (async function () {
                    (e6(), eP(!0));
                    try {
                        await (async function () {
                            let e = await (0, L.ob)(
                                (function () {
                                    let { order: e } = eR.getState(),
                                        t = null != e ? e.billing_facet : null;
                                    return (0, v.W)(eO, null != t ? t.payment_source_id : null);
                                })(),
                            ).catch(() => null);
                            await e3.signAndFulfill({
                                signOrder: (t) =>
                                    te({
                                        expectedRevision: ey,
                                        loadId: eu.loadId,
                                        purchaseToken: (0, w.r)(),
                                        gatewayCheckoutContext: e,
                                        onSigningDeferred: t,
                                    }),
                                watch: tr,
                                fulfill: ta,
                                onError: e8,
                                clearError: e5,
                            });
                        })();
                    } finally {
                        (eP(!1), tl());
                    }
                })();
            } finally {
                e1.current = !1;
            }
            return;
        }
        let t = e ?? eZ;
        await (async function (e) {
            let {
                onPurchaseAttempt: t,
                onPurchaseError: n,
                onPurchaseComplete: l,
                onPurchaseFinalize: i,
                hasRedirectURL: r,
                isGift: s,
                analyticsLocation: u,
                analyticsLocations: d,
                subscriptionPlan: m,
                planGroup: p,
                trialId: h,
                priceOptions: f,
                paymentSource: y,
                openInvoiceId: A,
                premiumSubscription: v,
                onNext: P,
                metadata: x,
                sku: _,
                purchaseType: T,
                referralCode: b,
                loadId: N,
                giftInfoOptions: j,
                invoicePreview: R,
                renewalInvoicePreview: O,
                giftSubscriptionPlanId: M,
                quantity: L,
                applyWalletBalance: k,
            } = e;
            try {
                let e, n, i, w;
                if ((t(), r)) return;
                let D = !0 === k ? R?.paymentLegs : null;
                if (T === S.VVm.ONE_TIME)
                    (a()(null != _, "SKU must exist and be fetched."),
                        a()(null != R, "invoicePreview must exist."),
                        (e = await (0, o.XU)(_.applicationId, _.id, {
                            expectedAmount: R.total,
                            expectedCurrency: R.currency,
                            isGift: s,
                            paymentSource: y,
                            loadId: N,
                            giftInfoOptions: j,
                            quantity: L,
                            applyWalletBalance: k,
                            expectedPaymentLegs: D,
                        })));
                else {
                    let t;
                    (a()(null != m, "Missing subscriptionPlan"), a()(null != R, "Missing invoicePreview"));
                    let n = { amount: R.total, currency: R.currency };
                    if (null != M)
                        (a()(null != O, "Missing renewalInvoicePreview"),
                            (t = { amount: O.subtotal, currency: O.currency }));
                    else {
                        let e = (0, E.l6)(f, R.checkoutContext?.available_plans);
                        if (((t = (0, E.$Q)((0, E.y8)(m.id, !1, !1, e))), null != v)) {
                            let e = f.currency ?? R.currency,
                                n = (0, E.Pg)(v, m.id, 1, new Set(p));
                            ((n = (0, E.qn)(n)), (t = (0, E.UC)(n, e.toLowerCase(), f.paymentSourceId)));
                        }
                    }
                    if (null != M)
                        e = await (0, C.B1)({
                            planId: M,
                            currency: f.currency ?? R.currency,
                            paymentSource: y,
                            loadId: N,
                            giftInfoOptions: j,
                            expectedInvoicePrice: n,
                            expectedRenewalPrice: t,
                        });
                    else if (s) {
                        let t = R.total,
                            n = R.currency;
                        e = await (0, o.XU)(I.tv, m.skuId, {
                            expectedAmount: t,
                            expectedCurrency: n,
                            paymentSource: y,
                            subscriptionPlanId: m.id,
                            isGift: !0,
                            loadId: N,
                            giftInfoOptions: j,
                            quantity: L,
                            applyWalletBalance: k,
                            expectedPaymentLegs: D,
                        });
                    } else if (null != y && null != v && v.status === S.Dmq.PAST_DUE && null != A) {
                        let l = f.currency ?? R.currency;
                        e = S.AD1.has(y.type)
                            ? await (0, c.LD)(v, A, y, l, N)
                            : await (0, c.nV)(v, { paymentSource: y, currency: l }, n, t, d, u, N);
                    } else if (null != v) {
                        let l = (0, E.Pg)(v, m.id, 1, new Set(p)),
                            i = { paymentSource: y, currency: f.currency ?? R.currency };
                        (v.status === S.Dmq.PAUSED && (i.status = S.Dmq.ACTIVE),
                            v.isPausedAllowsResumeButNotUpdates || (i.items = l),
                            (e = await (0, c.nV)(v, i, n, t, d, u, N)));
                    } else
                        e = await (0, C.B1)({
                            planId: m.id,
                            currency: f.currency ?? R.currency,
                            paymentSource: y,
                            trialId: h,
                            metadata: x,
                            referralCode: b,
                            loadId: N,
                            expectedInvoicePrice: n,
                            expectedRenewalPrice: t,
                        });
                }
                let { shouldReturnEarly: U } = l(e);
                if (U) return;
                ("subscription" in e
                    ? (n = null != e.subscription ? g.A.createFromServer(e.subscription) : null)
                    : "entitlements" in e && (i = null != e.entitlements ? e.entitlements : void 0),
                    "appliedUserDiscounts" in e &&
                        (w =
                            null != e.appliedUserDiscounts && e.appliedUserDiscounts.length > 0
                                ? e.appliedUserDiscounts
                                : void 0),
                    P(n, i, w));
            } catch (e) {
                n(e);
            } finally {
                i();
            }
        })({
            onPurchaseAttempt: e6,
            onPurchaseError: e8,
            onPurchaseComplete: tn,
            onPurchaseFinalize: tl,
            hasRedirectURL: eX,
            isGift: ek,
            analyticsLocation: T,
            analyticsLocations: eK,
            subscriptionPlan: eM,
            planGroup: _,
            trialId: r,
            priceOptions: em,
            paymentSource: t,
            openInvoiceId: eT,
            premiumSubscription: Q ?? null,
            onNext: ti,
            metadata: G,
            sku: e7,
            purchaseType: ep,
            referralCode: eN,
            loadId: eu.loadId,
            giftInfoOptions: eV,
            invoicePreview: ei,
            renewalInvoicePreview: er,
            giftSubscriptionPlanId: ea,
            quantity: eh,
            applyWalletBalance: ex ?? ei?.applyWalletBalance,
        });
    }
    let to = null != eT || (ep === S.VVm.ONE_TIME && !ek),
        tu = F && !to;
    i.useLayoutEffect(() => {
        eE && null != r && eS(ee.i.UNAVAILABLE);
    }, [eE, r, eS]);
    let tc = !0 === B || (0, p.z1)(eI),
        td =
            eE && null == r
                ? (0, l.jsx)(D.E1, {
                      type: "purchase_if_possible",
                      disablePurchase: tc,
                      makePurchase: ts,
                      isSubmitting: eQ,
                      setIsSubmitting: eJ,
                  })
                : null;
    return ev
        ? null
        : (0, l.jsx)(el, {
              renderFooter: function (e) {
                  return (0, l.jsx)(q.lo, {
                      onBackClick: tu ? t : void 0,
                      primaryButtonProps: e,
                      stripeExpressCheckoutComponent: td,
                  });
              },
              tenantProvidedReviewButtonProps: $,
              disableSubmit: tc,
              isSubmitting: eQ,
              onReviewButtonClick: function () {
                  return ts();
              },
              needsPaymentSource: null == eZ && !e4,
              onPaymentSourceAdd: H,
          });
}
