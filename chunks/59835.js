var t = n(582128),
    i = n(778705),
    u = n(871123),
    l = n(682901);
n.d(
    e,
    {},
    {
        i: function (r) {
            let { applicationId: e, analyticsLocations: n, rewardRequirements: s, onClick: o } = r;
            return t.useCallback(() => {
                (o?.(),
                    (0, i.A)({
                        subscriptionTier: l.pe.TIER_2,
                        applicationId: e,
                        analyticsLocations: n,
                        ...(0, u.zl)(s),
                    }));
            }, [e, n, s, o]);
        },
    },
);
