n.d(t, { iB: () => E, Y0: () => g, A: () => S });
var l = n(582128),
    i = n(164636),
    r = n(712868),
    a = n(682689),
    s = n(166403),
    o = n(459357),
    u = n(176095),
    c = n(11939),
    d = n(652215);
function m(e) {
    let { giftCardWallet: t, dropdownPaymentSources: n, subscriptionPaymentSourceId: l, defaultPaymentSourceId: i } = e;
    if (null != t && (null == l || l === t.id)) return t.id;
    if (null != l) {
        let e = n.find((e) => e.id === l);
        if (null != e && e.enabled) return l;
    }
    if (null != i) {
        let e = n.find((e) => e.id === i);
        if (null != e && e.enabled) return i;
    }
    return n.find((e) => e.enabled)?.id ?? null;
}
class p {
    checkoutPaymentSources;
    isReady;
    pendingPaymentSourceId;
    selectedPaymentSourceId;
    dropdownPaymentSources;
    subscriptionPaymentSourceId;
    giftCardWallet;
    giftCardsEnabled;
    hasInitialPaymentSourceSeed;
    hasAddedPaymentSourceThisSession;
    isOneButtonOneCheckoutOrder;
    constructor({
        checkoutPaymentSources: e,
        dropdownPaymentSources: t,
        subscriptionPaymentSourceId: n,
        giftCardWallet: l,
        isReady: i,
        pendingPaymentSourceId: r,
        paymentSourceId: a,
        giftCardsEnabled: s,
        hasInitialPaymentSourceSeed: o,
        hasAddedPaymentSourceThisSession: u,
        isOneButtonOneCheckoutOrder: c,
    }) {
        ((this.checkoutPaymentSources = e),
            (this.isReady = i),
            (this.pendingPaymentSourceId = r),
            (this.selectedPaymentSourceId = a),
            (this.dropdownPaymentSources = t),
            (this.subscriptionPaymentSourceId = n),
            (this.giftCardWallet = l),
            (this.giftCardsEnabled = s),
            (this.hasInitialPaymentSourceSeed = o),
            (this.hasAddedPaymentSourceThisSession = u),
            (this.isOneButtonOneCheckoutOrder = c));
    }
    get hasPaymentSourcesFromCheckoutStore() {
        return this.isReady && this.checkoutPaymentSources.length > 0;
    }
    get isPendingPaymentSourceEqualToCurrent() {
        return null != this.pendingPaymentSourceId && this.pendingPaymentSourceId === this.selectedPaymentSourceId;
    }
    getResolvedPaymentSourceId() {
        return m({
            giftCardWallet: this.giftCardWallet,
            dropdownPaymentSources: this.dropdownPaymentSources,
            subscriptionPaymentSourceId: this.subscriptionPaymentSourceId,
            defaultPaymentSourceId: this.selectedPaymentSourceId,
        });
    }
    shouldSetInitialPaymentSourceId(e) {
        let { hasCheckedInitialPaymentSourceRef: t } = e;
        return (
            !t.current &&
            !!this.hasPaymentSourcesFromCheckoutStore &&
            !this.isPendingPaymentSourceEqualToCurrent &&
            ((!this.hasInitialPaymentSourceSeed && !this.hasAddedPaymentSourceThisSession) ||
                !this.isSelectedPaymentSourceValid)
        );
    }
    checkAndResolveInitialPaymentSourceId(e) {
        let { hasCheckedInitialPaymentSourceRef: t } = e;
        if (!0 === this.isOneButtonOneCheckoutOrder)
            return ((t.current = !0), { shouldSet: !1, initialPaymentSourceId: null });
        if (!this.shouldSetInitialPaymentSourceId({ hasCheckedInitialPaymentSourceRef: t }))
            return { shouldSet: !1, initialPaymentSourceId: null };
        t.current = !0;
        let n = this.getResolvedPaymentSourceId();
        return n !== this.selectedPaymentSourceId
            ? { shouldSet: !0, initialPaymentSourceId: n }
            : { shouldSet: !1, initialPaymentSourceId: null };
    }
    get isSelectedPaymentSourceValid() {
        return this.checkoutPaymentSources.some((e) =>
            (function (e) {
                let { paymentSource: t, paymentSourceId: n, giftCardsEnabled: l } = e;
                return (t.type !== d.hes.TDS_WALLET || !!l) && null != n && t.id === n && t.enabled;
            })({
                paymentSource: e,
                paymentSourceId: this.selectedPaymentSourceId,
                giftCardsEnabled: this.giftCardsEnabled,
            }),
        );
    }
    shouldSelfCorrectPaymentSourceId(e) {
        let { hasCheckedInitialPaymentSourceRef: t } = e;
        return (
            !0 !== this.isOneButtonOneCheckoutOrder &&
            !!this.hasPaymentSourcesFromCheckoutStore &&
            null != this.selectedPaymentSourceId &&
            !!t.current &&
            !this.isPendingPaymentSourceEqualToCurrent &&
            !this.isSelectedPaymentSourceValid
        );
    }
    resolveSelfCorrectPaymentSourceId(e) {
        let { hasCheckedInitialPaymentSourceRef: t } = e;
        return this.shouldSelfCorrectPaymentSourceId({ hasCheckedInitialPaymentSourceRef: t })
            ? { shouldSet: !0, correctedPaymentSourceId: this.getResolvedPaymentSourceId() }
            : { shouldSet: !1, correctedPaymentSourceId: null };
    }
}
var h = n(146587),
    C = n(616014);
