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
    E = n(669815),
    h = n(404374),
    g = n(780964),
    I = n(766075),
    p = n(166403),
    A = n(463057),
    _ = n(822123),
    y = n(652215),
    x = n(682901),
    N = n(792996),
    j = n(506150);
let C = "premiumRetentionEmojiPickerNotice",
    S = o.w.get(C);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { closePopout: t, channel: n } = e,
                [l, v] = s.useState(!1),
                { subscription: b, hasFetchedSubscriptions: O } = (0, a.cf)([p.A], () => ({
                    subscription: p.A.getPremiumSubscription(),
                    hasFetchedSubscriptions: p.A.hasFetchedSubscriptions(),
                }));
            if (
                (s.useEffect(() => {
                    O || (0, E.hP)();
                }, [O]),
                null == b || !(0, A.PK)(b.status) || l)
            )
                return null;
            let T = b.status === y.Dmq.PAST_DUE ? (0, A.ji)(b).expiresDate : r()(b.currentPeriodStart).add(30),
                R = `${b.id}:${T.toISOString()}`;
            if (S === R) return null;
            let L =
                A.Ay.getPremiumType(b.planId) === x.PremiumTypes.TIER_0
                    ? h.k0.PREMIUM_TIER_0
                    : A.Ay.getPremiumType(b.planId) === x.PremiumTypes.TIER_1
                      ? h.k0.PREMIUM_TIER_1
                      : h.k0.PREMIUM_TIER_2;
            return (0, i.jsxs)(c.E, {
                variant: "body-xs/medium",
                color: "text-default",
                className: j.g$,
                children: [
                    (0, i.jsx)(u.NitroWheelIcon, { size: "md", className: j.lu, color: L }),
                    (0, i.jsxs)("div", {
                        className: j.Xn,
                        children: [
                            (0, i.jsx)(c.E, {
                                variant: "body-xs/normal",
                                children: N.intl.format(N.t.bTMjiO, {
                                    planName: A.Ay.getTierDisplayNameByPlanId(b.planId),
                                    endsAt: T.toDate(),
                                }),
                            }),
                            (0, i.jsx)("div", {
                                children: (0, i.jsx)(d.Anchor, {
                                    onClick: () => {
                                        ((0, _.xf)(n), t(), (0, I.openUserSettings)(g.X.NITRO_PANEL));
                                    },
                                    children: N.intl.string(N.t.W3aavh),
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(m.D, {
                        onClick: () => {
                            (o.w.set(C, R), (S = R), v(!0));
                        },
                        children: (0, i.jsx)(f.XSmallIcon, { size: "md", color: "currentColor", className: j.YF }),
                    }),
                ],
            });
        },
    },
);
