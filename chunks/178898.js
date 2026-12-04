var i = n(477900),
    l = n(582128),
    s = n(536637),
    r = n.n(s),
    a = n(855986),
    o = n(506774),
    c = n(834730),
    u = n(403581),
    d = n(28863),
    m = n(939249),
    f = n(789645),
    h = n(669815),
    g = n(404374),
    E = n(780964),
    I = n(766075),
    p = n(166403),
    A = n(463057),
    y = n(822123),
    x = n(652215),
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
                [s, b] = l.useState(!1),
                { subscription: v, hasFetchedSubscriptions: O } = (0, a.cf)([p.A], () => ({
                    subscription: p.A.getPremiumSubscription(),
                    hasFetchedSubscriptions: p.A.hasFetchedSubscriptions(),
                }));
            if (
                (l.useEffect(() => {
                    O || (0, h.hP)();
                }, [O]),
                null == v || !(0, A.PK)(v.status) || s)
            )
                return null;
            let R = v.status === x.Dmq.PAST_DUE ? (0, A.ji)(v).expiresDate : r()(v.currentPeriodStart).add(30),
                T = `${v.id}:${R.toISOString()}`;
            if (S === T) return null;
            let L =
                A.Ay.getPremiumType(v.planId) === _.PremiumTypes.TIER_0
                    ? g.k0.PREMIUM_TIER_0
                    : A.Ay.getPremiumType(v.planId) === _.PremiumTypes.TIER_1
                      ? g.k0.PREMIUM_TIER_1
                      : g.k0.PREMIUM_TIER_2;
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
                                    endsAt: R.toDate(),
                                }),
                            }),
                            (0, i.jsx)("div", {
                                children: (0, i.jsx)(d.Anchor, {
                                    onClick: () => {
                                        ((0, y.xf)(n), t(), (0, I.openUserSettings)(E.X.NITRO_PANEL));
                                    },
                                    children: j.intl.string(j.t.W3aavh),
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(m.D, {
                        onClick: () => {
                            (o.w.set(C, T), (S = T), b(!0));
                        },
                        children: (0, i.jsx)(f.XSmallIcon, { size: "md", color: "currentColor", className: N.YF }),
                    }),
                ],
            });
        },
    },
);
