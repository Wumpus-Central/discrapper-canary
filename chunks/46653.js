let i, r;
(n.d(t, { default: () => ef }), n(321073), n(142703));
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
    O = n(204925),
    R = n(855554);
let y = new A.A("AuthenticationStore"),
    L = "fingerprint",
    b = "installation_id_v3",
    D = "user_id_cache",
    v = null,
    P = null,
    M = null,
    U = null,
    w = null,
    G = null,
    x = null,
    k = null,
    F = h.aUe.NONE,
    B = !1,
    V = [],
    H = "",
    j = !1,
    W = null,
    Y = !1,
    K = !1,
    $ = null,
    z = null,
    X = !1,
    q = !1,
    Q = !1,
    J = [];
function Z(e) {
    let t = null != a.getToken(),
        n = null != o.w.get(h.ilC);
    y.verbose(e, { tokenManagerHasToken: t, storageHasToken: n });
}
function ee() {
    let { migrateLegacy: e = !0 } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = o.w.get(b);
    if (null != t && t.length > 0) return t;
    let n = o.w.get("analytics_installation");
    return null != n && n.length > 0 ? (e && o.w.set(b, n), n) : null;
}
function et() {
    return p() ? x : null;
}
function en() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    if (((w = o.w.get(L)), (x = ee()), null != $)) return $;
    let t = null != w ? w : a.getToken();
    return !(0, I.m)() || (!e && null != t) || N.A.isHandoffAvailable()
        ? Promise.resolve()
        : ei({ withGuildExperiments: !0 });
}
function ei(e) {
    let { withGuildExperiments: t } = e,
        n = {},
        i = g.default.getSuperPropertiesBase64();
    (null != i && (n["X-Super-Properties"] = i), null != w && (n["X-Fingerprint"] = w));
    let r = et();
    return (
        null != r && (n["X-Installation-ID"] = r),
        ($ = (async function () {
            let e;
            try {
                e = await (function (e) {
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
                })({ withGuildExperiments: t, headers: n, context: { location: (0, I.SB)() } });
            } catch {
                (($ = null), d.h.dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" }));
                return;
            }
            let { fingerprint: i, assignments: a, guild_experiments: s, installation: l } = e.body;
            ("string" == typeof l &&
                l.length > 0 &&
                d.h.dispatch({
                    type: "INSTALLATION_ID",
                    installation: l,
                    ...(null != r ? { previousInstallation: r } : {}),
                }),
                i && d.h.dispatch({ type: "FINGERPRINT", fingerprint: i }),
                d.h.dispatch({
                    type: "EXPERIMENTS_FETCH_SUCCESS",
                    fingerprint: i,
                    experiments: a,
                    guildExperiments: s,
                }),
                ($ = null),
                null != r && "string" == typeof l && l !== r && l === et() && (await er()));
        })())
    );
}
async function er() {
    let { fetchInstallationExperiments: e } = await Promise.resolve().then(n.bind(n, 620233));
    await e(null, { refresh: !0 });
}
function ea() {
    ((G = w), (w = null), o.w.remove(L));
}
function es(e, t) {
    (Z("setAuthToken called."), (null == t || t !== v) && a.removeAnalyticsToken(), a.setToken(e, t));
}
function el(e) {
    ((k = e), a.setAnalyticsToken(e));
}
function eo() {
    return (Z("removeAuthToken called."), a.removeAnalyticsToken(), a.removeToken());
}
function ed() {
    let e = [];
    (null != W && e.push({ type: "webauthn", challenge: W }),
        Y && e.push({ type: "totp" }),
        K && e.push({ type: "backup" }),
        j && e.push({ type: "sms" }),
        (J = e));
}
function ec(e) {
    let { installation: t, previousInstallation: n } = e,
        i = "" === x ? void 0 : (x ?? void 0);
    if ("" === t || t === i) return !1;
    let r = p();
    {
        if (null != n && !r) return !1;
        let e = r ? o.w.get(b) : void 0;
        if (null != e && "" !== e && e !== n) return e !== i && ((x = e), void er());
        if ((i ?? (null != n ? ee({ migrateLegacy: !1 }) : null) ?? void 0) !== n) return !1;
    }
    ((x = t), r && o.w.set(b, t));
}
function eu(e) {
    let { apexExperiments: t, previousInstallation: n } = e;
    return (
        t?.installation != null &&
        ec({ type: "INSTALLATION_ID", installation: t.installation, previousInstallation: n })
    );
}
function e_() {
    ((B = !0),
        eE(),
        d.h.wait(() => {
            (0, I.pX)(h.BVt.REGISTER);
        }));
}
function eE(e) {
    Z("handleLogout called.");
    let t = eo();
    (e?.isSwitchingAccount || (t && ea(), en(), o.w.remove(R.L)),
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
        (v = null),
        (P = null),
        (F = e?.isSwitchingAccount ? h.aUe.LOGGING_IN : h.aUe.NONE),
        (H = ""),
        (W = null),
        (j = !1),
        (q = !1),
        (Q = !1),
        ed());
}
class eA extends l.Ay.Store {
    static displayName = "AuthenticationStore";
    initialize() {
        if (((v = o.w.get(D)), (x = ee()), null == a.getToken())) {
            let e = null == x || 0 === x.length,
                t = en();
            e &&
                (async function (e) {
                    try {
                        await e;
                    } catch {}
                    let { fetchInstallationExperiments: t } = await Promise.resolve().then(n.bind(n, 620233));
                    await t(null);
                })(t);
        }
        this.addChangeListener(() => void 0);
    }
    getLoginStatus() {
        return F;
    }
    getId() {
        return v;
    }
    getSessionId() {
        return P;
    }
    getAuthSessionIdHash() {
        return M;
    }
    getStaticAuthSessionId() {
        return U;
    }
    getToken() {
        return (0, T.g)();
    }
    isAuthenticated() {
        return (0, T.w)();
    }
    getFingerprint() {
        return w;
    }
    getInstallationForTracking() {
        return et();
    }
    getAnalyticsToken() {
        return k ?? a.getAnalyticsToken();
    }
    getMFATicket() {
        return H;
    }
    getMFAMethods() {
        return J;
    }
    getLoginInstanceId() {
        return r;
    }
    hasTOTPEnabled() {
        return V.includes(u.Wq.TOTP);
    }
    getCredentials() {
        if (null == i) throw Error("no credentials");
        return i;
    }
    allowLogoutRedirect() {
        return !B;
    }
    getSuspendedUserToken() {
        return z;
    }
    isSuspendedUserTokenExpired() {
        return null != z && X;
    }
    getIsPasswordlessActive() {
        return q;
    }
    attemptedPasswordLogin() {
        return Q;
    }
}
let ef = new eA(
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
                previousInstallation: d,
            } = e;
            (Z("handleConnectionOpen called"),
                S.A.setUser(t.id, t.username, t.email ?? void 0, (0, m.A)(t)),
                (P = n),
                (M = i),
                (U = s),
                el(r),
                (v = t.id),
                void 0 !== a && (V = a.authenticator_types),
                o.w.set(D, t.id),
                eu({ apexExperiments: l, previousInstallation: d }));
        },
        CONNECTION_OPEN_STATE_UPDATE: (e) => eu(e),
        OVERLAY_INITIALIZE: function (e) {
            let { user: t, sessionId: n, analyticsToken: i, token: r } = e;
            (S.A.setUser(t.id, t.username, t.email ?? void 0, (0, m.A)(t)),
                (P = n),
                (k = i),
                es(r, t.id),
                null != i && el(i),
                ea(),
                (v = t.id),
                o.w.set(D, t.id));
        },
        CONNECTION_CLOSED: function (e) {
            let { code: t } = e;
            Z(`handleConnectionClosed called with code ${t}.`);
            let i = n(192308).kB;
            if (4004 === t) {
                if (B || i(O.jc) || i(O.Uy)) return void e_();
                (g.default.track(h.HAw.APP_USER_DEAUTHENTICATED, { user_id: o.w.get(D) }),
                    eE(),
                    setImmediate(() => (0, I.pX)(h.BVt.DEFAULT_LOGGED_OUT)));
            }
        },
        AUTH_SESSION_CHANGE: function (e) {
            let { authSessionIdHash: t } = e;
            null != t && (M = t);
        },
        LOGIN: function (e) {
            let { isPasswordAttempt: t } = e;
            ((F = h.aUe.LOGGING_IN), (Q = Q || !0 === t));
        },
        LOGIN_SUCCESS: function (e) {
            let { token: t } = e;
            ((F = h.aUe.NONE), es(t), ea(), (H = ""), (j = !1), (W = null), (r = null), ed(), (q = !1), (z = null));
        },
        LOGIN_FAILURE: function (e) {
            let { error: t } = e;
            ((H = ""),
                (j = !1),
                (W = null),
                (r = null),
                ed(),
                (F = null != (0, _.p)(t).date_of_birth ? h.aUe.LOGIN_AGE_GATE : h.aUe.NONE));
        },
        LOGIN_MFA_STEP: function (e) {
            let { ticket: t, sms: n, webauthn: i, backup: a, totp: s, loginInstanceId: l } = e;
            (null != t && ((H = t), (j = n), (W = i ?? null), (K = a), (Y = s), (r = l), ed()), (F = h.aUe.MFA_STEP));
        },
        LOGIN_MFA: function () {
            F = h.aUe.LOGGING_IN_MFA;
        },
        LOGIN_ACCOUNT_SCHEDULED_FOR_DELETION: function (e) {
            ((F = h.aUe.ACCOUNT_SCHEDULED_FOR_DELETION), (i = e.credentials));
        },
        LOGIN_ACCOUNT_DISABLED: function (e) {
            ((F = h.aUe.ACCOUNT_DISABLED), (i = e.credentials));
        },
        LOGIN_PASSWORD_RECOVERY_PHONE_VERIFICATION: function (e) {
            ((F = h.aUe.PASSWORD_RECOVERY_PHONE_VERIFICATION), (i = e.credentials));
        },
        LOGIN_PHONE_IP_AUTHORIZATION_REQUIRED: function (e) {
            ((F = h.aUe.PHONE_IP_AUTHORIZATION), (i = e.credentials));
        },
        LOGIN_RESET: function (e) {
            let { isMultiAccount: t } = e;
            ((F = h.aUe.NONE), (H = ""), (j = !1), (W = null), (r = null), (i = null), t || (ed(), eo(), en(!1)));
        },
        LOGIN_STATUS_RESET: function () {
            F = h.aUe.NONE;
        },
        LOGIN_SUSPENDED_USER: function (e) {
            let { suspendedUserToken: t } = e;
            ((q = !1), (z = t), (X = !1), setImmediate(() => (0, I.pX)(h.BVt.ACCOUNT_STANDING)));
        },
        LOGOUT: eE,
        FINGERPRINT: function (e) {
            let t = e.fingerprint;
            null == w
                ? null != t
                    ? (g.default.track(h.HAw.USER_FINGERPRINT_CHANGED, {
                          old_fingerprint: null != G ? (0, s.d)(G) : null,
                          new_fingerprint: (0, s.d)(t),
                      }),
                      (w = t),
                      (G = t),
                      o.w.set(L, w))
                    : en()
                : null != t &&
                  w !== t &&
                  g.default.track(h.HAw.EXTERNAL_FINGERPRINT_DROPPED, {
                      fingerprint: (0, s.d)(w),
                      dropped_fingerprint: (0, s.d)(t),
                  });
        },
        INSTALLATION_ID: ec,
        REGISTER_SUCCESS: function (e) {
            let { token: t } = e;
            (es(t), ea());
        },
        FORGOT_PASSWORD_REQUEST: function () {
            F = h.aUe.FORGOT_PASSWORD;
        },
        FORGOT_PASSWORD_SENT: function () {
            F = h.aUe.NONE;
        },
        UPDATE_TOKEN: function (e) {
            let { token: t, userId: n } = e;
            (Z("handleUpdateToken called"), es(t, n), ea());
        },
        EXPERIMENTS_FETCH: (e) => {
            ei(e);
        },
        CURRENT_USER_UPDATE: function (e) {
            let { user: t } = e;
            ((v = t.id), void 0 !== t.authenticator_types && (V = t.authenticator_types), o.w.set(D, t.id));
        },
        AGE_GATE_LOGOUT_UNDERAGE_NEW_USER: e_,
        CLOSE_SUSPENDED_USER: function () {
            ((z = null), (F = h.aUe.NONE), eE(), setImmediate(() => (0, I.pX)(h.BVt.DEFAULT_LOGGED_OUT)));
        },
        SUSPENDED_USER_TOKEN_EXPIRED: function () {
            if (null == z || X) return !1;
            X = !0;
        },
        PASSWORDLESS_FAILURE: function (e) {
            let { error: t } = e;
            ((H = ""),
                (j = !1),
                (W = null),
                (q = !1),
                (r = null),
                (F = t instanceof c.A && null != (0, _.W)(t).date_of_birth ? h.aUe.LOGIN_AGE_GATE : h.aUe.NONE));
        },
        PASSWORDLESS_START: function () {
            q = !0;
        },
    },
    d.A.Early,
);
