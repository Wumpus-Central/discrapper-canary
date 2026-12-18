var r = n(582128),
    o = n(941329);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let [n, a] = r.useState();
            return {
                colors: (0, o.A)(
                    "channel" === e
                        ? { channelId: "string" == typeof n ? n : "" }
                        : { guildIds: "string" == typeof n ? [n] : (n?.guildIds ?? []) },
                    +(null != n),
                    !1,
                    !0,
                ),
                onCalculate: r.useCallback(
                    (e, n, r) => {
                        (a(e), t?.(e, n, r));
                    },
                    [t],
                ),
            };
        },
    },
);
