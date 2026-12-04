var c = t(855986),
    a = t(73153);
let u = {},
    r = new Set(),
    L = new Set();
function S(e) {
    ((r = new Set(r)).delete(e), (L = new Set(L)).add(e));
}
class d extends c.Ay.Store {
    static displayName = "WalletBalanceStore";
    getBalance(e) {
        return u[e] ?? null;
    }
    getIsFetching(e) {
        return r.has(e);
    }
    hasSettled(e) {
        return L.has(e);
    }
}
let o = new d(a.h, {
    BILLING_WALLET_BALANCE_FETCH_START: function (e) {
        (r = new Set(r)).add(e.paymentSourceId);
    },
    BILLING_WALLET_BALANCE_FETCH_SUCCESS: function (e) {
        (S(e.paymentSourceId), (u = { ...u, [e.paymentSourceId]: { currency: e.currency, amount: e.amount } }));
    },
    BILLING_WALLET_BALANCE_FETCH_FAIL: function (e) {
        S(e.paymentSourceId);
    },
    WALLET_BALANCE_UPDATE: function (e) {
        u = { ...u, [e.paymentSourceId]: { currency: e.currency, amount: e.balance } };
    },
    LOGOUT: function () {
        ((u = {}), (r = new Set()), (L = new Set()));
    },
});
t.d(n, {}, { A: o });
