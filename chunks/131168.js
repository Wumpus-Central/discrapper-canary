var i = n(855986),
    r = n(166403),
    l = n(875112),
    s = n(694080),
    a = n(432779),
    o = n(682901);
n.d(
    t,
    {},
    {
        p: function () {
            let e = (0, i.bG)([r.A], () => r.A.getPremiumTypeSubscription()),
                t = l.A.isFetchingOffer(),
                n = l.A.hasFetchedOffer(),
                c = (0, a.A)(o.q),
                u = (0, a.A)(o.W7),
                d = (0, a.A)(o.Qo),
                h = (0, a.A)(o.EG),
                C = (0, a.A)(o.Ki),
                A = c ?? u ?? d ?? h ?? C ?? null;
            return e?.canceledAt == null ? null : null != A ? A : (t || n || (0, s.Vn)(), null);
        },
    },
);
