var i = n(855986),
    r = n(73153);
class a extends i.Ay.Store {
    static displayName = "VirtualCurrencyStore";
    _balance = null;
    _fetchBalanceError = null;
    _isFetchingBalance = !1;
    _totalRedeemed = null;
    _fetchTotalRedeemedError = null;
    _isFetchingTotalRedeemed = !1;
    _onboardingModalOpenedPrior = !1;
    _balancePillOverlay = !1;
    constructor() {
        super(r.h, {
            VIRTUAL_CURRENCY_BALANCE_FETCH: (e) => this.handleBalanceFetch(e),
            VIRTUAL_CURRENCY_BALANCE_FETCH_SUCCESS: (e) => this.handleBalanceFetchSuccess(e),
            VIRTUAL_CURRENCY_BALANCE_FETCH_FAIL: (e) => this.handleBalanceFetchFail(e),
            VIRTUAL_CURRENCY_BALANCE_UPDATE: (e) => this.handleBalanceUpdate(e),
            VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH: (e) => this.handleTotalRedeemedFetch(e),
            VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_SUCCESS: (e) => this.handleTotalRedeemedFetchSuccess(e),
            VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_FAIL: (e) => this.handleTotalRedeemedFetchFail(e),
            VIRTUAL_CURRENCY_ONBOARDING_MODAL_OPEN: (e) => this.handleOnboardingModalOpen(e),
            VIRTUAL_CURRENCY_ONBOARDING_MODAL_RESET: (e) => this.handleOnboardingModalReset(e),
            LOGIN_SUCCESS: () => this.handleBalanceStateReset(),
            VIRTUAL_CURRENCY_SET_BALANCE_PILL_OVERLAY: (e) => {
                this.setBalancePillOverlay(e.balancePillOverlay);
            },
        });
    }
    get balance() {
        return this._balance;
    }
    get fetchBalanceError() {
        return this._fetchBalanceError;
    }
    get isFetchingBalance() {
        return this._isFetchingBalance;
    }
    get totalRedeemed() {
        return this._totalRedeemed;
    }
    get fetchTotalRedeemedError() {
        return this._fetchTotalRedeemedError;
    }
    get isFetchingTotalRedeemed() {
        return this._isFetchingTotalRedeemed;
    }
    get onboardingModalOpenedPrior() {
        return this._onboardingModalOpenedPrior;
    }
    get balancePillOverlay() {
        return this._balancePillOverlay;
    }
    setBalancePillOverlay(e) {
        this._balancePillOverlay = e;
    }
    getCurrentBalance() {
        return this.balance;
    }
    handleBalanceStateReset() {
        ((this._balance = null),
            (this._fetchBalanceError = null),
            (this._isFetchingBalance = !1),
            (this._totalRedeemed = null),
            (this._fetchTotalRedeemedError = null),
            (this._isFetchingTotalRedeemed = !1));
    }
    handleBalanceFetch(e) {
        let {} = e;
        ((this._isFetchingBalance = !0), (this._fetchBalanceError = null));
    }
    handleBalanceFetchSuccess(e) {
        let { balance: t } = e;
        ((this._isFetchingBalance = !1), (this._balance = t));
    }
    handleBalanceFetchFail(e) {
        let { error: t } = e;
        ((this._isFetchingBalance = !1), (this._fetchBalanceError = t));
    }
    handleBalanceUpdate(e) {
        let { balance: t, totalRedeemed: n } = e;
        ((this._balance = t), null != n && (this._totalRedeemed = n));
    }
    handleTotalRedeemedFetch(e) {
        let {} = e;
        ((this._isFetchingTotalRedeemed = !0), (this._fetchTotalRedeemedError = null));
    }
    handleTotalRedeemedFetchSuccess(e) {
        let { totalRedeemed: t } = e;
        ((this._isFetchingTotalRedeemed = !1), (this._totalRedeemed = t), (this._fetchTotalRedeemedError = null));
    }
    handleTotalRedeemedFetchFail(e) {
        let { error: t } = e;
        ((this._isFetchingTotalRedeemed = !1), (this._fetchTotalRedeemedError = t));
    }
    handleOnboardingModalOpen(e) {
        let {} = e;
        this._onboardingModalOpenedPrior = !0;
    }
    handleOnboardingModalReset(e) {
        let {} = e;
        this._onboardingModalOpenedPrior = !1;
    }
}
let s = new a();
n.d(t, {}, { A: s });
