var i = n(273431);
n.d(
    t,
    {},
    {
        o: function (e) {
            return (0, i.A)(e, {
                maxAttempts: 3,
                delayMs: (e) => 1e3 * e,
                onlineTimeoutMs: 5e3,
                onUserChange: "ignore",
            });
        },
    },
);
