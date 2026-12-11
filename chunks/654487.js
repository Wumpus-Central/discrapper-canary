e.d(i, { default: () => f });
var r = e(477900),
    n = e(855986),
    a = e(617020),
    l = e(192308),
    s = e(975807),
    o = e(166403),
    u = e(783420),
    c = e(938973),
    d = e(404938),
    p = e(88001),
    m = e(707328),
    P = e(146587);
let b = function (t) {
    return (0, r.jsx)(d.a, {
        ...t,
        size: "md",
        title: P.intl.formatToPlainString(m.default.BcZLdW, { premiumGroupProductName: (0, p.DP)() }),
        subtitle: P.intl.string(m.default.EjhBrs),
        actions: [
            {
                text: P.intl.string(m.default["IO+nlU"]),
                variant: "secondary",
                onClick: () => {
                    (0, s.A)(p.TE);
                },
            },
        ],
    });
};
var g = e(682901),
    T = e(438705);
let f = function (t) {
    let { subscribeButtonProps: i } = (0, c.B)({
            subscriptionTier: g.pe.TIER_2,
            subscriptionPlanId: g.gD.PREMIUM_GROUP_MONTH,
        }),
        { disabled: e, ...d } = i,
        f = (0, n.bG)([o.A], () => o.A.getPremiumTypeSubscription()),
        k = f?.hasActiveTrial ?? !1,
        h = e && !k;
    return (0, r.jsx)(u.A, {
        subscriptionTier: g.pe.TIER_2,
        initialPlanId: g.gD.PREMIUM_GROUP_MONTH,
        children: (i) => {
            let { onClick: e } = i;
            return (0, r.jsx)(a.k, {
                ...t,
                graphic: { src: T, type: "image" },
                gradientColor: "nitro-pink",
                title: P.intl.formatToPlainString(m.default.tJbHtN, { premiumGroupProductName: (0, p.DP)() }),
                badge: { type: "beta", variant: "expressive" },
                subtitle: P.intl.formatToPlainString(m.default.csDq8A, {
                    premiumGroupProductName: (0, p.DP)(),
                    totalSeats: 6,
                }),
                actions: [
                    {
                        text: P.intl.string(m.default.z8re5H),
                        variant: "secondary",
                        onClick: () => {
                            (0, s.A)(p.TE);
                        },
                    },
                    {
                        ...d,
                        disabled: h,
                        onClick: (i) => {
                            k ? (0, l.mM)(() => Promise.resolve(b)) : (e?.(i), t.onClose?.());
                        },
                    },
                ],
            });
        },
    });
};
