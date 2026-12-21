var i = n(620632),
    r = n(136857),
    a = n(295562),
    s = n(626584),
    l = n(949192),
    o = n(818348),
    d = n(146587);
let c = new s.A("ClientBillingError"),
    u = "staging" === window.GLOBAL_ENV.RELEASE_CHANNEL,
    _ = {
        payment_method_confirmation: "PaymentMethodConfirmation",
        payment_confirmation: "PaymentConfirmation",
        submit_address_step: "SubmitAddressStep",
        payment_element_setup: "PaymentElementSetup",
        express_checkout_vault: "ExpressCheckoutAddPaymentMethod",
        express_checkout_load: "ExpressCheckoutLoad",
        payment_authentication: "PaymentAuthentication",
        braintree_tokenize: "BraintreeTokenize",
        gateway_sdk_init: "GatewaySdkInit",
        stripe_load: "StripeLoad",
        order_create: "OrderCreate",
        order_sync: "OrderSync",
        order_sign: "OrderSign",
        order_fetch: "OrderFetch",
        order_signing_reopen_next_action: "OrderSigningReopenNextAction",
        subscription_plans_fetch: "SubscriptionPlansFetch",
    },
    E = {
        STRIPE_ERROR_TYPES: new Set(["card_error", "api_connection_error", "validation_error"]),
        STRIPE_ERROR_CODES: new Set([
            "email_invalid",
            "tax_id_invalid",
            "invalid_owner_name",
            "consumer_session_credentials_invalid",
            "consumer_session_expired",
            "rate_limit_exceeded",
            "payment_intent_payment_attempt_failed",
            "payment_method_provider_decline",
            "setup_intent_authentication_failure",
            "payment_intent_authentication_failure",
        ]),
    },
    f = new Set([r.Ay.Fields.CARD_NUMBER, r.Ay.Fields.CARD_CVC, r.Ay.Fields.CARD_EXPIRATION_DATE]),
    A = ["google_pay.", "apple_pay."],
    h = new Set(["BraintreeError", "AdyenCheckoutError"]),
    I = /Failed to fetch|NetworkError|Load failed|Failed to load Stripe\.js/,
    p = new Set([
        "PAYPAL_TOKENIZATION_REQUEST_ACTIVE",
        "VENMO_TOKENIZATION_REQUEST_ACTIVE",
        "PAYPAL_POPUP_OPEN_FAILED",
        "CLIENT_GATEWAY_NETWORK",
    ]);
