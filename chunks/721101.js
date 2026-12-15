var l = a(855986),
    n = a(73153);
let r = !1,
    i = null,
    s = null;
class o extends l.Ay.Store {
    static displayName = "PaymentSourceCreationContextStore";
    get loading() {
        return r;
    }
    get error() {
        return i;
    }
    get data() {
        return s;
    }
}
let u = new o(n.h, {
    PAYMENT_SOURCE_CREATION_CONTEXT_CLEAR: function (e) {
        ((r = !1), (i = null), (s = null));
    },
    PAYMENT_SOURCE_CREATION_CONTEXT_FETCH_START: function (e) {
        ((r = !0), (i = null), (s = null));
    },
    PAYMENT_SOURCE_CREATION_CONTEXT_FETCH_SUCCESS: function (e) {
        let { data: t } = e;
        ((r = !1), (i = null), (s = t));
    },
    PAYMENT_SOURCE_CREATION_CONTEXT_FETCH_FAIL: function (e) {
        let { error: t } = e;
        ((r = !1), (i = t), (s = null));
    },
    LOGOUT: function () {
        ((r = !1), (i = null), (s = null));
    },
});
a.d(t, {}, { A: u });
