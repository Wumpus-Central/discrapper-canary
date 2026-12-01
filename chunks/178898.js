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
    E = n(789645),
    f = n(669815),
    I = n(404374),
    g = n(780964),
    h = n(766075),
    A = n(166403),
    p = n(448645),
    N = n(822123),
    _ = n(652215),
    C = n(682901),
    j = n(792996),
    y = n(506150);
let x = "premiumRetentionEmojiPickerNotice",
    S = o.w.get(x);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { closePopout: t, channel: n } = e,
                [l, O] = s.useState(!1),
                { subscription: b, hasFetchedSubscriptions: T } = (0, a.cf)([A.A], () => ({
                    subscription: A.A.getPremiumSubscription(),
                    hasFetchedSubscriptions: A.A.hasFetchedSubscriptions(),
                }));
            if (
                (s.useEffect(() => {
                    T || (0, f.hP)();
                }, [T]),
                null == b || !(0, p.PK)(b.status) || l)
            )
                return null;
            let v = b.status === _.Dmq.PAST_DUE ? (0, p.ji)(b).expiresDate : r()(b.currentPeriodStart).add(30),
                R = `${b.id}:${v.toISOString()}`;
            if (S === R) return null;
            let L =
                p.Ay.getPremiumType(b.planId) === C.PremiumTypes.TIER_0
                    ? I.k0.PREMIUM_TIER_0
                    : p.Ay.getPremiumType(b.planId) === C.PremiumTypes.TIER_1
                      ? I.k0.PREMIUM_TIER_1
                      : I.k0.PREMIUM_TIER_2;
            return (0, i.jsxs)(c.E, {
                variant: "body-xs/medium",
                color: "text-default",
                className: y.g$,
                children: [
                    (0, i.jsx)(u.NitroWheelIcon, { size: "md", className: y.lu, color: L }),
                    (0, i.jsxs)("div", {
                        className: y.Xn,
                        children: [
                            (0, i.jsx)(c.E, {
                                variant: "body-xs/normal",
                                children: j.intl.format(j.t.bTMjiO, {
                                    planName: p.Ay.getTierDisplayNameByPlanId(b.planId),
                                    endsAt: v.toDate(),
                                }),
                            }),
                            (0, i.jsx)("div", {
                                children: (0, i.jsx)(d.Anchor, {
                                    onClick: () => {
                                        ((0, N.xf)(n), t(), (0, h.openUserSettings)(g.X.NITRO_PANEL));
                                    },
                                    children: j.intl.string(j.t.W3aavh),
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(m.D, {
                        onClick: () => {
                            (o.w.set(x, R), (S = R), O(!0));
                        },
                        children: (0, i.jsx)(E.XSmallIcon, { size: "md", color: "currentColor", className: y.YF }),
                    }),
                ],
            });
        },
    },
);
