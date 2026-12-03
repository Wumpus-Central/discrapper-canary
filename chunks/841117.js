var i = n(232922);
let r = () => Promise.resolve();
n.d(
    t,
    {},
    {
        Cu: function (e) {
            r = e;
        },
        eU: function (e) {
            return new Promise((t) => setTimeout(t, e));
        },
        sq: function (e) {
            let { createPromise: t, webpackId: a, name: s } = e;
            return (0, i.A)(
                () => (performance.mark("importWithRetry:start", { detail: { webpackId: a, name: s } }), t()),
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
                    beforeRetry: () => r(),
                },
            );
        },
    },
);
