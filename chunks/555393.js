var i = n(855986),
    l = n(287809),
    r = n(166403),
    a = n(474090),
    o = n(721157);
n.d(
    t,
    {},
    {
        N: function () {
            let e = (0, i.bG)([l.default], () => l.default.getCurrentUser()),
                t = (0, i.bG)([r.A], () => r.A.getPremiumTypeSubscription());
            if (!(0, i.bG)([r.A], () => r.A.hasFetchedSubscriptions()) && (0, a.ki)(e)) return null;
            let { isEligible: n, reason: s } = (0, o.ij)(e, t);
            return { isEligible: n, state: (0, o.P3)(s), reason: s };
        },
    },
);
