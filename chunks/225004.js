var r = l(273431);
l.d(
    t,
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
