var i = n(158390);
function r(e) {
    if (void 0 !== e.reason) return e.reason;
    let t = Error("The operation was aborted");
    return ((t.name = "AbortError"), t);
}
function a(e) {
    if (e?.aborted === !0) throw r(e);
}
function s(e, t) {
    a(e);
    try {
        return t();
    } catch (t) {
        throw (a(e), t);
    }
}
function l(e, t) {
    let n = s(e, t);
    return (a(e), n);
}
function o(e, t) {
    return null == t
        ? e
        : new Promise((n, i) => {
              let a = () => i(r(t));
              (e.then(
                  (e) => {
                      (t.removeEventListener("abort", a), n(e));
                  },
                  (e) => {
                      (t.removeEventListener("abort", a), i(e));
                  },
              ),
              t.aborted)
                  ? a()
                  : t.addEventListener("abort", a, { once: !0 });
          });
}
n.d(
    t,
    {},
    {
        A: async function (e, t) {
            let { maxAttempts: n, isRetryable: d, retryAfterMs: c, onRetry: u, beforeRetry: _, signal: E } = t;
            if (!(n >= 1)) throw Error(`retryAsync maxAttempts must be at least 1, got ${n}`);
            let A = (function (e) {
                if (null != e.delayMs) return e.delayMs;
                let t = new i.A(e.min, e.max, e.jitter);
                return () => t.fail();
            })(t);
            for (let t = 1; ; t++) {
                a(E);
                try {
                    return await o(Promise.resolve(e(t)), E);
                } catch (I) {
                    let e = null == d || l(E, () => d(I, t));
                    if ((a(E), !e || t >= n)) throw I;
                    let i = l(E, () => A(t)),
                        f = l(E, () => c?.(I)),
                        h = null != f && Number.isFinite(f) && f > i ? f : i;
                    (l(E, () => u?.(I, { attempt: t, delayMs: h })),
                        await (function (e, t) {
                            return new Promise(
                                null == t
                                    ? (t) => setTimeout(t, e)
                                    : (n, i) => {
                                          if (t.aborted) return void i(r(t));
                                          let a = () => {
                                                  (clearTimeout(s), i(r(t)));
                                              },
                                              s = setTimeout(() => {
                                                  (t.removeEventListener("abort", a), n());
                                              }, e);
                                          t.addEventListener("abort", a, { once: !0 });
                                      },
                            );
                        })(h, E),
                        null != _ && (await o(Promise.resolve(s(E, () => _(I, t))), E)));
                }
            }
        },
    },
);
