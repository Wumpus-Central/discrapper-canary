n.d(t, { iB: () => f, Y0: () => E, A: () => S });
var l = n(582128),
    i = n(164636),
    r = n(125423),
    a = n(166403),
    s = n(459357),
    o = n(176095),
    u = n(11939),
    c = n(652215);
function d(e) {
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
class m {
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
            (this.hasAddedPaymentSourceThisSession = u));
    }
    get hasPaymentSourcesFromCheckoutStore() {
        return this.isReady && this.checkoutPaymentSources.length > 0;
    }
    get isPendingPaymentSourceEqualToCurrent() {
        return null != this.pendingPaymentSourceId && this.pendingPaymentSourceId === this.selectedPaymentSourceId;
    }
    getResolvedPaymentSourceId() {
        return d({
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
                return (t.type !== c.hes.TDS_WALLET || !!l) && null != n && t.id === n && t.enabled;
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
var p = n(146587),
    h = n(227906);
function C(e) {
    let { giftCardsEnabled: t } = e,
        {
            walletId: n,
            invoiceSubtotalAmount: l,
            invoiceTotalAmount: a,
            isWalletCoverageLoading: s,
            walletLegBalance: u,
        } = (0, r.t4)((e) => ({
            walletId: e.getGiftCardWallet()?.id,
            invoiceSubtotalAmount: e.getWalletCoverageSubtotal(),
            invoiceTotalAmount: e.getWalletCoverageTotal(),
            isWalletCoverageLoading: e.getIsWalletCoverageLoading(),
            walletLegBalance: e.getWalletLegBalance(),
        })),
        c = (0, i.bG)([o.A], () => (t && null != n ? o.A.getBalance(n) : null), [t, n]),
        d = u ?? c?.amount ?? null;
    return t && null != d
        ? {
              walletCoversSubtotal: null != l && d >= l,
              walletCoversTotal: null != a && d >= a,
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
function f(e) {
    let { paymentSourceId: t, location: n } = e,
        { enabled: l } = (0, s.c)({ location: n }),
        { walletCoversTotal: i, walletId: r, isWalletBalanceLoaded: a } = C({ giftCardsEnabled: l });
    return a && null != t && t === r && !i;
}
function E(e) {
    let t,
        n,
        { paymentSourceId: i, setPaymentSourceId: a, location: o, isReady: c = !0, subscriptionPaymentSourceId: f } = e,
        { enabled: E } = (0, s.c)({ location: o }),
        {
            pendingPaymentSourceId: S,
            hasInitialPaymentSourceSeed: g,
            hasAddedPaymentSourceThisSession: I,
            applyWalletBalance: y,
            previewApplyWalletBalance: A,
            setApplyWalletBalance: v,
            setCheckoutCurrency: P,
            checkoutPaymentSources: x,
            dropdownPaymentSources: _,
            storeGiftCardWallet: T,
            isSplitPaymentMode: b,
        } = (0, r.t4)((e) => ({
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
            isSplitPaymentMode: e.getIsSplitPaymentMode({ giftCardsEnabled: E }),
        })),
        N = E ? T : null,
        j = b ? null : N,
        [R, O] = l.useState(null),
        L = null != N && i === N.id,
        M = l.useMemo(
            () =>
                null != R ? R : d({ giftCardWallet: null, dropdownPaymentSources: _, subscriptionPaymentSourceId: f }),
            [_, f, R],
        ),
        k = l.useMemo(() => (L ? M : (i ?? null)), [M, L, i]),
        w = l.useMemo(
            () => ({
                checkoutPaymentSources: x,
                dropdownPaymentSources: _,
                subscriptionPaymentSourceId: f,
                giftCardWallet: j,
                isReady: c,
                pendingPaymentSourceId: S,
                paymentSourceId: i,
                giftCardsEnabled: E,
                hasInitialPaymentSourceSeed: g,
                hasAddedPaymentSourceThisSession: I,
            }),
            [x, _, f, j, c, S, i, E, g, I],
        );
    ((t = l.useRef(!1)),
        (n = l.useMemo(() => new m(w), [w])),
        l.useEffect(() => {
            let { shouldSet: e, initialPaymentSourceId: l } = n.checkAndResolveInitialPaymentSourceId({
                hasCheckedInitialPaymentSourceRef: t,
            });
            e && a(l);
        }, [n, a]),
        l.useEffect(() => {
            let { shouldSet: e, correctedPaymentSourceId: l } = n.resolveSelfCorrectPaymentSourceId({
                hasCheckedInitialPaymentSourceRef: t,
            });
            e && a(l);
        }, [n, a]));
    let D = l.useCallback(
            (e) => {
                a(null != e ? e.id : null);
            },
            [a],
        ),
        { giftCardCurrency: U } = (0, u.h)(),
        G = l.useCallback(() => {
            null != U && P(U);
        }, [U, P]),
        F = l.useCallback(
            (e) => {
                if (e && null != N) {
                    (i !== N.id && O(i ?? null), G(), a(N.id));
                    return;
                }
                a(M);
            },
            [a, N, i, M, G],
        ),
        B = l.useCallback(
            (e) => {
                (e && G(), v(e));
            },
            [v, G],
        ),
        {
            walletCoversSubtotal: H,
            walletCoversTotal: W,
            isWalletBalanceLoaded: V,
            isWalletCoverageLoading: Y,
            walletBalanceAmount: K,
        } = C({ giftCardsEnabled: E }),
        Z = null != K && K > 0,
        q = null != K && K <= 0,
        z = (y ?? A) === !0,
        $ = null != f && null != N && f === N.id,
        Q = (0, r.t4)((e) => e.getWalletSettlesCheckoutAlone({ isSplitPaymentMode: b, walletCoversTotal: W }));
    (l.useEffect(() => {
        if (b && null != N) {
            if (Q) {
                null == i && a(N.id);
                return;
            }
            L && a(M);
        }
    }, [b, N, Q, L, i, M, a]),
        l.useEffect(() => {
            !$ && V && !H && L && a(M);
        }, [$, V, H, L, a, M]));
    let J = l.useMemo(
        () =>
            null == N
                ? null
                : b
                  ? {
                        giftCardWallet: N,
                        checked: !q && z,
                        onChange: B,
                        loading: !1,
                        disabled: !Z,
                        disabledTooltip: void 0,
                    }
                  : {
                        giftCardWallet: N,
                        checked: L,
                        onChange: F,
                        loading: Y,
                        disabled: !Y && !H,
                        disabledTooltip: Y || H ? void 0 : p.intl.string(h.default.ccWIdu),
                    },
        [N, b, z, B, L, F, H, Y, q, Z],
    );
    return {
        giftCardsEnabled: E,
        dropdownPaymentSources: _,
        dropdownPaymentSourceId: k,
        giftCardWallet: N,
        isGiftCardCreditsChecked: L,
        isSubscriptionPaidByWallet: $,
        handleGiftCardCreditsToggle: F,
        handleDropdownPaymentSourceChange: D,
        giftCardCheckboxProps: J,
        walletCoversSubtotal: H,
        walletCoversTotal: W,
        isWalletBalanceLoaded: V,
        isWalletCoverageLoading: Y,
        isSplitPaymentMode: b,
    };
}
function S(e) {
    let { location: t, message: n } = e,
        o = (0, i.bG)([a.A], () => {
            let e = a.A.getPremiumTypeSubscription();
            return null != e ? e.paymentSourceId : null;
        }),
        u = (0, r.t4)((e) => e.getGiftCardWallet()?.id),
        { enabled: c } = (0, s.c)({ location: t }),
        d = c && null != o && null != u && o === u,
        { walletCoversTotal: m, isWalletBalanceLoaded: p } = C({ giftCardsEnabled: c });
    return l.useMemo(() => {
        if (d && p && !m) return { type: "warning", key: "wallet-insufficient-balance", message: n, role: "status" };
    }, [d, p, m, n]);
}
