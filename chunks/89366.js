var l = n(855986),
    i = n(287809),
    s = n(166403),
    r = n(875112),
    o = n(682901);
n.d(
    t,
    {},
    {
        QQ: function () {
            let e = (0, l.bG)([s.A], () => s.A.getPremiumTypeSubscription());
            return !!e?.hasActiveTrial;
        },
        Us: function () {
            let e = (0, l.bG)([s.A], () => s.A.getPremiumTypeSubscription()),
                t = (0, l.bG)([i.default], () => i.default.getCurrentUser());
            return e?.hasActiveTrial ? t?.premiumType : null;
        },
        qD: function () {
            return o.MB.map((e) => r.A.getUserTrialOffer(e))
                .filter((e) => null != e && !e.hasExpired)
                .shift();
        },
    },
);
