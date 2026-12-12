var i = n(582128),
    r = n(941329);
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let [n, a] = i.useState();
            return {
                colors: (0, r.A)(
                    "channel" === e
                        ? { channelId: "string" == typeof n ? n : "" }
                        : { guildIds: "string" == typeof n ? [n] : (n?.guildIds ?? []) },
                    +(null != n),
                    !1,
                    !0,
                ),
                onCalculate: i.useCallback(
                    (e, n, i) => {
                        (a(e), t?.(e, n, i));
                    },
                    [t],
                ),
            };
        },
    },
);