function m(e, t) {
    if ("object" != typeof e || null === e) return null;
    let n = e[t];
    return "string" == typeof n ? n : null;
}
function g(e) {
    return e instanceof Error || (null != m(e, "name") && null != m(e, "message"));
}
let T = [
    [/authentication/gi, "verification"],
    [/authoriz/gi, "approv"],
    [/token/gi, "tokn"],
    [/email/gi, "e_mail"],
];
function S(e) {
    return T.reduce((e, t) => {
        let [n, i] = t;
        return e.replace(n, (e) => (e === e.toUpperCase() ? i.toUpperCase() : i));
    }, e);
}
function N(e) {
    return Object.fromEntries(
        Object.entries(e).map((e) => {
            let [t, n] = e;
            return "string" == typeof n
                ? [t, S(n)]
                : Array.isArray(n)
                  ? [t, n.map((e) => ("string" == typeof e ? S(e) : e))]
                  : [t, n];
        }),
    );
}
function C(e) {
    return e
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .slice(0, 48);
}
class O extends Error {
    classification;
    key;
    shouldReport;
    source;
    cause;
    constructor(e, t) {
        let n = O.classify(t);
        (super(O.getSentryMessage(n)),
            (this.classification = n),
            (this.source = e),
            (this.key = O.getKeyFor(this.classification)),
            (this.shouldReport = this.getShouldReport()),
            (this.cause = n.error instanceof Error ? n.error : void 0),
            (this.name = `${_[e.site]}Error[${this.key}]`));
    }
    static report(e, t, n) {
        let i = new O(e, t);
        "function" == typeof Error.captureStackTrace && Error.captureStackTrace(i, O.report);
        let r = i.getSentryOptions(n),
            a = { fingerprint: r.fingerprint, tags: r.tags, ...(u ? { extra: r.extra } : {}) };
        return (
            i.shouldReport
                ? (c.error("reporting error to Sentry:", i.name, a), (0, l.pM)(i, r))
                : c.info("skipping Sentry report:", i.name, a),
            i
        );
    }
    static classify(e) {
        if (e instanceof r.Ay && e.cause instanceof Error) return O.classify(e.cause);
        if (e instanceof r.Ay) return { shape: "billing_error", error: e };
        if ((0, l.Lt)(e)) return { shape: "stripe_error", error: e };
        if (e instanceof i.oh) return { shape: "http_error", error: e };
        if ("object" == typeof e && null !== e && "body" in e && "number" == typeof e.status)
            return { shape: "billing_error", error: new r.Ay(e) };
        if ("string" == typeof e) return { shape: "string", error: e };
        let t = m(e, "code");
        return null != t && A.some((e) => t.startsWith(e))
            ? { shape: "stripe_wallet_exception", error: e }
            : null != t && g(e) && h.has(e.name)
              ? { shape: "gateway_sdk_error", error: e }
              : g(e)
                ? { shape: "error", error: e }
                : { shape: "unknown", error: e };
    }
    static getBillingErrorFieldNames(e) {
        return Object.keys(e.fields)
            .filter((e) => "_misc" !== e)
            .sort();
    }
    static getSentryMessage(e) {
        switch (e.shape) {
            case "string":
                return e.error;
            case "stripe_error": {
                let { type: t, code: n, message: i } = e.error,
                    r = null != n ? `Stripe ${t} (${n})` : `Stripe ${t}`;
                return null != i && "" !== i ? `${r}: ${i}` : r;
            }
            case "billing_error": {
                let { code: t, status: n } = e.error,
                    i = O.getBillingErrorFieldNames(e.error);
                if (i.length > 0) return `BillingError (field error: ${i.join(", ")})`;
                return t > 0 ? `BillingError (code: ${t})` : `BillingError${null != n ? ` (HTTP ${n})` : ""}`;
            }
            case "stripe_wallet_exception":
                return `Stripe Wallet Exception (code: ${e.error.code})`;
            default: {
                let t = m(e.error, "message");
                return null != t && "" !== t ? t : O.getKeyFor(e);
            }
        }
    }
    static getKeyFor(e) {
        switch (e.shape) {
            case "billing_error": {
                let { error: t } = e,
                    n = O.getBillingErrorFieldNames(t);
                if (n.length > 0) return `field_error:${n.join("+")}`;
                if (t.code > 0) return String(t.code);
                if (null != t.status) return `http_${t.status}`;
                let i = m(t, "name");
                return null != i ? i : "unknown";
            }
            case "stripe_error": {
                let { error: t } = e;
                return null == t.code ? t.type : `${t.type}:${t.code}`;
            }
            case "http_error":
                return `http_${e.error.status}`;
            case "stripe_wallet_exception":
                return e.error.code;
            case "gateway_sdk_error":
                return `${C(e.error.name)}:${e.error.code}`;
            case "string":
                return C(e.error);
            case "error":
                return e.error.name;
            case "unknown":
                return "unknown";
        }
    }
    static isClosedCaptcha(e) {
        return (e instanceof r.Ay ? e.cause : e) instanceof a.CaptchaCancelError;
    }
    getShouldReport() {
        let { classification: e } = this;
        if (O.isClosedCaptcha(e.error)) return !1;
        switch (e.shape) {
            case "billing_error": {
                let { error: t } = e;
                if (t.code === r.Ay.ErrorCodes.INVALID_PAYMENT_SOURCE) return !1;
                if (O.getBillingErrorFieldNames(t).some((e) => !f.has(e))) return !0;
                return !(0, l.gr)(t);
            }
            case "stripe_error": {
                let { error: t } = e;
                if (E.STRIPE_ERROR_TYPES.has(t.type)) return !1;
                if ("invalid_request_error" !== t.type) return !0;
                if (null != t.code && E.STRIPE_ERROR_CODES.has(t.code)) return !1;
                if ("setup_intent_unexpected_state" === t.code && null != t.setup_intent)
                    return "canceled" !== t.setup_intent.status;
                if ("payment_intent_unexpected_state" === t.code && null != t.payment_intent)
                    return "canceled" !== t.payment_intent.status;
                if (null != t.code) return !0;
                return !this.isStripeWalletSelected();
            }
            case "http_error":
                return !(0, l.gr)(e.error);
            case "stripe_wallet_exception":
                return !1;
            case "error": {
                let { name: t, message: n } = e.error;
                if ("LinkJsError" === t && n.includes("ljs002")) return !1;
                return !I.test(n);
            }
            case "gateway_sdk_error":
                return !p.has(e.error.code);
            case "string":
            case "unknown":
                return !0;
        }
    }
    isStripeWalletSelected() {
        return !!this.source.isStripeWallet || this.source.selectedElementType === o.he.PAYMENT_REQUEST;
    }
    getApiError() {
        let { classification: e } = this;
        switch (e.shape) {
            case "billing_error":
                return e.error;
            case "http_error":
                return new r.Ay(e.error);
            case "stripe_error":
            case "stripe_wallet_exception":
            case "gateway_sdk_error":
            case "string":
            case "error":
            case "unknown":
                return null;
        }
    }
    getErrorTags() {
        let { classification: e } = this;
        switch (e.shape) {
            case "billing_error":
                return {
                    error_code: String(e.error.code),
                    has_field_error: String(O.getBillingErrorFieldNames(e.error).length > 0),
                    http_status: null != e.error.status ? String(e.error.status) : null,
                };
            case "stripe_error":
                return {
                    stripe_error_type: e.error.type,
                    stripe_error_code: e.error.code,
                    stripe_decline_code: e.error.decline_code,
                    setup_intent_status: null != e.error.setup_intent ? e.error.setup_intent.status : null,
                    payment_intent_status: null != e.error.payment_intent ? e.error.payment_intent.status : null,
                };
            case "http_error":
                return { http_status: String(e.error.status) };
            case "stripe_wallet_exception":
                return { wallet_code: e.error.code };
            case "gateway_sdk_error":
                return { gateway_error_name: e.error.name, gateway_error_code: e.error.code };
            case "error":
                return { error_name: e.error.name };
            case "string":
            case "unknown":
                return {};
        }
    }
    getRawErrorExtra() {
        let { classification: e } = this;
        switch (e.shape) {
            case "billing_error": {
                let { code: t, status: n, message: i } = e.error;
                return {
                    raw_error: N({ code: t, status: n, message: i, fields: O.getBillingErrorFieldNames(e.error) }),
                };
            }
            case "stripe_error": {
                let { type: t, code: n, decline_code: i, param: r, doc_url: a, message: s } = e.error;
                return { raw_error: N({ type: t, code: n, decline_code: i, param: r, doc_url: a, message: s }) };
            }
            case "http_error": {
                let { status: t, method: n, message: i } = e.error;
                return { raw_error: N({ status: t, method: n, message: i }) };
            }
            case "stripe_wallet_exception": {
                let { code: t, message: n } = e.error;
                return { raw_error: N({ code: t, message: n }) };
            }
            case "gateway_sdk_error": {
                let { name: t, code: n, message: i } = e.error;
                return { raw_error: N({ name: t, code: n, message: i }) };
            }
            case "error": {
                let { name: t, message: n } = e.error;
                return { raw_error: N({ name: t, message: n }) };
            }
            case "string":
                return {};
            case "unknown":
                return null != e.error
                    ? N({ raw_error_keys: Object.keys(e.error), raw_error_message: m(e.error, "message") })
                    : {};
        }
    }
    getUserFacingBillingError() {
        let { returnFallbackBillingError: e = !1 } =
                arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            { customerMessage: t } = this.source;
        if (null != t) return new r.Ay(t);
        if ("billing_error" === this.classification.shape) return this.classification.error;
        let n = this.getApiError();
        return n?.status != null && n.status < 500 && (n.code > 0 || 429 === n.status)
            ? n
            : e
              ? new r.Ay(d.intl.string(d.t["5mlOCW"]))
              : null;
    }
    getUserFacingMessage() {
        return this.getUserFacingBillingError({ returnFallbackBillingError: !0 }).message;
    }
    getSentryOptions(e) {
        let { site: t, selectedElementType: n, tags: i, extra: r } = this.source;
        return {
            tags: Object.fromEntries(
                Object.entries({
                    source: t,
                    error_shape: this.classification.shape,
                    error_key: this.key,
                    ...this.getErrorTags(),
                    selected_element_type: null != n ? o.he[n] : null,
                    ...i,
                }).filter((e) => {
                    let [t, n] = e;
                    return null != n;
                }),
            ),
            fingerprint: [t, this.key],
            extra: { ...r, ...e, ...this.getRawErrorExtra() },
        };
    }
}
n.d(t, {}, { r: O });