function f(e) {
    let { giftCardsEnabled: t } = e,
        {
            walletId: n,
            invoiceSubtotalAmount: l,
            invoiceTotalAmount: r,
            isWalletCoverageLoading: s,
            walletLegBalance: o,
        } = (0, a.t4)((e) => ({
            walletId: e.getGiftCardWallet()?.id,
            invoiceSubtotalAmount: e.getWalletCoverageSubtotal(),
            invoiceTotalAmount: e.getWalletCoverageTotal(),
            isWalletCoverageLoading: e.getIsWalletCoverageLoading(),
            walletLegBalance: e.getWalletLegBalance(),
        })),
        c = (0, i.bG)([u.A], () => (t && null != n ? u.A.getBalance(n) : null), [t, n]),
        d = o ?? c?.amount ?? null;
    return t && null != d
        ? {
              walletCoversSubtotal: null != l && d >= l,
              walletCoversTotal: null != r && d >= r,
              walletId: n,
              isWalletBalanceLoaded: null != l && !s,
              isWalletCoverageLoading: s,
              walletBalanceAmount: d,
          }
        : {
              walletCoversSubtotal: !1,
              walletCoversTotal: !1,
              walletId: n,
              isWalletBalanceLoaded: !1,
              isWalletCoverageLoading: !1,
              walletBalanceAmount: null,
          };
}
function E(e) {
    let { paymentSourceId: t, location: n } = e,
        { enabled: l } = (0, o.c)({ location: n }),
        { walletCoversTotal: i, walletId: r, isWalletBalanceLoaded: a } = f({ giftCardsEnabled: l });
    return a && null != t && t === r && !i;
}
function g(e) {
    let t,
        n,
        { paymentSourceId: i, setPaymentSourceId: s, location: u, isReady: d = !0, subscriptionPaymentSourceId: E } = e,
        { enabled: g } = (0, o.c)({ location: u }),
        S = (0, r.Y)(),
        {
            pendingPaymentSourceId: I,
            hasInitialPaymentSourceSeed: y,
            hasAddedPaymentSourceThisSession: A,
            applyWalletBalance: v,
            previewApplyWalletBalance: P,
            setApplyWalletBalance: x,
            setCheckoutCurrency: _,
            checkoutPaymentSources: T,
            dropdownPaymentSources: b,
            storeGiftCardWallet: N,
            isSplitPaymentMode: j,
        } = (0, a.t4)((e) => ({
            pendingPaymentSourceId: e.pendingPaymentSourceId,
            hasInitialPaymentSourceSeed: null != e.getSharedCheckoutParams().initialPaymentSourceId,
            hasAddedPaymentSourceThisSession: e.hasAddedPaymentSourceThisSession,
            applyWalletBalance: e.applyWalletBalance,
            previewApplyWalletBalance: e.checkoutInvoicePreview?.applyWalletBalance,
            setApplyWalletBalance: e.setApplyWalletBalance,
            setCheckoutCurrency: e.setCheckoutCurrency,
            checkoutPaymentSources: e.get("checkoutPaymentSources"),
            dropdownPaymentSources: e.getDropdownPaymentSources(),
            storeGiftCardWallet: e.getGiftCardWallet(),
            isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: g }),
        })),
        R = g ? N : null,
        O = j ? null : R,
        [L, M] = l.useState(null),
        k = null != R && i === R.id,
        w = l.useMemo(
            () =>
                null != L ? L : m({ giftCardWallet: null, dropdownPaymentSources: b, subscriptionPaymentSourceId: E }),
            [b, E, L],
        ),
        D = l.useMemo(() => (k ? w : (i ?? null)), [w, k, i]),
        U = l.useMemo(
            () => ({
                checkoutPaymentSources: T,
                dropdownPaymentSources: b,
                subscriptionPaymentSourceId: E,
                giftCardWallet: O,
                isReady: d,
                pendingPaymentSourceId: I,
                paymentSourceId: i,
                giftCardsEnabled: g,
                hasInitialPaymentSourceSeed: y,
                hasAddedPaymentSourceThisSession: A,
                isOneButtonOneCheckoutOrder: S,
            }),
            [T, b, E, O, d, I, i, g, y, A, S],
        );
    ((t = l.useRef(!1)),
        (n = l.useMemo(() => new p(U), [U])),
        l.useEffect(() => {
            let { shouldSet: e, initialPaymentSourceId: l } = n.checkAndResolveInitialPaymentSourceId({
                hasCheckedInitialPaymentSourceRef: t,
            });
            e && s(l);
        }, [n, s]),
        l.useEffect(() => {
            let { shouldSet: e, correctedPaymentSourceId: l } = n.resolveSelfCorrectPaymentSourceId({
                hasCheckedInitialPaymentSourceRef: t,
            });
            e && s(l);
        }, [n, s]));
    let G = l.useCallback(
            (e) => {
                s(null != e ? e.id : null);
            },
            [s],
        ),
        { giftCardCurrency: F } = (0, c.h)(),
        B = l.useCallback(() => {
            null != F && _(F);
        }, [F, _]),
        H = l.useCallback(
            (e) => {
                if (e && null != R) {
                    (i !== R.id && M(i ?? null), B(), s(R.id));
                    return;
                }
                s(w);
            },
            [s, R, i, w, B],
        ),
        W = l.useCallback(
            (e) => {
                (e && B(), x(e));
            },
            [x, B],
        ),
        {
            walletCoversSubtotal: V,
            walletCoversTotal: Y,
            isWalletBalanceLoaded: K,
            isWalletCoverageLoading: q,
            walletBalanceAmount: Z,
        } = f({ giftCardsEnabled: g }),
        z = null != Z && Z > 0,
        Q = null != Z && Z <= 0,
        $ = (v ?? P) === !0,
        J = null != E && null != R && E === R.id,
        X = (0, a.t4)((e) => e.getWalletSettlesCheckoutAlone({ isSplitPaymentMode: j, walletCoversTotal: Y }));
    (l.useEffect(() => {
        if (!S && j && null != R) {
            if (X) {
                null == i && s(R.id);
                return;
            }
            k && s(w);
        }
    }, [S, j, R, X, k, i, w, s]),
        l.useEffect(() => {
            S || J || (K && !V && k && s(w));
        }, [S, J, K, V, k, s, w]));
    let ee = l.useMemo(
        () =>
            null == R
                ? null
                : j
                  ? {
                        giftCardWallet: R,
                        checked: !Q && $,
                        onChange: W,
                        loading: !1,
                        disabled: !z,
                        disabledTooltip: void 0,
                    }
                  : {
                        giftCardWallet: R,
                        checked: k,
                        onChange: H,
                        loading: q,
                        disabled: !q && !V,
                        disabledTooltip: q || V ? void 0 : h.intl.string(C.default.ccWIdu),
                    },
        [R, j, $, W, k, H, V, q, Q, z],
    );
    return {
        giftCardsEnabled: g,
        dropdownPaymentSources: b,
        dropdownPaymentSourceId: D,
        giftCardWallet: R,
        isGiftCardCreditsChecked: k,
        isSubscriptionPaidByWallet: J,
        handleGiftCardCreditsToggle: H,
        handleDropdownPaymentSourceChange: G,
        giftCardCheckboxProps: ee,
        walletCoversSubtotal: V,
        walletCoversTotal: Y,
        isWalletBalanceLoaded: K,
        isWalletCoverageLoading: q,
        isSplitPaymentMode: j,
        isOneButtonOneCheckoutOrder: S,
    };
}
function S(e) {
    let { location: t, message: n } = e,
        r = (0, i.bG)([s.A], () => {
            let e = s.A.getPremiumTypeSubscription();
            return null != e ? e.paymentSourceId : null;
        }),
        u = (0, a.t4)((e) => e.getGiftCardWallet()?.id),
        { enabled: c } = (0, o.c)({ location: t }),
        d = c && null != r && null != u && r === u,
        { walletCoversTotal: m, isWalletBalanceLoaded: p } = f({ giftCardsEnabled: c });
    return l.useMemo(() => {
        if (d && p && !m) return { type: "warning", key: "wallet-insufficient-balance", message: n, role: "status" };
    }, [d, p, m, n]);
}
