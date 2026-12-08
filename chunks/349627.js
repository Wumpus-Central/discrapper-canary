class r {
    min;
    max;
    jitter;
    _current;
    _timeoutId;
    _callback;
    _fails = 0;
    constructor(e = 500, t = null, n = !0) {
        if (e <= 0) throw Error("Backoff min value must be greater than zero or backoff will never back-off.");
        ((this.min = e), (this.max = null != t ? t : 10 * e), (this.jitter = n), (this._current = e));
    }
    get fails() {
        return this._fails;
    }
    get current() {
        return this._current;
    }
    get pending() {
        return null != this._timeoutId;
    }
    succeed() {
        (this.cancel(), (this._fails = 0), (this._current = this.min));
    }
    fail(e, t) {
        this._fails += 1;
        let n = 2 * this._current;
        (this.jitter && (n *= Math.random()), (this._current = Math.min(this._current + n, this.max)));
        let r = null != t && t > this._current ? t : this._current;
        if (null != e) {
            if (null != this._timeoutId)
                if (this._callback !== e) throw Error("callback already pending");
                else this.cancel();
            ((this._callback = e),
                (this._timeoutId = setTimeout(() => {
                    try {
                        null != e && e();
                    } finally {
                        this.cancel();
                    }
                }, r)));
        }
        return r;
    }
    failAsync(e) {
        return new Promise((t) => {
            this.fail(() => t(), e);
        });
    }
    cancel() {
        ((this._callback = null), null != this._timeoutId && (clearTimeout(this._timeoutId), (this._timeoutId = null)));
    }
}
function _(e) {
    if (void 0 !== e.reason) return e.reason;
    let t = Error("The operation was aborted");
    return ((t.name = "AbortError"), t);
}
function i(e) {
    if (e?.aborted === !0) throw _(e);
}
function o(e, t) {
    i(e);
    try {
        return t();
    } catch (t) {
        throw (i(e), t);
    }
}
function c(e, t) {
    let n = o(e, t);
    return (i(e), n);
}
function u(e, t) {
    return null == t
        ? e
        : new Promise((n, r) => {
              let i = () => r(_(t));
              (e.then(
                  (e) => {
                      (t.removeEventListener("abort", i), n(e));
                  },
                  (e) => {
                      (t.removeEventListener("abort", i), r(e));
                  },
              ),
              t.aborted)
                  ? i()
                  : t.addEventListener("abort", i, { once: !0 });
          });
}
function a(e) {
    console.warn(`[libdiscore] ${e}`);
}
__OVERLAY__ ||
    (function () {
        let e = window._libdiscoreInitPromise ?? null;
        if (null != e) return e;
        {
            var t;
            let e = (async () => {
                var e;
                (await (async function () {
                    let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
                        t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
                        r = null,
                        _ = e;
                    for (;;)
                        try {
                            await Promise.resolve().then(n.bind(n, 797916));
                            return;
                        } catch (e) {
                            if (e instanceof ReferenceError || e instanceof WebAssembly.CompileError) {
                                var i;
                                throw (
                                    (i = !0),
                                    (window._libdiscoreUnsupportedBrowser = i),
                                    a(`Unsupported browser, skipping libdiscore, error: [${e.name}] ${e.message}`),
                                    e
                                );
                            }
                            if (((r = e), delete n.c[797916], 0 == --_)) throw r;
                            (a(
                                `Failed to import libdiscore-wasm, retrying... (${_} attempts left), ${r.name}: ${r.message}`,
                            ),
                                await (function (e) {
                                    return new Promise((t) => setTimeout(t, e));
                                })(t));
                        }
                })(),
                    (e = await (function (e) {
                        let { createPromise: t, webpackId: a, name: s } = e;
                        return (async function (e, t) {
                            let {
                                maxAttempts: n,
                                isRetryable: a,
                                retryAfterMs: s,
                                onRetry: l,
                                beforeRetry: f,
                                signal: b,
                            } = t;
                            if (!(n >= 1)) throw Error(`retryAsync maxAttempts must be at least 1, got ${n}`);
                            let d = (function (e) {
                                if (null != e.delayMs) return e.delayMs;
                                let t = new r(e.min, e.max, e.jitter);
                                return () => t.fail();
                            })(t);
                            for (let t = 1; ; t++) {
                                i(b);
                                try {
                                    return await u(Promise.resolve(e(t)), b);
                                } catch (h) {
                                    let e = null == a || c(b, () => a(h, t));
                                    if ((i(b), !e || t >= n)) throw h;
                                    let r = c(b, () => d(t)),
                                        g = c(b, () => s?.(h)),
                                        w = null != g && Number.isFinite(g) && g > r ? g : r;
                                    (c(b, () => l?.(h, { attempt: t, delayMs: w })),
                                        await (function (e, t) {
                                            return new Promise(
                                                null == t
                                                    ? (t) => setTimeout(t, e)
                                                    : (n, r) => {
                                                          if (t.aborted) return void r(_(t));
                                                          let i = () => {
                                                                  (clearTimeout(o), r(_(t)));
                                                              },
                                                              o = setTimeout(() => {
                                                                  (t.removeEventListener("abort", i), n());
                                                              }, e);
                                                          t.addEventListener("abort", i, { once: !0 });
                                                      },
                                            );
                                        })(w, b),
                                        null != f && (await u(Promise.resolve(o(b, () => f(h, t))), b)));
                                }
                            }
                        })(
                            () => (
                                performance.mark("importWithRetry:start", { detail: { webpackId: a, name: s } }),
                                t()
                            ),
                            {
                                maxAttempts: 51,
                                delayMs: (e) => Math.min(5e3, 500 * 2 ** (e - 1)),
                                isRetryable: (e) => (
                                    console.log(e),
                                    !(a in n.c) ||
                                        (console.log(
                                            "Module was found in webpack cache so it has loaded from the network and webpack will not retry",
                                        ),
                                        !1)
                                ),
                                beforeRetry: () => Promise.resolve(),
                            },
                        );
                    })({ createPromise: () => n.e(914575).then(n.bind(n, 811059)), webpackId: 811059 })),
                    (window._libdiscoreWasm = e));
            })();
            return ((t = e), (window._libdiscoreInitPromise = t), e);
        }
    })().catch((e) => {
        console.error("Failed to import libdiscore-wasm", e);
    });
