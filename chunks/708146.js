var i = n(620632),
    r = n(136857),
    a = n(295562),
    s = n(626584),
    l = n(949192),
    o = n(818348),
    d = n(792996);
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
    E = new Set(["card_error", "api_connection_error", "validation_error"]),
    A = new Set(["setup_intent_authentication_failure", "payment_intent_authentication_failure"]),
    f = new Set(["email_invalid", "tax_id_invalid"]),
    h = new Set([r.Ay.Fields.CARD_NUMBER, r.Ay.Fields.CARD_CVC, r.Ay.Fields.CARD_EXPIRATION_DATE]),
    I = ["google_pay.", "apple_pay."],
    p = new Set(["BraintreeError", "AdyenCheckoutError"]),
    m = /Failed to fetch|NetworkError|Load failed|Failed to load Stripe\.js/,
    g = new Set(["PAYPAL_TOKENIZATION_REQUEST_ACTIVE"]);
function T(e, t) {
    if ("object" != typeof e || null === e) return null;
    let n = e[t];
    return "string" == typeof n ? n : null;
}
function S(e) {
    return e instanceof Error || (null != T(e, "name") && null != T(e, "message"));
}
let N = [
    [/authentication/gi, "verification"],
    [/authoriz/gi, "approv"],
    [/token/gi, "tokn"],
    [/email/gi, "e_mail"],
];
function C(e) {
    return N.reduce((e, t) => {
        let [n, i] = t;
        return e.replace(n, (e) => (e === e.toUpperCase() ? i.toUpperCase() : i));
    }, e);
}
function O(e) {
    return Object.fromEntries(
        Object.entries(e).map((e) => {
            let [t, n] = e;
            return "string" == typeof n
                ? [t, C(n)]
                : Array.isArray(n)
                  ? [t, n.map((e) => ("string" == typeof e ? C(e) : e))]
                  : [t, n];
        }),
    );
}
function R(e) {
    return e
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "")
        .slice(0, 48);
}
class L extends Error {
    classification;
    key;
    shouldReport;
    source;
    cause;
    constructor(e, t) {
        let n = L.classify(t);
        (super(L.getMessage(n)),
            (this.classification = n),
            (this.source = e),
            (this.key = L.getKeyFor(this.classification)),
            (this.shouldReport = this.getShouldReport()),
            (this.cause = t instanceof Error ? t : void 0),
            (this.name = `${_[e.site]}Error[${this.key}]`));
    }
    static report(e, t, n) {
        let i = new L(e, t),
            r = i.getSentryOptions(n),
            a = { fingerprint: r.fingerprint, tags: r.tags, ...(u ? { extra: r.extra } : {}) };
        return (
            i.shouldReport
                ? (c.error("reporting error to Sentry:", i.name, a), (0, l.pM)(i, r))
                : c.info("skipping Sentry report:", i.name, a),
            i
        );
    }
    static classify(e) {
        if (e instanceof r.Ay) return { shape: "billing_error", error: e };
        if ((0, l.Lt)(e)) return { shape: "stripe_error", error: e };
        if (e instanceof i.oh) return { shape: "http_error", error: e };
        if ("string" == typeof e) return { shape: "string", error: e };
        let t = T(e, "code");
        return null != t && I.some((e) => t.startsWith(e))
            ? { shape: "stripe_wallet_exception", error: e }
            : null != t && S(e) && p.has(e.name)
              ? { shape: "gateway_sdk_error", error: e }
              : S(e)
                ? { shape: "error", error: e }
                : { shape: "unknown", error: e };
    }
    static getBillingErrorFieldNames(e) {
        return Object.keys(e.fields)
            .filter((e) => "_misc" !== e)
            .sort();
    }
    static getMessage(e) {
        switch (e.shape) {
            case "string":
                return e.error;
            case "stripe_error": {
                let { type: t, code: n } = e.error;
                return null != n ? `Stripe ${t} (${n})` : `Stripe ${t}`;
            }
            case "billing_error": {
                let { code: t, status: n } = e.error,
                    i = L.getBillingErrorFieldNames(e.error);
                if (i.length > 0) return `BillingError (field error: ${i.join(", ")})`;
                return t > 0 ? `BillingError (code: ${t})` : `BillingError${null != n ? ` (HTTP ${n})` : ""}`;
            }
            case "stripe_wallet_exception":
                return `Stripe Wallet Exception (code: ${e.error.code})`;
            default: {
                let t = T(e.error, "message");
                return null != t && "" !== t ? t : L.getKeyFor(e);
            }
        }
    }
    static getKeyFor(e) {
        switch (e.shape) {
            case "billing_error": {
                let { error: t } = e,
                    n = L.getBillingErrorFieldNames(t);
                if (n.length > 0) return `field_error:${n.join("+")}`;
                if (t.code > 0) return String(t.code);
                if (null != t.status) return `http_${t.status}`;
                let i = T(t, "name");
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
                return `${R(e.error.name)}:${e.error.code}`;
            case "string":
                return R(e.error);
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
        if (L.isClosedCaptcha(e.error)) return !1;
        switch (e.shape) {
            case "billing_error": {
                let { error: t } = e;
                if (t.code === r.Ay.ErrorCodes.INVALID_PAYMENT_SOURCE) return !1;
                if (L.getBillingErrorFieldNames(t).some((e) => !h.has(e))) return !0;
                return !(0, l.gr)(t);
            }
            case "stripe_error": {
                let { error: t } = e;
                if (E.has(t.type)) return !1;
                if ("invalid_request_error" !== t.type) return !0;
                if (null != t.code && f.has(t.code)) return !1;
                if ("setup_intent_unexpected_state" === t.code && null != t.setup_intent)
                    return "canceled" !== t.setup_intent.status;
                if (null != t.code) return !A.has(t.code);
                return !this.isStripeWalletSelected();
            }
            case "http_error":
                return !(0, l.gr)(e.error);
            case "stripe_wallet_exception":
                return !1;
            case "error":
                return !m.test(e.error.message);
            case "gateway_sdk_error":
                return !g.has(e.error.code);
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
                    has_field_error: String(L.getBillingErrorFieldNames(e.error).length > 0),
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
                    raw_error: O({ code: t, status: n, message: i, fields: L.getBillingErrorFieldNames(e.error) }),
                };
            }
            case "stripe_error": {
                let { type: t, code: n, decline_code: i, param: r, doc_url: a, message: s } = e.error;
                return { raw_error: O({ type: t, code: n, decline_code: i, param: r, doc_url: a, message: s }) };
            }
            case "http_error": {
                let { status: t, method: n, message: i } = e.error;
                return { raw_error: O({ status: t, method: n, message: i }) };
            }
            case "stripe_wallet_exception": {
                let { code: t, message: n } = e.error;
                return { raw_error: O({ code: t, message: n }) };
            }
            case "gateway_sdk_error": {
                let { name: t, code: n, message: i } = e.error;
                return { raw_error: O({ name: t, code: n, message: i }) };
            }
            case "error": {
                let { name: t, message: n } = e.error;
                return { raw_error: O({ name: t, message: n }) };
            }
            case "string":
                return {};
            case "unknown":
                return null != e.error
                    ? O({ raw_error_keys: Object.keys(e.error), raw_error_message: T(e.error, "message") })
                    : {};
        }
    }
    getUserFacingApiError() {
        let { returnFallbackBillingError: e = !1 } =
                arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            t = this.getApiError();
        return t?.status != null && t.status < 500 && (t.code > 0 || 429 === t.status)
            ? t
            : e
              ? new r.Ay(d.intl.string(d.t["5mlOCW"]))
              : null;
    }
    getUserFacingMessage() {
        let e = this.getUserFacingApiError();
        return null != e ? e.message : d.intl.string(d.t["5mlOCW"]);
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
n.d(t, {}, { r: L });
