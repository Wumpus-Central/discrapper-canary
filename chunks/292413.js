var i = n(477900),
    r = n(855986),
    a = n(331322),
    s = n(805251),
    l = n(834730),
    o = n(423814),
    d = n(77528),
    c = n(465794),
    u = n(511484),
    _ = n(832608),
    E = n(976860),
    A = n(287809),
    f = n(463057),
    h = n(11029),
    I = n(652215),
    p = n(682901),
    m = n(792996),
    g = n(878647);
n.d(
    t,
    {},
    {
        P: function (e) {
            let t = (0, d.V)(),
                n = (0, o.O)(),
                a = (0, r.bG)([A.default], () => f.Ay.isPremium(A.default.getCurrentUser())),
                s = t?.subscriptionTrial?.skuId === p.pe.TIER_2 || (0, u.U9)(n, p.pe.TIER_2);
            return (0, i.jsx)(c.A, {
                ...e,
                subscriptionTier: p.pe.TIER_2,
                buttonTextOverride: s
                    ? (0, _.A)({ trialOffer: t, discountOffer: n, subscriptionTier: p.pe.TIER_2 })
                    : a
                      ? void 0
                      : m.intl.string(m.t.mr4K7D),
                fullWidth: !0,
            });
        },
        Q: function () {
            let e = (0, d.V)(),
                t = e?.subscriptionTrial?.skuId === p.pe.TIER_2;
            return (0, i.jsxs)(a.B, {
                gap: 8,
                children: [
                    t &&
                        (0, i.jsx)("div", {
                            className: g.q,
                            children: (0, i.jsx)(s.E, { type: "free_trial", variant: "expressive" }),
                        }),
                    (0, i.jsx)(l.E, {
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: m.intl.format(m.t["5KMAnK"], {
                            onClick: () => {
                                ((0, E.pX)(I.BVt.APPLICATION_STORE), (0, h.DS)());
                            },
                        }),
                    }),
                ],
            });
        },
    },
);
