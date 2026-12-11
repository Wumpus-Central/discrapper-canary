var r = t(273431);
t.d(
    l,
    {},
    {
        o: function (e) {
            return (0, r.A)(e, {
                maxAttempts: 3,
                delayMs: (e) => 1e3 * e,
                onlineTimeoutMs: 5e3,
                onUserChange: "ignore",
            });
        },
    },
);
