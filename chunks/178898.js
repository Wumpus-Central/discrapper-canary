var i = n(477900),
    l = n(582128),
    s = n(536637),
    r = n.n(s),
    o = n(855986),
    a = n(506774),
    c = n(834730),
    u = n(403581),
    d = n(28863),
    m = n(939249),
    f = n(789645),
    g = n(669815),
    h = n(404374),
    E = n(780964),
    p = n(766075),
    I = n(166403),
    A = n(927578),
    y = n(822123),
    x = n(652215),
    S = n(682901),
    j = n(146587),
    C = n(506150);
let _ = "premiumRetentionEmojiPickerNotice",
    N = a.w.get(_);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { closePopout: t, channel: n } = e,
                [s, v] = l.useState(!1),
                { subscription: b, hasFetchedSubscriptions: R } = (0, o.cf)([I.A], () => ({
                    subscription: I.A.getPremiumSubscription(),
                    hasFetchedSubscriptions: I.A.hasFetchedSubscriptions(),
                }));
            if (
                (l.useEffect(() => {
                    R || (0, g.hP)();
                }, [R]),
                null == b || !(0, A.PK)(b.status) || s)
            )
                return null;
            let O = b.status === x.Dmq.PAST_DUE ? (0, A.ji)(b).expiresDate : r()(b.currentPeriodStart).add(30),
                T = `${b.id}:${O.toISOString()}`;
            if (N === T) return null;
            let k =
                A.Ay.getPremiumType(b.planId) === S.PremiumTypes.TIER_0
                    ? h.k0.PREMIUM_TIER_0
                    : A.Ay.getPremiumType(b.planId) === S.PremiumTypes.TIER_1
                      ? h.k0.PREMIUM_TIER_1
                      : h.k0.PREMIUM_TIER_2;
            return (0, i.jsxs)(c.E, {
                variant: "body-xs/medium",
                color: "text-default",
                className: C.g$,
                children: [
                    (0, i.jsx)(u.NitroWheelIcon, { size: "md", className: C.lu, color: k }),
                    (0, i.jsxs)("div", {
                        className: C.Xn,
                        children: [
                            (0, i.jsx)(c.E, {
                                variant: "body-xs/normal",
                                children: j.intl.format(j.t.bTMjiO, {
                                    planName: A.Ay.getTierDisplayNameByPlanId(b.planId),
                                    endsAt: O.toDate(),
                                }),
                            }),
                            (0, i.jsx)("div", {
                                children: (0, i.jsx)(d.Anchor, {
                                    onClick: () => {
                                        ((0, y.xf)(n), t(), (0, p.openUserSettings)(E.WebUserSettings.NITRO_PANEL));
                                    },
                                    children: j.intl.string(j.t.W3aavh),
                                }),
                            }),
                        ],
                    }),
                    (0, i.jsx)(m.D, {
                        onClick: () => {
                            (a.w.set(_, T), (N = T), v(!0));
                        },
                        children: (0, i.jsx)(f.XSmallIcon, { size: "md", color: "currentColor", className: C.YF }),
                    }),
                ],
            });
        },
    },
);
