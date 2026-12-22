n.d(t, { N: () => R, n: () => O });
var l = n(477900),
    i = n(582128),
    r = n(855986),
    a = n(452027),
    s = n(637141),
    o = n(417604),
    u = n(176095),
    c = n(826469),
    d = n(351906),
    m = n(708791),
    p = n(997101),
    h = n(120700),
    C = n(677959),
    f = n(682689),
    E = n(652215),
    g = n(330446),
    S = n(146587),
    I = n(170691);
let y = new Set([h.C.ORB_CHECKOUT]);
function A(e) {
    let { onGiftCardRedeemed: t } = e,
        n = (0, f.t4)((e) => e.unifiedCheckoutFlow);
    return null != n && y.has(n) ? null : (0, l.jsx)(C.Z4, { className: I.K, onComplete: t });
}
function v(e) {
    let { onPaymentSourceAdd: t } = e,
        n = (0, f.t4)((e) => e.unifiedCheckoutFlow),
        {
            isGift: i,
            isRecurringGiftCheckout: r,
            checkoutPaymentSources: a,
            checkoutStoreCountry: s,
        } = (0, f.t4)((e) => ({
            isGift: e.isGift,
            isRecurringGiftCheckout: e.getIsRecurringGiftCheckout(),
            checkoutPaymentSources: e.get("checkoutPaymentSources"),
            checkoutStoreCountry: e.get("checkoutStoreCountry"),
        })),
        o = (n === h.C.COLLECTIBLES_CHECKOUT && !i) || (n === h.C.PREMIUM_CHECKOUT && i && !r),
        u = s === p.d.BR,
        c = a.some((e) => e.type === E.hes.PIX);
    return o && u && !c && null != t
        ? (0, l.jsx)(C.y, {
              className: I.K,
              text: S.intl.string(g.default.JPRQ9L),
              onClick: () => t({ linkWalletEnabled: !1 }),
          })
        : null;
}
var P = n(655857),
    x = n(87730),
    _ = n(494903),
    T = n(165272),
    b = n(451636),
    N = n(969933),
    j = n(571852);
