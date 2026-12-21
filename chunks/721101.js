var l = n(855986),
    r = n(73153);
let i = !1,
    o = null,
    a = null;
class s extends l.Ay.Store {
    static displayName = "PaymentSourceCreationContextStore";
    get loading() {
        return i;
    }
    get error() {
        return o;
    }
    get data() {
        return a;
    }
}
let u = new s(r.h, {
    PAYMENT_SOURCE_CREATION_CONTEXT_CLEAR: function (e) {
        ((i = !1), (o = null), (a = null));
    },
    PAYMENT_SOURCE_CREATION_CONTEXT_FETCH_START: function (e) {
        ((i = !0), (o = null), (a = null));
    },
    PAYMENT_SOURCE_CREATION_CONTEXT_FETCH_SUCCESS: function (e) {
        let { data: t } = e;
        ((i = !1), (o = null), (a = t));
    },
    PAYMENT_SOURCE_CREATION_CONTEXT_FETCH_FAIL: function (e) {
        let { error: t } = e;
        ((i = !1), (o = t), (a = null));
    },
    LOGOUT: function () {
        ((i = !1), (o = null), (a = null));
    },
});
n.d(t, {}, { A: u });
