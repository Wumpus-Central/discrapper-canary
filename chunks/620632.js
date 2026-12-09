(n.d(t, {
    Bo: () => b,
    oh: () => h,
    bG: () => 50035,
    Wl: () => c,
    $F: () => l.LG,
    ni: () => d,
    TP: () => D,
    Cp: () => p,
    RU: () => f,
    mu: () => I,
    fT: () => x,
    Cu: () => U,
    tr: () => G,
    IA: () => P,
}),
    n(321073));
var i = n(333405),
    r = n.n(i),
    a = n(158390);
n(423034);
var s = n(611599),
    l = n(319400);
let o = "_errors";
function d(e) {
    let t = {};
    for (let n in e) {
        let i = e[n];
        if (null == i || (n === o && (t._misc = e[n].map((e) => e.message)), Array.isArray(i))) continue;
        let r = i[o];
        null != r ? (t[n] = r.map((e) => e.message)) : (t[n] = [Object.keys(i)[0]]);
    }
    return t;
}
class c {
    message;
    code;
    retryAfter;
    fields;
    error;
    status;
    constructor(e, t, n = "An unexpected error occurred.") {
        let {
            message: i,
            code: r,
            retryAfter: a,
            fields: s,
            status: l,
        } = (function (e, t) {
            if ("string" == typeof e) return { message: e, code: t };
            if (null != e.body)
                if (
                    null != e.body.message &&
                    !Array.isArray(e.body.message) &&
                    (null == e.body.code || !Array.isArray(e.body.code))
                )
                    return {
                        message: e.body.message,
                        code: e.body.code,
                        retryAfter: e.body.retry_after,
                        status: e.status,
                    };
                else {
                    let t = e.body,
                        n = null != t ? Object.values(t)[0] : null;
                    return { message: null != n ? n[0] : void 0, fields: t, status: e.status };
                }
            return { status: e.status };
        })(e, t);
        ((this.message = i || n),
            (this.retryAfter = a),
            (this.code = r || -1),
            (this.fields = s || {}),
            (this.status = l),
            (this.error = Error(i)));
    }
    getFieldMessage(e) {
        return null != this.fields[e] ? this.fields[e][0] : null;
    }
}
var u = n(264572).hp;
let _ = new s.Vy("HTTPUtils"),
    E = new Set([502, 504, 507, 598, 599, 522, 523, 524]),
    A = new Set([429, 503]);
