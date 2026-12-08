var i = n(232922),
    r = n(46653),
    a = n(209489);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                n = "number" == typeof t ? { maxAttempts: t } : t,
                {
                    maxAttempts: s = 3,
                    isRetryable: l,
                    retryAfterMs: o,
                    onRetry: d,
                    onlineTimeoutMs: c,
                    onUserChange: u = "throwUserChanged",
                    signal: _,
                } = n,
                E = r.default.getId();
            return (0, i.A)(() => e(), {
                ...(function (e) {
                    if (null != e.delayMs) return { delayMs: e.delayMs };
                    let { min: t, max: n, jitter: i } = e;
                    return void 0 !== t || void 0 !== n || void 0 !== i
                        ? { min: t, max: n, jitter: i }
                        : { delayMs: (e) => 2e3 * e };
                })(n),
                maxAttempts: s,
                isRetryable: l,
                retryAfterMs: o,
                onRetry: d,
                signal: _,
                beforeRetry: async (e) => {
                    if (
                        (await (async function (e, t) {
                            if (t?.aborted === !0) return;
                            let n = () => {},
                                i = new Promise((e) => {
                                    n = e;
                                }),
                                r = null != e ? setTimeout(n, Math.max(0, e)) : void 0;
                            t?.addEventListener("abort", n, { once: !0 });
                            try {
                                await Promise.race([a.A.awaitOnline(), i]);
                            } finally {
                                (clearTimeout(r), t?.removeEventListener("abort", n));
                            }
                        })("function" == typeof c ? c() : c, _),
                        _?.aborted !== !0 && "ignore" !== u && E !== r.default.getId())
                    )
                        throw "throwLastError" === u ? e : Error("User changed.");
                },
            });
        },
    },
);
