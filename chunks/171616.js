var a = t(429635),
    n = t(156454);
t.d(
    l,
    {},
    {
        A: function (e) {
            let { applicationId: l, guildId: t } = e,
                s = (0, a.A)({ applicationId: l, guildId: t }),
                { effectiveStorefront: i, isTestMode: r } = (0, n.A)({ applicationId: l });
            return {
                storefront: null != l ? (i ?? s?.storefront ?? null) : null,
                storefrontState: s?.state,
                isTestMode: r,
            };
        },
    },
);