function f(e) {
    return A.has(e);
}
class h extends Error {
    method;
    url;
    ok;
    status;
    body;
    text;
    headers;
    retryAfter;
    constructor({ method: e, url: t, status: n, body: i, text: r, headers: a, retryAfter: s }, ...l) {
        let o = t.replace(/\d+/g, "xxx");
        (super(`${e.toUpperCase()} ${o} [${n}]`, ...l),
            (this.name = "HTTPResponseError"),
            (this.method = e),
            (this.url = t),
            (this.ok = !1),
            (this.status = n),
            (this.body = i),
            (this.text = r),
            (this.headers = a),
            (this.retryAfter = s));
    }
}
function I(e, t) {
    let n = e?.["retry-after"] ?? e?.["Retry-After"];
    if ("string" == typeof n) {
        let e = parseInt(n, 10);
        if (Number.isFinite(e) && e > 0) return e;
    }
    if (null != t && "object" == typeof t) {
        let e = t.retry_after;
        if ("number" == typeof e && Number.isFinite(e) && e > 0) return e;
    }
}
function p(e, t) {
    return 1e3 * (I(e, t) ?? 5);
}
function m(e, t, n, i, s, l) {
    let o = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
    if (t.signal?.aborted) {
        let e = Object.assign(Error("Request aborted", { cause: l }), { code: "ABORTED" });
        (o ? T(t.url) : S(t), i(e), null != s && s({ ok: !1, hasErr: !0, err: e }));
        return;
    }
    let c = r()[e](t.url);
    if ((null != t.onRequestCreated && t.onRequestCreated(c), null != t.query)) {
        let e = t.query;
        if ("object" == typeof e) {
            let t = { ...e };
            (Object.keys(t).map((e) => {
                null == t[e] && delete t[e];
            }),
                (e = t));
        }
        c.query(e);
    }
    if (
        (t.body && c.send(t.body),
        null != t.headers && c.set(t.headers),
        !0 === t.withCredentials && c.withCredentials(),
        null != t.reason && c.set("X-Audit-Log-Reason", encodeURIComponent(t.reason)),
        t.attachments?.forEach((e) => {
            c.attach(e.name, e.file, e.filename);
        }),
        t.fields?.forEach((e) => {
            c.field(e.name, e.value);
        }),
        null != t.context)
    ) {
        let e = (function (e) {
            try {
                return u.from(JSON.stringify(e)).toString("base64");
            } catch (e) {
                return null;
            }
        })(t.context);
        null != e && c.set("X-Context-Properties", e);
    }
    (null != t.retried && 0 !== t.retried && c.set("X-Failed-Requests", `${t.retried}`),
        null != t.timeout && 0 !== t.timeout && c.timeout(t.timeout),
        t.binary && c.responseType("blob"),
        null != t.onRequestProgress &&
            c.on("progress", (e) => {
                t.onRequestProgress?.(e);
            }));
    let _ = () => {
            ((t.backoff = null != t.backoff ? t.backoff : new a.A()),
                (t.retried = (null != t.retried ? t.retried : 0) + 1),
                t.backoff.fail(() => M(t.url).then(() => m(e, t, n, i, s, l))));
        },
        A = v?.prepareRequest?.(c);
    (c.ok((e) => null != e.status),
        c.then(
            (r) => {
                if (null != t.retries && t.retries-- > 0 && E.has(r.status)) return _();
                let a = {
                    ok: r.ok,
                    headers: r.headers,
                    body: r.body,
                    text: r.text,
                    status: r.status,
                    retryAfter: I(r.headers, r.body),
                };
                S(t, a);
                let o = !1,
                    c = (r, a) => {
                        let d = { ...t, headers: { ...t.headers, ...r }, interceptResponse: a };
                        ((o = !0), m(e, d, n, i, s, l));
                    },
                    u = (e) => {
                        o || (i(e), s?.({ ok: !1, hasErr: !0, err: e }));
                    };
                if (t?.interceptResponse?.(r, c, u) !== !0 && v?.interceptResponse?.(r, c, u, A) !== !0) {
                    if (r.ok) n(a);
                    else {
                        if (t.oldFormErrors && a?.body?.code === 50035) {
                            let { errors: e } = a.body;
                            null != e && (a.body = d(e));
                        }
                        if (t.rejectWithError) {
                            let n = new h({
                                method: e,
                                url: t.url,
                                status: a.status,
                                body: a.body,
                                text: a.text,
                                headers: a.headers,
                                retryAfter: a.retryAfter,
                            });
                            (null != l && (n.cause = l), i(n));
                        } else i(a);
                    }
                    null != s && s({ hasErr: !1, ...a });
                }
            },
            (e) => {
                null != t.retries && t.retries-- > 0 && "ABORTED" !== e.code
                    ? _()
                    : (S(t),
                      null != l && null == e.cause && (e.cause = l),
                      i(e),
                      null != s && s({ ok: !1, hasErr: !0, err: e }));
            },
        ),
        t.signal?.aborted ? c.abort() : t.signal?.addEventListener("abort", () => c.abort(), { once: !0 }));
}
let g = new Map();
function T(e) {
    let t = g.get(e);
    if (null == t)
        return void _.verbose(
            "rateLimitExpirationHandler: rate limit for",
            e,
            "expired, but record was already removed",
        );
    let n = t.queue.shift();
    if (null == n) {
        (_.verbose("rateLimitExpirationHandler: removing key for", e), g.delete(e));
        return;
    }
    (_.verbose("rateLimitExpirationHandler: moving to next record for ", e), n());
}
function S(e, t) {
    let n = g.get(e.url);
    if (null != t && f(t.status)) {
        let i = n?.backoff ?? new a.A(1e3, 6e4),
            r = p(t.headers, t.body),
            s = i.fail(void 0, r),
            l = Date.now() + s;
        if (null != n && n.retryAfterTimestamp >= l)
            return void _.verbose("cleanupRequestEntry: already has rate limit for ", e.url);
        (null != n && (_.verbose("cleanupRequestEntry: extending rate limit for ", e.url), clearTimeout(n.timeoutId)),
            _.verbose(`cleanupRequestEntry: rate limit for ${e.url} retry after ${s}ms`));
        let o = setTimeout(() => T(e.url), s);
        g.set(e.url, {
            queue: n?.queue ?? [],
            retryAfterTimestamp: l,
            latestErrorMessage: String(t.body?.message),
            status: t.status,
            timeoutId: o,
            backoff: i,
        });
    } else
        null != n &&
            n.retryAfterTimestamp < Date.now() &&
            (_.verbose("cleanupRequestEntry: rate limit for ", e.url, "expired"), T(e.url));
}
function N(e, t, n) {
    let i = Error(`HTTP ${e.toUpperCase()} initiated here`);
    return new Promise((r, a) => {
        "string" == typeof t && (t = { url: t, rejectWithError: !1 });
        let s = g.get(t.url);
        if (null != s && t.failImmediatelyWhenRateLimited) {
            let e, t;
            return (
                (e = Math.round((s.retryAfterTimestamp - Date.now()) / 1e3)),
                void (a((t = { status: s.status, body: { message: s.latestErrorMessage, retry_after: e } })),
                null != n && n({ ok: !0, hasErr: !1, status: t.status, body: t.body, text: "", headers: {} }))
            );
        }
        null != s
            ? (_.verbose("makeRequest: queueing request for ", t.url), s.queue.push(m.bind(null, e, t, r, a, n, i, !0)))
            : m(e, t, r, a, n, i);
    });
}
let C = N.bind(null, "get"),
    O = N.bind(null, "post"),
    R = N.bind(null, "put"),
    y = N.bind(null, "patch"),
    L = N.bind(null, "del"),
    b = { get: C, post: O, put: R, patch: y, del: L };
if (n.g.isServerRendering) {
    let e = (e, t) => Promise.resolve({ ok: !0, status: 200, headers: {}, body: null, text: "" });
    ((C = e), (O = e), (R = e), (y = e), (L = e));
}
function D() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    return "https:" + window.GLOBAL_ENV.API_ENDPOINT + (e ? `/v${window.GLOBAL_ENV.API_VERSION}` : "");
}
let v = null;
function P(e) {
    v = e;
}
let M = () => Promise.resolve();
function U(e) {
    M = e;
}
let w = () => !0;
function G(e) {
    w = e;
}
function x() {
    return w();
}