function R(e) {
    let {
            setPaymentSourceId: t,
            paymentSourceId: n,
            label: c,
            additionalPaymentSourceDropdownProps: p,
            disabled: h,
            location: C,
            onPaymentSourceAdd: E,
            subscriptionPaymentSourceId: I,
            hideCurrencySelect: y,
            hideGiftCardToggle: T,
            hidePaymentSourceDropdown: R,
            pricingOptionToggle: O,
            resolveInternalState: L,
            renderCustomPaymentSourceSelectorContent: M,
        } = e,
        { setPaymentSourceId: k, paymentSourceId: w } = (function (e) {
            let { setPaymentSourceId: t, paymentSourceId: n } = (function () {
                    let {
                            paymentSourceId: e,
                            setPaymentSourceId: t,
                            orderRecord: n,
                            isOrderSyncing: l,
                            orderSyncError: i,
                        } = (0, f.t4)((e) => ({
                            paymentSourceId: e.paymentSourceId,
                            setPaymentSourceId: e.setPaymentSourceId,
                            orderRecord: e.orderRecord,
                            isOrderSyncing: e.isOrderSyncing,
                            orderSyncError: e.orderSyncError,
                        })),
                        r = null != n;
                    return {
                        paymentSourceId: e,
                        setPaymentSourceId: t,
                        isOrderSyncing: !!r && l,
                        orderSyncError: r ? i : null,
                    };
                })(),
                { setPaymentSourceId: l, paymentSourceId: r } = i.useMemo(
                    () => ({
                        setPaymentSourceId: void 0 !== e.setPaymentSourceId ? e.setPaymentSourceId : t,
                        paymentSourceId: void 0 !== e.paymentSourceId ? e.paymentSourceId : n,
                    }),
                    [e.setPaymentSourceId, e.paymentSourceId, t, n],
                );
            return { setPaymentSourceId: l, paymentSourceId: r };
        })({ setPaymentSourceId: t, paymentSourceId: n }),
        [D, U] = i.useState(!1),
        {
            giftCardsEnabled: G,
            giftCardCheckboxProps: F,
            walletCoversSubtotal: B,
            walletCoversTotal: H,
            basePaymentSourceDropdownProps: W,
            isSubscriptionPaidByWallet: V,
            hidePersonalInformation: Y,
            isSplitPaymentMode: K,
        } = (function (e) {
            let {
                    paymentSourceId: t,
                    setPaymentSourceId: n,
                    location: l,
                    subscriptionPaymentSourceId: a,
                    pendingGiftCardWalletSelection: s,
                    setPendingGiftCardWalletSelection: c,
                } = e,
                { isCheckoutDataLoading: m, hasCheckoutContextLoaded: p } = (0, f.t4)((e) => ({
                    isCheckoutDataLoading: e.get("isCheckoutDataLoading"),
                    hasCheckoutContextLoaded: e.get("hasCheckoutContextLoaded"),
                })),
                {
                    dropdownPaymentSources: h,
                    giftCardsEnabled: C,
                    dropdownPaymentSourceId: E,
                    handleDropdownPaymentSourceChange: g,
                    giftCardCheckboxProps: S,
                    walletCoversSubtotal: I,
                    walletCoversTotal: y,
                    isSubscriptionPaidByWallet: A,
                    giftCardWallet: v,
                    isGiftCardCreditsChecked: P,
                    isWalletBalanceLoaded: x,
                    handleGiftCardCreditsToggle: _,
                    isSplitPaymentMode: T,
                    isOneButtonOneCheckoutOrder: b,
                } = (0, o.Y0)({
                    paymentSourceId: t,
                    setPaymentSourceId: n,
                    location: l ?? "BaseStatefulPaymentSourceSelector",
                    isReady: p,
                    subscriptionPaymentSourceId: a,
                });
            !(function (e) {
                let {
                        giftCardWallet: t,
                        isOneButtonOneCheckoutOrder: n,
                        isSplitPaymentMode: l,
                        isWalletBalanceLoaded: a,
                        walletCoversSubtotal: s,
                        isGiftCardCreditsChecked: o,
                        subscriptionPaymentSourceId: c,
                        handleGiftCardCreditsToggle: d,
                        pendingGiftCardWalletSelection: m,
                        setPendingGiftCardWalletSelection: p,
                    } = e,
                    h = (0, r.bG)([u.A], () => null != t && u.A.getIsFetching(t.id), [t]),
                    C = i.useRef(!1);
                i.useEffect(() => {
                    if (!m) {
                        C.current = !1;
                        return;
                    }
                    if (n) return void p(!1);
                    if (null == t) return;
                    if (h) {
                        C.current = !0;
                        return;
                    }
                    if (!a) return;
                    let e = null == c || c === t.id;
                    if (l || !e || o) return void p(!1);
                    if (s) {
                        (d(!0), p(!1));
                        return;
                    }
                    C.current && p(!1);
                }, [m, n, t, h, a, s, o, c, l, d, p]);
            })({
                giftCardWallet: v,
                isOneButtonOneCheckoutOrder: b,
                isSplitPaymentMode: T,
                isWalletBalanceLoaded: x,
                walletCoversSubtotal: I,
                isGiftCardCreditsChecked: P,
                subscriptionPaymentSourceId: a,
                handleGiftCardCreditsToggle: _,
                pendingGiftCardWalletSelection: s,
                setPendingGiftCardWalletSelection: c,
            });
            let N = i.useMemo(() => {
                    let e = h.find((e) => e.isDefault);
                    return null != e ? e.id : void 0;
                }, [h]),
                j = (0, r.bG)([d.A], () => d.A.hidePersonalInformation ?? !1);
            return {
                giftCardsEnabled: C,
                giftCardCheckboxProps: S,
                walletCoversSubtotal: I,
                walletCoversTotal: y,
                basePaymentSourceDropdownProps: i.useMemo(
                    () => ({
                        selectedPaymentSourceId: E,
                        paymentSources: h,
                        defaultPaymentSourceId: N,
                        hidePersonalInformation: j,
                        onChange: g,
                        dropdownLoading: m,
                    }),
                    [E, h, N, j, g, m],
                ),
                isSubscriptionPaidByWallet: A,
                hidePersonalInformation: j,
                isSplitPaymentMode: T,
            };
        })({
            paymentSourceId: w,
            setPaymentSourceId: k,
            location: C,
            subscriptionPaymentSourceId: I,
            pendingGiftCardWalletSelection: D,
            setPendingGiftCardWalletSelection: U,
        }),
        {
            priceOptions: q,
            setCurrency: Z,
            expressCheckoutVisibilityState: z,
            isOrderLocked: Q,
            refetchInvoicePreviews: $,
        } = (0, f.t4)((e) => ({
            priceOptions: e.checkoutPriceOptions,
            setCurrency: e.setCheckoutCurrency,
            expressCheckoutVisibilityState: e.getExpressCheckoutVisibilityState(),
            isOrderLocked: e.getIsOrderLocked(),
            refetchInvoicePreviews: e.refetchInvoicePreviews,
        })),
        {
            shouldExpressCheckoutBeVisible: J,
            isExpressCheckoutEnabledForPaymentSelect: X,
            shouldDisablePaymentSelect: ee,
            isLoading: et,
        } = z,
        { dropdownCurrencies: en, displayCurrency: el } = (0, P.Jn)(),
        ei = i.useCallback(() => {
            (U(!0), $());
        }, [$]),
        er = i.useMemo(() => Q || ee || (h ?? !1), [Q, ee, h]),
        { giftCardCheckboxProps: ea, disabled: es } = i.useMemo(
            () =>
                null != L
                    ? L({ giftCardCheckboxProps: F, disabled: er }, { isSubscriptionPaidByWallet: V })
                    : { giftCardCheckboxProps: F, disabled: er },
            [er, L, F, V],
        ),
        eo = null != ea && !0 === ea.locked,
        eu = i.useMemo(() => {
            if (null != M)
                return M({
                    isSubscriptionPaidByWallet: V,
                    selectedSource: W.paymentSources.find((e) => e.id === W.selectedPaymentSourceId),
                    hidePersonalInformation: Y,
                });
        }, [M, V, W, Y]),
        ec = i.useMemo(() => {
            if (!y)
                return {
                    label: S.intl.string(S.t["/AAR02"]),
                    selectedCurrency: q.currency ?? el,
                    currencies: en,
                    onChange: Z,
                    disabled: es,
                };
        }, [y, q.currency, el, en, Z, es]),
        ed = i.useMemo(() => ({ ...W, ...p, onPaymentSourceAdd: E }), [W, E, p]),
        em = null != ea && ea.checked,
        ep = K || B || eo,
        eh = i.useMemo(() => {
            if (!G || null == ea || (!0 === T && !ea.checked)) return null;
            let e = ep ? j.rD : j.rV,
                t = ea.disabled || es;
            return (0, l.jsx)("div", { className: e, children: (0, l.jsx)(x.o, { ...ea, disabled: t }) });
        }, [G, ea, T, ep, es]),
        eC = G && em,
        ef = eC && K && H,
        eE = !(eC && !K && ep) && !0 !== R,
        eg = null != eu,
        eS = ef && ed.paymentSources.length > 0,
        eI = i.useMemo(() => {
            if (null != eu) return eu;
            let e = J ? S.intl.string(g.default.BLu9EI) : void 0,
                t = J || et;
            return (0, l.jsx)(s.Ay, {
                ...ed,
                disabled: es || eS,
                addPaymentSourceVariant: ef || t ? "secondary" : "primary",
                addPaymentSourceText: e,
            });
        }, [eu, es, eS, ef, ed, J, et]),
        [ey, eA] = i.useState(!1);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            (0, l.jsxs)(a.D, {
                label: c,
                children: [
                    null != O && (0, l.jsx)("div", { className: j.qK, children: O }),
                    X &&
                        (0, l.jsx)(m.Zr, {
                            stripeExpressCheckoutComponent: (0, l.jsx)(m.E1, {
                                className: N.KV,
                                type: "vault_only",
                                isSubmitting: ey,
                                setIsSubmitting: eA,
                            }),
                            fallbackComponent: null,
                            showDividerBelow: eE,
                        }),
                    ep && eh,
                    eE && eI,
                    !ep && eh,
                    !eg && !eC && void 0 !== ec && (0, l.jsx)(b.q, { ...ec }),
                ],
            }),
            G ? (0, l.jsx)(A, { onGiftCardRedeemed: ei }) : null,
            (0, l.jsx)(v, { onPaymentSourceAdd: E }),
            (0, l.jsx)(_.B, {}),
        ],
    });
}
function O(e) {
    let { premiumSubscriptionPaymentSourceId: t, ...n } = e,
        { disableSourceChangeTooltipText: r, hasLockedPaymentSource: a } = i.useMemo(
            () =>
                null != t
                    ? { hasLockedPaymentSource: !0, disableSourceChangeTooltipText: S.intl.string(g.default.UdSuwf) }
                    : { hasLockedPaymentSource: !1, disableSourceChangeTooltipText: void 0 },
            [t],
        ),
        o = i.useCallback(
            (e, t) => {
                let { isSubscriptionPaidByWallet: n, selectorDisabled: l } = t;
                if (null == e) return null;
                let i = a && n,
                    s = a ? r : void 0,
                    o = !i && (e.disabled || l),
                    u = s ?? e.disabledTooltip;
                return { ...e, disabled: o, disabledTooltip: u, locked: i, showDisabledInfoIcon: null == s };
            },
            [a, r],
        ),
        u = i.useCallback(
            (e, t) => {
                let { isSubscriptionPaidByWallet: n } = t,
                    l = e.disabled || (a && !n);
                return {
                    giftCardCheckboxProps: o(e.giftCardCheckboxProps, {
                        isSubscriptionPaidByWallet: n,
                        selectorDisabled: l,
                    }),
                    disabled: l,
                };
            },
            [a, o],
        ),
        d = i.useCallback(
            (e) => {
                let { isSubscriptionPaidByWallet: t, selectedSource: n, hidePersonalInformation: i } = e;
                if (!a || t || null == r || null == n) return null;
                let o = n instanceof c.A ? n.source : n,
                    { brand: u, label: d } = (0, s.Sm)(o, i);
                return (0, l.jsx)(T.S, { label: d ?? "", icon: u ?? void 0, tooltipText: r });
            },
            [a, r],
        );
    return (0, l.jsx)(R, {
        ...n,
        resolveInternalState: u,
        renderCustomPaymentSourceSelectorContent: d,
        subscriptionPaymentSourceId: t,
    });
}
