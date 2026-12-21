var i = n(855986),
    r = n(73153);
let a = !1,
    s = !1,
    l = {},
    o = null,
    d = null,
    c = 0;
function u(e) {
    if (d === e) return !1;
    (null != d && _(), (d = e));
}
function _() {
    ((l = {}), (a = !1), (s = !1), (o = null), (d = null), (c += 1));
}
class E extends i.Ay.Store {
    static displayName = "ConsentStore";
    hasConsented(e) {
        return null != l[e] && l[e].consented;
    }
    get consents() {
        return l;
    }
    get sessionVersion() {
        return c;
    }
    get fetchedConsents() {
        return a;
    }
    get receivedConsentsInConnectionOpen() {
        return s;
    }
    getAuthenticationConsentRequired() {
        return o;
    }
}
let f = new E(r.h, {
    CURRENT_USER_UPDATE: (e) => {
        let { user: t } = e;
        return u(t.id);
    },
    CONNECTION_OPEN: function (e) {
        let { consents: t, user: n } = e;
        (u(n.id), null != t && ((l = { ...l, ...t }), (s = !0)));
    },
    OVERLAY_INITIALIZE: function (e) {
        let { consents: t, user: n } = e;
        (u(n.id), (l = { ...t }), (a = !0));
    },
    UPDATE_CONSENTS: function (e) {
        let { consents: t, userId: n } = e;
        if (null == n) return !1;
        (u(n), (l = { ...t }), (a = !0));
    },
    SET_CONSENT_REQUIRED: function (e) {
        o = e.consentRequired;
    },
    LOGOUT: _,
    MULTI_ACCOUNT_SWITCH_START: _,
});
n.d(t, {}, { A: f });
