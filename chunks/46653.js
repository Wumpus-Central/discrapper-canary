let i, r;
(n.d(t, { default: () => eu }), n(321073), n(142703));
var a = n(247775),
    s = n(80703),
    l = n(855986),
    o = n(506774),
    d = n(73153),
    c = n(181658),
    u = n(155718);
new (n(683588).K)();
var _ = n(15552),
    E = n(53943),
    A = n(626584),
    f = n(620632),
    h = n(652215),
    I = n(976860);
let p = function () {
    return !0;
};
var m = n(252919),
    g = n(129230),
    T = n(612181),
    S = n(856383),
    N = n(115036),
    C = n(536802),
    O = n(204925);
let R = new A.A("AuthenticationStore"),
    L = "fingerprint",
    y = "installation_id_v3",
    D = "user_id_cache",
    b = null,
    v = null,
    P = null,
    M = null,
    U = null,
    w = null,
    G = null,
    x = null,
    k = h.aUe.NONE,
    F = !1,
    B = [],
    V = "",
    H = !1,
    j = null,
    W = !1,
    Y = !1,
    K = null,
    $ = null,
    z = !1,
    X = !1,
    q = !1,
    Q = [];
function J(e) {
    let t = null != a.getToken(),
        n = null != o.w.get(h.ilC);
    R.verbose(e, { tokenManagerHasToken: t, storageHasToken: n });
}
function Z() {
    let e = o.w.get(y);
    if (null != e && e.length > 0) return e;
    let t = o.w.get("analytics_installation");
    return null != t && t.length > 0 ? (o.w.set(y, t), t) : null;
}
function ee() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    if (((U = o.w.get(L)), (G = Z()), null != K)) return K;
    let t = null != U ? U : a.getToken();
    return !(0, I.m)() || (!e && null != t) || N.A.isHandoffAvailable()
        ? Promise.resolve()
        : et({ withGuildExperiments: !0 });
}
function et(e) {
    let { withGuildExperiments: t } = e,
        n = {},
        i = g.default.getSuperPropertiesBase64();
    return (
        null != i && (n["X-Super-Properties"] = i),
        null != U && (n["X-Fingerprint"] = U),
        null != G && (n["X-Installation-ID"] = G),
        (K = (function (e) {
            let { withGuildExperiments: t, headers: n, context: i } = e;
            return f.Bo.get({
                url: h.Rsh.EXPERIMENTS,
                query: { with_guild_experiments: t },
                headers: n,
                context: i,
                retries: 3,
                oldFormErrors: !0,
                rejectWithError: !1,
            });
        })({ withGuildExperiments: t, headers: n, context: { location: (0, I.SB)() } }).then(
            (e) => {
                let { fingerprint: t, assignments: n, guild_experiments: i, installation: r } = e.body;
                (null != r && r.length > 0 && d.h.dispatch({ type: "INSTALLATION_ID", installation: r }),
                    t && d.h.dispatch({ type: "FINGERPRINT", fingerprint: t }),
                    d.h.dispatch({
                        type: "EXPERIMENTS_FETCH_SUCCESS",
                        fingerprint: t,
                        experiments: n,
                        guildExperiments: i,
                    }),
                    (K = null));
            },
            () => {
                ((K = null), d.h.dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" }));
            },
        ))
    );
}
function en() {
    ((w = U), (U = null), o.w.remove(L));
}
function ei(e, t) {
    (J("setAuthToken called."), (null == t || t !== b) && a.removeAnalyticsToken(), a.setToken(e, t));
}
function er(e) {
    ((x = e), a.setAnalyticsToken(e));
}
function ea() {
    return (J("removeAuthToken called."), a.removeAnalyticsToken(), a.removeToken());
}
function es() {
    let e = [];
    (null != j && e.push({ type: "webauthn", challenge: j }),
        W && e.push({ type: "totp" }),
        Y && e.push({ type: "backup" }),
        H && e.push({ type: "sms" }),
        (Q = e));
}
function el(e) {
    let { installation: t } = e;
    if (null != G && G.length > 0) return !1;
    ((G = t), p() && o.w.set(y, t));
}
function eo() {
    ((F = !0),
        ed(),
        d.h.wait(() => {
            (0, I.pX)(h.BVt.REGISTER);
        }));
}
function ed(e) {
    J("handleLogout called.");
    let t = ea();
    (e?.isSwitchingAccount || (t && en(), ee()),
        l.Ay.PersistedStore.clearAll({
            omit: [
                "InstallationManagerStore",
                "AgeGateStore",
                "NativePermissionsStore",
                "MultiAccountStore",
                "DraftStore",
                "ChannelTabsStore",
                "OverlayStoreV2",
                "StreamerModeStore",
                "LoginRequiredActionStore",
                "LayoutStore",
                "OverlaySettingsStore",
                "ApexExperimentStore",
                "AccessibilityStore",
                "DerivedQosDataStore",
            ],
            type: e?.isSwitchingAccount ? "user-data-only" : "all",
        }),
        l.Ay.Store.removeAllConditionalListeners(),
        C.A.clearAll(),
        E.IU(),
        S.A.clearUser(),
        o.w.remove(D),
        (b = null),
        (v = null),
        (k = e?.isSwitchingAccount ? h.aUe.LOGGING_IN : h.aUe.NONE),
        (V = ""),
        (j = null),
        (H = !1),
        (X = !1),
        (q = !1),
        es());
}
class ec extends l.Ay.Store {
    static displayName = "AuthenticationStore";
    initialize() {
        if (((b = o.w.get(D)), (G = Z()), null == a.getToken())) {
            let t = null == G || 0 === G.length,
                i = ee();
            if (t) {
                function e() {
                    Promise.resolve()
                        .then(n.bind(n, 620233))
                        .then((e) => {
                            let { fetchInstallationExperiments: t } = e;
                            return t(null);
                        });
                }
                i.then(e, e);
            }
        }
        this.addChangeListener(() => void 0);
    }
    getLoginStatus() {
        return k;
    }
    getId() {
        return b;
    }
    getSessionId() {
        return v;
    }
    getAuthSessionIdHash() {
        return P;
    }
    getStaticAuthSessionId() {
        return M;
    }
    getToken() {
        return (0, T.g)();
    }
    isAuthenticated() {
        return (0, T.w)();
    }
    getFingerprint() {
        return U;
    }
    getInstallationForTracking() {
        return p() ? G : null;
    }
    getAnalyticsToken() {
        return x ?? a.getAnalyticsToken();
    }
    getMFATicket() {
        return V;
    }
    getMFAMethods() {
        return Q;
    }
    getLoginInstanceId() {
        return r;
    }
    hasTOTPEnabled() {
        return B.includes(u.Wq.TOTP);
    }
    getCredentials() {
        if (null == i) throw Error("no credentials");
        return i;
    }
    allowLogoutRedirect() {
        return !F;
    }
    getSuspendedUserToken() {
        return $;
    }
    isSuspendedUserTokenExpired() {
        return null != $ && z;
    }
    getIsPasswordlessActive() {
        return X;
    }
    attemptedPasswordLogin() {
        return q;
    }
}
let eu = new ec(
    d.h,
    {
        CONNECTION_OPEN: function (e) {
            let {
                user: t,
                sessionId: n,
                authSessionIdHash: i,
                analyticsToken: r,
                auth: a,
                staticAuthSessionId: s,
                apexExperiments: l,
            } = e;
            (J("handleConnectionOpen called"),
                S.A.setUser(t.id, t.username, t.email ?? void 0, (0, m.A)(t)),
                (v = n),
                (P = i),
                (M = s),
                er(r),
                (b = t.id),
                void 0 !== a && (B = a.authenticator_types),
                o.w.set(D, t.id),
                l?.installation != null && el({ type: "INSTALLATION_ID", installation: l.installation }));
        },
        OVERLAY_INITIALIZE: function (e) {
            let { user: t, sessionId: n, analyticsToken: i, token: r } = e;
            (S.A.setUser(t.id, t.username, t.email ?? void 0, (0, m.A)(t)),
                (v = n),
                (x = i),
                ei(r, t.id),
                null != i && er(i),
                en(),
                (b = t.id),
                o.w.set(D, t.id));
        },
        CONNECTION_CLOSED: function (e) {
            let { code: t } = e;
            J(`handleConnectionClosed called with code ${t}.`);
            let i = n(192308).kB;
            if (4004 === t) {
                if (F || i(O.jc) || i(O.Uy)) return void eo();
                (g.default.track(h.HAw.APP_USER_DEAUTHENTICATED, { user_id: o.w.get(D) }),
                    ed(),
                    setImmediate(() => (0, I.pX)(h.BVt.DEFAULT_LOGGED_OUT)));
            }
        },
        AUTH_SESSION_CHANGE: function (e) {
            let { authSessionIdHash: t } = e;
            null != t && (P = t);
        },
        LOGIN: function (e) {
            let { isPasswordAttempt: t } = e;
            ((k = h.aUe.LOGGING_IN), (q = q || !0 === t));
        },
        LOGIN_SUCCESS: function (e) {
            let { token: t } = e;
            ((k = h.aUe.NONE), ei(t), en(), (V = ""), (H = !1), (j = null), (r = null), es(), (X = !1), ($ = null));
        },
        LOGIN_FAILURE: function (e) {
            let { error: t } = e;
            ((V = ""),
                (H = !1),
                (j = null),
                (r = null),
                es(),
                (k = null != (0, _.p)(t).date_of_birth ? h.aUe.LOGIN_AGE_GATE : h.aUe.NONE));
        },
        LOGIN_MFA_STEP: function (e) {
            let { ticket: t, sms: n, webauthn: i, backup: a, totp: s, loginInstanceId: l } = e;
            (null != t && ((V = t), (H = n), (j = i ?? null), (Y = a), (W = s), (r = l), es()), (k = h.aUe.MFA_STEP));
        },
        LOGIN_MFA: function () {
            k = h.aUe.LOGGING_IN_MFA;
        },
        LOGIN_ACCOUNT_SCHEDULED_FOR_DELETION: function (e) {
            ((k = h.aUe.ACCOUNT_SCHEDULED_FOR_DELETION), (i = e.credentials));
        },
        LOGIN_ACCOUNT_DISABLED: function (e) {
            ((k = h.aUe.ACCOUNT_DISABLED), (i = e.credentials));
        },
        LOGIN_PASSWORD_RECOVERY_PHONE_VERIFICATION: function (e) {
            ((k = h.aUe.PASSWORD_RECOVERY_PHONE_VERIFICATION), (i = e.credentials));
        },
        LOGIN_PHONE_IP_AUTHORIZATION_REQUIRED: function (e) {
            ((k = h.aUe.PHONE_IP_AUTHORIZATION), (i = e.credentials));
        },
        LOGIN_RESET: function (e) {
            let { isMultiAccount: t } = e;
            ((k = h.aUe.NONE), (V = ""), (H = !1), (j = null), (r = null), (i = null), t || (es(), ea(), ee(!1)));
        },
        LOGIN_STATUS_RESET: function () {
            k = h.aUe.NONE;
        },
        LOGIN_SUSPENDED_USER: function (e) {
            let { suspendedUserToken: t } = e;
            ((X = !1), ($ = t), (z = !1), setImmediate(() => (0, I.pX)(h.BVt.ACCOUNT_STANDING)));
        },
        LOGOUT: ed,
        FINGERPRINT: function (e) {
            let t = e.fingerprint;
            null == U
                ? null != t
                    ? (g.default.track(h.HAw.USER_FINGERPRINT_CHANGED, {
                          old_fingerprint: null != w ? (0, s.d)(w) : null,
                          new_fingerprint: (0, s.d)(t),
                      }),
                      (U = t),
                      (w = t),
                      o.w.set(L, U))
                    : ee()
                : null != t &&
                  U !== t &&
                  g.default.track(h.HAw.EXTERNAL_FINGERPRINT_DROPPED, {
                      fingerprint: (0, s.d)(U),
                      dropped_fingerprint: (0, s.d)(t),
                  });
        },
        INSTALLATION_ID: el,
        REGISTER_SUCCESS: function (e) {
            let { token: t } = e;
            (ei(t), en());
        },
        FORGOT_PASSWORD_REQUEST: function () {
            k = h.aUe.FORGOT_PASSWORD;
        },
        FORGOT_PASSWORD_SENT: function () {
            k = h.aUe.NONE;
        },
        UPDATE_TOKEN: function (e) {
            let { token: t, userId: n } = e;
            (J("handleUpdateToken called"), ei(t, n), en());
        },
        EXPERIMENTS_FETCH: (e) => {
            et(e);
        },
        CURRENT_USER_UPDATE: function (e) {
            let { user: t } = e;
            ((b = t.id), void 0 !== t.authenticator_types && (B = t.authenticator_types), o.w.set(D, t.id));
        },
        AGE_GATE_LOGOUT_UNDERAGE_NEW_USER: eo,
        CLOSE_SUSPENDED_USER: function () {
            (($ = null), (k = h.aUe.NONE), ed(), setImmediate(() => (0, I.pX)(h.BVt.DEFAULT_LOGGED_OUT)));
        },
        SUSPENDED_USER_TOKEN_EXPIRED: function () {
            if (null == $ || z) return !1;
            z = !0;
        },
        PASSWORDLESS_FAILURE: function (e) {
            let { error: t } = e;
            ((V = ""),
                (H = !1),
                (j = null),
                (X = !1),
                (r = null),
                (k = t instanceof c.A && null != (0, _.W)(t).date_of_birth ? h.aUe.LOGIN_AGE_GATE : h.aUe.NONE));
        },
        PASSWORDLESS_START: function () {
            X = !0;
        },
    },
    d.A.Early,
);
