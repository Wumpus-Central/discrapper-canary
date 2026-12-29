var i = n(884868),
    r = n(416071),
    a = n(192888);
n.d(
    t,
    {},
    {
        J: function (e, t, n, s, l) {
            return (0, a.W)(e, "control", n, {
                id: t,
                timeoutMs: (0, i.d5)(n),
                retryMs: 400,
                sourceMatch: "origin",
                label: "control",
                signal: s,
                onStage: l,
            }).then(
                (e) =>
                    "boolean" == typeof e?.ok && Array.isArray(e.results)
                        ? { status: "completed", response: e }
                        : { status: "failed", message: "the preview frame returned a malformed control result" },
                (e) =>
                    e instanceof i.r5
                        ? r.ev
                        : e instanceof i.fq
                          ? { status: "failed", message: "the preview frame did not answer the control batch" }
                          : (l?.("undelivered"), { status: "unavailable" }),
            );
        },
    },
);
