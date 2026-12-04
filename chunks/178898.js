var i = n(477900),
    s = n(582128),
    l = n(536637),
    r = n.n(l),
    a = n(855986),
    o = n(506774),
    c = n(834730),
    u = n(403581),
    d = n(28863),
    m = n(939249),
    f = n(789645),
    g = n(669815),
    h = n(404374),
    E = n(780964),
    I = n(766075),
    p = n(166403),
    A = n(463057),
    x = n(822123),
    y = n(652215),
    _ = n(682901),
    j = n(792996),
    N = n(506150);
let C = "premiumRetentionEmojiPickerNotice",
    S = o.w.get(C);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { closePopout: t, channel: n } = e,
                [l, b] = s.useState(!1),
                { subscription: v, hasFetchedSubscriptions: O } = (0, a.cf)([p.A], () => ({
                    subscription: p.A.getPremiumSubscription(),
                    hasFetchedSubscriptions: p.A.hasFetchedSubscriptions(),
                }));
            if (
                (s.useEffect(() => {
                    O || (0, g.hP)();
                }, [O]),
                null == v || !(0, A.PK)(v.status) || l)
            )
                return null;
            let T = v.status === y.Dmq.PAST_DUE ? (0, A.ji)(v).expiresDate : r()(v.currentPeriodStart).add(30),
                R = `${v.id}:${T.toISOString()}`;
            if (S === R) return null;
            let L =
                A.Ay.getPremiumType(v.planId) === _.PremiumTypes.TIER_0
                    ? h.k0.PREMIUM_TIER_0
                    : A.Ay.getPremiumType(v.planId) === _.PremiumTypes.TIER_1
                      ? h.k0.PREMIUM_TIER_1
                      : h.k0.PREMIUM_TIER_2;
            return (0, i.jsxs)(c.E, {
                variant: "body-xs/medium",
                color: "text-default",
                className: N.g$,
                children: [
                    (0, i.jsx)(u.NitroWheelIcon, { size: "md", className: N.lu, color: L }),
                    (0, i.jsxs)("div", {
                        className: N.Xn,
                        children: [
                            (0, i.jsx)(c.E, {
                                variant: "body-xs/normal",
                                children: j.intl.format(j.t.bTMjiO, {
                                    planName: A.Ay.getTierDisplayNameByPlanId(v.planId),
                                    endsAt: T.toDate(),
                                }),
                            }),
                            (0, i.jsx)("div", {
                                children: (0, i.jsx)(d.Anchor, {
                                    onClick: () => {
                                        ((0, x.xf)(n), t(), (0, I.openUserSettings)(E.X.NITRO_PANEL));
                                    },
                                    children: j.intl.string(j.t.W3aavh),
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(m.D, {
                        onClick: () => {
                            (o.w.set(C, R), (S = R), b(!0));
                        },
                        children: (0, i.jsx)(f.XSmallIcon, { size: "md", color: "currentColor", className: N.YF }),
                    }),
                ],
            });
        },
    },
);
