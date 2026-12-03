n.d(t, { U: () => J });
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
    C = n(418200),
    f = n(158032),
    E = n(191115),
    S = n(463057),
    g = n(652215),
    I = n(682901),
    y = n(166532),
    A = n(566980),
    P = n(216641),
    v = n(810498),
    x = n(436102),
    _ = n(672619),
    T = n(129230),
    b = n(949192),
    N = n(45938),
    j = n(107351),
    R = n(708791),
    O = n(120700),
    M = n(991690),
    L = n(855986),
    k = n(10716),
    w = n(878014),
    D = n(202475),
    U = n(31823),
    G = n(125423),
    F = n(558620),
    B = n(427675),
    H = n(169797),
    W = n(136857),
    V = n(26279),
    Y = n(60498),
    K = n(792996);
function Z() {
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
                        t.isActive && null != s && s.status === V.Re.SIGNED && (n(), a(), await l(s, r));
                    })(a.watching, i, t));
                return;
            }
            n();
            let o =
                "signed" === s.type
                    ? s.order
                    : await (async function (e, t, n) {
                          let l = await t;
                          if (null != l && l.status === V.Re.SIGNED) return l;
                          let i = (0, p.A9)(e);
                          return (
                              (null != l || i) && n(new W.Ay(K.intl.string(i ? Y.default.dw0taq : K.t.khEaRI))), null
                          );
                      })(s.order, a.watching ?? t.watch(s.order, r), t.onError);
            null != o && (await l(o, t.fulfill));
        },
        stop: n,
    };
}
var q = n(705822);
function z(e, t) {
    let { order: n } = e;
    return null == n || n.id !== t.id || n.revision <= t.revision || n.status === V.Re.SIGNING_IN_PROGRESS ? null : n;
}
let $ = [1e3, 2e3, 4e3, 8e3, 1e4];
function Q(e) {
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
                { hasPaymentSources: o } = (0, D.j)(),
                { setCheckoutReviewButtonLabel: u } = (0, G.t4)((e) => ({
                    setCheckoutReviewButtonLabel: e.setCheckoutReviewButtonLabel,
                })),
                { application: c } = (0, U.V)(),
                d = (0, L.bG)([k.A], () => k.A.getFetchState()),
                m = (0, w.W)(c, M.U.MAIN) && d === k.$.LOADING,
                p = l ?? !1,
                h = r ?? !1,
                C = (0, G.t4)((e) =>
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
                    u(C.text);
                }, [C.text, u]),
                C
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
function J(e) {
    let {
            onBack: t,
            baseAnalyticsData: n,
            trialId: r,
            planGroup: M = [],
            analyticsLocation: L,
            metadata: k,
            backButtonEligible: w,
            disableSubmit: U,
            onPaymentSourceAdd: W,
            handleStepChange: V,
            postPurchaseStep: Y = y.pn.CONFIRM,
            tenantProvidedReviewButtonProps: K,
        } = e,
        {
            activeSubscription: J,
            selectedSkuId: X,
            invoicePreview: ee,
            renewalInvoicePreview: et,
            giftSubscriptionPlanId: en,
            setHasAcceptedTerms: el,
            setPurchaseState: ei,
            contextMetadata: er,
            paymentSourceId: ea,
            setPurchaseError: es,
            priceOptions: eo,
            purchaseType: eu,
            quantity: ec,
            setEntitlementsGranted: ed,
            setAppliedUserDiscounts: em,
            setUpdatedSubscription: ep,
            isExpressCheckoutEnabledForFooter: eh,
            setExpressCheckoutStatus: eC,
            order: ef,
            expectedRevision: eE,
            fetchAndStoreNewerOrder: eS,
            isOrderAwaitingSettlement: eg,
            setIsOrderSigning: eI,
            applyWalletBalance: ey,
            handleBillingErrorForPurchaseTokenAuth: eA,
            openInvoiceId: eP,
        } = (0, G.t4)((e) => ({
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
            fetchAndStoreNewerOrder: e.fetchAndStoreNewerOrder,
            isOrderAwaitingSettlement: e.getIsOrderAwaitingSettlement(),
            setIsOrderSigning: e.setIsOrderSigning,
            applyWalletBalance: e.applyWalletBalance,
            handleBillingErrorForPurchaseTokenAuth: e.handleBillingErrorForPurchaseTokenAuth,
        })),
        ev = (0, G.t4)((e) => e.getTenantParams(O.C.PREMIUM_CHECKOUT)),
        ex = null != ev ? ev.referralCode : void 0,
        e_ = er.startTime,
        eT = (0, G.Q9)(),
        { paymentSources: eb } = (0, D.j)(),
        eN = (0, F.A)(),
        ej = (0, B.gU)(),
        {
            isGift: eR,
            selectedGiftStyle: eO,
            customGiftMessage: eM,
            emojiConfetti: eL,
            soundEffect: ek,
            giftRecipient: ew,
            selectedGiftingPromotionRewards: eD,
        } = (0, C.Pv)(),
        eU = (0, v.Mq)(eN),
        eG = (0, N.lo)(ew),
        eF = {};
    ((eF.gift_style = eO),
        (eF.reward_sku_ids = eU ? eD : []),
        eG === N.tB.CUSTOM_MESSAGE_EMOJI_SOUNDBOARD &&
            (a()(null != ew, "Gift recipient must be set at purchase review step for these gift options."),
            (eF.recipient_id = ew.id),
            (eF.custom_message = eM),
            (eF.emoji_id = eL?.id),
            (eF.emoji_name = eL?.id == null ? eL?.surrogates : void 0),
            (eF.sound_id = ek?.soundId)));
    let eB = eN?.id,
        { analyticsLocations: eH } = (0, u.Ay)(),
        eW = (0, P.W)(eb, ea),
        { giftCardBalance: eV, giftCardCurrency: eY } = (0, d.h)(),
        { balance: eK } = (0, _.W0)(),
        [eZ, eq] = i.useState(!1),
        [ez, e$] = i.useState(!1),
        eQ = i.useRef(!0),
        eJ = i.useRef(!1),
        [eX] = i.useState(Z);
    i.useEffect(
        () => () => {
            ((eQ.current = !1), eX.stop());
        },
        [eX],
    );
    let { hasEntitlements: e0 } = (0, x.X)(eB, eR),
        e2 = null;
    eu === g.VVm.ONE_TIME &&
        (a()(null != X, "SKU must be selected for one-time purchases"),
        (e2 = ej[X] ?? null),
        a()(null != e2, "SKU must exist and be fetched."));
    let e1 = i.useCallback(() => {
            (ei(A.h.PURCHASING),
                el(!0),
                eq(!0),
                (0, s.ET)(),
                es(null),
                T.default.track(g.HAw.PAYMENT_FLOW_COMPLETED, {
                    ...n,
                    subtotal: ee?.subtotal,
                    tax: ee?.tax,
                    expected_amount: ee?.total,
                    expected_currency: ee?.currency,
                    duration_ms: Date.now() - e_,
                    gift_card_balance: eV,
                    gift_card_currency: eY,
                    is_split_with_gift_card: ee?.isSplitWithGiftCard,
                    virtual_currency_balance: eK,
                }));
        }, [ei, el, es, n, e_, ee, eV, eY, eK]),
        e3 = i.useCallback(
            (e) => {
                (ei(A.h.FAIL),
                    es(e),
                    T.default.track(g.HAw.PAYMENT_FLOW_FAILED, {
                        ...n,
                        payment_error_code: e?.code,
                        payment_source_id: eW?.id,
                        payment_source_type: eW?.type,
                        duration_ms: Date.now() - e_,
                        gift_card_balance: eV,
                        gift_card_currency: eY,
                        is_split_with_gift_card: ee?.isSplitWithGiftCard,
                        virtual_currency_balance: eK,
                    }));
            },
            [ei, es, n, e_, eW, eV, eY, ee, eK],
        ),
        e4 = i.useCallback(() => es(null), [es]),
        e7 = i.useCallback(
            async (e) => {
                null != ef && e.revision > ef.revision && (await eS(e.id));
            },
            [ef, eS],
        ),
        { signOrder: e6, reportError: e5 } = (0, h.f)({
            order: ef,
            errorSource: "checkout_sign_order",
            onSignFailure: e7,
            onError: (e) => {
                (e3(e), eA(e));
            },
        }),
        e8 = i.useCallback(
            (e) =>
                e.customerActionCancelled
                    ? ((0, c.fE)(), ei(A.h.WAITING), { shouldReturnEarly: !0 })
                    : e.redirectConfirmation || e.pendingCustomerAction
                      ? (e$(null != e.redirectURL), { shouldReturnEarly: !0 })
                      : (ei(A.h.COMPLETED), { shouldReturnEarly: !1 }),
            [ei],
        ),
        e9 = i.useCallback(() => {
            ez || eq(!1);
        }, [ez]),
        te = i.useCallback(
            (e, t, n) => {
                let l = e ?? null;
                (ep(l),
                    null != t && ed(t),
                    null != n && em(n),
                    V(Y, { fulfillment: { subscription: l, entitlements: t } }));
            },
            [V, Y, ep, ed, em],
        );
    function tt(e, t) {
        return (async function (e, t, n, l) {
            let i;
            e.getState().storeNewerOrderRevision(t);
            let r = (async function (e, t, n) {
                    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
                    for (let i = 0; ; i++) {
                        let r = $[Math.min(i, $.length - 1)];
                        if (
                            (await new Promise((e) =>
                                setTimeout(e, null != l ? Math.max(Math.min(r, l - Date.now()), 0) : r),
                            ),
                            !n() || null != z(e.getState(), t) || (null != l && Date.now() >= l))
                        )
                            return;
                        let a = await (0, m.r$)(t.id);
                        null != a && n() && e.getState().storeNewerOrderRevision(a);
                    }
                })(e, t, l, n),
                a = await (null != (i = z(e.getState(), t))
                    ? Promise.resolve(i)
                    : new Promise((n) => {
                          let l = !1,
                              i = (e) => {
                                  l || ((l = !0), a(), n(e));
                              },
                              a = e.subscribe(() => {
                                  let n = z(e.getState(), t);
                                  null != n && i(n);
                              });
                          !(async function (e, t) {
                              try {
                                  await e;
                              } finally {
                                  t();
                              }
                          })(r, () => i(z(e.getState(), t)));
                      }));
            return null == a && l()
                ? (async function (e, t) {
                      return (await e.getState().fetchAndStoreNewerOrder(t.id), z(e.getState(), t));
                  })(e, t)
                : a;
        })(eT, e, (0, p.FU)(e), () => eQ.current && t());
    }
    async function tn(e) {
        try {
            let t = await (0, m.Vw)(e.id);
            if (
                (t.length > 0 &&
                    null != X &&
                    (0, o.mF)({ skuId: X, entitlements: t, libraryApplications: [], loadId: er.loadId }),
                !eQ.current)
            )
                return;
            if (0 === t.length) throw new m.j2();
            (ei(A.h.COMPLETED), te(null, t));
        } catch (t) {
            e5(t, { orderId: e.id, loadId: er.loadId });
        }
    }
    async function tl(e) {
        if (null != ef) {
            if (eJ.current || (0, p.z1)(eT.getState().order)) return;
            eJ.current = !0;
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
                    })(eT),
                    !eQ.current)
                )
                    return;
                await (async function () {
                    (e1(), eI(!0));
                    try {
                        await (async function () {
                            let e = await (0, b.ob)(
                                (function () {
                                    let { order: e } = eT.getState(),
                                        t = null != e ? e.billing_facet : null;
                                    return (0, P.W)(eb, null != t ? t.payment_source_id : null);
                                })(),
                            ).catch(() => null);
                            await eX.signAndFulfill({
                                signOrder: (t) =>
                                    e6({
                                        expectedRevision: eE,
                                        loadId: er.loadId,
                                        purchaseToken: (0, j.r)(),
                                        gatewayCheckoutContext: e,
                                        onSigningDeferred: t,
                                    }),
                                watch: tt,
                                fulfill: tn,
                                onError: e3,
                                clearError: e4,
                            });
                        })();
                    } finally {
                        (eI(!1), e9());
                    }
                })();
            } finally {
                eJ.current = !1;
            }
            return;
        }
        let t = e ?? eW;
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
                priceOptions: C,
                paymentSource: y,
                openInvoiceId: A,
                premiumSubscription: P,
                onNext: v,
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
                if (T === g.VVm.ONE_TIME)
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
                        let e = (0, S.l6)(C, R.checkoutContext?.available_plans);
                        if (((t = (0, S.$Q)((0, S.y8)(m.id, !1, !1, e))), null != P)) {
                            let e = C.currency ?? R.currency,
                                n = (0, S.Pg)(P, m.id, 1, new Set(p));
                            ((n = (0, S.qn)(n)), (t = (0, S.UC)(n, e.toLowerCase(), C.paymentSourceId)));
                        }
                    }
                    if (null != M)
                        e = await (0, f.B1)({
                            planId: M,
                            currency: C.currency ?? R.currency,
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
                    } else if (null != y && null != P && P.status === g.Dmq.PAST_DUE && null != A) {
                        let l = C.currency ?? R.currency;
                        e = g.AD1.has(y.type)
                            ? await (0, c.LD)(P, A, y, l, N)
                            : await (0, c.nV)(P, { paymentSource: y, currency: l }, n, t, d, u, N);
                    } else if (null != P) {
                        let l = (0, S.Pg)(P, m.id, 1, new Set(p)),
                            i = { paymentSource: y, currency: C.currency ?? R.currency };
                        (P.status === g.Dmq.PAUSED && (i.status = g.Dmq.ACTIVE),
                            P.isPausedAllowsResumeButNotUpdates || (i.items = l),
                            (e = await (0, c.nV)(P, i, n, t, d, u, N)));
                    } else
                        e = await (0, f.B1)({
                            planId: m.id,
                            currency: C.currency ?? R.currency,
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
                    ? (n = null != e.subscription ? E.A.createFromServer(e.subscription) : null)
                    : "entitlements" in e && (i = null != e.entitlements ? e.entitlements : void 0),
                    "appliedUserDiscounts" in e &&
                        (w =
                            null != e.appliedUserDiscounts && e.appliedUserDiscounts.length > 0
                                ? e.appliedUserDiscounts
                                : void 0),
                    v(n, i, w));
            } catch (e) {
                n(e);
            } finally {
                i();
            }
        })({
            onPurchaseAttempt: e1,
            onPurchaseError: e3,
            onPurchaseComplete: e8,
            onPurchaseFinalize: e9,
            hasRedirectURL: ez,
            isGift: eR,
            analyticsLocation: L,
            analyticsLocations: eH,
            subscriptionPlan: eN,
            planGroup: M,
            trialId: r,
            priceOptions: eo,
            paymentSource: t,
            openInvoiceId: eP,
            premiumSubscription: J ?? null,
            onNext: te,
            metadata: k,
            sku: e2,
            purchaseType: eu,
            referralCode: ex,
            loadId: er.loadId,
            giftInfoOptions: eF,
            invoicePreview: ee,
            renewalInvoicePreview: et,
            giftSubscriptionPlanId: en,
            quantity: ec,
            applyWalletBalance: ey ?? ee?.applyWalletBalance,
        });
    }
    let ti = null != eP || (eu === g.VVm.ONE_TIME && !eR),
        tr = w && !ti;
    i.useLayoutEffect(() => {
        eh && null != r && eC(q.i.UNAVAILABLE);
    }, [eh, r, eC]);
    let ta = !0 === U || (0, p.z1)(ef),
        ts =
            eh && null == r
                ? (0, l.jsx)(R.E1, {
                      type: "purchase_if_possible",
                      disablePurchase: ta,
                      makePurchase: tl,
                      isSubmitting: eZ,
                      setIsSubmitting: eq,
                  })
                : null;
    return eg
        ? null
        : (0, l.jsx)(Q, {
              renderFooter: function (e) {
                  return (0, l.jsx)(H.lo, {
                      onBackClick: tr ? t : void 0,
                      primaryButtonProps: e,
                      stripeExpressCheckoutComponent: ts,
                  });
              },
              tenantProvidedReviewButtonProps: K,
              disableSubmit: ta,
              isSubmitting: eZ,
              onReviewButtonClick: function () {
                  return tl();
              },
              needsPaymentSource: null == eW && !e0,
              onPaymentSourceAdd: W,
          });
}
